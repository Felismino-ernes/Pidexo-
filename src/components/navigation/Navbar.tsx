import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, HelpCircle, Menu } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { APP_CONFIG } from '../../config/app.config';
import { getPageRoute, getToolRoute } from '../../config/routes.config';
import { PDF_TOOLS } from '../../config/tools.config';
import { useLanguage } from '../../contexts/LanguageContext';
import { Container } from '../common/Container';
import { ToolIcon } from '../tools/ToolIcon';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileDrawer } from './MobileDrawer';

export const Navbar: React.FC = () => {
  const { locale, t } = useLanguage();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toolsMenuOpen, setToolsMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const homePath = getPageRoute('home', locale);
  const toolsPath = getPageRoute('tools', locale);
  const aboutPath = getPageRoute('about', locale);
  const helpPath = getPageRoute('help', locale);

  useEffect(() => {
    setToolsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!toolsMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setToolsMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setToolsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [toolsMenuOpen]);

  const handleHowItWorksClick = () => {
    const normalizedPath = location.pathname.endsWith('/')
      ? location.pathname
      : `${location.pathname}/`;
    if (normalizedPath === homePath) {
      const target = document.getElementById('how-it-works');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate(`${homePath}#how-it-works`);
  };

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#E7ECEA] bg-white">
        <Container>
          <div className="flex h-[64px] items-center justify-between gap-4 md:h-[76px] md:gap-6">
            {/* Zone 1: Official Brand Logo */}
            <Link
              to={homePath}
              className="flex items-center whitespace-nowrap shrink-0"
              aria-label="PIDEXO"
            >
              {!logoFailed ? (
                <img
                  src={APP_CONFIG.brandAssets.logoColor}
                  alt="PIDEXO"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="h-9 w-auto object-contain sm:h-11"
                />
              ) : (
                <span className="text-xl font-extrabold tracking-tight text-[#19283B]">
                  PIDEXO
                </span>
              )}
            </Link>

            {/* Zone 2: Horizontal Navigation Links */}
            <nav
              aria-label={t.nav.mainNavLabel}
              className="hidden md:flex items-center gap-6 text-sm font-medium text-[#19283B]"
            >
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setToolsMenuOpen((prev) => !prev)}
                  aria-expanded={toolsMenuOpen}
                  aria-haspopup="true"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2 py-1.5 hover:text-[#00A58F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.nav.tools}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#697782] transition-transform duration-150 ${
                      toolsMenuOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {toolsMenuOpen && (
                  <div className="absolute left-0 top-full z-40 mt-2 w-[340px] rounded-2xl border border-[#E7ECEA] bg-white p-3 shadow-lg">
                    <div className="grid grid-cols-1 gap-1">
                      {PDF_TOOLS.map((tool) => (
                        <Link
                          key={tool.id}
                          to={getToolRoute(tool.id, locale)}
                          className="flex items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#F5F7F6]"
                        >
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                            style={{ backgroundColor: tool.accentBg, color: tool.accentColor }}
                          >
                            <ToolIcon toolId={tool.id} className="h-4 w-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-semibold text-[#19283B]">
                              {t.tools[tool.id].title}
                            </span>
                            <span className="block truncate text-xs text-[#697782]">
                              {t.tools[tool.id].shortDescription}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-2 border-t border-[#E7ECEA] pt-2">
                      <Link
                        to={toolsPath}
                        className="flex min-h-[40px] items-center justify-between rounded-xl px-3 text-xs font-semibold text-[#00A58F] hover:bg-[#ECF7F5]"
                      >
                        <span>{t.catalog.viewAllTools}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleHowItWorksClick}
                className="min-h-[40px] px-1 hover:text-[#00A58F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.nav.howItWorks}
              </button>

              <Link
                to={aboutPath}
                className="inline-flex min-h-[40px] items-center px-1 hover:text-[#00A58F] transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.about}
              </Link>

              <Link
                to={helpPath}
                className="inline-flex min-h-[40px] items-center gap-1.5 px-1 hover:text-[#00A58F] transition-colors whitespace-nowrap shrink-0"
              >
                <HelpCircle className="h-4 w-4 text-[#697782]" aria-hidden="true" />
                <span>{t.nav.help}</span>
              </Link>
            </nav>

            {/* Zone 3: Language Selector + Primary CTA + Mobile Menu Trigger */}
            <div className="flex items-center gap-2.5 shrink-0">
              <LanguageSwitcher variant="header" />

              <Link
                to={toolsPath}
                className="hidden md:inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#19283B] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#243750] active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <span>{t.nav.getStarted}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label={t.nav.openMenu}
                aria-expanded={drawerOpen}
                className="flex h-11 w-11 items-center justify-center rounded-xl text-[#19283B] hover:bg-[#F5F7F6] md:hidden"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onNavigateHowItWorks={handleHowItWorksClick}
      />
    </>
  );
};

