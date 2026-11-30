import React, { useEffect } from 'react';
import { Container } from '../components/common/Container';
import { Breadcrumb } from '../components/navigation/Breadcrumb';
import { getPageAlternates, getPageRoute } from '../config/routes.config';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeo } from '../hooks/useSeo';
import { getTranslations } from '../services/i18n/i18n.service';
import { getToolPagesBundle } from '../services/i18n/tool-pages';
import { getOrigin } from '../services/seo/seo.service';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from '../services/seo/structured-data.service';
import type { SupportedLocale } from '../types/i18n.types';

interface AboutPageProps {
  routeLocale?: SupportedLocale;
}

export default function AboutPage({ routeLocale }: AboutPageProps) {
  const { locale: contextLocale, setLocale } = useLanguage();
  const activeLocale = routeLocale ?? contextLocale;
  const activeT = getTranslations(activeLocale);
  const homeLabel = getToolPagesBundle(activeLocale).ui.breadcrumbHome;

  useEffect(() => {
    if (routeLocale && routeLocale !== contextLocale) {
      setLocale(routeLocale);
    }
  }, [routeLocale, contextLocale, setLocale]);

  const origin = getOrigin();
  const homePath = getPageRoute('home', activeLocale);
  const aboutPath = getPageRoute('about', activeLocale);

  useSeo({
    title: activeT.about.seoTitle,
    description: activeT.about.seoDescription,
    canonicalPath: aboutPath,
    alternates: getPageAlternates('about'),
    structuredData: [
      buildOrganizationSchema(origin),
      buildBreadcrumbSchema(origin, [
        { label: homeLabel, path: homePath },
        { label: activeT.about.title, path: aboutPath },
      ]),
    ],
  });

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <div className="mx-auto max-w-3xl space-y-10">
          <Breadcrumb
            items={[
              { label: homeLabel, to: homePath },
              { label: activeT.about.title },
            ]}
          />

          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#19283B] sm:text-4xl">
              {activeT.about.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#4B5964]">{activeT.about.subtitle}</p>
          </div>

          <div className="rounded-2xl border border-[#E7ECEA] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#19283B]">
              {activeT.about.missionTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5964]">
              {activeT.about.missionBody}
            </p>
          </div>

          <div id="principles" className="space-y-6">
            <h2 className="text-2xl font-bold text-[#19283B]">
              {activeT.about.principlesTitle}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {activeT.about.principles.map((principle) => (
                <div
                  key={principle.title}
                  className="rounded-2xl border border-[#E7ECEA] bg-white p-6"
                >
                  <h3 className="text-base font-bold text-[#19283B]">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5964]">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
