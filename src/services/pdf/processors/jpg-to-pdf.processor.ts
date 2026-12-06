import type { PdfProcessingResult, PdfProgressCallback } from '../pdf-engine.interface';
import { PdfProcessingError } from '../pdf-errors';
import { sanitizePdfDocument } from '../pdf-security.service';

export type ImagePageLayout = 'auto' | 'a4-portrait' | 'a4-landscape';

async function normalizeImageToJpegBytes(file: File): Promise<Uint8Array> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error(`Could not decode image: ${file.name}`));
      el.src = objectUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth || img.width;
    canvas.height = img.naturalHeight || img.height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable.');
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => {
          if (b) resolve(b);
          else reject(new Error(`Could not encode image: ${file.name}`));
        },
        'image/jpeg',
        0.92
      );
    });

    canvas.width = 0;
    canvas.height = 0;

    return new Uint8Array(await blob.arrayBuffer());
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function imagesToPdf(
  files: File[],
  options: {
    layout: ImagePageLayout;
  },
  onProgress?: PdfProgressCallback
): Promise<PdfProcessingResult> {
  if (files.length === 0) {
    throw new PdfProcessingError('EMPTY_SELECTION', 'Select at least one image.');
  }

  const { PDFDocument, PageSizes } = await import('pdf-lib');
  const pdfDoc = await PDFDocument.create();
  let originalBytes = 0;

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    originalBytes += file.size;

    const rawBytes = new Uint8Array(await file.arrayBuffer());
    const lowerName = file.name.toLowerCase();
    const isPng = file.type === 'image/png' || lowerName.endsWith('.png');
    const isJpeg =
      file.type === 'image/jpeg' || lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg');

    let embeddedImage;
    try {
      if (isPng) {
        embeddedImage = await pdfDoc.embedPng(rawBytes);
      } else if (isJpeg) {
        try {
          embeddedImage = await pdfDoc.embedJpg(rawBytes);
        } catch {
          // Fallback for CMYK/exotic JPEGs or mislabeled extensions
          const normalized = await normalizeImageToJpegBytes(file);
          embeddedImage = await pdfDoc.embedJpg(normalized);
        }
      } else {
        // WebP or other browser-supported raster format
        const normalized = await normalizeImageToJpegBytes(file);
        embeddedImage = await pdfDoc.embedJpg(normalized);
      }
    } catch {
      throw new PdfProcessingError(
        'IMAGE_DECODE_ERROR',
        `Unable to decode image "${file.name}".`,
        file.name
      );
    }

    const imgWidth = embeddedImage.width;
    const imgHeight = embeddedImage.height;

    if (options.layout === 'auto') {
      const page = pdfDoc.addPage([imgWidth, imgHeight]);
      page.drawImage(embeddedImage, {
        x: 0,
        y: 0,
        width: imgWidth,
        height: imgHeight,
      });
    } else {
      const [a4W, a4H] = PageSizes.A4;
      const pageW = options.layout === 'a4-landscape' ? a4H : a4W;
      const pageH = options.layout === 'a4-landscape' ? a4W : a4H;
      const margin = 24;
      const maxW = pageW - margin * 2;
      const maxH = pageH - margin * 2;
      const ratio = Math.min(maxW / imgWidth, maxH / imgHeight);
      const drawW = imgWidth * ratio;
      const drawH = imgHeight * ratio;

      const page = pdfDoc.addPage([pageW, pageH]);
      page.drawImage(embeddedImage, {
        x: (pageW - drawW) / 2,
        y: (pageH - drawH) / 2,
        width: drawW,
        height: drawH,
      });
    }

    if (onProgress) {
      onProgress(Math.round(((i + 1) / files.length) * 85));
    }
  }

  await sanitizePdfDocument(pdfDoc);
  const outputBytes = await pdfDoc.save({ useObjectStreams: true });
  if (onProgress) onProgress(100);

  const blob = new Blob([new Uint8Array(outputBytes)], { type: 'application/pdf' });

  return {
    primaryFile: {
      blob,
      fileName: 'pidexo_imagens.pdf',
      mimeType: 'application/pdf',
      sizeBytes: blob.size,
    },
    originalBytes,
    outputBytes: blob.size,
    summaryNote: 'completed',
    pageCount: pdfDoc.getPageCount(),
  };
}
