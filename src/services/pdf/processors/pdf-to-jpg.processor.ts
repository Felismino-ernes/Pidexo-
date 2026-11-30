import { sanitizeDownloadBaseName } from '../../document/document.service';
import type { PdfProcessingResult, PdfProgressCallback } from '../pdf-engine.interface';
import { PdfProcessingError } from '../pdf-errors';
import { renderPdfPagesToJpegBlobs } from '../pdf-renderer.service';

export type JpgExportQuality = 'standard' | 'high';

export async function pdfToJpgBuffers(
  bytes: Uint8Array,
  fileName: string,
  options: {
    selectedPages: number[];
    quality: JpgExportQuality;
  },
  onProgress?: PdfProgressCallback
): Promise<PdfProcessingResult> {
  if (options.selectedPages.length === 0) {
    throw new PdfProcessingError('EMPTY_SELECTION', 'Select at least one page to convert.');
  }

  const baseName = sanitizeDownloadBaseName(fileName, 'documento');
  const scale = options.quality === 'high' ? 2.5 : 1.5;
  const quality = options.quality === 'high' ? 0.92 : 0.82;

  const images = await renderPdfPagesToJpegBlobs(bytes, options.selectedPages, {
    baseName,
    scale,
    quality,
    fileName,
    onProgress,
  });

  if (images.length === 0) {
    throw new PdfProcessingError('EMPTY_SELECTION', 'No valid pages could be rendered.');
  }

  if (images.length === 1) {
    if (onProgress) onProgress(100);
    return {
      primaryFile: images[0],
      individualFiles: images,
      originalBytes: bytes.byteLength,
      outputBytes: images[0].sizeBytes,
      summaryNote: 'completed',
      pageCount: 1,
    };
  }

  const JSZip = (await import('jszip')).default;
  const zip = new JSZip();
  for (const img of images) {
    zip.file(img.fileName, img.blob);
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  if (onProgress) onProgress(100);

  return {
    primaryFile: {
      blob: zipBlob,
      fileName: `${baseName}_imagens.zip`,
      mimeType: 'application/zip',
      sizeBytes: zipBlob.size,
    },
    individualFiles: images,
    originalBytes: bytes.byteLength,
    outputBytes: zipBlob.size,
    summaryNote: 'completed',
    pageCount: images.length,
  };
}
