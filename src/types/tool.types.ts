export type ToolId =
  | 'compress-pdf'
  | 'merge-pdf'
  | 'split-pdf'
  | 'pdf-to-word'
  | 'word-to-pdf'
  | 'jpg-to-pdf'
  | 'pdf-to-jpg'
  | 'rotate-pdf'
  | 'organize-pdf'
  | 'remove-pages';

export type ToolCategory = 'optimize' | 'convert' | 'organize';

export type ProcessingExecutionMode = 'client-local' | 'server-required';

export interface ToolDefinition {
  id: ToolId;
  slug: string;
  category: ToolCategory;
  popular: boolean;
  quickAccess: boolean;
  acceptedMimeTypes: string[];
  acceptedExtensions: string[];
  multipleFiles: boolean;
  minFiles: number;
  maxFiles: number;
  maxFileSizeMb: number;
  executionMode: ProcessingExecutionMode;
  accentColor: string;
  accentBg: string;
  isImplemented: boolean;
  relatedToolIds: ToolId[];
}
