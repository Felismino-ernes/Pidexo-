import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  FileCheck2,
  Lock,
  MousePointerClick,
  UploadCloud,
  Zap,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { AdsterraBanner } from '../components/ads';
import { Container } from '../components/common/Container';
import { SectionHeader } from '../components/common/SectionHeader';
import { PWAInstallButton } from '../components/pwa/PWAInstallButton';
import { HeroIllustration } from '../components/tools/HeroIllustration';
import { ToolGrid } from '../components/tools/ToolGrid';
import { ToolIcon } from '../components/tools/ToolIcon';
import { ToolSearchBar } from '../components/tools/ToolSearchBar';
import {
  getGuideRoute,
  getPageAlternates,
  getPageRoute,
  getToolRoute,
} from '../config/routes.config';
import { PDF_TOOLS } from '../config/tools.config';
import { useLanguage } from '../contexts/LanguageContext';
import { getGuidesList } from '../data/guides';
import { useSeo } from '../hooks/useSeo';
import { getTranslations } from '../services/i18n/i18n.service';
import { getOrigin } from '../services/seo/seo.service';
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
} from '../services/seo/structured-data.service';
import type { SupportedLocale } from '../types/i18n.types';
import type { ToolCategory } from '../types/tool.types';

interface HomePageProps {
  routeLocale?: SupportedLocale;
}

