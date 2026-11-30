import fs from 'fs';
import path from 'path';
import { APP_CONFIG } from '../src/config/app.config';
import {
  SUPPORTED_LOCALES,
  getGuideRoute,
  getPageRoute,
  getToolRoute,
  type PageKey,
} from '../src/config/routes.config';
import { PDF_TOOLS } from '../src/config/tools.config';
import { GUIDE_IDS } from '../src/data/guides';
import { renderRoute } from '../src/entry-server';
import type { SupportedLocale } from '../src/types/i18n.types';
import type { SeoMetadata } from '../src/types/seo.types';

const BASE_URL = (process.env.SITE_URL || process.env.APP_URL || 'https://pidexo.com').replace(
  /\/+$/,
  ''
);

const OG_LOCALE_MAP: Record<SupportedLocale, string> = {
  pt: 'pt_PT',
  en: 'en_US',
  es: 'es_ES',
  fr: 'fr_FR',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function stripDefaultSeoTags(html: string): string {
  return html
    .replace(/<html\s+lang="[^"]*">/, '<html lang="__LOCALE__">')
    .replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]*"[\s\S]*?\/>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^"]*"[\s\S]*?\/>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[\s\S]*?\/>\s*/gi, '')
    .replace(/<link\s+rel="alternate"[\s\S]*?\/>\s*/gi, '')
    .replace(/<script\s+type="application\/ld\+json"[\s\S]*?<\/script>\s*/gi, '');
}

function buildHeadTags(seo: SeoMetadata, locale: SupportedLocale): string {
  const imagePath = seo.imagePath ?? APP_CONFIG.brandAssets.logoColor;
  const imageUrl = imagePath.startsWith('http') ? imagePath : `${BASE_URL}${imagePath}`;
  const canonicalUrl = seo.canonicalPath ? `${BASE_URL}${seo.canonicalPath}` : '';

  const tags: string[] = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
  ];

  if (seo.noIndex) {
    tags.push('<meta name="robots" content="noindex, nofollow" />');
  }

  if (canonicalUrl) {
    tags.push(`<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);
  }

  if (seo.alternates) {
    for (const alt of seo.alternates) {
      tags.push(
        `<link rel="alternate" hreflang="${escapeHtml(alt.hreflang)}" href="${escapeHtml(
          `${BASE_URL}${alt.path}`
        )}" data-pidexo-hreflang="true" />`
      );
    }
  }

  tags.push(`<meta property="og:type" content="${seo.ogType ?? 'website'}" />`);
  tags.push(`<meta property="og:site_name" content="${APP_CONFIG.brandName}" />`);
  tags.push(`<meta property="og:locale" content="${OG_LOCALE_MAP[locale]}" />`);

  for (const altLoc of SUPPORTED_LOCALES) {
    if (altLoc !== locale) {
      tags.push(
        `<meta property="og:locale:alternate" content="${OG_LOCALE_MAP[altLoc]}" data-pidexo-og-locale="true" />`
      );
    }
  }

  tags.push(`<meta property="og:title" content="${escapeHtml(seo.title)}" />`);
  tags.push(`<meta property="og:description" content="${escapeHtml(seo.description)}" />`);
  tags.push(`<meta property="og:image" content="${escapeHtml(imageUrl)}" />`);
  if (canonicalUrl) {
    tags.push(`<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`);
  }

  tags.push('<meta name="twitter:card" content="summary_large_image" />');
  tags.push(`<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`);
  tags.push(`<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`);
  tags.push(`<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`);

  if (seo.structuredData) {
    for (const schema of seo.structuredData) {
      const safeJson = JSON.stringify(schema).replace(/</g, '\\u003c');
      tags.push(
        `<script type="application/ld+json" data-pidexo-jsonld="true">${safeJson}</script>`
      );
    }
  }

  return tags.map((line) => `    ${line}`).join('\n');
}

function collectAllRoutes(): Array<{ routePath: string; outputFile: string }> {
  const entries: Array<{ routePath: string; outputFile: string }> = [
    { routePath: '/', outputFile: 'index.html' },
    { routePath: '/404', outputFile: '404.html' },
  ];

  const pages: PageKey[] = ['home', 'tools', 'guides', 'about', 'help', 'privacy', 'terms'];
  for (const page of pages) {
    for (const locale of SUPPORTED_LOCALES) {
      const routePath = getPageRoute(page, locale);
      const trimmed = routePath.replace(/^\/+|\/+$/g, '');
      entries.push({
        routePath,
        outputFile: path.join(trimmed, 'index.html'),
      });
    }
  }

  for (const tool of PDF_TOOLS) {
    for (const locale of SUPPORTED_LOCALES) {
      const routePath = getToolRoute(tool.id, locale);
      const trimmed = routePath.replace(/^\/+|\/+$/g, '');
      entries.push({
        routePath,
        outputFile: path.join(trimmed, 'index.html'),
      });
    }
  }

  for (const guideId of GUIDE_IDS) {
    for (const locale of SUPPORTED_LOCALES) {
      const routePath = getGuideRoute(guideId, locale);
      const trimmed = routePath.replace(/^\/+|\/+$/g, '');
      entries.push({
        routePath,
        outputFile: path.join(trimmed, 'index.html'),
      });
    }
  }

  return entries;
}

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.resolve(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  throw new Error('dist/index.html not found. Run `vite build` before prerendering.');
}

const rawTemplate = fs.readFileSync(templatePath, 'utf-8');
const cleanTemplate = stripDefaultSeoTags(rawTemplate);
const targets = collectAllRoutes();

for (const target of targets) {
  const { html: appHtml, seo } = renderRoute(target.routePath);
  const locale = seo?.locale ?? 'pt';
  const headTags = seo ? buildHeadTags(seo.metadata, locale) : '';

  const pageHtml = cleanTemplate
    .replace('<html lang="__LOCALE__">', `<html lang="${locale}">`)
    .replace('</head>', `${headTags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  const destination = path.resolve(distDir, target.outputFile);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, pageHtml, 'utf-8');
}

// Copy updated sitemap.xml and robots.txt into dist/ so build output is always complete
for (const asset of ['sitemap.xml', 'robots.txt']) {
  const src = path.resolve(process.cwd(), 'public', asset);
  const dst = path.resolve(distDir, asset);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
  }
}

console.log(`Pre-rendered ${targets.length} static HTML pages into ${distDir}.`);
