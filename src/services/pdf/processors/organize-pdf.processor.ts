import {
  isStrictPdfHeaderAndFooter,
  sanitizeDownloadBaseName,
} from '../../document/document.service';
import type { PdfProcessingResult, PdfProgressCallback } from '../pdf-engine.interface';
import { classifyPdfError, PdfProcessingError } from '../pdf-errors';
import { sanitizePdfDocument } from '../pdf-security.service';

export interface OrganizedPageInstruction {
  pageNumber: number; // 1-based original page number
  extraRotation?: 0 | 90 | 180 | 270;
}

export async function organizePdfBuffer(
  bytes: Uint8Array,
  fileName: string,
  instructions: OrganizedPageInstruction[],
  suffix: 'organizado' | 'editado' = 'organizado',
  onProgress?: PdfProgressCallback
): Promise<PdfProcessingResult> {
  if (instructions.length === 0) {
    throw new PdfProcessingError(
      'ALL_PAGES_REMOVED',
      'A PDF document must retain at least one page.'
    );
  }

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

  let sourcePdf: Awaited<ReturnType<typeof PDFDocument.load>>;
  try {
    sourcePdf = await PDFDocument.load(bytes, { ignoreEncryption: false });
  } catch (error) {
    throw classifyPdfError(error, fileName);
  }

  const totalPages = sourcePdf.getPageCount();
  const validIndices = instructions
    .filter((item) => item.pageNumber >= 1 && item.pageNumber <= totalPages)
    .map((item) => item.pageNumber - 1);

  if (validIndices.length === 0) {
    throw new PdfProcessingError(
      'ALL_PAGES_REMOVED',
      'A PDF document must retain at least one page.'
    );
  }

  const outputPdf = await PDFDocument.create();
  const copiedPages = await outputPdf.copyPages(sourcePdf, validIndices);

  for (let i = 0; i < copiedPages.length; i++) {
    const page = copiedPages[i];
    const extra = instructions[i]?.extraRotation ?? 0;
    if (extra !== 0) {
      const current = page.getRotation().angle;
      page.setRotation(degrees((current + extra) % 360));
    }
    outputPdf.addPage(page);

    if (onProgress && i % 4 === 0) {
      onProgress(Math.round(((i + 1) / copiedPages.length) * 80));
    }
  }

  await sanitizePdfDocument(outputPdf);
  const outputBytes = await outputPdf.save({ useObjectStreams: true });
  if (onProgress) onProgress(100);

  const baseName = sanitizeDownloadBaseName(fileName, 'documento');
  const blob = new Blob([new Uint8Array(outputBytes)], { type: 'application/pdf' });

  return {
    primaryFile: {
      blob,
      fileName: `${baseName}_${suffix}.pdf`,
      mimeType: 'application/pdf',
      sizeBytes: blob.size,
    },
    originalBytes: bytes.byteLength,
    outputBytes: blob.size,
    summaryNote: 'completed',
    pageCount: outputPdf.getPageCount(),
  };
}
