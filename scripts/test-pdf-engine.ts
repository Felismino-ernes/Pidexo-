import assert from 'node:assert/strict';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import JSZip from 'jszip';
import {
  sanitizeDisplayFileName,
  sanitizeDownloadBaseName,
  validateFileSignature,
  validateIncomingFiles,
} from '../src/services/document/document.service';
import { getToolById } from '../src/config/tools.config';
import { mergePdfBuffers } from '../src/services/pdf/processors/merge-pdf.processor';
import { splitPdfBuffer } from '../src/services/pdf/processors/split-pdf.processor';
import { rotatePdfBuffer } from '../src/services/pdf/processors/rotate-pdf.processor';
import { organizePdfBuffer } from '../src/services/pdf/processors/organize-pdf.processor';
import { compressPdfBuffer } from '../src/services/pdf/processors/compress-pdf.processor';
import { PdfProcessingError } from '../src/services/pdf/pdf-errors';
import {
  extractSanitizedPdfMetadata,
  sanitizeUntrustedText,
} from '../src/services/pdf/pdf-security.service';

async function createSamplePdf(pageCount: number, withText = true): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = withText ? await doc.embedFont(StandardFonts.Helvetica) : null;

  for (let i = 1; i <= pageCount; i++) {
    const page = doc.addPage([595, 842]);
    if (font) {
      page.drawText(`PIDEXO Test Page ${i}`, {
        x: 50,
        y: 750,
        size: 18,
        font,
        color: rgb(0.1, 0.16, 0.23),
      });
    }
  }
  return new Uint8Array(await doc.save());
}

async function createPdfWithPngImage(): Promise<Uint8Array> {
  // Minimal valid 1x1 transparent PNG
  const pngBase64 =
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  const pngBytes = Uint8Array.from(Buffer.from(pngBase64, 'base64'));
  const doc = await PDFDocument.create();
  const img = await doc.embedPng(pngBytes);
  const page = doc.addPage([400, 400]);
  page.drawImage(img, { x: 50, y: 50, width: 200, height: 200 });
  return new Uint8Array(await doc.save());
}

