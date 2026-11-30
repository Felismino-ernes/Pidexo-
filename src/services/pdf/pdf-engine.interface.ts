export type PdfProgressCallback = (percent: number) => void;

export interface PdfOutputFile {
  blob: Blob;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
}

export interface PdfProcessingResult {
  primaryFile: PdfOutputFile;
  individualFiles?: PdfOutputFile[];
  originalBytes: number;
  outputBytes: number;
  summaryNote?: 'already-optimized' | 'compressed' | 'completed';
  pageCount?: number;
}

export interface PageThumbnail {
  pageNumber: number;
  dataUrl: string;
  width: number;
  height: number;
  initialRotation: number;
}

export interface PdfInspectionInfo {
  pageCount: number;
  isEncrypted: boolean;
}
