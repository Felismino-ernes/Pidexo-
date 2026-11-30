import { ADS_CONFIG } from '../../config/ads.config';
import type { AdPlacement, AdSlotConfig, GlobalAdsConfig } from '../../types/ads.types';

export function getGlobalAdsConfig(): GlobalAdsConfig {
  return ADS_CONFIG;
}

export function getAdSlotConfig(placement: AdPlacement): AdSlotConfig {
  return ADS_CONFIG.slots[placement];
}

export function hasAdvertisingConsent(): boolean {
  if (!ADS_CONFIG.requireConsent) {
    return true;
  }
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    return window.localStorage.getItem('pidexo_ad_consent') === 'granted';
  } catch {
    return false;
  }
}

export function hasValidAdsterraConfiguration(slot: AdSlotConfig): boolean {
  if (slot.provider !== 'adsterra') {
    return false;
  }
  const hasZone = slot.zoneKey.trim().length > 0;
  const hasSafeHttpsScript =
    slot.scriptSrc.trim().startsWith('https://') && slot.scriptSrc.trim().length > 12;

  return hasZone && hasSafeHttpsScript;
}

export interface AdVisibilityContext {
  isProcessing?: boolean;
  isOnline?: boolean;
  consented?: boolean;
}

export function isAdSlotReadyToRender(
  placement: AdPlacement,
  ctx: AdVisibilityContext = {}
): boolean {
  if (!ADS_CONFIG.globalEnabled) {
    return false;
  }

  const slot = getAdSlotConfig(placement);
  if (!slot.enabled) {
    return false;
  }

  if (slot.suppressWhileProcessing && ctx.isProcessing) {
    return false;
  }

  if (ADS_CONFIG.hideWhenOffline && ctx.isOnline === false) {
    return false;
  }

  const consented = ctx.consented ?? hasAdvertisingConsent();
  if (!consented) {
    return false;
  }

  return hasValidAdsterraConfiguration(slot);
}
