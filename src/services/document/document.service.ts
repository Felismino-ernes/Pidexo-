import type {
  FileValidationError,
  FileValidationResult,
  QueuedDocument,
} from '../../types/document.types';
import type { ToolDefinition } from '../../types/tool.types';

function extractExtension(fileName: string): string {
  const dotIndex = fileName.lastIndexOf('.');
  if (dotIndex === -1) return '';
  return fileName.slice(dotIndex).toLowerCase();
}

function createDocumentId(file: File): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2, 8)}`;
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
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '_')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 100);

  return cleaned || fallback;
}

/**
 * Verifies magic bytes in the file header so disguised non-PDF/non-image files
 * are rejected before invoking PDF or Canvas decoders.
 */
export async function validateFileSignature(file: File): Promise<boolean> {
  try {
    const headerBuffer = await file.slice(0, 16).arrayBuffer();
    const bytes = new Uint8Array(headerBuffer);
    if (bytes.length < 4) return false;

    const ext = extractExtension(file.name);
    const mime = file.type.toLowerCase();

    const expectsPdf = mime === 'application/pdf' || ext === '.pdf';
    if (expectsPdf) {
      // Allow optional leading whitespace/BOM before %PDF-
      const headerText = String.fromCharCode(...bytes);
      return headerText.includes('%PDF-');
    }

    const expectsJpeg = mime === 'image/jpeg' || ext === '.jpg' || ext === '.jpeg';
    if (expectsJpeg) {
      return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    }

    const expectsPng = mime === 'image/png' || ext === '.png';
    if (expectsPng) {
      return (
        bytes[0] === 0x89 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x4e &&
        bytes[3] === 0x47 &&
        bytes[4] === 0x0d &&
        bytes[5] === 0x0a &&
        bytes[6] === 0x1a &&
        bytes[7] === 0x0a
      );
    }

    const expectsWebp = mime === 'image/webp' || ext === '.webp';
    if (expectsWebp) {
      if (bytes.length < 12) return false;
      const riff = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
      const webp = String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]);
      return riff === 'RIFF' && webp === 'WEBP';
    }

    return true;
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
    if (file.size === 0) {
      errors.push({ fileName: file.name, reason: 'empty-file' });
      continue;
    }

    const ext = extractExtension(file.name);
    const mimeMatches = tool.acceptedMimeTypes.includes(file.type);
    const extMatches = tool.acceptedExtensions.includes(ext);

    if (!mimeMatches && !extMatches) {
      errors.push({ fileName: file.name, reason: 'invalid-type' });
      continue;
    }

    if (file.size > maxBytes) {
      errors.push({ fileName: file.name, reason: 'file-too-large' });
      continue;
    }

    if (validFiles.length >= remainingSlots) {
      errors.push({ fileName: file.name, reason: 'too-many-files' });
      continue;
    }

    validFiles.push({
      id: createDocumentId(file),
      file,
      name: file.name,
      sizeBytes: file.size,
      mimeType: file.type || 'application/octet-stream',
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
