import { getGuidesBundle, resolveGuideBySlug } from '../data/guides';
import type { GuideId } from '../types/guide.types';
import type { SupportedLocale } from '../types/i18n.types';
import type { ToolId } from '../types/tool.types';

export const SUPPORTED_LOCALES: SupportedLocale[] = ['pt', 'en', 'es', 'fr'];

export type PageKey = 'home' | 'tools' | 'guides' | 'about' | 'help' | 'privacy' | 'terms';
export type StaticSlugPageKey = Exclude<PageKey, 'home'>;

export interface HreflangAlternateLink {
  hreflang: string;
  path: string;
}

export const ROUTES = {
  HOME: '/',
  LOCALIZED_HOME: '/:locale',
  LOCALIZED_SEGMENT: '/:locale/:slug',
  LOCALIZED_GUIDE_ARTICLE: '/:locale/:sectionSlug/:articleSlug',
  TOOLS: '/tools',
  GUIDES: '/guides',
  TOOL_DETAIL_LEGACY: '/tool/:toolId',
  LOCALIZED_TOOL: '/:locale/:toolSlug',
  ABOUT: '/about',
  HELP: '/help',
  PRIVACY: '/privacy',
  TERMS: '/terms',
} as const;

export const LOCALIZED_PAGE_SLUGS: Record<StaticSlugPageKey, Record<SupportedLocale, string>> = {
  tools: {
    pt: 'ferramentas',
    en: 'tools',
    es: 'herramientas',
    fr: 'outils',
  },
  guides: {
    pt: 'guias',
    en: 'guides',
    es: 'guias',
    fr: 'guides',
  },
  about: {
    pt: 'sobre',
    en: 'about',
    es: 'acerca',
    fr: 'a-propos',
  },
  help: {
    pt: 'ajuda',
    en: 'help',
    es: 'ayuda',
    fr: 'aide',
  },
  privacy: {
    pt: 'privacidade',
    en: 'privacy',
    es: 'privacidad',
    fr: 'confidentialite',
  },
  terms: {
    pt: 'termos',
    en: 'terms',
    es: 'terminos',
    fr: 'conditions',
  },
};

export const LOCALIZED_TOOL_SLUGS: Record<ToolId, Record<SupportedLocale, string>> = {
  'compress-pdf': {
    pt: 'comprimir-pdf',
    en: 'compress-pdf',
    es: 'comprimir-pdf',
    fr: 'compresser-pdf',
  },
  'merge-pdf': {
    pt: 'juntar-pdf',
    en: 'merge-pdf',
    es: 'unir-pdf',
    fr: 'fusionner-pdf',
  },
  'split-pdf': {
    pt: 'dividir-pdf',
    en: 'split-pdf',
    es: 'dividir-pdf',
    fr: 'diviser-pdf',
  },
  'pdf-to-word': {
    pt: 'pdf-para-word',
    en: 'pdf-to-word',
    es: 'pdf-a-word',
    fr: 'pdf-en-word',
  },
  'word-to-pdf': {
    pt: 'word-para-pdf',
    en: 'word-to-pdf',
    es: 'word-a-pdf',
    fr: 'word-en-pdf',
  },
  'jpg-to-pdf': {
    pt: 'jpg-para-pdf',
    en: 'jpg-to-pdf',
    es: 'jpg-a-pdf',
    fr: 'jpg-en-pdf',
  },
  'pdf-to-jpg': {
    pt: 'pdf-para-jpg',
    en: 'pdf-to-jpg',
    es: 'pdf-a-jpg',
    fr: 'pdf-en-jpg',
  },
  'rotate-pdf': {
    pt: 'rodar-pdf',
    en: 'rotate-pdf',
    es: 'rotar-pdf',
    fr: 'pivoter-pdf',
  },
  'organize-pdf': {
    pt: 'organizar-pdf',
    en: 'organize-pdf',
    es: 'organizar-pdf',
    fr: 'organiser-pdf',
  },
  'remove-pages': {
    pt: 'remover-paginas',
    en: 'remove-pages',
    es: 'eliminar-paginas',
    fr: 'supprimer-pages',
  },
};

export function getPageRoute(page: PageKey, locale: SupportedLocale = 'pt'): string {
  if (page === 'home') {
    return `/${locale}/`;
  }
  const slug = LOCALIZED_PAGE_SLUGS[page][locale];
  return `/${locale}/${slug}`;
}

export function getToolRoute(toolId: ToolId, locale: SupportedLocale = 'pt'): string {
  const slug = LOCALIZED_TOOL_SLUGS[toolId]?.[locale] ?? toolId;
  return `/${locale}/${slug}`;
}

export function getGuideRoute(guideId: GuideId, locale: SupportedLocale = 'pt'): string {
  const sectionSlug = LOCALIZED_PAGE_SLUGS.guides[locale];
  const guideSlug = getGuidesBundle(locale)[guideId].slug;
  return `/${locale}/${sectionSlug}/${guideSlug}`;
}

