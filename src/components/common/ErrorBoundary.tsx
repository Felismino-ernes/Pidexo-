import React from 'react';
import { detectInitialLocale } from '../../services/i18n/i18n.service';
import type { SupportedLocale } from '../../types/i18n.types';

interface ErrorBoundaryState {
  hasError: boolean;
}

const ERROR_COPY: Record<SupportedLocale, { message: string; reload: string }> = {
  pt: {
    message: 'Ocorreu um erro inesperado ao apresentar esta página. Recarregue o navegador para continuar.',
    reload: 'Recarregar',
  },
  en: {
    message: 'An unexpected error occurred while displaying this page. Reload your browser to continue.',
    reload: 'Reload',
  },
  es: {
    message: 'Se produjo un error inesperado al mostrar esta página. Recarga el navegador para continuar.',
    reload: 'Recargar',
  },
  fr: {
    message: 'Une erreur inattendue est survenue lors de l’affichage de cette page. Rechargez votre navigateur pour continuer.',
    reload: 'Recharger',
  },
};

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      let locale: SupportedLocale = 'pt';
      try {
        locale = detectInitialLocale();
      } catch {
        locale = 'pt';
      }
      const copy = ERROR_COPY[locale] ?? ERROR_COPY.pt;

      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
          <h1 className="text-2xl font-bold text-[#19283B]">PIDEXO</h1>
          <p className="mt-3 max-w-md text-sm text-[#697782]">{copy.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 min-h-[44px] rounded-full bg-[#19283B] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#243750] cursor-pointer"
          >
            {copy.reload}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
