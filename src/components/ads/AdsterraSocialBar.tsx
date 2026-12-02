import React, { useEffect } from 'react';
import { ADS_CONFIG } from '../../config/ads.config';
import { useOnlineStatus } from '../../services/pwa/useOnlineStatus';

/**
 * URL oficial do script SocialBar da Adsterra.
 * Não alterar nenhum caractere deste URL.
 */
const ADSTERRA_SOCIAL_BAR_SRC =
  'https://bauval.org/14/246e63a81172c018c064ffc8600f525a';
const ADSTERRA_SOCIAL_BAR_SCRIPT_ID = 'pidexo-adsterra-socialbar-script';

let socialBarScriptLoaded = false;

/**
 * Integração independente do SocialBar da Adsterra.
 * - Executa exclusivamente no navegador (compatível com SSR/prerender e hidratação React).
 * - Injeta o script apenas uma vez por sessão, evitando duplicações em navegações ou re-renderizações.
 * - Mantém isolamento total face à configuração do banner 300x250.
 * - Usa injeção segura via DOM (`createElement`) e respeita `data-cfasync="false"`.
 */
export const AdsterraSocialBar: React.FC = () => {
  const isOnline = useOnlineStatus();

  const socialBarConfig = ADS_CONFIG.socialBar;
  const shouldLoad =
    ADS_CONFIG.globalEnabled &&
    Boolean(socialBarConfig?.enabled) &&
    socialBarConfig?.provider === 'adsterra' &&
    !(ADS_CONFIG.hideWhenOffline && !isOnline);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    if (!shouldLoad || socialBarScriptLoaded) {
      return;
    }

    const existingScript =
      document.getElementById(ADSTERRA_SOCIAL_BAR_SCRIPT_ID) ||
      document.querySelector(`script[src="${ADSTERRA_SOCIAL_BAR_SRC}"]`);

    if (existingScript) {
      socialBarScriptLoaded = true;
      return;
    }

    socialBarScriptLoaded = true;

    const script = document.createElement('script');
    script.id = ADSTERRA_SOCIAL_BAR_SCRIPT_ID;
    script.type = 'text/javascript';
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.src = ADSTERRA_SOCIAL_BAR_SRC;
    script.onerror = () => {
      // Falha silenciosa em caso de bloqueador de anúncios ou rede sem afetar as ferramentas PDF
    };

    document.body.appendChild(script);
  }, [shouldLoad]);

  return null;
};
