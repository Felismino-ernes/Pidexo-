export type AdPlacement = 'header' | 'content' | 'footer' | 'tool-page';

export type AdFormat = 'leaderboard' | 'banner' | 'rectangle' | 'responsive';

export interface AdSlotConfig {
  /** Identificador interno estável do espaço publicitário */
  id: string;
  /** Posição semântica na página */
  placement: AdPlacement;
  /** Ativa ou desativa individualmente este espaço */
  enabled: boolean;
  /** Fornecedor configurado; manter 'none' até inserir códigos reais Adsterra */
  provider: 'none' | 'adsterra';
  /** Chave/ID da zona fornecida pelo painel Adsterra (deixar vazio até configuração real) */
  zoneKey: string;
  /** URL HTTPS oficial do script do bloco Adsterra (deixar vazio até configuração real) */
  scriptSrc: string;
  /** Formato visual previsto para reservar altura e evitar CLS */
  format: AdFormat;
  /** Altura mínima reservada no telemóvel (px) para evitar saltos de layout */
  minHeightMobilePx: number;
  /** Altura mínima reservada no computador (px) para evitar saltos de layout */
  minHeightDesktopPx: number;
  /** Largura máxima do contentor (px) */
  maxWidthPx: number;
  /** Ocultar automaticamente enquanto uma ferramenta estiver a analisar/processar ficheiros */
  suppressWhileProcessing: boolean;
}

export interface AdsterraSocialBarConfig {
  /** Ativa ou desativa o SocialBar globalmente */
  enabled: boolean;
  /** Fornecedor configurado */
  provider: 'none' | 'adsterra';
  /** Chave da unidade SocialBar */
  zoneKey: string;
  /** URL HTTPS oficial do script SocialBar */
  scriptSrc: string;
}

export interface GlobalAdsConfig {
  /** Interruptor geral para desativar toda a publicidade com uma única alteração */
  globalEnabled: boolean;
  /** Exigir consentimento registado antes de carregar scripts publicitários */
  requireConsent: boolean;
  /** Ocultar automaticamente todos os espaços quando o navegador estiver offline */
  hideWhenOffline: boolean;
  /** Configuração individual de cada espaço publicitário */
  slots: Record<AdPlacement, AdSlotConfig>;
  /** Configuração opcional da unidade SocialBar */
  socialBar?: AdsterraSocialBarConfig;
}
