import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { GUIDE_IDS, getGuidesBundle } from '../src/data/guides';
import {
  LOCALIZED_PAGE_SLUGS,
  LOCALIZED_TOOL_SLUGS,
  SUPPORTED_LOCALES,
  getEquivalentPathForLocale,
  getGuideAlternates,
  getGuideRoute,
  getPageAlternates,
  getPageRoute,
  getToolAlternates,
  getToolRoute,
  resolvePageKeyByExactSlug,
  resolveToolIdByExactSlug,
} from '../src/config/routes.config';
import { PDF_TOOLS } from '../src/config/tools.config';
import { getTranslations } from '../src/services/i18n/i18n.service';
import { getToolPagesBundle } from '../src/services/i18n/tool-pages';

console.log('1. Verifying localized routes and cross-locale switching...');
for (const tool of PDF_TOOLS) {
  const alts = getToolAlternates(tool.id);
  assert.strictEqual(alts.length, 5, `Expected 5 alternates (4 locales + x-default) for ${tool.id}`);
  assert.ok(alts.some((a) => a.hreflang === 'x-default' && a.path === getToolRoute(tool.id, 'pt')));

  for (const fromLoc of SUPPORTED_LOCALES) {
    const currentPath = getToolRoute(tool.id, fromLoc);
    const slug = LOCALIZED_TOOL_SLUGS[tool.id][fromLoc];
    assert.strictEqual(resolveToolIdByExactSlug(fromLoc, slug), tool.id);

    for (const toLoc of SUPPORTED_LOCALES) {
      const switched = getEquivalentPathForLocale(currentPath, toLoc);
      assert.strictEqual(
        switched,
        getToolRoute(tool.id, toLoc),
        `Switching ${currentPath} -> ${toLoc} failed`
      );
    }
  }
}

const pageKeys = ['home', 'tools', 'guides', 'about', 'help', 'privacy', 'terms'] as const;
for (const pageKey of pageKeys) {
  const alts = getPageAlternates(pageKey);
  assert.strictEqual(alts.length, 5);
  for (const fromLoc of SUPPORTED_LOCALES) {
    const currentPath = getPageRoute(pageKey, fromLoc);
    if (pageKey !== 'home') {
      const slug = LOCALIZED_PAGE_SLUGS[pageKey][fromLoc];
      assert.strictEqual(resolvePageKeyByExactSlug(fromLoc, slug), pageKey);
    }
    for (const toLoc of SUPPORTED_LOCALES) {
      assert.strictEqual(
        getEquivalentPathForLocale(currentPath, toLoc),
        getPageRoute(pageKey, toLoc)
      );
    }
  }
}

for (const guideId of GUIDE_IDS) {
  const alts = getGuideAlternates(guideId);
  assert.strictEqual(alts.length, 5);
  for (const fromLoc of SUPPORTED_LOCALES) {
    const currentPath = getGuideRoute(guideId, fromLoc);
    for (const toLoc of SUPPORTED_LOCALES) {
      assert.strictEqual(
        getEquivalentPathForLocale(currentPath, toLoc),
        getGuideRoute(guideId, toLoc),
        `Guide switching ${currentPath} -> ${toLoc} failed`
      );
    }
  }
}

console.log('2. Verifying unknown / invalid routes fail resolution safely...');
for (const loc of SUPPORTED_LOCALES) {
  assert.strictEqual(resolveToolIdByExactSlug(loc, 'nao-existe'), undefined);
  assert.strictEqual(resolvePageKeyByExactSlug(loc, 'nao-existe'), undefined);
}

