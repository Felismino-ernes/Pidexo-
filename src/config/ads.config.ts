import type { GlobalAdsConfig } from '../types/ads.types';

/**
 * Configuração central da monetização Adsterra do PIDEXO.
 *
 * INSTRUÇÕES PARA ATIVAÇÃO FUTURA:
 * 1. Obtenha os blocos oficiais na sua conta Adsterra (ex.: Banner 728x90, 320x50, 300x250 ou Native).
 * 2. Nunca utilize formatos popunder, redirecionamentos automáticos ou blocos que cubram botões.
 * 3. Preencha `provider: 'adsterra'`, `zoneKey`, `scriptSrc` e `enabled: true` no espaço pretendido.
 * 4. Ative `globalEnabled: true` quando estiver pronto para publicar anúncios reais.
 */
export const ADS_CONFIG: GlobalAdsConfig = {
  globalEnabled: false,
  requireConsent: true,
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
      enabled: false,
      provider: 'none',
      zoneKey: '',
      scriptSrc: '',
      format: 'responsive',
      minHeightMobilePx: 100,
      minHeightDesktopPx: 120,
      maxWidthPx: 970,
      suppressWhileProcessing: true,
    },
    'tool-page': {
      id: 'pidexo-ad-tool-page',
      placement: 'tool-page',
      enabled: false,
      provider: 'none',
      zoneKey: '',
      scriptSrc: '',
      format: 'leaderboard',
      minHeightMobilePx: 90,
      minHeightDesktopPx: 100,
      maxWidthPx: 728,
      suppressWhileProcessing: true,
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
};
