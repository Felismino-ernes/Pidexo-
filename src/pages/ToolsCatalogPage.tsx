import React, { useEffect, useState } from 'react';
import { Container } from '../components/common/Container';
import { SectionHeader } from '../components/common/SectionHeader';
import { Breadcrumb } from '../components/navigation/Breadcrumb';
import { ToolGrid } from '../components/tools/ToolGrid';
import { ToolSearchBar } from '../components/tools/ToolSearchBar';
import { getPageAlternates, getPageRoute } from '../config/routes.config';
import { PDF_TOOLS } from '../config/tools.config';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeo } from '../hooks/useSeo';
import { getTranslations } from '../services/i18n/i18n.service';
import { getToolPagesBundle } from '../services/i18n/tool-pages';
import { getOrigin } from '../services/seo/seo.service';
import { buildBreadcrumbSchema } from '../services/seo/structured-data.service';
import type { SupportedLocale } from '../types/i18n.types';
import type { ToolCategory } from '../types/tool.types';

interface ToolsCatalogPageProps {
  routeLocale?: SupportedLocale;
}

export default function ToolsCatalogPage({ routeLocale }: ToolsCatalogPageProps) {
  const { locale: contextLocale, setLocale } = useLanguage();
  const activeLocale = routeLocale ?? contextLocale;
  const activeT = getTranslations(activeLocale);
  const toolPageUi = getToolPagesBundle(activeLocale).ui;
  const [selectedCategory, setSelectedCategory] = useState<'all' | ToolCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (routeLocale && routeLocale !== contextLocale) {
      setLocale(routeLocale);
    }
  }, [routeLocale, contextLocale, setLocale]);

  const origin = getOrigin();
  const homePath = getPageRoute('home', activeLocale);
  const toolsPath = getPageRoute('tools', activeLocale);

  useSeo({
    title: activeT.catalog.seoTitle,
    description: activeT.catalog.seoDescription,
    canonicalPath: toolsPath,
    alternates: getPageAlternates('tools'),
    structuredData: [
      buildBreadcrumbSchema(origin, [
        { label: toolPageUi.breadcrumbHome, path: homePath },
        { label: toolPageUi.breadcrumbTools, path: toolsPath },
      ]),
    ],
  });

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <div className="space-y-8">
          <Breadcrumb
            items={[
              { label: toolPageUi.breadcrumbHome, to: homePath },
              { label: toolPageUi.breadcrumbTools },
            ]}
          />

          <SectionHeader
            as="h1"
            title={activeT.catalog.allToolsTitle}
            subtitle={activeT.catalog.allToolsSubtitle}
          />

          <ToolSearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onSubmit={setSearchQuery}
          />

          <ToolGrid
            tools={PDF_TOOLS}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
          />
        </div>
      </Container>
    </section>
  );
}
