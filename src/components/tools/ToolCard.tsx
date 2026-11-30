import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getToolRoute } from '../../config/routes.config';
import { useLanguage } from '../../contexts/LanguageContext';
import type { ToolDefinition } from '../../types/tool.types';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolDefinition;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const { locale, t } = useLanguage();
  const copy = t.tools[tool.id];

  return (
    <Link
      to={getToolRoute(tool.id, locale)}
      className="group flex min-h-[84px] items-center justify-between gap-4 rounded-xl border border-[#E7ECEA] bg-white px-5 py-4 transition-all duration-150 hover:border-[#00A58F]/60 hover:shadow-[0_6px_18px_rgba(25,40,59,0.06)] active:scale-[0.99]"
    >
      <div className="flex min-w-0 items-center gap-4">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-transform duration-150 group-hover:scale-105"
          style={{ backgroundColor: tool.accentBg, color: tool.accentColor }}
        >
          <ToolIcon toolId={tool.id} className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-base font-bold text-[#19283B] transition-colors group-hover:text-[#00A58F]">
              {copy.title}
            </h3>
            {!tool.isImplemented && (
              <span className="shrink-0 text-xs font-medium text-[#697782]">
                · {t.catalog.comingSoonTag}
              </span>
            )}
          </div>
          <p className="mt-0.5 line-clamp-2 text-sm leading-snug text-[#697782]">
            {copy.shortDescription}
          </p>
        </div>
      </div>

      <ArrowRight
        className="h-4 w-4 shrink-0 text-[#697782] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#00A58F]"
        aria-hidden="true"
      />
    </Link>
  );
};
