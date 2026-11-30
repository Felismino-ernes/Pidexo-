import type { EditorialGuide, GuideId, GuidesLocaleBundle } from '../../types/guide.types';
import type { SupportedLocale } from '../../types/i18n.types';
import { enGuides } from './en';
import { esGuides } from './es';
import { frGuides } from './fr';
import { ptGuides } from './pt';

const GUIDE_BUNDLES: Record<SupportedLocale, GuidesLocaleBundle> = {
  pt: ptGuides,
  en: enGuides,
  es: esGuides,
  fr: frGuides,
};

export const GUIDE_IDS: GuideId[] = [
  'how-to-compress-pdf',
  'how-to-merge-two-pdfs',
  'how-to-split-pdf',
  'how-to-convert-image-to-pdf',
  'how-to-organize-pdf-pages',
  'reduce-pdf-size-without-losing-quality',
  'choose-right-document-format',
];

export function getGuidesBundle(locale: SupportedLocale): GuidesLocaleBundle {
  return GUIDE_BUNDLES[locale] ?? GUIDE_BUNDLES.pt;
}

export function getGuidesList(locale: SupportedLocale): EditorialGuide[] {
  const bundle = getGuidesBundle(locale);
  return GUIDE_IDS.map((id) => bundle[id]);
}

export function resolveGuideBySlug(
  locale: SupportedLocale,
  slug: string
): { guide: EditorialGuide; isExactLocaleSlug: boolean } | undefined {
  const exactBundle = getGuidesBundle(locale);
  for (const id of GUIDE_IDS) {
    if (exactBundle[id].slug === slug) {
      return { guide: exactBundle[id], isExactLocaleSlug: true };
    }
  }

  for (const loc of Object.keys(GUIDE_BUNDLES) as SupportedLocale[]) {
    const bundle = GUIDE_BUNDLES[loc];
    for (const id of GUIDE_IDS) {
      if (bundle[id].slug === slug || id === slug) {
        return { guide: exactBundle[id], isExactLocaleSlug: false };
      }
    }
  }

  return undefined;
}
