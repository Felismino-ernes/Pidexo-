import React, { useEffect } from 'react';
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AdSlotContent } from '../components/ads';
import { Container } from '../components/common/Container';
import { Breadcrumb } from '../components/navigation/Breadcrumb';
import { ToolCard } from '../components/tools/ToolCard';
import {
  getGuideAlternates,
  getGuideRoute,
  getPageRoute,
} from '../config/routes.config';
import { getToolById } from '../config/tools.config';
import { useLanguage } from '../contexts/LanguageContext';
import { resolveGuideBySlug } from '../data/guides';
import { useSeo } from '../hooks/useSeo';
import { getTranslations, isSupportedLocale } from '../services/i18n/i18n.service';
import { getOrigin } from '../services/seo/seo.service';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
} from '../services/seo/structured-data.service';
import type { SupportedLocale } from '../types/i18n.types';
import type { ToolDefinition } from '../types/tool.types';
import NotFoundPage from './NotFoundPage';

interface GuideArticlePageProps {
  routeLocale?: SupportedLocale;
  articleSlugProp?: string;
}

export default function GuideArticlePage({
  routeLocale,
  articleSlugProp,
}: GuideArticlePageProps) {
  const params = useParams<{ locale?: string; articleSlug?: string }>();
  const { locale: contextLocale, setLocale } = useLanguage();

  const effectiveLocaleParam = routeLocale ?? params.locale;
  const hasValidLocale = !effectiveLocaleParam || isSupportedLocale(effectiveLocaleParam);
  const activeLocale: SupportedLocale =
    effectiveLocaleParam && isSupportedLocale(effectiveLocaleParam)
      ? effectiveLocaleParam
      : contextLocale;

  const slug = articleSlugProp ?? params.articleSlug ?? '';
  const resolved = hasValidLocale ? resolveGuideBySlug(activeLocale, slug) : undefined;
  const activeT = getTranslations(activeLocale);

  useEffect(() => {
    if (routeLocale && routeLocale !== contextLocale) {
      setLocale(routeLocale);
    }
  }, [routeLocale, contextLocale, setLocale]);

  const guide = resolved?.guide;
  const origin = getOrigin();
  const homePath = getPageRoute('home', activeLocale);
  const guidesPath = getPageRoute('guides', activeLocale);
  const canonicalPath = guide ? getGuideRoute(guide.id, activeLocale) : guidesPath;

  useSeo({
    title: guide ? guide.seoTitle : `${activeT.notFound.title} — PIDEXO`,
    description: guide ? guide.seoDescription : activeT.notFound.description,
    canonicalPath,
    ogType: guide ? 'article' : 'website',
    noIndex: !guide || !hasValidLocale,
    alternates: guide ? getGuideAlternates(guide.id) : undefined,
    structuredData: guide
      ? [
          buildArticleSchema(origin, activeLocale, guide, canonicalPath),
          buildBreadcrumbSchema(origin, [
            { label: activeT.guides.breadcrumbHome, path: homePath },
            { label: activeT.guides.breadcrumbGuides, path: guidesPath },
            { label: guide.title, path: canonicalPath },
          ]),
        ]
      : undefined,
  });

  if (!hasValidLocale || !resolved) {
    return <NotFoundPage />;
  }

  if (!resolved.isExactLocaleSlug) {
    return <Navigate to={getGuideRoute(resolved.guide.id, activeLocale)} replace />;
  }

  const relatedTools = resolved.guide.relatedToolIds
    .map((id) => getToolById(id))
    .filter((item): item is ToolDefinition => Boolean(item));

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <div className="mx-auto max-w-3xl space-y-10">
          <Breadcrumb
            items={[
              { label: activeT.guides.breadcrumbHome, to: homePath },
              { label: activeT.guides.breadcrumbGuides, to: guidesPath },
              { label: resolved.guide.title },
            ]}
          />

          <article className="space-y-8">
            <header className="space-y-4 border-b border-[#E7ECEA] pb-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#4B5964]">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-[#00A58F]" aria-hidden="true" />
                  <span>
                    {resolved.guide.readingTimeMinutes} {activeT.guides.minRead}
                  </span>
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={resolved.guide.updatedAt}>
                  {activeT.guides.updatedLabel} {resolved.guide.updatedAt}
                </time>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-[#19283B] sm:text-4xl">
                {resolved.guide.title}
              </h1>

              <p className="text-base leading-relaxed text-[#4B5964] sm:text-lg">
                {resolved.guide.excerpt}
              </p>
            </header>

            <div className="space-y-8">
              {resolved.guide.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="text-xl font-bold text-[#19283B] sm:text-2xl">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="text-base leading-relaxed text-[#4B5964]">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-3 space-y-2.5 rounded-2xl border border-[#E7ECEA] bg-white p-5">
                      {section.bullets.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#19283B] sm:text-base"
                        >
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-[#00A58F]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <aside className="rounded-2xl border border-[#D4EBE7] bg-[#ECF7F5] p-6">
              <h2 className="text-sm font-bold uppercase tracking-wide text-[#008573]">
                {activeT.guides.keyTakeawayTitle}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#19283B]">
                {resolved.guide.keyTakeaway}
              </p>
            </aside>
          </article>

          <AdSlotContent />

          {relatedTools.length > 0 && (
            <section aria-labelledby="guide-related-tools" className="space-y-4 border-t border-[#E7ECEA] pt-8">
              <h2 id="guide-related-tools" className="text-xl font-bold text-[#19283B]">
                {activeT.guides.relatedToolsTitle}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {relatedTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </section>
          )}

          <div className="border-t border-[#E7ECEA] pt-6">
            <Link
              to={guidesPath}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#19283B] hover:text-[#00A58F] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{activeT.guides.allGuidesLink}</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
