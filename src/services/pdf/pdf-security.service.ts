import type { PDFDocument } from 'pdf-lib';

const CONTROL_CHARS_RE = /[\x00-\x1F\x7F]/g;
const BIDI_OVERRIDE_RE = /[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g;

/**
 * Normalizes untrusted strings (PDF metadata, file names) into safe plain text
 * by stripping ASCII control characters and Unicode bidirectional spoofing marks.
 */
export function sanitizeUntrustedText(value: unknown, maxLength = 200): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value
    .replace(CONTROL_CHARS_RE, ' ')
    .replace(BIDI_OVERRIDE_RE, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Extracts and sanitizes common PDF metadata fields so they can never be rendered
 * as active HTML/markup or spoofed via control/bidi characters.
 */
export function extractSanitizedPdfMetadata(pdfDoc: PDFDocument): {
  title: string;
  author: string;
  subject: string;
  creator: string;
  producer: string;
} {
  return {
    title: sanitizeUntrustedText(pdfDoc.getTitle() ?? ''),
    author: sanitizeUntrustedText(pdfDoc.getAuthor() ?? ''),
    subject: sanitizeUntrustedText(pdfDoc.getSubject() ?? ''),
    creator: sanitizeUntrustedText(pdfDoc.getCreator() ?? ''),
    producer: sanitizeUntrustedText(pdfDoc.getProducer() ?? ''),
  };
}

/**
 * Strips document-level and page-level active triggers (/OpenAction, /AA, /JavaScript)
 * and normalizes Info metadata fields before saving modified PDFs.
 */
export async function sanitizePdfDocument(pdfDoc: PDFDocument): Promise<void> {
  const { PDFDict, PDFName } = await import('pdf-lib');

  try {
    pdfDoc.catalog.delete(PDFName.of('OpenAction'));
    pdfDoc.catalog.delete(PDFName.of('AA'));

    const namesEntry = pdfDoc.catalog.get(PDFName.of('Names'));
    if (namesEntry instanceof PDFDict) {
      namesEntry.delete(PDFName.of('JavaScript'));
      namesEntry.delete(PDFName.of('JS'));
    }
  } catch {
    // Ignore non-standard catalog entries safely
  }

  try {
    for (const page of pdfDoc.getPages()) {
      page.node.delete(PDFName.of('AA'));
    }
  } catch {
    // Ignore non-standard page entries safely
  }

  try {
    const cleanTitle = sanitizeUntrustedText(pdfDoc.getTitle() ?? '');
    const cleanAuthor = sanitizeUntrustedText(pdfDoc.getAuthor() ?? '');
    const cleanSubject = sanitizeUntrustedText(pdfDoc.getSubject() ?? '');
    const cleanKeywords = sanitizeUntrustedText(pdfDoc.getKeywords() ?? '');

    if (pdfDoc.getTitle() !== undefined) pdfDoc.setTitle(cleanTitle);
    if (pdfDoc.getAuthor() !== undefined) pdfDoc.setAuthor(cleanAuthor);
    if (pdfDoc.getSubject() !== undefined) pdfDoc.setSubject(cleanSubject);
    if (pdfDoc.getKeywords() !== undefined) {
      pdfDoc.setKeywords(cleanKeywords ? [cleanKeywords] : []);
    }
    pdfDoc.setProducer('PIDEXO');
    pdfDoc.setCreator('PIDEXO');
  } catch {
    // Ignore malformed Info dictionaries safely
  }
}
