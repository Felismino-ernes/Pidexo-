import type {
  FileValidationError,
  FileValidationResult,
  QueuedDocument,
} from '../../types/document.types';
import type { ToolDefinition } from '../../types/tool.types';

const CONTROL_AND_BIDI_RE = /[\x00-\x1F\x7F\u200E\u200F\u202A-\u202E\u2066-\u2069]/g;

const POLYGLOT_TEXT_PATTERNS = [
  '<html',
  '<!doctype',
  '<script',
  '<svg',
  '<?xml',
  '<?php',
  'javascript:',
];

function extractExtension(fileName: string): string {
  const dotIndex = fileName.lastIndexOf('.');
  if (dotIndex === -1) return '';
  return fileName.slice(dotIndex).toLowerCase();
}

function createDocumentId(file: File): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Normalizes untrusted display file names so control characters and Unicode
 * right-to-left override (RTLO) characters cannot spoof file extensions in UI text.
 */
export function sanitizeDisplayFileName(fileName: string, fallback = 'documento'): string {
  const fileOnly = fileName.split(/[/\\]/).pop() ?? '';
  const cleaned = fileOnly
    .replace(CONTROL_AND_BIDI_RE, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 160);

  return cleaned || fallback;
}

/**
 * Normalizes a user-supplied filename for safe client-side downloads and ZIP archive entries.
 * Strips directory segments, traversal sequences, control characters, and reserved symbols.
 */
