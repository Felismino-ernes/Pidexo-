import type { ToolId } from './tool.types';

export type GuideId =
  | 'how-to-compress-pdf'
  | 'how-to-merge-two-pdfs'
  | 'how-to-split-pdf'
  | 'how-to-convert-image-to-pdf'
  | 'how-to-organize-pdf-pages'
  | 'reduce-pdf-size-without-losing-quality'
  | 'choose-right-document-format';

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface EditorialGuide {
  id: GuideId;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  title: string;
  excerpt: string;
  readingTimeMinutes: number;
  publishedAt: string;
  updatedAt: string;
  relatedToolIds: ToolId[];
  sections: GuideSection[];
  keyTakeaway: string;
}

export type GuidesLocaleBundle = Record<GuideId, EditorialGuide>;
