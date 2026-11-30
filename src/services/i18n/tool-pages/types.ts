import type { ToolId } from '../../../types/tool.types';

export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface ToolPageEntry {
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  steps: string[];
  benefits: string[];
  limitations: string[];
  editorialTitle: string;
  editorialParagraphs: string[];
  faqs: ToolFaqItem[];
}

export interface ToolPagesLocaleBundle {
  ui: {
    breadcrumbHome: string;
    breadcrumbTools: string;
    stepsTitle: string;
    benefitsTitle: string;
    limitationsTitle: string;
    faqTitle: string;
    relatedTitle: string;
    relatedSubtitle: string;
  };
  tools: Record<ToolId, ToolPageEntry>;
}
