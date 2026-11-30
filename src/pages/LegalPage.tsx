import React, { useEffect } from 'react';
import { Container } from '../components/common/Container';
import { Breadcrumb } from '../components/navigation/Breadcrumb';
import { getPageAlternates, getPageRoute } from '../config/routes.config';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeo } from '../hooks/useSeo';
import { getTranslations } from '../services/i18n/i18n.service';
import { getToolPagesBundle } from '../services/i18n/tool-pages';
import { getOrigin } from '../services/seo/seo.service';
import { buildBreadcrumbSchema } from '../services/seo/structured-data.service';
import type { SupportedLocale } from '../types/i18n.types';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  routeLocale?: SupportedLocale;
}

export default function LegalPage({ mode, routeLocale }: LegalPageProps) {
  const { locale: contextLocale, setLocale } = useLanguage();
  const activeLocale = routeLocale ?? contextLocale;
  const activeT = getTranslations(activeLocale);
  const homeLabel = getToolPagesBundle(activeLocale).ui.breadcrumbHome;

  useEffect(() => {
    if (routeLocale && routeLocale !== contextLocale) {
      setLocale(routeLocale);
    }
  }, [routeLocale, contextLocale, setLocale]);

  const isPrivacy = mode === 'privacy';
  const pageKey = isPrivacy ? 'privacy' : 'terms';
  const title = isPrivacy ? activeT.legal.privacyTitle : activeT.legal.termsTitle;
  const description = isPrivacy
    ? activeT.legal.privacyDescription
    : activeT.legal.termsDescription;
  const updated = isPrivacy ? activeT.legal.privacyUpdated : activeT.legal.termsUpdated;
  const sections = isPrivacy ? activeT.legal.privacySections : activeT.legal.termsSections;

  const origin = getOrigin();
  const homePath = getPageRoute('home', activeLocale);
  const canonicalPath = getPageRoute(pageKey, activeLocale);

  useSeo({
    title: `${title} | PIDEXO`,
    description,
    canonicalPath,
    alternates: getPageAlternates(pageKey),
    structuredData: [
      buildBreadcrumbSchema(origin, [
        { label: homeLabel, path: homePath },
        { label: title, path: canonicalPath },
      ]),
    ],
  });

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <article className="mx-auto max-w-3xl space-y-8">
          <Breadcrumb
            items={[
              { label: homeLabel, to: homePath },
              { label: title },
            ]}
          />

          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#19283B] sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 text-sm text-[#4B5964]">{updated}</p>
          </div>

          <div className="space-y-6 rounded-2xl border border-[#E7ECEA] bg-white p-6 sm:p-8">
            {sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="text-lg font-bold text-[#19283B]">
                  {section.heading}
                </h2>
                <p className="text-sm leading-relaxed text-[#4B5964]">{section.body}</p>
              </section>
            ))}
          </div>
        </article>
      </Container>
    </section>
  );
}
