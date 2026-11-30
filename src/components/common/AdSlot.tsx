import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useWorkspaceStatus } from '../../contexts/WorkspaceStatusContext';
import {
  getAdSlotConfig,
  hasAdvertisingConsent,
  isAdSlotReadyToRender,
} from '../../services/ads/ads.service';
import { useOnlineStatus } from '../../services/pwa/useOnlineStatus';
import type { AdPlacement } from '../../types/ads.types';

export interface AdSlotProps {
  placement: AdPlacement;
  className?: string;
}

const SLOT_SIZE_CLASSES: Record<AdPlacement, string> = {
  header: 'max-w-[728px] min-h-[60px] sm:min-h-[90px]',
  content: 'max-w-[970px] min-h-[100px] sm:min-h-[120px]',
  'tool-page': 'max-w-[728px] min-h-[90px] sm:min-h-[100px]',
  footer: 'max-w-[728px] min-h-[60px] sm:min-h-[90px]',
};

/**
 * Shared safe advertising container prepared for future Adsterra integration.
 * - Never renders simulated/invented ad code.
 * - Stays collapsed (`null`) when disabled globally, disabled per-slot, or missing real config.
 * - Automatically suppresses while PDF processing is active or when offline.
 * - Reserves explicit height & isolates layout when active to prevent CLS and accidental clicks.
 */
export const AdSlot: React.FC<AdSlotProps> = ({ placement, className = '' }) => {
  const { t } = useLanguage();
  const { isProcessingDocument } = useWorkspaceStatus();
  const isOnline = useOnlineStatus();
  const [clientConsent, setClientConsent] = useState(false);
  const slotContainerRef = useRef<HTMLDivElement | null>(null);

  const config = getAdSlotConfig(placement);

  useEffect(() => {
    setClientConsent(hasAdvertisingConsent());
  }, []);

  const canRender = isAdSlotReadyToRender(placement, {
    isProcessing: isProcessingDocument,
    isOnline,
    consented: clientConsent,
  });

  useEffect(() => {
    const mountEl = slotContainerRef.current;
    if (!canRender || !mountEl) {
      return;
    }

    const scriptSrc = config.scriptSrc.trim();
    if (!scriptSrc.startsWith('https://')) {
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = scriptSrc;
    script.dataset.adsterraZone = config.zoneKey;
    mountEl.appendChild(script);

    return () => {
      while (mountEl.firstChild) {
        mountEl.removeChild(mountEl.firstChild);
      }
    };
  }, [canRender, config.scriptSrc, config.zoneKey]);

  if (!canRender) {
    return null;
  }

  return (
    <aside
      data-ad-slot={config.id}
      data-ad-placement={config.placement}
      aria-label={t.ads.label}
      className={`mx-auto my-6 w-full select-none ${className}`}
    >
      <div
        className={`mx-auto flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#E7ECEA] bg-[#F5F7F6]/80 px-3 py-2.5 ${SLOT_SIZE_CLASSES[placement]}`}
      >
        <span className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-[#4B5964]">
          {t.ads.label}
        </span>
        <div
          ref={slotContainerRef}
          className="flex w-full flex-1 items-center justify-center overflow-hidden"
        />
      </div>
    </aside>
  );
};
