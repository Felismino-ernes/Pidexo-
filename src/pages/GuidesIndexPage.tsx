import React, { useEffect } from 'react';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../components/common/Container';
import { Breadcrumb } from '../components/navigation/Breadcrumb';
import { getGuideRoute, getPageAlternates, getPageRoute } from '../config/routes.config';
import { useLanguage } from '../contexts/LanguageContext';
import { getGuidesList } from '../data/guides';
import { useSeo } from '../hooks/useSeo';
import { getTranslations } from '../services/i18n/i18n.service';
import { getOrigin } from '../services/seo/seo.service';
import { buildBreadcrumbSchema } from '../services/seo/structured-data.service';
import type { SupportedLocale } from '../types/i18n.types';

interface GuidesIndexPageProps {
  routeLocale?: SupportedLocale;
}

export default function GuidesIndexPage({ routeLocale }: GuidesIndexPageProps) {
  const { locale: contextLocale, setLocale } = useLanguage();
  const activeLocale = routeLocale ?? contextLocale;
  const activeT = getTranslations(activeLocale);
  const guides = getGuidesList(activeLocale);

  useEffect(() => {
    if (routeLocale && routeLocale !== contextLocale) {
      setLocale(routeLocale);
    }
  }, [routeLocale, contextLocale, setLocale]);

  const origin = getOrigin();
  const homePath = getPageRoute('home', activeLocale);
  const guidesPath = getPageRoute('guides', activeLocale);

  useSeo({
    title: activeT.guides.seoTitle,
    description: activeT.guides.seoDescription,
    canonicalPath: guidesPath,
    alternates: getPageAlternates('guides'),
    structuredData: [
      buildBreadcrumbSchema(origin, [
        { label: activeT.guides.breadcrumbHome, path: homePath },
        { label: activeT.guides.breadcrumbGuides, path: guidesPath },
      ]),
    ],
  });

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <div className="mx-auto max-w-4xl space-y-8">
          <Breadcrumb
            items={[
              { label: activeT.guides.breadcrumbHome, to: homePath },
              { label: activeT.guides.breadcrumbGuides },
            ]}
          />

          <header className="space-y-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#19283B] sm:text-4xl">
              {activeT.guides.title}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#4B5964] sm:text-lg">
              {activeT.guides.subtitle}
            </p>
          </header>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {guides.map((guide) => (
              <article
                key={guide.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E7ECEA] bg-white p-6 transition-all duration-150 hover:border-[#00A58F]/60 hover:shadow-[0_6px_18px_rgba(25,40,59,0.05)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-xs font-medium text-[#4B5964]">
                    <span className="inline-flex items-center gap-1.5 text-[#008573]">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{activeT.guides.breadcrumbGuides}</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {guide.readingTimeMinutes} {activeT.guides.minRead}
                      </span>
                    </span>
                  </div>

                  <h2 className="text-lg font-bold leading-snug text-[#19283B]">
                    <Link
                      to={getGuideRoute(guide.id, activeLocale)}
                      className="hover:text-[#00A58F] transition-colors"
                    >
                      {guide.title}
                    </Link>
                  </h2>

                  <p className="text-sm leading-relaxed text-[#4B5964]">{guide.excerpt}</p>
                </div>

                <div className="mt-5 border-t border-[#E7ECEA] pt-4">
                  <Link
                    to={getGuideRoute(guide.id, activeLocale)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[#00A58F] hover:text-[#19283B] transition-colors"
                  >
                    <span>{activeT.guides.readArticle}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