export default function HomePage({ routeLocale }: HomePageProps) {
  const { locale: contextLocale, setLocale } = useLanguage();
  const activeLocale = routeLocale ?? contextLocale;
  const activeT = getTranslations(activeLocale);
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | ToolCategory>('all');

  useEffect(() => {
    if (routeLocale && routeLocale !== contextLocale) {
      setLocale(routeLocale);
    }
  }, [routeLocale, contextLocale, setLocale]);

  const origin = getOrigin();

  useSeo({
    title: activeT.meta.defaultTitle,
    description: activeT.meta.defaultDescription,
    canonicalPath: getPageRoute('home', activeLocale),
    alternates: getPageAlternates('home'),
    structuredData: [
      buildWebSiteSchema(origin, activeLocale, activeT.meta.defaultDescription),
      buildOrganizationSchema(origin),
    ],
  });

  useEffect(() => {
    if (location.hash === '#how-it-works') {
      const target = document.getElementById('how-it-works');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location.hash]);

  const quickTools = PDF_TOOLS.filter((tool) => tool.quickAccess);
  const popularTools = PDF_TOOLS.filter((tool) => tool.popular);
  const visibleTools = searchQuery.trim().length > 0 ? PDF_TOOLS : popularTools;
  const toolsPath = getPageRoute('tools', activeLocale);
  const guidesPath = getPageRoute('guides', activeLocale);
  const featuredGuides = getGuidesList(activeLocale).slice(0, 3);

  const handleSearchSubmit = () => {
    const toolsSection = document.getElementById('tools-section');
    if (toolsSection) {
      toolsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#E7ECEA] bg-gradient-to-b from-white to-[#F5F7F6]/60 py-10 sm:py-14 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="text-4xl font-extrabold tracking-tight text-[#19283B] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                {activeT.hero.headlineStart}{' '}
                <span className="text-[#00A58F]">{activeT.hero.headlineAccent}</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#697782] sm:text-lg">
                {activeT.hero.subtitle}
              </p>

              <div className="mt-7">
                <ToolSearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  onSubmit={handleSearchSubmit}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <PWAInstallButton variant="light" />
              </div>

              {/* Most used tools */}
              <div className="mt-8">
                <p className="text-sm font-semibold text-[#19283B]">{activeT.hero.mostUsedLabel}</p>
                <div className="mt-3 grid grid-cols-2 divide-y divide-[#E7ECEA] rounded-xl border border-[#E7ECEA] bg-white sm:grid-cols-5 sm:divide-x sm:divide-y-0">
                  {quickTools.map((tool) => (
                    <Link
                      key={tool.id}
                      to={getToolRoute(tool.id, activeLocale)}
                      className="group flex min-h-[76px] flex-col items-center justify-center gap-2 px-3 py-3 text-center transition-colors duration-150 hover:bg-[#F5F7F6]"
                    >
                      <ToolIcon
                        toolId={tool.id}
                        className="h-5 w-5 text-[#19283B] transition-colors group-hover:text-[#00A58F]"
                      />
                      <span className="text-xs font-semibold leading-tight text-[#19283B]">
                        {activeT.tools[tool.id].title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroIllustration />
            </div>
          </div>
        </Container>
      </section>

      {/* Popular Tools Grid (9 Cards in 3 Columns on Desktop) */}
      <section id="tools-section" className="py-12 sm:py-16">
        <Container>
          <SectionHeader
            title={activeT.catalog.sectionTitle}
            subtitle={activeT.catalog.sectionSubtitle}
            action={
              <Link
                to={toolsPath}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#00A58F] transition-colors hover:text-[#19283B] whitespace-nowrap"
              >
                <span>{activeT.catalog.viewAllTools}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-7">
            <ToolGrid
              tools={visibleTools}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              showCategoryTabs={searchQuery.trim().length > 0 || selectedCategory !== 'all'}
            />
          </div>
        </Container>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-4 sm:py-8">
        <Container>
          <div className="rounded-2xl border border-[#D4EBE7] bg-[#ECF7F5] px-6 py-9 sm:px-10 sm:py-11">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4">
                <h2 className="text-2xl font-bold tracking-tight text-[#19283B] sm:text-3xl">
                  {activeT.howItWorks.title}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[#4B5964]">
                  {activeT.howItWorks.subtitle}
                </p>
                <div className="mt-6">
                  <Link
                    to={toolsPath}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#19283B] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#243750] active:scale-[0.98] whitespace-nowrap"
                  >
                    <span>{activeT.howItWorks.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8 lg:gap-0 lg:divide-x lg:divide-[#D4EBE7]">
                {activeT.howItWorks.steps.map((step, index) => (
                  <div
                    key={step.number}
                    className="relative flex flex-col items-center px-4 text-center"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#00A58F] text-xs font-bold text-white tabular-nums">
                      {step.number}
                    </span>
                    <h3 className="mt-3 text-base font-bold text-[#19283B]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B5964]">
                      {step.description}
                    </p>
                    <div className="mt-5 flex h-14 w-14 items-center justify-center rounded-xl border border-[#D4EBE7] bg-white text-[#19283B]">
                      {index === 0 && (
                        <MousePointerClick className="h-6 w-6 text-[#00A58F]" aria-hidden="true" />
                      )}
                      {index === 1 && (
                        <UploadCloud className="h-6 w-6 text-[#00A58F]" aria-hidden="true" />
                      )}
                      {index === 2 && (
                        <FileCheck2 className="h-6 w-6 text-[#00A58F]" aria-hidden="true" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Practical Editorial Guides Teaser */}
      <section className="py-10 sm:py-12">
        <Container>
          <SectionHeader
            title={activeT.guides.homeTeaserTitle}
            subtitle={activeT.guides.homeTeaserSubtitle}
            action={
              <Link
                to={guidesPath}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#00A58F] transition-colors hover:text-[#19283B] whitespace-nowrap"
              >
                <span>{activeT.guides.allGuidesLink}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.id}
                to={getGuideRoute(guide.id, activeLocale)}
                className="group flex flex-col justify-between rounded-xl border border-[#E7ECEA] bg-white p-5 transition-all duration-150 hover:border-[#00A58F]/60 hover:shadow-[0_6px_18px_rgba(25,40,59,0.05)]"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008573]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{activeT.guides.breadcrumbGuides}</span>
                  </span>
                  <h3 className="mt-2 text-base font-bold leading-snug text-[#19283B] group-hover:text-[#00A58F] transition-colors">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#4B5964]">
                    {guide.excerpt}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#19283B] group-hover:text-[#00A58F]">
                  <span>{activeT.guides.readArticle}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Trust & Care Section */}
      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#19283B] sm:text-4xl">
                {activeT.trust.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5964]">
                {activeT.trust.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-7">
              {activeT.trust.items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col items-center rounded-xl border border-[#E7ECEA] bg-white p-5 text-center"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ECF7F5] text-[#00A58F]">
                    {item.id === 'simplicity' && <Check className="h-5 w-5" aria-hidden="true" />}
                    {item.id === 'privacy' && <Lock className="h-5 w-5" aria-hidden="true" />}
                    {item.id === 'accessibility' && <Zap className="h-5 w-5" aria-hidden="true" />}
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#19283B]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B5964]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Discrete Advertising Area (between main content and footer) */}
      <section className="pb-10 pt-2 sm:pb-12">
        <Container>
          <AdsterraBanner placement="content" />
        </Container>
      </section>
    </div>
  );
}
