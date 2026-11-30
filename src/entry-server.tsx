import React from 'react';
import { renderToString } from 'react-dom/server';
import { Route, Routes, StaticRouter, useParams } from 'react-router-dom';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import {
  ROUTES,
  resolvePageKeyByExactSlug,
  resolveToolIdByExactSlug,
} from './config/routes.config';
import { LanguageProvider } from './contexts/LanguageContext';
import {
  type CollectedSeoPayload,
  SeoCollectorProvider,
} from './contexts/SeoCollectorContext';
import { WorkspaceStatusProvider } from './contexts/WorkspaceStatusContext';
import { MainLayout } from './layouts/MainLayout';
import AboutPage from './pages/AboutPage';
import GuideArticlePage from './pages/GuideArticlePage';
import GuidesIndexPage from './pages/GuidesIndexPage';
import HelpPage from './pages/HelpPage';
import HomePage from './pages/HomePage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';
import ToolWorkspacePage from './pages/ToolWorkspacePage';
import ToolsCatalogPage from './pages/ToolsCatalogPage';
import { isSupportedLocale } from './services/i18n/i18n.service';
import type { SupportedLocale } from './types/i18n.types';

const SsrLocalizedHome: React.FC = () => {
  const { locale: routeLocale } = useParams<{ locale: string }>();
  if (!routeLocale || !isSupportedLocale(routeLocale)) {
    return <NotFoundPage />;
  }
  return <HomePage routeLocale={routeLocale} />;
};

const SsrLocalizedSegment: React.FC = () => {
  const { locale: routeLocale, slug } = useParams<{ locale: string; slug: string }>();
  if (!routeLocale || !isSupportedLocale(routeLocale) || !slug) {
    return <NotFoundPage />;
  }

  const pageKey = resolvePageKeyByExactSlug(routeLocale, slug);
  if (pageKey === 'tools') return <ToolsCatalogPage routeLocale={routeLocale} />;
  if (pageKey === 'guides') return <GuidesIndexPage routeLocale={routeLocale} />;
  if (pageKey === 'about') return <AboutPage routeLocale={routeLocale} />;
  if (pageKey === 'help') return <HelpPage routeLocale={routeLocale} />;
  if (pageKey === 'privacy') return <LegalPage mode="privacy" routeLocale={routeLocale} />;
  if (pageKey === 'terms') return <LegalPage mode="terms" routeLocale={routeLocale} />;

  const toolId = resolveToolIdByExactSlug(routeLocale, slug);
  if (toolId) {
    return <ToolWorkspacePage />;
  }

  return <NotFoundPage />;
};

const SsrLocalizedGuideArticle: React.FC = () => {
  const { locale: routeLocale, sectionSlug, articleSlug } = useParams<{
    locale: string;
    sectionSlug: string;
    articleSlug: string;
  }>();

  if (!routeLocale || !isSupportedLocale(routeLocale) || !sectionSlug || !articleSlug) {
    return <NotFoundPage />;
  }

  if (resolvePageKeyByExactSlug(routeLocale, sectionSlug) !== 'guides') {
    return <NotFoundPage />;
  }

  return <GuideArticlePage routeLocale={routeLocale} articleSlugProp={articleSlug} />;
};

function detectLocaleFromUrlPath(urlPath: string): SupportedLocale {
  const first = urlPath.split('/').filter(Boolean)[0]?.toLowerCase();
  if (first && isSupportedLocale(first)) {
    return first;
  }
  return 'pt';
}

export interface RenderedRouteResult {
  html: string;
  seo: CollectedSeoPayload | null;
}

export function renderRoute(urlPath: string): RenderedRouteResult {
  let collected: CollectedSeoPayload | null = null;
  const initialLocale = detectLocaleFromUrlPath(urlPath);

  const html = renderToString(
    <ErrorBoundary>
      <SeoCollectorProvider
        onCollect={(payload) => {
          collected = payload;
        }}
      >
        <LanguageProvider initialLocale={initialLocale}>
          <WorkspaceStatusProvider>
            <StaticRouter location={urlPath}>
              <MainLayout>
                <Routes>
                  <Route path={ROUTES.HOME} element={<HomePage routeLocale="pt" />} />
                  <Route path={ROUTES.LOCALIZED_HOME} element={<SsrLocalizedHome />} />
                  <Route path={ROUTES.LOCALIZED_SEGMENT} element={<SsrLocalizedSegment />} />
                  <Route
                    path={ROUTES.LOCALIZED_GUIDE_ARTICLE}
                    element={<SsrLocalizedGuideArticle />}
                  />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </MainLayout>
            </StaticRouter>
          </WorkspaceStatusProvider>
        </LanguageProvider>
      </SeoCollectorProvider>
    </ErrorBoundary>
  );

  return { html, seo: collected };
}