export function sanitizeDownloadBaseName(fileName: string, fallback = 'documento'): string {
  const fileOnly = fileName.split(/[/\\]/).pop() ?? '';
  const withoutExt = fileOnly.replace(/\.[a-z0-9]{1,8}$/i, '');
  const cleaned = withoutExt
    .replace(/\.\.+/g, '_')
    .replace(CONTROL_AND_BIDI_RE, '')
    .replace(/[<>:"/\\|?*]/g, '_')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 100);

  return cleaned || fallback;
}

function bytesToAsciiLower(bytes: Uint8Array): string {
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    const code = bytes[i];
    out += code >= 65 && code <= 90 ? String.fromCharCode(code + 32) : String.fromCharCode(code);
  }
  return out;
}

function hasDangerousBinaryOrMarkupHeader(bytes: Uint8Array): boolean {
  if (bytes.length >= 2 && bytes[0] === 0x4d && bytes[1] === 0x5a) return true; // MZ (PE/EXE)
  if (
    bytes.length >= 4 &&
    bytes[0] === 0x7f &&
    bytes[1] === 0x45 &&
    bytes[2] === 0x4c &&
    bytes[3] === 0x46
  ) {
    return true; // ELF
  }
  if (bytes.length >= 2 && bytes[0] === 0x23 && bytes[1] === 0x21) return true; // #! script
  if (
    bytes.length >= 4 &&
    bytes[0] === 0x50 &&
    bytes[1] === 0x4b &&
    bytes[2] === 0x03 &&
    bytes[3] === 0x04
  ) {
    return true; // ZIP/OOXML archive polyglot
  }
  if (
    bytes.length >= 4 &&
    bytes[0] === 0x47 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x38
  ) {
    return true; // GIF87a / GIF89a polyglot
  }

  const lower = bytesToAsciiLower(bytes);
  return POLYGLOT_TEXT_PATTERNS.some((pattern) => lower.includes(pattern));
}

/**
 * Strictly validates that a byte sequence starts as a real PDF (%PDF-1.x or %PDF-2.0)
 * after only optional UTF-8 BOM / ASCII whitespace and terminates cleanly with %%EOF.
 */
export function isStrictPdfHeaderAndFooter(headBytes: Uint8Array, tailBytes: Uint8Array): boolean {
  if (headBytes.length < 8) return false;
  if (hasDangerousBinaryOrMarkupHeader(headBytes)) return false;

  let offset = 0;
  // Allow optional UTF-8 BOM
  if (
    headBytes.length >= 3 &&
    headBytes[0] === 0xef &&
    headBytes[1] === 0xbb &&
    headBytes[2] === 0xbf
  ) {
    offset = 3;
  }

  // Allow only ASCII whitespace before %PDF-
  while (
    offset < headBytes.length &&
    (headBytes[offset] === 0x09 ||
      headBytes[offset] === 0x0a ||
      headBytes[offset] === 0x0d ||
      headBytes[offset] === 0x20)
  ) {
    offset++;
  }

  if (offset + 8 > headBytes.length) return false;

  const signature = String.fromCharCode(
    headBytes[offset],
    headBytes[offset + 1],
    headBytes[offset + 2],
    headBytes[offset + 3],
    headBytes[offset + 4],
    headBytes[offset + 5],
    headBytes[offset + 6],
    headBytes[offset + 7]
  );

  // Valid PDF versions: %PDF-1.0 .. %PDF-1.7 or %PDF-2.0
  if (!/^%PDF-(1\.[0-7]|2\.0)$/.test(signature)) {
    return false;
  }

  const tailLower = bytesToAsciiLower(tailBytes);
  if (!tailLower.includes('%%eof')) {
    return false;
  }

  // Reject trailing HTML/script polyglot wrappers
  if (tailLower.includes('<script') || tailLower.includes('</html>')) {
    return false;
  }

  return true;
}

/**
 * Verifies magic bytes in the file header (and PDF EOF trailer) so disguised,
 * polyglot, or malformed files are rejected before invoking PDF or Canvas decoders.
 */
export async function validateFileSignature(file: File): Promise<boolean> {
  try {
    if (file.size === 0) return false;

    const headBuffer = await file.slice(0, 512).arrayBuffer();
    const headBytes = new Uint8Array(headBuffer);
    if (headBytes.length < 4) return false;

    const ext = extractExtension(file.name);
    const mime = file.type.trim().toLowerCase();

    if (ext === '.pdf' || mime === 'application/pdf') {
      if (ext !== '.pdf') return false;
      if (mime && mime !== 'application/pdf') return false;
      const tailStart = Math.max(0, file.size - 4096);
      const tailBuffer = await file.slice(tailStart, file.size).arrayBuffer();
      const tailBytes = new Uint8Array(tailBuffer);
      return isStrictPdfHeaderAndFooter(headBytes, tailBytes);
    }

    if (ext === '.jpg' || ext === '.jpeg') {
      if (mime && mime !== 'image/jpeg') return false;
      if (hasDangerousBinaryOrMarkupHeader(headBytes)) return false;
      return headBytes[0] === 0xff && headBytes[1] === 0xd8 && headBytes[2] === 0xff;
    }

    if (ext === '.png') {
      if (mime && mime !== 'image/png') return false;
      if (hasDangerousBinaryOrMarkupHeader(headBytes)) return false;
      return (
        headBytes.length >= 8 &&
        headBytes[0] === 0x89 &&
        headBytes[1] === 0x50 &&
        headBytes[2] === 0x4e &&
        headBytes[3] === 0x47 &&
        headBytes[4] === 0x0d &&
        headBytes[5] === 0x0a &&
        headBytes[6] === 0x1a &&
        headBytes[7] === 0x0a
      );
    }

    if (ext === '.webp') {
      if (mime && mime !== 'image/webp') return false;
      if (hasDangerousBinaryOrMarkupHeader(headBytes)) return false;
      if (headBytes.length < 12) return false;
      const riff = String.fromCharCode(headBytes[0], headBytes[1], headBytes[2], headBytes[3]);
      const webp = String.fromCharCode(headBytes[8], headBytes[9], headBytes[10], headBytes[11]);
      return riff === 'RIFF' && webp === 'WEBP';
    }

    // Fail closed for unrecognized extensions/MIME types
    return false;
  } catch {
    return false;
  }
}

export function validateIncomingFiles(
  fileList: FileList | File[],
  tool: ToolDefinition,
  existingCount = 0
): FileValidationResult {
  const files = Array.from(fileList);
  const validFiles: QueuedDocument[] = [];
  const errors: FileValidationError[] = [];
  const maxBytes = tool.maxFileSizeMb * 1024 * 1024;
  const remainingSlots = Math.max(0, tool.maxFiles - existingCount);

  for (const file of files) {
    const safeFileName = sanitizeDisplayFileName(file.name, 'ficheiro');

    if (file.size === 0) {
      errors.push({ fileName: safeFileName, reason: 'empty-file' });
      continue;
    }

    const ext = extractExtension(file.name);
    const normalizedMime = file.type.trim().toLowerCase();
    const extMatches = tool.acceptedExtensions.includes(ext);
    const mimeMatches =
      normalizedMime === '' || tool.acceptedMimeTypes.includes(normalizedMime);

    if (!extMatches || !mimeMatches) {
      errors.push({ fileName: safeFileName, reason: 'invalid-type' });
      continue;
    }

    if (file.size > maxBytes) {
      errors.push({ fileName: safeFileName, reason: 'file-too-large' });
      continue;
    }

    if (validFiles.length >= remainingSlots) {
      errors.push({ fileName: safeFileName, reason: 'too-many-files' });
      continue;
    }

    validFiles.push({
      id: createDocumentId(file),
      file,
      name: safeFileName,
      sizeBytes: file.size,
      mimeType: normalizedMime || 'application/octet-stream',
      extension: ext,
      lastModified: file.lastModified,
    });
  }

  return { validFiles, errors };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

export async function readDocumentAsArrayBuffer(file: File): Promise<ArrayBuffer> {
  return file.arrayBuffer();
}

export function revokeObjectUrls(urls: string[]): void {
  urls.forEach((url) => {
    try {
      URL.revokeObjectURL(url);
    } catch {
      // Ignore already revoked URLs
    }
  });
}
