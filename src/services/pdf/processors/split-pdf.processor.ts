import {
  isStrictPdfHeaderAndFooter,
  sanitizeDownloadBaseName,
} from '../../document/document.service';
import type {
  PdfOutputFile,
  PdfProcessingResult,
  PdfProgressCallback,
} from '../pdf-engine.interface';
import { classifyPdfError, PdfProcessingError } from '../pdf-errors';
import { sanitizePdfDocument } from '../pdf-security.service';

export type SplitMode = 'ranges' | 'individual';

export function parsePageRanges(rangeInput: string, totalPages: number): number[][] {
  const cleaned = rangeInput.trim();
  if (!cleaned) {
    throw new PdfProcessingError('INVALID_RANGE', 'Enter at least one valid page range.');
  }

  const parts = cleaned.split(',').map((s) => s.trim()).filter(Boolean);
  if (parts.length === 0) {
    throw new PdfProcessingError('INVALID_RANGE', 'Enter at least one valid page range.');
  }

  const groups: number[][] = [];

  for (const part of parts) {
    if (part.includes('-')) {
      const bounds = part.split('-').map((b) => b.trim());
      if (bounds.length !== 2) {
        throw new PdfProcessingError('INVALID_RANGE', `Invalid range format: "${part}".`);
      }
      const start = Number(bounds[0]);
      const end = Number(bounds[1]);

      if (
        !Number.isInteger(start) ||
        !Number.isInteger(end) ||
        start < 1 ||
        end > totalPages ||
        start > end
      ) {
        throw new PdfProcessingError(
          'INVALID_RANGE',
          `Range "${part}" is outside 1–${totalPages}.`
        );
      }

      const group: number[] = [];
      for (let p = start; p <= end; p++) {
        group.push(p - 1); // 0-indexed for pdf-lib
      }
      groups.push(group);
    } else {
      const page = Number(part);
      if (!Number.isInteger(page) || page < 1 || page > totalPages) {
        throw new PdfProcessingError(
          'INVALID_RANGE',
          `Page "${part}" is outside 1–${totalPages}.`
        );
      }
      groups.push([page - 1]);
    }
  }

  return groups;
}

export async function splitPdfBuffer(
  bytes: Uint8Array,
  fileName: string,
  options: {
    mode: SplitMode;
    rangeText?: string;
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

  const { PDFDocument } = await import('pdf-lib');

  let sourcePdf: Awaited<ReturnType<typeof PDFDocument.load>>;
  try {
    sourcePdf = await PDFDocument.load(bytes, { ignoreEncryption: false });
  } catch (error) {
    throw classifyPdfError(error, fileName);
  }

  const totalPages = sourcePdf.getPageCount();
  const baseName = sanitizeDownloadBaseName(fileName, 'documento');

  const groups: number[][] =
    options.mode === 'individual'
      ? Array.from({ length: totalPages }, (_, idx) => [idx])
      : parsePageRanges(options.rangeText ?? '', totalPages);

  const outputFiles: PdfOutputFile[] = [];

  for (let i = 0; i < groups.length; i++) {
    const indices = groups[i];
    const partPdf = await PDFDocument.create();
    const copiedPages = await partPdf.copyPages(sourcePdf, indices);
    for (const page of copiedPages) {
      partPdf.addPage(page);
    }

    await sanitizePdfDocument(partPdf);
    const partBytes = await partPdf.save({ useObjectStreams: true });
    const blob = new Blob([new Uint8Array(partBytes)], { type: 'application/pdf' });

    const label =
      indices.length === 1
        ? `pagina_${indices[0] + 1}`
        : `paginas_${indices[0] + 1}-${indices[indices.length - 1] + 1}`;

    outputFiles.push({
      blob,
      fileName: `${baseName}_${label}.pdf`,
      mimeType: 'application/pdf',
      sizeBytes: blob.size,
    });

    if (onProgress) {
      onProgress(Math.round(((i + 1) / groups.length) * 80));
    }
  }

  if (outputFiles.length === 1) {
    if (onProgress) onProgress(100);
    return {
      primaryFile: outputFiles[0],
      individualFiles: outputFiles,
      originalBytes: bytes.byteLength,
      outputBytes: outputFiles[0].sizeBytes,
      summaryNote: 'completed',
      pageCount: groups[0].length,
    };
  }

  const JSZip = (await import('jszip')).default;
  const zip = new JSZip();
  for (const file of outputFiles) {
    zip.file(file.fileName, file.blob);
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  if (onProgress) onProgress(100);

  return {
    primaryFile: {
      blob: zipBlob,
      fileName: `${baseName}_dividido.zip`,
      mimeType: 'application/zip',
      sizeBytes: zipBlob.size,
    },
    individualFiles: outputFiles,
    originalBytes: bytes.byteLength,
    outputBytes: zipBlob.size,
    summaryNote: 'completed',
    pageCount: outputFiles.length,
  };
}
