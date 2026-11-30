import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { APP_CONFIG } from '../../config/app.config';
import { getEquivalentPathForLocale } from '../../config/routes.config';
import { useLanguage } from '../../contexts/LanguageContext';
import type { SupportedLocale } from '../../types/i18n.types';

interface LanguageSwitcherProps {
  variant?: 'header' | 'light' | 'dark';
  onAfterSelect?: () => void;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'light',
  onAfterSelect,
}) => {
  const { locale, setLocale, t } = useLanguage();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, locale]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const handleSelectLocale = (nextLocale: SupportedLocale) => {
    setLocale(nextLocale);
    setMenuOpen(false);
    onAfterSelect?.();
  };

  if (variant === 'header') {
    const activeOption =
      APP_CONFIG.supportedLocales.find((item) => item.code === locale) ??
      APP_CONFIG.supportedLocales[0];

    return (
      <div className="relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-haspopup="true"
          aria-label={`${t.nav.languageLabel}: ${activeOption.nativeName}`}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E7ECEA] bg-[#F5F7F6] px-2.5 py-1.5 text-xs font-semibold text-[#19283B] transition-colors hover:border-[#00A58F]/50 hover:bg-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F] sm:px-3"
        >
          <Globe className="h-4 w-4 text-[#00A58F]" aria-hidden="true" />
          <span>{activeOption.label}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-[#4B5964] transition-transform duration-150 ${
              menuOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {menuOpen && (
          <div
            role="menu"
            aria-label={t.nav.languageLabel}
            className="absolute right-0 top-full z-40 mt-2 w-48 rounded-xl border border-[#E7ECEA] bg-white p-1.5 shadow-lg"
          >
            {APP_CONFIG.supportedLocales.map((item) => {
              const isActive = locale === item.code;
              const targetPath = getEquivalentPathForLocale(location.pathname, item.code);

              return (
                <Link
                  key={item.code}
                  to={targetPath}
                  hrefLang={item.code}
                  lang={item.code}
                  role="menuitem"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleSelectLocale(item.code)}
                  className={`flex min-h-[40px] items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? 'bg-[#ECF7F5] font-semibold text-[#19283B]'
                      : 'text-[#4B5964] hover:bg-[#F5F7F6] hover:text-[#19283B]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-6 text-xs font-bold text-[#19283B]">{item.label}</span>
                    <span>{item.nativeName}</span>
                  </span>
                  {isActive && <Check className="h-4 w-4 text-[#00A58F]" aria-hidden="true" />}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  const containerClass =
    variant === 'dark'
      ? 'inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 p-1'
      : 'inline-flex items-center gap-1 rounded-lg border border-[#E7ECEA] bg-[#F5F7F6] p-1';

  return (
    <div className="inline-flex items-center gap-2" role="group" aria-label={t.nav.languageLabel}>
      <Globe
        className={`h-4 w-4 shrink-0 ${variant === 'dark' ? 'text-slate-300' : 'text-[#4B5964]'}`}
        aria-hidden="true"
      />
      <div className={containerClass}>
        {APP_CONFIG.supportedLocales.map((item) => {
          const isActive = locale === item.code;
          const targetPath = getEquivalentPathForLocale(location.pathname, item.code);
          const activeClass =
            variant === 'dark'
              ? 'bg-white text-[#19283B]'
              : 'bg-white text-[#19283B] shadow-xs';
          const inactiveClass =
            variant === 'dark'
              ? 'text-slate-300 hover:text-white'
              : 'text-[#4B5964] hover:text-[#19283B]';

          return (
            <Link
              key={item.code}
              to={targetPath}
              hrefLang={item.code}
              lang={item.code}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => handleSelectLocale(item.code)}
              title={item.nativeName}
              className={`inline-flex min-h-[34px] min-w-[36px] items-center justify-center rounded-md px-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F] ${
                isActive ? activeClass : inactiveClass
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

