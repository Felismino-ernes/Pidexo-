import { isStrictPdfHeaderAndFooter } from '../../document/document.service';
import type { PdfProcessingResult, PdfProgressCallback } from '../pdf-engine.interface';
import { classifyPdfError, PdfProcessingError } from '../pdf-errors';
import { sanitizePdfDocument } from '../pdf-security.service';

export interface MergePdfInputFile {
  name: string;
  bytes: Uint8Array;
}

export async function mergePdfBuffers(
  files: MergePdfInputFile[],
  onProgress?: PdfProgressCallback
): Promise<PdfProcessingResult> {
  if (files.length < 2) {
    throw new PdfProcessingError(
      'EMPTY_SELECTION',
      'Select at least 2 PDF files to merge.'
    );
  }

  const { PDFDocument } = await import('pdf-lib');
  const mergedPdf = await PDFDocument.create();
  let originalBytes = 0;

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    originalBytes += file.bytes.byteLength;

    const head = file.bytes.subarray(0, Math.min(512, file.bytes.length));
    const tail = file.bytes.subarray(Math.max(0, file.bytes.length - 4096));
    if (!isStrictPdfHeaderAndFooter(head, tail)) {
      throw new PdfProcessingError(
        'CORRUPTED_PDF',
        'The PDF file appears to be corrupted or invalid.',
        file.name
      );
    }

    try {
      const sourcePdf = await PDFDocument.load(file.bytes, { ignoreEncryption: false });
      const copiedPages = await mergedPdf.copyPages(sourcePdf, sourcePdf.getPageIndices());
      for (const page of copiedPages) {
        mergedPdf.addPage(page);
      }
    } catch (error) {
      throw classifyPdfError(error, file.name);
    }

    if (onProgress) {
      onProgress(Math.round(((i + 1) / files.length) * 85));
    }
  }

  await sanitizePdfDocument(mergedPdf);
  const outputBytesArray = await mergedPdf.save({ useObjectStreams: true });
  if (onProgress) onProgress(100);

  const blob = new Blob([new Uint8Array(outputBytesArray)], { type: 'application/pdf' });

  return {
    primaryFile: {
      blob,
      fileName: 'pidexo_juntar.pdf',
      mimeType: 'application/pdf',
      sizeBytes: blob.size,
    },
    originalBytes,
    outputBytes: blob.size,
    summaryNote: 'completed',
    pageCount: mergedPdf.getPageCount(),
  };
}