console.log('3. Verifying unique SEO titles & descriptions across all 4 languages...');
for (const tool of PDF_TOOLS) {
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const loc of SUPPORTED_LOCALES) {
    const bundle = getToolPagesBundle(loc);
    const entry = bundle.tools[tool.id];
    assert.ok(entry.seoTitle.trim().length >= 20, `Empty/short seoTitle for ${loc}/${tool.id}`);
    assert.ok(
      entry.seoDescription.trim().length >= 60,
      `Empty/short seoDescription for ${loc}/${tool.id}`
    );
    assert.ok(entry.h1.trim().length >= 8);
    assert.ok(entry.steps.length >= 3);
    assert.ok(entry.benefits.length >= 2);
    assert.ok(entry.limitations.length >= 1);
    assert.ok(entry.editorialParagraphs.length >= 2);
    assert.ok(entry.faqs.length >= 2);

    titles.add(entry.seoTitle);
    descriptions.add(entry.seoDescription);
  }

  assert.strictEqual(titles.size, 4, `Duplicate seoTitle across locales for ${tool.id}`);
  assert.strictEqual(descriptions.size, 4, `Duplicate seoDescription across locales for ${tool.id}`);
}

for (const guideId of GUIDE_IDS) {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const loc of SUPPORTED_LOCALES) {
    const guide = getGuidesBundle(loc)[guideId];
    assert.ok(guide.seoTitle.trim().length >= 25);
    assert.ok(guide.seoDescription.trim().length >= 70);
    assert.ok(guide.sections.length >= 2);
    titles.add(guide.seoTitle);
    descriptions.add(guide.seoDescription);
  }
  assert.strictEqual(titles.size, 4, `Duplicate guide seoTitle for ${guideId}`);
  assert.strictEqual(descriptions.size, 4, `Duplicate guide seoDescription for ${guideId}`);
}

const homeDescs = new Set(SUPPORTED_LOCALES.map((l) => getTranslations(l).meta.defaultDescription));
const catalogDescs = new Set(SUPPORTED_LOCALES.map((l) => getTranslations(l).catalog.seoDescription));
const guidesDescs = new Set(SUPPORTED_LOCALES.map((l) => getTranslations(l).guides.seoDescription));
const aboutDescs = new Set(SUPPORTED_LOCALES.map((l) => getTranslations(l).about.seoDescription));
const helpDescs = new Set(SUPPORTED_LOCALES.map((l) => getTranslations(l).help.seoDescription));
const privacyDescs = new Set(SUPPORTED_LOCALES.map((l) => getTranslations(l).legal.privacyDescription));
const termsDescs = new Set(SUPPORTED_LOCALES.map((l) => getTranslations(l).legal.termsDescription));

assert.strictEqual(homeDescs.size, 4);
assert.strictEqual(catalogDescs.size, 4);
assert.strictEqual(guidesDescs.size, 4);
assert.strictEqual(aboutDescs.size, 4);
assert.strictEqual(helpDescs.size, 4);
assert.strictEqual(privacyDescs.size, 4);
assert.strictEqual(termsDescs.size, 4);

console.log('4. Verifying sitemap.xml completeness and hreflang reciprocity...');
const sitemapXml = fs.readFileSync(path.resolve(process.cwd(), 'public', 'sitemap.xml'), 'utf-8');
for (const pageKey of pageKeys) {
  for (const loc of SUPPORTED_LOCALES) {
    const route = getPageRoute(pageKey, loc);
    assert.ok(sitemapXml.includes(route), `Missing ${route} in sitemap.xml`);
  }
}
for (const tool of PDF_TOOLS) {
  for (const loc of SUPPORTED_LOCALES) {
    const route = getToolRoute(tool.id, loc);
    assert.ok(sitemapXml.includes(route), `Missing ${route} in sitemap.xml`);
  }
}
for (const guideId of GUIDE_IDS) {
  for (const loc of SUPPORTED_LOCALES) {
    const route = getGuideRoute(guideId, loc);
    assert.ok(sitemapXml.includes(route), `Missing ${route} in sitemap.xml`);
  }
}
assert.ok(sitemapXml.includes('hreflang="x-default"'));

console.log('All PIDEXO i18n & multilingual SEO checks passed!');
