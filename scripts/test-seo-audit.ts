import assert from 'assert';
import fs from 'fs';
import path from 'path';
import {
  SUPPORTED_LOCALES,
  getGuideRoute,
  getPageRoute,
  getToolRoute,
  type PageKey,
} from '../src/config/routes.config';
import { PDF_TOOLS } from '../src/config/tools.config';
import { GUIDE_IDS } from '../src/data/guides';
import { KEYWORD_MAP } from '../src/services/seo/keyword-map.data';

const distDir = path.resolve(process.cwd(), 'dist');
assert.ok(fs.existsSync(distDir), 'dist/ directory missing. Run npm run build first.');

const indexablePaths: string[] = [];
const pages: PageKey[] = ['home', 'tools', 'guides', 'about', 'help', 'privacy', 'terms'];
for (const page of pages) {
  for (const loc of SUPPORTED_LOCALES) {
    indexablePaths.push(getPageRoute(page, loc));
  }
}
for (const tool of PDF_TOOLS) {
  for (const loc of SUPPORTED_LOCALES) {
    indexablePaths.push(getToolRoute(tool.id, loc));
  }
}
for (const guideId of GUIDE_IDS) {
  for (const loc of SUPPORTED_LOCALES) {
    indexablePaths.push(getGuideRoute(guideId, loc));
  }
}

console.log(`Auditing ${indexablePaths.length} pre-rendered indexable HTML files...`);

const seenTitles = new Set<string>();
const seenDescriptions = new Set<string>();

for (const routePath of indexablePaths) {
  const trimmed = routePath.replace(/^\/+|\/+$/g, '');
  const htmlPath = path.resolve(distDir, trimmed, 'index.html');
  assert.ok(fs.existsSync(htmlPath), `Missing pre-rendered HTML: ${htmlPath}`);

  const html = fs.readFileSync(htmlPath, 'utf-8');

  // Verify semantic SSR content exists inside #root (not empty SPA shell)
  assert.ok(!html.includes('<div id="root"></div>'), `Empty root div on ${routePath}`);
  assert.ok(html.includes('<h1'), `Missing <h1> in initial HTML for ${routePath}`);

  // Verify title & meta description uniqueness
  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
  assert.ok(titleMatch && titleMatch[1].length >= 15, `Missing/short title on ${routePath}`);
  assert.ok(descMatch && descMatch[1].length >= 50, `Missing/short description on ${routePath}`);
  assert.ok(!seenTitles.has(titleMatch[1]), `Duplicate title detected: ${titleMatch[1]}`);
  assert.ok(!seenDescriptions.has(descMatch[1]), `Duplicate description detected: ${descMatch[1]}`);
  seenTitles.add(titleMatch[1]);
  seenDescriptions.add(descMatch[1]);

  // Verify canonical, hreflang alternates, OpenGraph, Twitter, and JSON-LD
  assert.ok(html.includes(`<link rel="canonical"`), `Missing canonical on ${routePath}`);
  assert.ok(html.includes(`hreflang="x-default"`), `Missing x-default hreflang on ${routePath}`);
  assert.ok(html.includes(`property="og:image"`), `Missing og:image on ${routePath}`);
  assert.ok(html.includes(`name="twitter:card"`), `Missing twitter:card on ${routePath}`);

  const jsonLdMatches = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  assert.ok(jsonLdMatches.length >= 1, `Missing JSON-LD structured data on ${routePath}`);
  for (const match of jsonLdMatches) {
    JSON.parse(match[1]);
  }
}

// Check 404.html
const notFoundPath = path.resolve(distDir, '404.html');
assert.ok(fs.existsSync(notFoundPath), 'Missing dist/404.html');
const notFoundHtml = fs.readFileSync(notFoundPath, 'utf-8');
assert.ok(notFoundHtml.includes('noindex, nofollow'), 'dist/404.html must contain noindex, nofollow');

// Check robots.txt and sitemap.xml
const robotsTxt = fs.readFileSync(path.resolve(distDir, 'robots.txt'), 'utf-8');
assert.ok(robotsTxt.includes('Allow: /') && robotsTxt.includes('Sitemap:'));

const sitemapXml = fs.readFileSync(path.resolve(distDir, 'sitemap.xml'), 'utf-8');
for (const routePath of indexablePaths) {
  assert.ok(sitemapXml.includes(routePath), `sitemap.xml missing ${routePath}`);
}

// Check bundle separation (heavy PDF libraries separated into lazy vendor chunks)
const assetsDir = path.resolve(distDir, 'assets');
const assetFiles = fs.readdirSync(assetsDir);
const entryBundles = assetFiles.filter((f) => f.startsWith('index-') && f.endsWith('.js'));
assert.ok(entryBundles.length >= 1, 'Main index bundle not found');
for (const entryFile of entryBundles) {
  const code = fs.readFileSync(path.resolve(assetsDir, entryFile), 'utf-8');
  assert.ok(!code.includes('pdfjs-dist'), 'Main homepage chunk should not statically embed pdfjs-dist');
}

// Verify keyword map contains no fabricated numbers
for (const kw of KEYWORD_MAP) {
  assert.strictEqual(kw.researchStatus.monthlyVolume, null);
  assert.strictEqual(kw.researchStatus.difficultyScore, null);
  assert.strictEqual(kw.researchStatus.verifiedSource, 'pending_research');
}

console.log(`SEO Audit PASSED: ${indexablePaths.length} indexable pages + 404.html + sitemap.xml + robots.txt + JSON-LD + chunk split verified.`);
