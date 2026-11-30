import { APP_CONFIG } from '../../config/app.config';
import { getPageRoute } from '../../config/routes.config';
import type { EditorialGuide } from '../../types/guide.types';
import type { SupportedLocale } from '../../types/i18n.types';

export interface BreadcrumbSchemaItem {
  label: string;
  path?: string;
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export function buildOrganizationSchema(baseUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: APP_CONFIG.brandName,
    url: `${baseUrl}/`,
    logo: `${baseUrl}${APP_CONFIG.brandAssets.appIcon}`,
    email: APP_CONFIG.contactEmail,
  };
}

export function buildWebSiteSchema(
  baseUrl: string,
  locale: SupportedLocale,
  description: string
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: APP_CONFIG.brandName,
    url: `${baseUrl}${getPageRoute('home', locale)}`,
    inLanguage: locale,
    description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseUrl}${getPageRoute('tools', locale)}?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(
  baseUrl: string,
  items: BreadcrumbSchemaItem[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => {
      const entry: Record<string, unknown> = {
        '@type': 'ListItem',
        position: idx + 1,
        name: item.label,
      };
      if (item.path) {
        entry.item = `${baseUrl}${item.path}`;
      }
      return entry;
    }),
  };
}

export function buildWebApplicationSchema(params: {
  baseUrl: string;
  locale: SupportedLocale;
  name: string;
  description: string;
  path: string;
  featureList: string[];
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: params.name,
    url: `${params.baseUrl}${params.path}`,
    description: params.description,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript and a modern HTML5 browser.',
    inLanguage: params.locale,
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'EUR',
    },
    featureList: params.featureList,
    publisher: {
      '@type': 'Organization',
      name: APP_CONFIG.brandName,
      url: `${params.baseUrl}/`,
    },
  };
}

export function buildFaqSchema(faqs: FaqSchemaItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema(
  baseUrl: string,
  locale: SupportedLocale,
  guide: EditorialGuide,
  articlePath: string
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.seoDescription,
    inLanguage: locale,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    image: `${baseUrl}${APP_CONFIG.brandAssets.logoColor}`,
    author: {
      '@type': 'Organization',
      name: APP_CONFIG.brandName,
      url: `${baseUrl}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: APP_CONFIG.brandName,
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}${APP_CONFIG.brandAssets.appIcon}`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}${articlePath}`,
    },
  };
}
