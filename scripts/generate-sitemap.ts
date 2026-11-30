import fs from 'fs';
import path from 'path';
import {
  SUPPORTED_LOCALES,
  getGuideAlternates,
  getGuideRoute,
  getPageAlternates,
  getPageRoute,
  getToolAlternates,
  getToolRoute,
  type PageKey,
} from '../src/config/routes.config';
import { PDF_TOOLS } from '../src/config/tools.config';
import { GUIDE_IDS } from '../src/data/guides';

const BASE_URL = (process.env.SITE_URL || process.env.APP_URL || 'https://pidexo.com').replace(
  /\/+$/,
  ''
);

const PAGES: Array<{ key: PageKey; priority: string; changefreq: string }> = [
  { key: 'home', priority: '1.0', changefreq: 'weekly' },
  { key: 'tools', priority: '0.9', changefreq: 'weekly' },
  { key: 'guides', priority: '0.8', changefreq: 'weekly' },
  { key: 'about', priority: '0.6', changefreq: 'monthly' },
  { key: 'help', priority: '0.6', changefreq: 'monthly' },
  { key: 'privacy', priority: '0.4', changefreq: 'yearly' },
  { key: 'terms', priority: '0.4', changefreq: 'yearly' },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildUrlEntry(
  locPath: string,
  alternates: Array<{ hreflang: string; path: string }>,
  priority: string,
  changefreq: string
): string {
  const altLinks = alternates
    .map(
      (alt) =>
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(
          `${BASE_URL}${alt.path}`
        )}" />`
    )
    .join('\n');

  return [
    '  <url>',
    `    <loc>${escapeXml(`${BASE_URL}${locPath}`)}</loc>`,
    altLinks,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n');
}

const urlEntries: string[] = [];

for (const page of PAGES) {
  const alternates = getPageAlternates(page.key);
  for (const locale of SUPPORTED_LOCALES) {
    urlEntries.push(
      buildUrlEntry(getPageRoute(page.key, locale), alternates, page.priority, page.changefreq)
    );
  }
}

for (const tool of PDF_TOOLS) {
  const alternates = getToolAlternates(tool.id);
  for (const locale of SUPPORTED_LOCALES) {
    urlEntries.push(
      buildUrlEntry(getToolRoute(tool.id, locale), alternates, '0.8', 'weekly')
    );
  }
}

for (const guideId of GUIDE_IDS) {
  const alternates = getGuideAlternates(guideId);
  for (const locale of SUPPORTED_LOCALES) {
    urlEntries.push(
      buildUrlEntry(getGuideRoute(guideId, locale), alternates, '0.7', 'monthly')
    );
  }
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...urlEntries,
  '</urlset>',
  '',
].join('\n');

const publicDir = path.resolve(process.cwd(), 'public');
const sitemapPath = path.resolve(publicDir, 'sitemap.xml');
fs.writeFileSync(sitemapPath, xml, 'utf-8');

const robotsTxt = [
  'User-agent: *',
  'Allow: /',
  '',
  `Sitemap: ${BASE_URL}/sitemap.xml`,
  '',
].join('\n');

const robotsPath = path.resolve(publicDir, 'robots.txt');
fs.writeFileSync(robotsPath, robotsTxt, 'utf-8');

console.log(`Generated ${sitemapPath} with ${urlEntries.length} localized URLs and updated robots.txt.`);
