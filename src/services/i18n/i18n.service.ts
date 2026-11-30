import { APP_CONFIG } from '../../config/app.config';
import type { SupportedLocale, TranslationDictionary } from '../../types/i18n.types';
import { enTranslations } from './translations/en';
import { esTranslations } from './translations/es';
import { frTranslations } from './translations/fr';
import { ptTranslations } from './translations/pt';

const STORAGE_KEY = 'pidexo_locale';

const DICTIONARIES: Record<SupportedLocale, TranslationDictionary> = {
  pt: ptTranslations,
  en: enTranslations,
  es: esTranslations,
  fr: frTranslations,
};

export function isSupportedLocale(value: string): value is SupportedLocale {
  return value === 'pt' || value === 'en' || value === 'es' || value === 'fr';
}

export function detectInitialLocale(): SupportedLocale {
  if (typeof window === 'undefined') {
    return APP_CONFIG.defaultLocale;
  }

  const firstSegment = window.location.pathname.split('/').filter(Boolean)[0]?.toLowerCase();
  if (firstSegment && isSupportedLocale(firstSegment)) {
    return firstSegment;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && isSupportedLocale(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }

  const browserLang = window.navigator.language?.slice(0, 2).toLowerCase();
  if (browserLang && isSupportedLocale(browserLang)) {
    return browserLang;
  }

  return APP_CONFIG.defaultLocale;
}

export function persistLocale(locale: SupportedLocale): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Ignore storage errors
  }
}

export function getTranslations(locale: SupportedLocale): TranslationDictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES[APP_CONFIG.defaultLocale];
}
