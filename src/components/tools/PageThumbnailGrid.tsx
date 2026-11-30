import React from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCw, Trash2 } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import type { PageThumbnail } from '../../services/pdf/pdf-engine.interface';

export interface EditablePageItem {
  id: string;
  pageNumber: number;
  dataUrl: string;
  extraRotation: 0 | 90 | 180 | 270;
}

interface SelectionGridProps {
  mode: 'select';
  thumbnails: PageThumbnail[];
  selectedPages: number[];
  previewExtraRotation?: number;
  onTogglePage: (pageNumber: number) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
}

interface OrganizeGridProps {
  mode: 'organize' | 'remove';
  items: EditablePageItem[];
  onMoveItem: (index: number, direction: -1 | 1) => void;
  onRotateItem: (index: number) => void;
  onRemoveItem: (index: number) => void;
  onRestoreAll: () => void;
}

type PageThumbnailGridProps = SelectionGridProps | OrganizeGridProps;

export const PageThumbnailGrid: React.FC<PageThumbnailGridProps> = (props) => {
  const { locale, t } = useLanguage();

  const getPageAlt = (pageNumber: number): string => {
    switch (locale) {
      case 'pt':
        return `Pré-visualização da página ${pageNumber}`;
      case 'es':
        return `Vista previa de la página ${pageNumber}`;
      case 'fr':
        return `Aperçu de la page ${pageNumber}`;
      default:
        return `Preview of page ${pageNumber}`;
    }
  };

  if (props.mode === 'select') {
    const {
      thumbnails,
      selectedPages,
      previewExtraRotation = 0,
      onTogglePage,
      onSelectAll,
      onDeselectAll,
    } = props;

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-[#19283B] tabular-nums">
            {selectedPages.length} / {thumbnails.length} {t.workspace.selectedPagesCount}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSelectAll}
              className="min-h-[38px] rounded-lg border border-[#E7ECEA] bg-white px-3 text-xs font-medium text-[#19283B] hover:bg-[#F5F7F6] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F]"
            >
              {t.workspace.selectAllPages}
            </button>
            <button
              type="button"
              onClick={onDeselectAll}
              className="min-h-[38px] rounded-lg border border-[#E7ECEA] bg-white px-3 text-xs font-medium text-[#4B5964] hover:bg-[#F5F7F6] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F]"
            >
              {t.workspace.deselectAllPages}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {thumbnails.map((thumb) => {
            const isSelected = selectedPages.includes(thumb.pageNumber);
            const appliedAngle = isSelected ? previewExtraRotation : 0;

            return (
              <button
                key={thumb.pageNumber}
                type="button"
                onClick={() => onTogglePage(thumb.pageNumber)}
                aria-pressed={isSelected}
                className={`group relative flex flex-col items-center rounded-xl border p-2.5 text-center transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F] ${
                  isSelected
                    ? 'border-[#00A58F] bg-[#ECF7F5] ring-2 ring-[#00A58F]/20'
                    : 'border-[#E7ECEA] bg-white hover:border-[#00A58F]/50'
                }`}
              >
                <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-lg bg-[#F5F7F6]">
                  <img
                    src={thumb.dataUrl}
                    alt={getPageAlt(thumb.pageNumber)}
                    style={{ transform: `rotate(${appliedAngle}deg)` }}
                    className="max-h-full max-w-full object-contain transition-transform duration-150"
                  />
                  {isSelected && (
                    <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#00A58F] text-white shadow-xs">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  )}
                </div>
                <span className="mt-2 text-xs font-semibold text-[#19283B] tabular-nums">
                  {thumb.pageNumber}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const { mode, items, onMoveItem, onRotateItem, onRemoveItem, onRestoreAll } = props;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#19283B] tabular-nums">
          {items.length} {t.workspace.organizeOptions.remainingPages}
        </p>
        <button
          type="button"
          onClick={onRestoreAll}
          className="min-h-[38px] rounded-lg border border-[#E7ECEA] bg-white px-3 text-xs font-medium text-[#19283B] hover:bg-[#F5F7F6] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F]"
        >
          {t.workspace.organizeOptions.restoreAll}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="flex flex-col rounded-xl border border-[#E7ECEA] bg-white p-2.5"
          >
            <div className="flex h-36 w-full items-center justify-center overflow-hidden rounded-lg bg-[#F5F7F6]">
              <img
                src={item.dataUrl}
                alt={getPageAlt(item.pageNumber)}
                style={{ transform: `rotate(${item.extraRotation}deg)` }}
                className="max-h-full max-w-full object-contain transition-transform duration-150"
              />
            </div>

            <div className="mt-2 flex items-center justify-between px-1">
              <span className="text-xs font-semibold text-[#19283B] tabular-nums">
                #{idx + 1} ({item.pageNumber})
              </span>
              {item.extraRotation !== 0 && (
                <span className="text-[11px] font-medium text-[#008573] tabular-nums">
                  +{item.extraRotation}°
                </span>
              )}
            </div>

            <div className="mt-2 flex items-center justify-between gap-1 border-t border-[#E7ECEA] pt-2">
              {mode === 'organize' && (
                <>
                  <button
                    type="button"
                    onClick={() => onMoveItem(idx, -1)}
                    disabled={idx === 0}
                    aria-label={t.workspace.organizeOptions.moveLeft}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#4B5964] hover:bg-[#F5F7F6] hover:text-[#19283B] disabled:opacity-30 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#00A58F]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onMoveItem(idx, 1)}
                    disabled={idx === items.length - 1}
                    aria-label={t.workspace.organizeOptions.moveRight}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#4B5964] hover:bg-[#F5F7F6] hover:text-[#19283B] disabled:opacity-30 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#00A58F]"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRotateItem(idx)}
                    aria-label={t.workspace.organizeOptions.rotatePage}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#4B5964] hover:bg-[#ECF7F5] hover:text-[#008573] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#00A58F]"
                  >
                    <RotateCw className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => onRemoveItem(idx)}
                disabled={items.length <= 1}
                aria-label={t.workspace.organizeOptions.removePage}
                className={`flex h-9 items-center justify-center rounded-lg text-[#4B5964] hover:bg-red-50 hover:text-red-600 disabled:opacity-30 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#00A58F] ${
                  mode === 'remove' ? 'w-full gap-1.5 text-xs font-medium' : 'w-9'
                }`}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                {mode === 'remove' && <span>{t.workspace.organizeOptions.removePage}</span>}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

