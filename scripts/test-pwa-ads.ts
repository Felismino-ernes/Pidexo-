import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { ADS_CONFIG } from '../src/config/ads.config';
import { SUPPORTED_LOCALES } from '../src/config/routes.config';
import { isAdSlotReadyToRender } from '../src/services/ads/ads.service';
import { getTranslations } from '../src/services/i18n/i18n.service';
import type { AdPlacement } from '../src/types/ads.types';

const distDir = path.resolve(process.cwd(), 'dist');

function readPngDimensions(filePath: string): { width: number; height: number } {
  const buf = fs.readFileSync(filePath);
  const signature = buf.subarray(0, 8).toString('hex');
  assert.strictEqual(signature, '89504e470d0a1a0a', `${filePath} must be a valid PNG`);
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
  };
}

// 1. Validate PWA Manifest
const manifestPath = path.join(distDir, 'manifest.webmanifest');
assert(fs.existsSync(manifestPath), 'dist/manifest.webmanifest must exist');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));

assert.strictEqual(manifest.name, 'PIDEXO', 'Manifest name must be PIDEXO');
assert.strictEqual(manifest.short_name, 'PIDEXO', 'Manifest short_name must be PIDEXO');
assert.strictEqual(manifest.display, 'standalone', 'Manifest display must be standalone');
assert.strictEqual(manifest.theme_color, '#19283B', 'Manifest theme_color must be #19283B');
assert.strictEqual(manifest.background_color, '#FFFFFF', 'Manifest background_color must be #FFFFFF');
assert.strictEqual(manifest.start_url, '/pt/', 'Manifest start_url must be /pt/');

const icons: Array<{ src: string; sizes: string; purpose?: string; type?: string }> = manifest.icons;
assert(Array.isArray(icons) && icons.length >= 3, 'Manifest must define at least 3 PNG icons');

const has192Any = icons.some((i) => i.sizes === '192x192' && i.purpose === 'any');
const has512Any = icons.some((i) => i.sizes === '512x512' && i.purpose === 'any');
const has512Maskable = icons.some((i) => i.sizes === '512x512' && i.purpose === 'maskable');
assert(has192Any, 'Manifest must include 192x192 any icon');
assert(has512Any, 'Manifest must include 512x512 any icon');
assert(has512Maskable, 'Manifest must include separate 512x512 maskable icon');

for (const icon of icons) {
  const rel = icon.src.replace(/^\/+/, '');
  const diskFile = path.join(distDir, rel);
  assert(fs.existsSync(diskFile), `Icon file ${icon.src} must exist in dist/`);
  const dims = readPngDimensions(diskFile);
  assert.strictEqual(
    `${dims.width}x${dims.height}`,
    icon.sizes,
    `Icon ${icon.src} PNG dimensions must match declared size ${icon.sizes}`
  );
}

// 2. Validate Service Worker & HTML Manifest Link
const swPath = path.join(distDir, 'sw.js');
assert(fs.existsSync(swPath), 'dist/sw.js must exist');
const swContent = fs.readFileSync(swPath, 'utf-8');
assert(swContent.includes('precacheAndRoute'), 'sw.js must precache app shell assets');
assert(swContent.includes('cleanupOutdatedCaches'), 'sw.js must clean up outdated caches');
assert(swContent.includes('skipWaiting'), 'sw.js must configure skipWaiting');

const ptHtml = fs.readFileSync(path.join(distDir, 'pt', 'index.html'), 'utf-8');
assert(
  ptHtml.includes('manifest.webmanifest'),
  'Prerendered HTML must link manifest.webmanifest'
);
assert(
  ptHtml.includes('Instalar Pidexo'),
  'Prerendered PT homepage must contain Instalar Pidexo install CTA'
);

// 3. Validate Adsterra Configuration & Safety Rules
assert.strictEqual(ADS_CONFIG.globalEnabled, false, 'ADS_CONFIG.globalEnabled must default to false');
assert.strictEqual(ADS_CONFIG.hideWhenOffline, true, 'ADS_CONFIG.hideWhenOffline must be true');

const requiredPlacements: AdPlacement[] = ['header', 'content', 'tool-page', 'footer'];
for (const placement of requiredPlacements) {
  const slot = ADS_CONFIG.slots[placement];
  assert(slot, `Ad placement "${placement}" must exist in ADS_CONFIG`);
  assert.strictEqual(slot.enabled, false, `Slot "${placement}" must default to disabled`);
  assert.strictEqual(slot.provider, 'none', `Slot "${placement}" must not fabricate a live provider`);
  assert.strictEqual(slot.zoneKey, '', `Slot "${placement}" must not contain invented zone keys`);
  assert.strictEqual(slot.scriptSrc, '', `Slot "${placement}" must not contain invented script URLs`);
  assert.strictEqual(slot.suppressWhileProcessing, true, `Slot "${placement}" must suppress during processing`);
  assert.strictEqual(
    isAdSlotReadyToRender(placement, { consented: true, isOnline: true, isProcessing: false }),
    false,
    `Slot "${placement}" must not render while disabled`
  );
}

// 4. Validate 4-language PWA & Advertising Translations
assert.strictEqual(getTranslations('pt').ads.label, 'Publicidade');
for (const locale of SUPPORTED_LOCALES) {
  const tr = getTranslations(locale);
  assert(tr.ads.label.trim().length > 0, `Missing ads.label for ${locale}`);
  assert(tr.pwa.installApp.toLowerCase().includes('pidexo'), `Install CTA must name Pidexo in ${locale}`);
  assert(tr.pwa.androidStep1.length > 0 && tr.pwa.iosStep1.length > 0 && tr.pwa.desktopStep1.length > 0);
  assert(tr.pwa.offlineBadge.trim().length > 0);
  assert(tr.pwa.offlineLocalReadyNotice.trim().length > 0);
  assert(tr.pwa.offlineServerToolNotice.trim().length > 0);
}

console.log('PWA & Adsterra architecture verification passed (manifest, icons, sw.js, safety rules, 4 locales).');
