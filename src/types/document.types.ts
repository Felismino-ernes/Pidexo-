export interface QueuedDocument {
  id: string;
  file: File;
  name: string;
  sizeBytes: number;
  mimeType: string;
  extension: string;
  lastModified: number;
}

export interface FileValidationError {
  fileName: string;
  reason: 'invalid-type' | 'file-too-large' | 'too-many-files' | 'empty-file';
}

export interface FileValidationResult {
  validFiles: QueuedDocument[];
  errors: FileValidationError[];
}

export type ProcessingStatus = 'idle' | 'validating' | 'ready' | 'processing' | 'completed' | 'error';
