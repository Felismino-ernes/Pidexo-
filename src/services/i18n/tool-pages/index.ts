import type { SupportedLocale } from '../../../types/i18n.types';
import { enToolPages } from './en';
import { esToolPages } from './es';
import { frToolPages } from './fr';
import { ptToolPages } from './pt';
import type { ToolPagesLocaleBundle } from './types';

const TOOL_PAGE_BUNDLES: Record<SupportedLocale, ToolPagesLocaleBundle> = {
  pt: ptToolPages,
  en: enToolPages,
  es: esToolPages,
  fr: frToolPages,
};

export function getToolPagesBundle(locale: SupportedLocale): ToolPagesLocaleBundle {
  return TOOL_PAGE_BUNDLES[locale] ?? TOOL_PAGE_BUNDLES.pt;
}
