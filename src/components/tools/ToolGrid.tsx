import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import type { ToolCategory, ToolDefinition } from '../../types/tool.types';
import { ToolCard } from './ToolCard';

interface ToolGridProps {
  tools: ToolDefinition[];
  selectedCategory: 'all' | ToolCategory;
  onSelectCategory: (category: 'all' | ToolCategory) => void;
  searchQuery?: string;
  showCategoryTabs?: boolean;
}

export const ToolGrid: React.FC<ToolGridProps> = ({
  tools,
  selectedCategory,
  onSelectCategory,
  searchQuery = '',
  showCategoryTabs = true,
}) => {
  const { t } = useLanguage();

  const categories: Array<{ key: 'all' | ToolCategory; label: string }> = [
    { key: 'all', label: t.catalog.categories.all },
    { key: 'optimize', label: t.catalog.categories.optimize },
    { key: 'convert', label: t.catalog.categories.convert },
    { key: 'organize', label: t.catalog.categories.organize },
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTools = tools.filter((tool) => {
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const localized = t.tools[tool.id];
    return (
      localized.title.toLowerCase().includes(normalizedQuery) ||
      localized.shortDescription.toLowerCase().includes(normalizedQuery) ||
      tool.slug.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div className="space-y-6">
      {showCategoryTabs && (
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E7ECEA] bg-[#F5F7F6] p-1"
          role="tablist"
          aria-label={t.catalog.sectionTitle}
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(cat.key)}
                className={`min-h-[40px] rounded-lg px-4 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#19283B] shadow-xs'
                    : 'text-[#697782] hover:text-[#19283B]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      )}

      {filteredTools.length === 0 ? (
        <div className="rounded-2xl border border-[#E7ECEA] bg-[#F5F7F6] px-6 py-12 text-center">
          <p className="text-sm font-medium text-[#697782]">{t.hero.noResults}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
};
