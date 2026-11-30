import { useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeoCollector } from '../contexts/SeoCollectorContext';
import { applySeoMetadata } from '../services/seo/seo.service';
import type { SeoMetadata } from '../types/seo.types';

export function useSeo(metadata: SeoMetadata): void {
  const { locale } = useLanguage();
  const collectSeo = useSeoCollector();

  if (typeof document === 'undefined' && collectSeo) {
    collectSeo({ metadata, locale });
  }

  const alternatesKey = metadata.alternates
    ? metadata.alternates.map((a) => `${a.hreflang}:${a.path}`).join('|')
    : '';
  const structuredDataKey = metadata.structuredData
    ? JSON.stringify(metadata.structuredData)
    : '';

  useEffect(() => {
    applySeoMetadata(metadata, locale);
  }, [
    metadata.title,
    metadata.description,
    metadata.canonicalPath,
    metadata.ogType,
    metadata.imagePath,
    metadata.noIndex,
    alternatesKey,
    structuredDataKey,
    locale,
  ]);
}
