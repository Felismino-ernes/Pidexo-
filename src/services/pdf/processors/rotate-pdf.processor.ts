import {
  isStrictPdfHeaderAndFooter,
  sanitizeDownloadBaseName,
} from '../../document/document.service';
import type { PdfProcessingResult, PdfProgressCallback } from '../pdf-engine.interface';
import { classifyPdfError, PdfProcessingError } from '../pdf-errors';
import { sanitizePdfDocument } from '../pdf-security.service';

export type RotationAngle = 90 | 180 | 270;

export async function rotatePdfBuffer(
  bytes: Uint8Array,
  fileName: string,
  options: {
    angle: RotationAngle;
    selectedPages?: number[]; // 1-based page numbers; if empty/undefined -> rotate all
  },
  onProgress?: PdfProgressCallback
): Promise<PdfProcessingResult> {
  const head = bytes.subarray(0, Math.min(512, bytes.length));
  const tail = bytes.subarray(Math.max(0, bytes.length - 4096));
  if (!isStrictPdfHeaderAndFooter(head, tail)) {
    throw new PdfProcessingError(
      'CORRUPTED_PDF',
      'The PDF file appears to be corrupted or invalid.',
      fileName
    );
  }

  const { PDFDocument, degrees } = await import('pdf-lib');

  let pdfDoc: Awaited<ReturnType<typeof PDFDocument.load>>;
  try {
    pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: false });
  } catch (error) {
    throw classifyPdfError(error, fileName);
  }

  const pages = pdfDoc.getPages();
  const targetSet =
    options.selectedPages && options.selectedPages.length > 0
      ? new Set(options.selectedPages)
      : null;

  if (targetSet && targetSet.size === 0) {
    throw new PdfProcessingError('EMPTY_SELECTION', 'Select at least one page to rotate.');
  }

  for (let i = 0; i < pages.length; i++) {
    const pageNumber = i + 1;
    if (!targetSet || targetSet.has(pageNumber)) {
      const currentAngle = pages[i].getRotation().angle;
      const nextAngle = (currentAngle + options.angle) % 360;
      pages[i].setRotation(degrees(nextAngle));
    }

    if (onProgress && i % 5 === 0) {
      onProgress(Math.round(((i + 1) / pages.length) * 80));
    }
  }

  await sanitizePdfDocument(pdfDoc);
  const outputBytes = await pdfDoc.save({ useObjectStreams: true });
  if (onProgress) onProgress(100);

  const baseName = sanitizeDownloadBaseName(fileName, 'documento');
  const blob = new Blob([new Uint8Array(outputBytes)], { type: 'application/pdf' });

  return {
    primaryFile: {
      blob,
      fileName: `${baseName}_rodado.pdf`,
      mimeType: 'application/pdf',
      sizeBytes: blob.size,
    },
    originalBytes: bytes.byteLength,
    outputBytes: blob.size,
    summaryNote: 'completed',
    pageCount: pages.length,
  };
}
