import { APP_CONFIG } from '../../config/app.config';
import type { SupportedLocale } from '../../types/i18n.types';
import type { HreflangAlternate, SeoMetadata } from '../../types/seo.types';

export type { HreflangAlternate, SeoMetadata as ExtendedSeoMetadata };

const OG_LOCALE_MAP: Record<SupportedLocale, string> = {
  pt: 'pt_PT',
  en: 'en_US',
  es: 'es_ES',
  fr: 'fr_FR',
};

function setMetaTag(
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  content: string
): void {
  if (typeof document === 'undefined') return;
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setCanonicalLink(url: string): void {
  if (typeof document === 'undefined') return;
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setAlternateLinks(origin: string, alternates?: HreflangAlternate[]): void {
  if (typeof document === 'undefined') return;

  document
    .querySelectorAll('link[rel="alternate"][data-pidexo-hreflang="true"]')
    .forEach((node) => node.remove());

  if (!alternates || alternates.length === 0) return;

  for (const alt of alternates) {
    const link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', alt.hreflang);
    link.setAttribute('href', `${origin}${alt.path}`);
    link.setAttribute('data-pidexo-hreflang', 'true');
    document.head.appendChild(link);
  }
}

function setOgLocaleTags(locale: SupportedLocale): void {
  if (typeof document === 'undefined') return;

  setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', OG_LOCALE_MAP[locale]);

  document
    .querySelectorAll('meta[property="og:locale:alternate"][data-pidexo-og-locale="true"]')
    .forEach((node) => node.remove());

  (Object.keys(OG_LOCALE_MAP) as SupportedLocale[])
    .filter((loc) => loc !== locale)
    .forEach((altLocale) => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:locale:alternate');
      meta.setAttribute('content', OG_LOCALE_MAP[altLocale]);
      meta.setAttribute('data-pidexo-og-locale', 'true');
      document.head.appendChild(meta);
    });
}

function setJsonLdScripts(schemas?: Array<Record<string, unknown>>): void {
  if (typeof document === 'undefined') return;

  document
    .querySelectorAll('script[type="application/ld+json"]')
    .forEach((node) => node.remove());

  if (!schemas || schemas.length === 0) return;

  for (const schema of schemas) {
    const script = document.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('data-pidexo-jsonld', 'true');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }
}

export function getOrigin(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  if (typeof process !== 'undefined' && process.env) {
    const envUrl = process.env.SITE_URL || process.env.APP_URL;
    if (envUrl && envUrl.startsWith('http')) {
      return envUrl.replace(/\/+$/, '');
    }
  }
  return 'https://pidexo.com';
}

export function applySeoMetadata(
  metadata: SeoMetadata,
  locale: SupportedLocale
): void {
  if (typeof document === 'undefined') return;

  const origin = getOrigin();
  const imagePath = metadata.imagePath ?? APP_CONFIG.brandAssets.logoColor;
  const imageUrl = imagePath.startsWith('http') ? imagePath : `${origin}${imagePath}`;

  document.documentElement.lang = locale;
  document.title = metadata.title;

  setMetaTag('meta[name="description"]', 'name', 'description', metadata.description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', metadata.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', metadata.description);
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', metadata.ogType ?? 'website');
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', imageUrl);
  setOgLocaleTags(locale);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', metadata.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', metadata.description);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);

  const canonicalUrl =
    typeof window !== 'undefined'
      ? `${origin}${metadata.canonicalPath ?? window.location.pathname}`
      : '';

  if (canonicalUrl) {
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setCanonicalLink(canonicalUrl);
  }

  setAlternateLinks(origin, metadata.alternates);
  setJsonLdScripts(metadata.structuredData);

  if (metadata.noIndex) {
    setMetaTag('meta[name="robots"]', 'name', 'robots', 'noindex, nofollow');
  } else {
    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (robotsMeta) {
      robotsMeta.remove();
    }
  }
}
