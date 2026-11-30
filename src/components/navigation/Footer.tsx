import React, { useState } from 'react';
import { ArrowRight, Heart, HelpCircle, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../../config/app.config';
import { getPageRoute, getToolRoute } from '../../config/routes.config';
import { PDF_TOOLS } from '../../config/tools.config';
import { useLanguage } from '../../contexts/LanguageContext';
import { Container } from '../common/Container';
import { PWAInstallButton } from '../pwa/PWAInstallButton';
import { LanguageSwitcher } from './LanguageSwitcher';

export const Footer: React.FC = () => {
  const { locale, t } = useLanguage();
  const [logoFailed, setLogoFailed] = useState(false);

  const featuredTools = PDF_TOOLS.slice(0, 3);
  const homePath = getPageRoute('home', locale);
  const toolsPath = getPageRoute('tools', locale);
  const aboutPath = getPageRoute('about', locale);
  const guidesPath = getPageRoute('guides', locale);
  const helpPath = getPageRoute('help', locale);
  const privacyPath = getPageRoute('privacy', locale);
  const termsPath = getPageRoute('terms', locale);

  return (
    <footer className="bg-[#19283B] text-slate-200">
      <Container>
        <div className="grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6 lg:py-14">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to={homePath} className="inline-block" aria-label="PIDEXO">
              {!logoFailed ? (
                <img
                  src={APP_CONFIG.brandAssets.logoDarkBgColorIcon}
                  alt="PIDEXO"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="h-12 w-auto object-contain"
                />
              ) : (
                <div>
                  <span className="text-2xl font-extrabold tracking-tight text-white">
                    PIDEXO
                  </span>
                  <p className="mt-1 text-xs text-slate-300">{t.meta.tagline}</p>
                </div>
              )}
            </Link>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <LanguageSwitcher variant="dark" />
            </div>

            <div>
              <PWAInstallButton variant="dark" />
            </div>
          </div>

          {/* Tools Column */}
          <div className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-6">
            <h3 className="text-sm font-semibold text-white">{t.footer.toolsHeading}</h3>
            <ul className="mt-3.5 space-y-2 text-sm text-slate-300">
              {featuredTools.map((tool) => (
                <li key={tool.id}>
                  <Link
                    to={getToolRoute(tool.id, locale)}
                    className="inline-flex min-h-[32px] items-center hover:text-white transition-colors"
                  >
                    {t.tools[tool.id].title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={toolsPath}
                  className="inline-flex min-h-[32px] items-center gap-1.5 font-medium text-[#00A58F] hover:text-white transition-colors"
                >
                  <span>{t.footer.viewAll}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* About Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">{t.footer.aboutHeading}</h3>
            <ul className="mt-3.5 space-y-2 text-sm text-slate-300">
              <li>
                <Link
                  to={aboutPath}
                  className="inline-flex min-h-[32px] items-center hover:text-white transition-colors"
                >
                  {t.footer.ourMission}
                </Link>
              </li>
              <li>
                <Link
                  to={`${aboutPath}#principles`}
                  className="inline-flex min-h-[32px] items-center hover:text-white transition-colors"
                >
                  {t.footer.advantages}
                </Link>
              </li>
              <li>
                <Link
                  to={guidesPath}
                  className="inline-flex min-h-[32px] items-center hover:text-white transition-colors"
                >
                  {t.guides.navLabel}
                </Link>
              </li>
              <li>
                <Link
                  to={helpPath}
                  className="inline-flex min-h-[32px] items-center hover:text-white transition-colors"
                >
                  {t.footer.faq}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">{t.footer.contactHeading}</h3>
            <ul className="mt-3.5 space-y-2 text-sm text-slate-300">
              <li>
                <a
                  href={`mailto:${APP_CONFIG.contactEmail}`}
                  className="inline-flex min-h-[32px] items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>{t.footer.contactUs}</span>
                </a>
              </li>
              <li>
                <Link
                  to={helpPath}
                  className="inline-flex min-h-[32px] items-center gap-2 hover:text-white transition-colors"
                >
                  <HelpCircle className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>{t.footer.help}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-6">
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link
                  to={privacyPath}
                  className="inline-flex min-h-[32px] items-center underline decoration-slate-500 underline-offset-4 hover:text-white transition-colors"
                >
                  {t.footer.privacyPolicy}
                </Link>
              </li>
              <li>
                <Link
                  to={termsPath}
                  className="inline-flex min-h-[32px] items-center underline decoration-slate-500 underline-offset-4 hover:text-white transition-colors"
                >
                  {t.footer.termsOfUse}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.copyright}</p>
          <p className="inline-flex items-center gap-1.5">
            <span>{t.footer.madeWithCare}</span>
            <Heart className="h-3.5 w-3.5 fill-[#00A58F] text-[#00A58F]" aria-hidden="true" />
          </p>
        </div>
      </Container>
    </footer>
  );
};

