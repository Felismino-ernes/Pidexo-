import type {
  PageThumbnail,
  PdfInspectionInfo,
  PdfOutputFile,
  PdfProgressCallback,
} from './pdf-engine.interface';
import { classifyPdfError, PdfProcessingError } from './pdf-errors';

let workerConfigured = false;

async function getPdfJs() {
  const pdfjsLib = await import('pdfjs-dist');
  if (!workerConfigured && typeof window !== 'undefined') {
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
      'pdfjs-dist/build/pdf.worker.min.mjs',
      import.meta.url
    ).toString();
    workerConfigured = true;
  }
  return pdfjsLib;
}

export async function inspectPdfDocument(
  bytes: Uint8Array,
  fileName?: string
): Promise<PdfInspectionInfo> {
  const pdfjsLib = await getPdfJs();
  let loadingTask: ReturnType<typeof pdfjsLib.getDocument> | null = null;

  try {
    // Pass a cloned buffer because pdf.js transfers buffers to its worker
    loadingTask = pdfjsLib.getDocument({ data: bytes.slice() });
    const pdfDoc = await loadingTask.promise;
    const pageCount = pdfDoc.numPages;
    await pdfDoc.cleanup();
    return { pageCount, isEncrypted: false };
  } catch (error) {
    if (
      error &&
      typeof error === 'object' &&
      'name' in error &&
      (error as { name?: string }).name === 'PasswordException'
    ) {
      throw new PdfProcessingError(
        'ENCRYPTED_PDF',
        'Password-protected PDF cannot be opened without unlocking.',
        fileName
      );
    }
    throw classifyPdfError(error, fileName);
  } finally {
    if (loadingTask) {
      try {
        await loadingTask.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}

export async function renderPdfThumbnails(
  bytes: Uint8Array,
  options: {
    scale?: number;
    maxPages?: number;
    fileName?: string;
    onProgress?: PdfProgressCallback;
  } = {}
): Promise<{ thumbnails: PageThumbnail[]; totalPages: number }> {
  const { scale = 0.35, maxPages, fileName, onProgress } = options;
  const pdfjsLib = await getPdfJs();
  const loadingTask = pdfjsLib.getDocument({ data: bytes.slice() });

  let pdfDoc: Awaited<typeof loadingTask.promise> | null = null;

  try {
    pdfDoc = await loadingTask.promise;
    const totalPages = pdfDoc.numPages;
    const limit = maxPages ? Math.min(totalPages, maxPages) : totalPages;
    const thumbnails: PageThumbnail[] = [];

    for (let pageNum = 1; pageNum <= limit; pageNum++) {
      const page = await pdfDoc.getPage(pageNum);
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.floor(viewport.width));
      canvas.height = Math.max(1, Math.floor(viewport.height));

      const context = canvas.getContext('2d');
      if (!context) {
        throw new PdfProcessingError('UNKNOWN_ERROR', 'Canvas 2D context unavailable.', fileName);
      }

      await page.render({ canvasContext: context, viewport, canvas }).promise;
      const dataUrl = canvas.toDataURL('image/jpeg', 0.72);

      thumbnails.push({
        pageNumber: pageNum,
        dataUrl,
        width: viewport.width,
        height: viewport.height,
        initialRotation: page.rotate || 0,
      });

      // Release canvas and page memory immediately
      canvas.width = 0;
      canvas.height = 0;
      page.cleanup();

      if (onProgress) {
        onProgress(Math.round((pageNum / limit) * 100));
      }
    }

    return { thumbnails, totalPages };
  } catch (error) {
    if (
      error &&
      typeof error === 'object' &&
      'name' in error &&
      (error as { name?: string }).name === 'PasswordException'
    ) {
      throw new PdfProcessingError(
        'ENCRYPTED_PDF',
        'Password-protected PDF cannot be rendered.',
        fileName
      );
    }
    throw classifyPdfError(error, fileName);
  } finally {
    if (pdfDoc) {
      await pdfDoc.cleanup();
    }
    try {
      await loadingTask.destroy();
    } catch {
      // Ignore
    }
  }
}

export async function renderPdfPagesToJpegBlobs(
  bytes: Uint8Array,
  pageNumbers: number[],
  options: {
    baseName: string;
    scale: number;
    quality: number;
    fileName?: string;
    onProgress?: PdfProgressCallback;
  }
): Promise<PdfOutputFile[]> {
  const { baseName, scale, quality, fileName, onProgress } = options;
  const pdfjsLib = await getPdfJs();
  const loadingTask = pdfjsLib.getDocument({ data: bytes.slice() });
  let pdfDoc: Awaited<typeof loadingTask.promise> | null = null;

  try {
    pdfDoc = await loadingTask.promise;
    const results: PdfOutputFile[] = [];

    for (let idx = 0; idx < pageNumbers.length; idx++) {
      const pageNum = pageNumbers[idx];
      if (pageNum < 1 || pageNum > pdfDoc.numPages) {
        continue;
      }

      const page = await pdfDoc.getPage(pageNum);
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.floor(viewport.width));
      canvas.height = Math.max(1, Math.floor(viewport.height));

      const context = canvas.getContext('2d');
      if (!context) {
        throw new PdfProcessingError('UNKNOWN_ERROR', 'Canvas 2D context unavailable.', fileName);
      }

      // Fill white background so transparent PDFs convert cleanly to JPEG
      context.fillStyle = '#FFFFFF';
      context.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvasContext: context, viewport, canvas }).promise;

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => {
            if (b) resolve(b);
            else reject(new Error('Failed to encode JPEG image.'));
          },
          'image/jpeg',
          quality
        );
      });

      canvas.width = 0;
      canvas.height = 0;
      page.cleanup();

      const outputName = `${baseName}_pagina_${pageNum}.jpg`;
      results.push({
        blob,
        fileName: outputName,
        mimeType: 'image/jpeg',
        sizeBytes: blob.size,
      });

      if (onProgress) {
        onProgress(Math.round(((idx + 1) / pageNumbers.length) * 90));
      }
    }

    return results;
  } catch (error) {
    throw classifyPdfError(error, fileName);
  } finally {
    if (pdfDoc) {
      await pdfDoc.cleanup();
    }
    try {
      await loadingTask.destroy();
    } catch {
      // Ignore
    }
  }
}
