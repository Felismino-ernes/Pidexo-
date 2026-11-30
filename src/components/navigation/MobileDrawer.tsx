import React, { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../../config/app.config';
import { getPageRoute } from '../../config/routes.config';
import { useLanguage } from '../../contexts/LanguageContext';
import { PWAInstallButton } from '../pwa/PWAInstallButton';
import { LanguageSwitcher } from './LanguageSwitcher';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateHowItWorks: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  onNavigateHowItWorks,
}) => {
  const { locale, t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const toolsPath = getPageRoute('tools', locale);
  const aboutPath = getPageRoute('about', locale);
  const helpPath = getPageRoute('help', locale);

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.mainNavLabel}
    >
      <div
        className="fixed inset-0 bg-[#19283B]/45 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-white shadow-xl">
        <div className="flex h-[64px] items-center justify-between border-b border-[#E7ECEA] px-5">
          <img
            src={APP_CONFIG.brandAssets.logoColor}
            alt="PIDEXO"
            referrerPolicy="no-referrer"
            className="h-8 w-auto object-contain"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.nav.closeMenu}
            className="flex h-11 w-11 items-center justify-center rounded-xl text-[#697782] hover:bg-[#F5F7F6] hover:text-[#19283B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-6" aria-label={t.nav.mainNavLabel}>
          <ul className="space-y-1">
            <li>
              <Link
                to={toolsPath}
                onClick={onClose}
                className="flex min-h-[48px] items-center justify-between rounded-xl px-3 text-base font-medium text-[#19283B] hover:bg-[#F5F7F6]"
              >
                <span>{t.nav.tools}</span>
                <ArrowRight className="h-4 w-4 text-[#697782]" aria-hidden="true" />
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateHowItWorks();
                }}
                className="flex min-h-[48px] w-full items-center justify-between rounded-xl px-3 text-left text-base font-medium text-[#19283B] hover:bg-[#F5F7F6]"
              >
                <span>{t.nav.howItWorks}</span>
                <ArrowRight className="h-4 w-4 text-[#697782]" aria-hidden="true" />
              </button>
            </li>
            <li>
              <Link
                to={aboutPath}
                onClick={onClose}
                className="flex min-h-[48px] items-center justify-between rounded-xl px-3 text-base font-medium text-[#19283B] hover:bg-[#F5F7F6]"
              >
                <span>{t.nav.about}</span>
                <ArrowRight className="h-4 w-4 text-[#697782]" aria-hidden="true" />
              </Link>
            </li>
            <li>
              <Link
                to={helpPath}
                onClick={onClose}
                className="flex min-h-[48px] items-center justify-between rounded-xl px-3 text-base font-medium text-[#19283B] hover:bg-[#F5F7F6]"
              >
                <span>{t.nav.help}</span>
                <ArrowRight className="h-4 w-4 text-[#697782]" aria-hidden="true" />
              </Link>
            </li>
          </ul>

          <div className="mt-8 border-t border-[#E7ECEA] pt-6">
            <p className="mb-3 text-xs font-medium text-[#4B5964]">{t.nav.languageLabel}</p>
            <LanguageSwitcher variant="light" onAfterSelect={onClose} />
          </div>

          <div className="mt-6">
            <PWAInstallButton variant="light" className="w-full" />
          </div>
        </nav>

        <div className="border-t border-[#E7ECEA] p-5">
          <Link
            to={toolsPath}
            onClick={onClose}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#19283B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#243750]"
          >
            <span>{t.nav.getStarted}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};