async function runTests() {
  console.log('1. Testing 1-page PDF & 50-page large PDF generation...');
  const onePageBytes = await createSamplePdf(1, true);
  const fiftyPageBytes = await createSamplePdf(50, true);
  const imagePdfBytes = await createPdfWithPngImage();

  console.log('2. Testing Merge PDF (1-page + 50-page + image PDF)...');
  const merged = await mergePdfBuffers([
    { name: 'one.pdf', bytes: onePageBytes },
    { name: 'fifty.pdf', bytes: fiftyPageBytes },
    { name: 'img.pdf', bytes: imagePdfBytes },
  ]);
  assert.equal(merged.pageCount, 52);
  const mergedCheck = await PDFDocument.load(await merged.primaryFile.blob.arrayBuffer());
  assert.equal(mergedCheck.getPageCount(), 52);

  console.log('3. Testing Split PDF (ranges & individual pages with JSZip)...');
  const splitRanges = await splitPdfBuffer(fiftyPageBytes, 'fifty.pdf', {
    mode: 'ranges',
    rangeText: '1-5, 10, 45-50',
  });
  assert.equal(splitRanges.individualFiles?.length, 3);
  const zipCheck = await JSZip.loadAsync(await splitRanges.primaryFile.blob.arrayBuffer());
  assert.equal(Object.keys(zipCheck.files).length, 3);

  const splitSingleRange = await splitPdfBuffer(onePageBytes, 'one.pdf', {
    mode: 'individual',
  });
  assert.equal(splitSingleRange.primaryFile.mimeType, 'application/pdf');

  console.log('4. Testing Rotate PDF (selected pages & full document)...');
  const rotated = await rotatePdfBuffer(fiftyPageBytes, 'fifty.pdf', {
    angle: 90,
    selectedPages: [1, 2],
  });
  const rotatedDoc = await PDFDocument.load(await rotated.primaryFile.blob.arrayBuffer());
  assert.equal(rotatedDoc.getPage(0).getRotation().angle, 90);
  assert.equal(rotatedDoc.getPage(1).getRotation().angle, 90);
  assert.equal(rotatedDoc.getPage(2).getRotation().angle, 0);

  console.log('5. Testing Organize & Remove Pages...');
  const organized = await organizePdfBuffer(fiftyPageBytes, 'fifty.pdf', [
    { pageNumber: 50, extraRotation: 180 },
    { pageNumber: 1, extraRotation: 0 },
  ]);
  assert.equal(organized.pageCount, 2);
  const organizedDoc = await PDFDocument.load(await organized.primaryFile.blob.arrayBuffer());
  assert.equal(organizedDoc.getPage(0).getRotation().angle, 180);

  await assert.rejects(
    () => organizePdfBuffer(onePageBytes, 'one.pdf', []),
    (err: unknown) => err instanceof PdfProcessingError && err.code === 'ALL_PAGES_REMOVED'
  );

  console.log('6. Testing Compress PDF (structural)...');
  const compressed = await compressPdfBuffer(fiftyPageBytes, 'fifty.pdf', {
    mode: 'structural',
  });
  assert.ok(compressed.outputBytes > 0);
  assert.ok(
    compressed.summaryNote === 'compressed' || compressed.summaryNote === 'already-optimized'
  );

  console.log('7. Testing Corrupted PDF & Invalid Range error handling...');
  const corruptedBytes = new TextEncoder().encode('NOT_A_VALID_PDF_FILE_12345');
  await assert.rejects(
    () => rotatePdfBuffer(corruptedBytes, 'corrupt.pdf', { angle: 90 }),
    (err: unknown) => err instanceof PdfProcessingError && err.code === 'CORRUPTED_PDF'
  );

  await assert.rejects(
    () =>
      splitPdfBuffer(onePageBytes, 'one.pdf', {
        mode: 'ranges',
        rangeText: '1-99',
      }),
    (err: unknown) => err instanceof PdfProcessingError && err.code === 'INVALID_RANGE'
  );

  console.log('8. Testing File Validation (invalid file type, MIME mismatch & empty file)...');
  const mergeTool = getToolById('merge-pdf')!;
  const fakeExe = new File(['abc'], 'malware.exe', { type: 'application/x-msdownload' });
  const emptyPdf = new File([], 'empty.pdf', { type: 'application/pdf' });
  const htmlSpoofMime = new File(['%PDF-1.4\n%%EOF'], 'payload.html', { type: 'application/pdf' });
  const pdfBadMime = new File([new Uint8Array(onePageBytes)], 'doc.pdf', { type: 'text/html' });
  const validation = validateIncomingFiles(
    [fakeExe, emptyPdf, htmlSpoofMime, pdfBadMime],
    mergeTool,
    0
  );
  assert.equal(validation.validFiles.length, 0);
  assert.equal(validation.errors[0].reason, 'invalid-type');
  assert.equal(validation.errors[1].reason, 'empty-file');
  assert.equal(validation.errors[2].reason, 'invalid-type');
  assert.equal(validation.errors[3].reason, 'invalid-type');

  console.log('9. Testing Filename Sanitization, Polyglot Blocking & Metadata Sanitization...');
  assert.equal(sanitizeDownloadBaseName('../../secret/report<1>.pdf'), 'report_1_');
  assert.equal(sanitizeDownloadBaseName('..\\..\\evil.pdf'), 'evil');
  assert.equal(sanitizeDisplayFileName('doc\u202Efdp.exe'), 'docfdp.exe');
  assert.equal(sanitizeUntrustedText('Title\x00\u202E<script>'), 'Title <script>');

  const validPdfFile = new File([new Uint8Array(onePageBytes)], 'valid.pdf', {
    type: 'application/pdf',
  });
  const spoofedPdfFile = new File(['<html><script>alert(1)</script></html>'], 'spoof.pdf', {
    type: 'application/pdf',
  });
  const gifPolyglotPdf = new File(['GIF89a/*%PDF-1.4*/\n%%EOF'], 'polyglot.pdf', {
    type: 'application/pdf',
  });
  const htmlPolyglotPdf = new File(['<html><!--%PDF-1.4-->\n%%EOF'], 'polyhtml.pdf', {
    type: 'application/pdf',
  });
  const truncatedPdf = new File(['%PDF-1.4\n1 0 obj\n<<>>\nendobj'], 'truncated.pdf', {
    type: 'application/pdf',
  });

  assert.equal(await validateFileSignature(validPdfFile), true);
  assert.equal(await validateFileSignature(spoofedPdfFile), false);
  assert.equal(await validateFileSignature(gifPolyglotPdf), false);
  assert.equal(await validateFileSignature(htmlPolyglotPdf), false);
  assert.equal(await validateFileSignature(truncatedPdf), false);

  await assert.rejects(
    () =>
      rotatePdfBuffer(new TextEncoder().encode('GIF89a%PDF-1.4\n%%EOF'), 'poly.pdf', {
        angle: 90,
      }),
    (err: unknown) => err instanceof PdfProcessingError && err.code === 'CORRUPTED_PDF'
  );

  // Verify OpenAction & crafted metadata stripping in rotatePdfBuffer
  const { PDFName } = await import('pdf-lib');
  const craftedDoc = await PDFDocument.load(onePageBytes);
  craftedDoc.setTitle('Report\x00\u202E<img src=x>');
  craftedDoc.catalog.set(PDFName.of('OpenAction'), craftedDoc.context.obj({ S: 'JavaScript' }));
  const craftedBytes = new Uint8Array(await craftedDoc.save());

  const sanitizedRotate = await rotatePdfBuffer(craftedBytes, 'crafted.pdf', { angle: 90 });
  const sanitizedOutDoc = await PDFDocument.load(
    await sanitizedRotate.primaryFile.blob.arrayBuffer()
  );
  assert.equal(sanitizedOutDoc.catalog.has(PDFName.of('OpenAction')), false);
  const safeMeta = extractSanitizedPdfMetadata(sanitizedOutDoc);
  assert.equal(safeMeta.title, 'Report <img src=x>');
  assert.equal(safeMeta.creator, 'PIDEXO');
  assert.ok(!safeMeta.producer.includes('\x00') && !safeMeta.producer.includes('\u202E'));

  console.log('All PIDEXO PDF engine & security tests passed!');
}

runTests().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
