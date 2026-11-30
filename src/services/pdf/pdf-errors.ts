export type PdfErrorCode =
  | 'ENCRYPTED_PDF'
  | 'CORRUPTED_PDF'
  | 'EMPTY_SELECTION'
  | 'INVALID_RANGE'
  | 'ALL_PAGES_REMOVED'
  | 'IMAGE_DECODE_ERROR'
  | 'UNSUPPORTED_OPERATION'
  | 'UNKNOWN_ERROR';

export class PdfProcessingError extends Error {
  public readonly code: PdfErrorCode;
  public readonly fileName?: string;

  constructor(code: PdfErrorCode, message: string, fileName?: string) {
    super(message);
    this.name = 'PdfProcessingError';
    this.code = code;
    this.fileName = fileName;
  }
}

export function classifyPdfError(error: unknown, fileName?: string): PdfProcessingError {
  if (error instanceof PdfProcessingError) {
    return error;
  }

  const msg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();

  if (
    msg.includes('encrypted') ||
    msg.includes('password') ||
    msg.includes('need a password')
  ) {
    return new PdfProcessingError(
      'ENCRYPTED_PDF',
      'Password-protected PDFs cannot be processed automatically without unlocking.',
      fileName
    );
  }

  if (
    msg.includes('invalid pdf') ||
    msg.includes('failed to parse') ||
    msg.includes('no pdf header') ||
    msg.includes('corrupt') ||
    msg.includes('xref') ||
    msg.includes('unexpected end') ||
    msg.includes('formaterror')
  ) {
    return new PdfProcessingError(
      'CORRUPTED_PDF',
      'The PDF file appears to be corrupted or invalid.',
      fileName
    );
  }

  return new PdfProcessingError(
    'UNKNOWN_ERROR',
    error instanceof Error ? error.message : 'Unexpected error while processing PDF.',
    fileName
  );
}