export function getPageAlternates(page: PageKey): HreflangAlternateLink[] {
  return [
    ...SUPPORTED_LOCALES.map((loc) => ({
      hreflang: loc,
      path: getPageRoute(page, loc),
    })),
    {
      hreflang: 'x-default',
      path: getPageRoute(page, 'pt'),
    },
  ];
}

export function getToolAlternates(toolId: ToolId): HreflangAlternateLink[] {
  return [
    ...SUPPORTED_LOCALES.map((loc) => ({
      hreflang: loc,
      path: getToolRoute(toolId, loc),
    })),
    {
      hreflang: 'x-default',
      path: getToolRoute(toolId, 'pt'),
    },
  ];
}

export function getGuideAlternates(guideId: GuideId): HreflangAlternateLink[] {
  return [
    ...SUPPORTED_LOCALES.map((loc) => ({
      hreflang: loc,
      path: getGuideRoute(guideId, loc),
    })),
    {
      hreflang: 'x-default',
      path: getGuideRoute(guideId, 'pt'),
    },
  ];
}

export function resolvePageKeyByExactSlug(
  locale: SupportedLocale,
  slug: string
): StaticSlugPageKey | undefined {
  const entries = Object.entries(LOCALIZED_PAGE_SLUGS) as Array<
    [StaticSlugPageKey, Record<SupportedLocale, string>]
  >;
  for (const [pageKey, slugs] of entries) {
    if (slugs[locale] === slug) {
      return pageKey;
    }
  }
  return undefined;
}

export function resolvePageKeyByAnyLocaleSlug(slug: string): StaticSlugPageKey | undefined {
  const entries = Object.entries(LOCALIZED_PAGE_SLUGS) as Array<
    [StaticSlugPageKey, Record<SupportedLocale, string>]
  >;
  for (const [pageKey, slugs] of entries) {
    if (Object.values(slugs).includes(slug)) {
      return pageKey;
    }
  }
  return undefined;
}

export function resolveToolIdByExactSlug(
  locale: SupportedLocale,
  slug: string
): ToolId | undefined {
  const entries = Object.entries(LOCALIZED_TOOL_SLUGS) as Array<
    [ToolId, Record<SupportedLocale, string>]
  >;
  for (const [toolId, slugs] of entries) {
    if (slugs[locale] === slug) {
      return toolId;
    }
  }
  return undefined;
}

export function resolveToolIdByLocalizedSlug(
  locale: SupportedLocale,
  slug: string
): ToolId | undefined {
  const exact = resolveToolIdByExactSlug(locale, slug);
  if (exact) return exact;

  const entries = Object.entries(LOCALIZED_TOOL_SLUGS) as Array<
    [ToolId, Record<SupportedLocale, string>]
  >;
  for (const [toolId, slugs] of entries) {
    if (toolId === slug || Object.values(slugs).includes(slug)) {
      return toolId;
    }
  }
  return undefined;
}

function isLocaleCode(value: string): value is SupportedLocale {
  return SUPPORTED_LOCALES.includes(value as SupportedLocale);
}

export function getEquivalentPathForLocale(
  pathname: string,
  nextLocale: SupportedLocale
): string {
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) {
    return getPageRoute('home', nextLocale);
  }

  if (segments.length === 1) {
    const first = segments[0];
    if (isLocaleCode(first)) {
      return getPageRoute('home', nextLocale);
    }
    const pageKey = resolvePageKeyByAnyLocaleSlug(first);
    if (pageKey) {
      return getPageRoute(pageKey, nextLocale);
    }
    return getPageRoute('home', nextLocale);
  }

  if (segments.length === 2) {
    const [first, second] = segments;
    if (isLocaleCode(first)) {
      const pageKey = resolvePageKeyByAnyLocaleSlug(second);
      if (pageKey) {
        return getPageRoute(pageKey, nextLocale);
      }
      const toolId = resolveToolIdByLocalizedSlug(first, second);
      if (toolId) {
        return getToolRoute(toolId, nextLocale);
      }
    } else if (first === 'tool') {
      const toolId = resolveToolIdByLocalizedSlug(nextLocale, second);
      if (toolId) {
        return getToolRoute(toolId, nextLocale);
      }
    }
  }

  if (segments.length === 3) {
    const [first, second, third] = segments;
    if (isLocaleCode(first) && resolvePageKeyByAnyLocaleSlug(second) === 'guides') {
      const resolved = resolveGuideBySlug(first, third);
      if (resolved) {
        return getGuideRoute(resolved.guide.id, nextLocale);
      }
      return getPageRoute('guides', nextLocale);
    }
  }

  return getPageRoute('home', nextLocale);
}
