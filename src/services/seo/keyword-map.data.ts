import type { GuideId } from '../../types/guide.types';
import type { SupportedLocale } from '../../types/i18n.types';
import type { ToolId } from '../../types/tool.types';

export type SearchIntent = 'transactional' | 'informational';

export interface KeywordMappingEntry {
  locale: SupportedLocale;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intent: SearchIntent;
  targetType: 'tool' | 'guide';
  targetId: ToolId | GuideId;
  /**
   * Placeholders for future Google Search Console & Keyword Planner validation.
   * Volumes and difficulty are intentionally unassigned until verified empirically.
   */
  researchStatus: {
    monthlyVolume: number | null;
    difficultyScore: number | null;
    verifiedSource: 'pending_research';
  };
}

const pending = () => ({
  monthlyVolume: null,
  difficultyScore: null,
  verifiedSource: 'pending_research' as const,
});

export const KEYWORD_MAP: KeywordMappingEntry[] = [
  // PORTUGUESE (PT)
  {
    locale: 'pt',
    primaryKeyword: 'comprimir PDF online',
    secondaryKeywords: ['reduzir tamanho PDF', 'comprimir ficheiro PDF grátis'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'compress-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'pt',
    primaryKeyword: 'juntar PDF online',
    secondaryKeywords: ['unir vários PDFs num só', 'combinar ficheiros PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'merge-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'pt',
    primaryKeyword: 'dividir PDF',
    secondaryKeywords: ['separar páginas PDF', 'extrair páginas de PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'split-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'pt',
    primaryKeyword: 'converter PDF para Word',
    secondaryKeywords: ['PDF para DOCX', 'passar PDF para documento editável'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'pdf-to-word',
    researchStatus: pending(),
  },
  {
    locale: 'pt',
    primaryKeyword: 'converter Word para PDF',
    secondaryKeywords: ['DOCX para PDF', 'guardar Word em PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'word-to-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'pt',
    primaryKeyword: 'transformar JPG em PDF',
    secondaryKeywords: ['imagem para PDF', 'converter fotos em PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'jpg-to-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'pt',
    primaryKeyword: 'converter PDF para imagem',
    secondaryKeywords: ['PDF para JPG', 'extrair imagens de PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'pdf-to-jpg',
    researchStatus: pending(),
  },
  {
    locale: 'pt',
    primaryKeyword: 'organizar páginas PDF',
    secondaryKeywords: ['reordenar páginas PDF', 'apagar páginas de PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'organize-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'pt',
    primaryKeyword: 'rodar páginas PDF',
    secondaryKeywords: ['girar PDF 90 graus', 'corrigir orientação PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'rotate-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'pt',
    primaryKeyword: 'como comprimir um PDF',
    secondaryKeywords: ['como reduzir tamanho de um PDF sem perder qualidade'],
    intent: 'informational',
    targetType: 'guide',
    targetId: 'how-to-compress-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'pt',
    primaryKeyword: 'como juntar dois PDFs',
    secondaryKeywords: ['unir dois ficheiros PDF no telemóvel'],
    intent: 'informational',
    targetType: 'guide',
    targetId: 'how-to-merge-two-pdfs',
    researchStatus: pending(),
  },

  // ENGLISH (EN)
  {
    locale: 'en',
    primaryKeyword: 'compress PDF online',
    secondaryKeywords: ['reduce PDF file size free', 'shrink PDF in browser'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'compress-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'en',
    primaryKeyword: 'merge PDF files',
    secondaryKeywords: ['combine PDF online free', 'join PDF documents'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'merge-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'en',
    primaryKeyword: 'split PDF online',
    secondaryKeywords: ['extract PDF pages', 'separate PDF into pages'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'split-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'en',
    primaryKeyword: 'PDF to Word converter',
    secondaryKeywords: ['convert PDF to DOCX', 'editable Word from PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'pdf-to-word',
    researchStatus: pending(),
  },
  {
    locale: 'en',
    primaryKeyword: 'Word to PDF converter',
    secondaryKeywords: ['convert DOCX to PDF', 'DOC to PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'word-to-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'en',
    primaryKeyword: 'JPG to PDF',
    secondaryKeywords: ['convert images to PDF', 'photos to PDF on Android'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'jpg-to-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'en',
    primaryKeyword: 'PDF to JPG',
    secondaryKeywords: ['convert PDF pages to images', 'export PDF as JPG'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'pdf-to-jpg',
    researchStatus: pending(),
  },
  {
    locale: 'en',
    primaryKeyword: 'organize PDF pages',
    secondaryKeywords: ['reorder PDF pages', 'delete pages from PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'organize-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'en',
    primaryKeyword: 'how to compress a PDF',
    secondaryKeywords: ['reduce PDF size without losing quality'],
    intent: 'informational',
    targetType: 'guide',
    targetId: 'how-to-compress-pdf',
    researchStatus: pending(),
  },

  // SPANISH (ES)
  {
    locale: 'es',
    primaryKeyword: 'comprimir PDF online',
    secondaryKeywords: ['reducir peso PDF gratis', 'bajar tamaño PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'compress-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'es',
    primaryKeyword: 'unir PDF',
    secondaryKeywords: ['juntar archivos PDF online', 'combinar PDFs gratis'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'merge-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'es',
    primaryKeyword: 'dividir PDF',
    secondaryKeywords: ['separar páginas PDF', 'extraer páginas de un PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'split-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'es',
    primaryKeyword: 'convertir PDF a Word',
    secondaryKeywords: ['pasar PDF a DOCX', 'PDF a documento editable'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'pdf-to-word',
    researchStatus: pending(),
  },
  {
    locale: 'es',
    primaryKeyword: 'convertir Word a PDF',
    secondaryKeywords: ['DOCX a PDF', 'guardar Word como PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'word-to-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'es',
    primaryKeyword: 'JPG a PDF',
    secondaryKeywords: ['convertir imagen a PDF', 'fotos a PDF gratis'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'jpg-to-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'es',
    primaryKeyword: 'PDF a JPG',
    secondaryKeywords: ['convertir PDF a imagen', 'extraer páginas PDF en JPG'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'pdf-to-jpg',
    researchStatus: pending(),
  },

  // FRENCH (FR)
  {
    locale: 'fr',
    primaryKeyword: 'compresser PDF en ligne',
    secondaryKeywords: ['réduire taille PDF gratuitement', 'alléger un PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'compress-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'fr',
    primaryKeyword: 'fusionner PDF',
    secondaryKeywords: ['assembler plusieurs PDF en un', 'combiner des fichiers PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'merge-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'fr',
    primaryKeyword: 'diviser PDF',
    secondaryKeywords: ['séparer pages PDF', 'extraire des pages PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'split-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'fr',
    primaryKeyword: 'convertir PDF en Word',
    secondaryKeywords: ['PDF vers DOCX', 'transformer PDF en Word'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'pdf-to-word',
    researchStatus: pending(),
  },
  {
    locale: 'fr',
    primaryKeyword: 'convertir Word en PDF',
    secondaryKeywords: ['DOCX en PDF', 'enregistrer Word en PDF'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'word-to-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'fr',
    primaryKeyword: 'JPG en PDF',
    secondaryKeywords: ['convertir image en PDF', 'photos en PDF en ligne'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'jpg-to-pdf',
    researchStatus: pending(),
  },
  {
    locale: 'fr',
    primaryKeyword: 'PDF en JPG',
    secondaryKeywords: ['convertir PDF en image', 'exporter pages PDF en JPG'],
    intent: 'transactional',
    targetType: 'tool',
    targetId: 'pdf-to-jpg',
    researchStatus: pending(),
  },
];
