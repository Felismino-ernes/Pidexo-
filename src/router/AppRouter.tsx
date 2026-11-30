import React, { Suspense, lazy } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { PageLoader } from '../components/common/PageLoader';
import {
  ROUTES,
  type PageKey,
  getPageRoute,
  getToolRoute,
  resolvePageKeyByAnyLocaleSlug,
  resolvePageKeyByExactSlug,
  resolveToolIdByExactSlug,
  resolveToolIdByLocalizedSlug,
} from '../config/routes.config';
import { getToolBySlug } from '../config/tools.config';
import { useLanguage } from '../contexts/LanguageContext';
import { MainLayout } from '../layouts/MainLayout';
import { isSupportedLocale } from '../services/i18n/i18n.service';

const HomePage = lazy(() => import('../pages/HomePage'));
const ToolsCatalogPage = lazy(() => import('../pages/ToolsCatalogPage'));
const ToolWorkspacePage = lazy(() => import('../pages/ToolWorkspacePage'));
const GuidesIndexPage = lazy(() => import('../pages/GuidesIndexPage'));
const GuideArticlePage = lazy(() => import('../pages/GuideArticlePage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const HelpPage = lazy(() => import('../pages/HelpPage'));
const LegalPage = lazy(() => import('../pages/LegalPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

const RootLocaleRedirect: React.FC = () => {
  const { locale } = useLanguage();
  return <Navigate to={getPageRoute('home', locale)} replace />;
};

const LegacyPageRedirect: React.FC<{ page: PageKey }> = ({ page }) => {
  const { locale } = useLanguage();
  return <Navigate to={getPageRoute(page, locale)} replace />;
};

const LegacyToolRedirect: React.FC = () => {
  const { toolId } = useParams<{ toolId: string }>();
  const { locale } = useLanguage();
  const tool = getToolBySlug(toolId);

  if (!tool) {
    return <NotFoundPage />;
  }

  return <Navigate to={getToolRoute(tool.id, locale)} replace />;
};

const LocalizedHomeRoute: React.FC = () => {
  const { locale: routeLocale } = useParams<{ locale: string }>();

  if (!routeLocale || !isSupportedLocale(routeLocale)) {
    return <NotFoundPage />;
  }

  return <HomePage routeLocale={routeLocale} />;
};

const LocalizedSegmentRoute: React.FC = () => {
  const { locale: routeLocale, slug } = useParams<{ locale: string; slug: string }>();

  if (!routeLocale || !isSupportedLocale(routeLocale) || !slug) {
    return <NotFoundPage />;
  }

  const exactPageKey = resolvePageKeyByExactSlug(routeLocale, slug);
  if (exactPageKey === 'tools') {
    return <ToolsCatalogPage routeLocale={routeLocale} />;
  }
  if (exactPageKey === 'guides') {
    return <GuidesIndexPage routeLocale={routeLocale} />;
  }
  if (exactPageKey === 'about') {
    return <AboutPage routeLocale={routeLocale} />;
  }
  if (exactPageKey === 'help') {
    return <HelpPage routeLocale={routeLocale} />;
  }
  if (exactPageKey === 'privacy') {
    return <LegalPage mode="privacy" routeLocale={routeLocale} />;
  }
  if (exactPageKey === 'terms') {
    return <LegalPage mode="terms" routeLocale={routeLocale} />;
  }

  const crossLocalePageKey = resolvePageKeyByAnyLocaleSlug(slug);
  if (crossLocalePageKey) {
    return <Navigate to={getPageRoute(crossLocalePageKey, routeLocale)} replace />;
  }

  const exactToolId = resolveToolIdByExactSlug(routeLocale, slug);
  if (exactToolId) {
    return <ToolWorkspacePage />;
  }

  const crossLocaleToolId = resolveToolIdByLocalizedSlug(routeLocale, slug);
  if (crossLocaleToolId) {
    return <Navigate to={getToolRoute(crossLocaleToolId, routeLocale)} replace />;
  }

  return <NotFoundPage />;
};

const LocalizedGuideArticleRoute: React.FC = () => {
  const { locale: routeLocale, sectionSlug, articleSlug } = useParams<{
    locale: string;
    sectionSlug: string;
    articleSlug: string;
  }>();

  if (!routeLocale || !isSupportedLocale(routeLocale) || !sectionSlug || !articleSlug) {
    return <NotFoundPage />;
  }

  const exactSection = resolvePageKeyByExactSlug(routeLocale, sectionSlug);
  const anySection = resolvePageKeyByAnyLocaleSlug(sectionSlug);
  if (exactSection !== 'guides' && anySection !== 'guides') {
    return <NotFoundPage />;
  }

  return <GuideArticlePage routeLocale={routeLocale} articleSlugProp={articleSlug} />;
};

export const AppRouter: React.FC = () => {
  return (
    <MainLayout>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path={ROUTES.HOME} element={<RootLocaleRedirect />} />
          <Route path={ROUTES.TOOLS} element={<LegacyPageRedirect page="tools" />} />
          <Route path={ROUTES.GUIDES} element={<LegacyPageRedirect page="guides" />} />
          <Route path={ROUTES.ABOUT} element={<LegacyPageRedirect page="about" />} />
          <Route path={ROUTES.HELP} element={<LegacyPageRedirect page="help" />} />
          <Route path={ROUTES.PRIVACY} element={<LegacyPageRedirect page="privacy" />} />
          <Route path={ROUTES.TERMS} element={<LegacyPageRedirect page="terms" />} />
          <Route path={ROUTES.TOOL_DETAIL_LEGACY} element={<LegacyToolRedirect />} />
          <Route path={ROUTES.LOCALIZED_HOME} element={<LocalizedHomeRoute />} />
          <Route path={ROUTES.LOCALIZED_SEGMENT} element={<LocalizedSegmentRoute />} />
          <Route
            path={ROUTES.LOCALIZED_GUIDE_ARTICLE}
            element={<LocalizedGuideArticleRoute />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
};
