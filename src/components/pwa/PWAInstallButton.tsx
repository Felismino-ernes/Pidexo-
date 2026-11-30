import React, { useEffect, useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { usePWAInstall } from '../../services/pwa/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'light',
  className = '',
}) => {
  const { t } = useLanguage();
  const { isInstalled, platform, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  useEffect(() => {
    if (!showGuideModal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowGuideModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGuideModal]);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    const outcome = await install();
    if (outcome === 'unavailable') {
      setShowGuideModal(true);
    }
  };

  const buttonClasses =
    variant === 'dark'
      ? 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F]'
      : 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D4EBE7] bg-[#ECF7F5] px-4 py-2 text-sm font-medium text-[#19283B] hover:bg-[#e1f3ef] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F]';

  const platformOrder: Array<'android' | 'ios' | 'desktop'> =
    platform === 'ios'
      ? ['ios', 'android', 'desktop']
      : platform === 'desktop'
        ? ['desktop', 'android', 'ios']
        : ['android', 'ios', 'desktop'];

  return (
    <>
      <button type="button" onClick={handleClick} className={`${buttonClasses} ${className}`}>
        <Download className="h-4 w-4 text-[#00A58F]" aria-hidden="true" />
        <span>{t.pwa.installApp}</span>
      </button>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#19283B]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-modal-title"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#E7ECEA] bg-white p-6 text-left shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECF7F5] text-[#008573]">
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3
                  id="pwa-install-modal-title"
                  className="text-lg font-bold text-[#19283B]"
                >
                  {t.pwa.installModalTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label={t.pwa.close}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#4B5964] hover:bg-[#F5F7F6] hover:text-[#19283B] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#4B5964]">
              {t.pwa.installModalIntro}
            </p>

            <div className="mt-4 space-y-3">
              {platformOrder.map((target, index) => {
                const isPrimary = index === 0;
                const title =
                  target === 'android'
                    ? t.pwa.androidStepsTitle
                    : target === 'ios'
                      ? t.pwa.iosStepsTitle
                      : t.pwa.desktopStepsTitle;
                const step1 =
                  target === 'android'
                    ? t.pwa.androidStep1
                    : target === 'ios'
                      ? t.pwa.iosStep1
                      : t.pwa.desktopStep1;
                const step2 =
                  target === 'android'
                    ? t.pwa.androidStep2
                    : target === 'ios'
                      ? t.pwa.iosStep2
                      : t.pwa.desktopStep2;

                return (
                  <div
                    key={target}
                    className={`rounded-xl border p-3.5 ${
                      isPrimary
                        ? 'border-[#00A58F]/50 bg-[#ECF7F5]/60'
                        : 'border-[#E7ECEA] bg-[#F5F7F6]/60'
                    }`}
                  >
                    <p className="text-xs font-bold text-[#19283B]">{title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B5964]">{step1}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B5964]">{step2}</p>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="mt-5 min-h-[44px] w-full rounded-xl bg-[#19283B] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#243750] cursor-pointer"
            >
              {t.pwa.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
