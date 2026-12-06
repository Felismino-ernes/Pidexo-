import {
  isStrictPdfHeaderAndFooter,
  sanitizeDownloadBaseName,
} from '../../document/document.service';
import type { PdfProcessingResult, PdfProgressCallback } from '../pdf-engine.interface';
import { classifyPdfError, PdfProcessingError } from '../pdf-errors';
import { renderPdfPagesToJpegBlobs } from '../pdf-renderer.service';
import { sanitizePdfDocument } from '../pdf-security.service';

export type CompressionMode = 'structural' | 'balanced-raster' | 'compact-raster';

export async function compressPdfBuffer(
  bytes: Uint8Array,
  fileName: string,
  options: {
    mode: CompressionMode;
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
  const baseName = sanitizeDownloadBaseName(fileName, 'documento');
  const originalBytes = bytes.byteLength;

  if (options.mode === 'structural') {
    let sourcePdf: Awaited<ReturnType<typeof PDFDocument.load>>;
    try {
      sourcePdf = await PDFDocument.load(bytes, { ignoreEncryption: false });
    } catch (error) {
      throw classifyPdfError(error, fileName);
    }

    if (onProgress) onProgress(35);

    const optimizedPdf = await PDFDocument.create();
    const pages = await optimizedPdf.copyPages(sourcePdf, sourcePdf.getPageIndices());
    for (const page of pages) {
      optimizedPdf.addPage(page);
    }

    if (onProgress) onProgress(70);

    await sanitizePdfDocument(optimizedPdf);
    const outputBytesArray = await optimizedPdf.save({
      useObjectStreams: true,
      objectsPerTick: 50,
    });

    if (onProgress) onProgress(100);

    const outputSize = outputBytesArray.byteLength;
    if (outputSize >= originalBytes) {
      const originalBlob = new Blob([new Uint8Array(bytes)], { type: 'application/pdf' });
      return {
        primaryFile: {
          blob: originalBlob,
          fileName: `${baseName}_otimizado.pdf`,
          mimeType: 'application/pdf',
          sizeBytes: originalBytes,
        },
        originalBytes,
        outputBytes: originalBytes,
        summaryNote: 'already-optimized',
        pageCount: pages.length,
      };
    }

    const blob = new Blob([new Uint8Array(outputBytesArray)], { type: 'application/pdf' });
    return {
      primaryFile: {
        blob,
        fileName: `${baseName}_comprimido.pdf`,
        mimeType: 'application/pdf',
        sizeBytes: blob.size,
      },
      originalBytes,
      outputBytes: blob.size,
      summaryNote: 'compressed',
      pageCount: pages.length,
    };
  }

  // Raster-based image optimization for scanned or image-heavy PDFs
  let pageCount = 0;
  try {
    const checkDoc = await PDFDocument.load(bytes, { ignoreEncryption: false });
    pageCount = checkDoc.getPageCount();
  } catch (error) {
    throw classifyPdfError(error, fileName);
  }

  const pageNumbers = Array.from({ length: pageCount }, (_, i) => i + 1);
  const scale = options.mode === 'compact-raster' ? 1.05 : 1.35;
  const quality = options.mode === 'compact-raster' ? 0.58 : 0.74;

  const renderedPages = await renderPdfPagesToJpegBlobs(bytes, pageNumbers, {
    baseName,
    scale,
    quality,
    fileName,
    onProgress: (p) => onProgress?.(Math.round(p * 0.75)),
  });

  const rebuiltPdf = await PDFDocument.create();
  for (let i = 0; i < renderedPages.length; i++) {
    const pageImgBytes = new Uint8Array(await renderedPages[i].blob.arrayBuffer());
    const embedded = await rebuiltPdf.embedJpg(pageImgBytes);
    const page = rebuiltPdf.addPage([embedded.width, embedded.height]);
    page.drawImage(embedded, {
      x: 0,
      y: 0,
      width: embedded.width,
      height: embedded.height,
    });
  }

  if (onProgress) onProgress(90);

  await sanitizePdfDocument(rebuiltPdf);
  const outputBytesArray = await rebuiltPdf.save({ useObjectStreams: true });
  if (onProgress) onProgress(100);

  const outputSize = outputBytesArray.byteLength;
  if (outputSize >= originalBytes) {
    const originalBlob = new Blob([new Uint8Array(bytes)], { type: 'application/pdf' });
    return {
      primaryFile: {
        blob: originalBlob,
        fileName: `${baseName}_otimizado.pdf`,
        mimeType: 'application/pdf',
        sizeBytes: originalBytes,
      },
      originalBytes,
      outputBytes: originalBytes,
      summaryNote: 'already-optimized',
      pageCount,
    };
  }

  const blob = new Blob([new Uint8Array(outputBytesArray)], { type: 'application/pdf' });
  return {
    primaryFile: {
      blob,
      fileName: `${baseName}_comprimido.pdf`,
      mimeType: 'application/pdf',
      sizeBytes: blob.size,
    },
    originalBytes,
    outputBytes: blob.size,
    summaryNote: 'compressed',
    pageCount,
  };
}
