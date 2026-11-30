import React, { useEffect } from 'react';
import { Mail } from 'lucide-react';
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
  buildFaqSchema,
} from '../services/seo/structured-data.service';
import type { SupportedLocale } from '../types/i18n.types';

interface HelpPageProps {
  routeLocale?: SupportedLocale;
}

export default function HelpPage({ routeLocale }: HelpPageProps) {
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
  const helpPath = getPageRoute('help', activeLocale);

  useSeo({
    title: activeT.help.seoTitle,
    description: activeT.help.seoDescription,
    canonicalPath: helpPath,
    alternates: getPageAlternates('help'),
    structuredData: [
      buildFaqSchema(activeT.help.faqs),
      buildBreadcrumbSchema(origin, [
        { label: homeLabel, path: homePath },
        { label: activeT.help.title, path: helpPath },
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
              { label: activeT.help.title },
            ]}
          />

          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#19283B] sm:text-4xl">
              {activeT.help.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#4B5964]">{activeT.help.subtitle}</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-[#19283B]">{activeT.help.faqTitle}</h2>
            <div className="divide-y divide-[#E7ECEA] rounded-2xl border border-[#E7ECEA] bg-white">
              {activeT.help.faqs.map((item) => (
                <div key={item.question} className="p-6">
                  <h3 className="text-base font-bold text-[#19283B]">
                    {item.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5964]">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#D4EBE7] bg-[#ECF7F5] p-6 sm:p-8">
            <h2 className="text-lg font-bold text-[#19283B]">
              {activeT.help.contactTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5964]">
              {activeT.help.contactBody}
            </p>
            <a
              href={`mailto:${activeT.help.contactEmail}`}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#19283B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#243750]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{activeT.help.contactEmail}</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
