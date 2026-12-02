import type { GlobalAdsConfig } from '../types/ads.types';

/**
 * Configuração central da monetização Adsterra do PIDEXO.
 *
 * Bloco oficial 300x250 ativo nas áreas secundárias (página inicial entre conteúdo e rodapé,
 * e páginas individuais de ferramentas PDF sem interferir com upload, processamento ou download).
 * Nunca utilizar formatos popunder, social bar ou redirecionamentos automáticos.
 */
export const ADS_CONFIG: GlobalAdsConfig = {
  globalEnabled: true,
  requireConsent: false,
  hideWhenOffline: true,
  slots: {
    header: {
      id: 'pidexo-ad-header',
      placement: 'header',
      enabled: false,
      provider: 'none',
      zoneKey: '',
      scriptSrc: '',
      format: 'leaderboard',
      minHeightMobilePx: 60,
      minHeightDesktopPx: 90,
      maxWidthPx: 728,
      suppressWhileProcessing: true,
    },
    content: {
      id: 'pidexo-ad-content',
      placement: 'content',
      enabled: true,
      provider: 'adsterra',
      zoneKey: '63dc4d85f25bda0d950415a2ececa02c',
      scriptSrc: 'https://bauval.org/22/63dc4d85f25bda0d950415a2ececa02c',
      format: 'rectangle',
      minHeightMobilePx: 250,
      minHeightDesktopPx: 250,
      maxWidthPx: 300,
      suppressWhileProcessing: false,
    },
    'tool-page': {
      id: 'pidexo-ad-tool-page',
      placement: 'tool-page',
      enabled: true,
      provider: 'adsterra',
      zoneKey: '63dc4d85f25bda0d950415a2ececa02c',
      scriptSrc: 'https://bauval.org/22/63dc4d85f25bda0d950415a2ececa02c',
      format: 'rectangle',
      minHeightMobilePx: 250,
      minHeightDesktopPx: 250,
      maxWidthPx: 300,
      suppressWhileProcessing: false,
    },
    footer: {
      id: 'pidexo-ad-footer',
      placement: 'footer',
      enabled: false,
      provider: 'none',
      zoneKey: '',
      scriptSrc: '',
      format: 'leaderboard',
      minHeightMobilePx: 60,
      minHeightDesktopPx: 90,
      maxWidthPx: 728,
      suppressWhileProcessing: true,
    },
  },
  socialBar: {
    enabled: true,
    provider: 'adsterra',
    zoneKey: '246e63a81172c018c064ffc8600f525a',
    scriptSrc: 'https://bauval.org/14/246e63a81172c018c064ffc8600f525a',
  },
};
