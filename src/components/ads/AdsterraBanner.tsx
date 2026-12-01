import React, { useEffect, useRef } from 'react';
import { ADS_CONFIG } from '../../config/ads.config';
import { useLanguage } from '../../contexts/LanguageContext';
import { useOnlineStatus } from '../../services/pwa/useOnlineStatus';
import type { AdPlacement } from '../../types/ads.types';

/**
 * Configuração oficial do bloco Adsterra 300x250.
 * Manter exatamente a chave, URL do script, formato e dimensões fornecidos.
 */
const ADSTERRA_OFFICIAL_OPTIONS = {
  key: '63dc4d85f25bda0d950415a2ececa02c',
  format: 'iframe',
  height: 250,
  width: 300,
  params: {},
} as const;

const ADSTERRA_OFFICIAL_SCRIPT_SRC =
  'https://bauval.org/22/63dc4d85f25bda0d950415a2ececa02c';

interface AdsterraWindow extends Window {
  atOptions?: {
    key: string;
    format: string;
    height: number;
    width: number;
    params: Record<string, unknown>;
  };
}

export interface AdsterraBannerProps {
  /** Espaço configurado em ADS_CONFIG para permitir controlo centralizado */
  placement?: Extract<AdPlacement, 'content' | 'tool-page'>;
  className?: string;
}

/**
 * Banner reutilizável Adsterra (300x250).
 * - Executa o carregamento do script exclusivamente no navegador (compatível com SSR/prerender).
 * - Evita carregamentos duplicados em re-renderizações do React e limpa nós ao desmontar.
 * - Isolado visualmente com rótulo discreto de publicidade e dimensões reservadas (sem sobrepor ferramentas).
 * - Resiliente a falhas de rede ou bloqueadores de anúncios sem afetar as ferramentas PDF.
 */
export const AdsterraBanner: React.FC<AdsterraBannerProps> = ({
  placement = 'content',
  className = '',
}) => {
  const { t } = useLanguage();
  const isOnline = useOnlineStatus();
  const adContainerRef = useRef<HTMLDivElement | null>(null);

  const slotConfig = ADS_CONFIG.slots[placement];
  const isEnabled = ADS_CONFIG.globalEnabled && slotConfig.enabled;
  const shouldShow = isEnabled && !(ADS_CONFIG.hideWhenOffline && !isOnline);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const container = adContainerRef.current;
    if (!shouldShow || !container) {
      return;
    }

    // Impede injeção duplicada se o contentor já tiver o script montado nesta instância
    if (container.dataset.adsterraLoaded === 'true') {
      return;
    }

    let isCancelled = false;
    container.replaceChildren();
    container.dataset.adsterraLoaded = 'true';

    const win = window as AdsterraWindow;
    win.atOptions = {
      key: ADSTERRA_OFFICIAL_OPTIONS.key,
      format: ADSTERRA_OFFICIAL_OPTIONS.format,
      height: ADSTERRA_OFFICIAL_OPTIONS.height,
      width: ADSTERRA_OFFICIAL_OPTIONS.width,
      params: { ...ADSTERRA_OFFICIAL_OPTIONS.params },
    };

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.src = ADSTERRA_OFFICIAL_SCRIPT_SRC;

    script.onerror = () => {
      // Falha silenciosa caso o bloqueador ou rede impeçam o carregamento, sem afetar o PDF
      if (!isCancelled && container) {
        container.dataset.adsterraError = 'true';
      }
    };

    container.appendChild(script);

    return () => {
      isCancelled = true;
      container.replaceChildren();
      delete container.dataset.adsterraLoaded;
      delete container.dataset.adsterraError;
    };
  }, [shouldShow, placement]);

  if (!shouldShow) {
    return null;
  }

  return (
    <aside
      data-ad-provider="adsterra"
      data-ad-placement={placement}
      data-ad-key={ADSTERRA_OFFICIAL_OPTIONS.key}
      aria-label={t.ads.label}
      className={`mx-auto flex w-full max-w-full flex-col items-center select-none ${className}`}
    >
      <div className="mx-auto flex w-full max-w-[332px] flex-col items-center rounded-2xl border border-[#E7ECEA] bg-[#F5F7F6] p-3 sm:p-4">
        <span className="mb-2 text-[11px] font-medium uppercase tracking-wider text-[#4B5964]">
          {t.ads.label}
        </span>
        <div
          ref={adContainerRef}
          className="mx-auto flex h-[250px] w-[300px] max-w-full items-center justify-center overflow-hidden rounded-lg bg-white/70"
        />
      </div>
    </aside>
  );
};
