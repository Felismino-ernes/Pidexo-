import React, { useState } from 'react';
import { Loader2, Search, X } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface ToolSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
}

export const ToolSearchBar: React.FC<ToolSearchBarProps> = ({
  value,
  onChange,
  onSubmit,
}) => {
  const { t } = useLanguage();
  const [isSearching, setIsSearching] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setIsSearching(true);
    onSubmit(value);
    window.setTimeout(() => {
      setIsSearching(false);
    }, 180);
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="flex w-full max-w-xl items-center rounded-full border border-[#E7ECEA] bg-white p-1.5 shadow-[0_1px_3px_rgba(25,40,59,0.04)] transition-colors focus-within:border-[#00A58F] focus-within:ring-2 focus-within:ring-[#00A58F]/15"
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5 pl-3.5">
        <Search className="h-5 w-5 shrink-0 text-[#697782]" aria-hidden="true" />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t.hero.searchPlaceholder}
          aria-label={t.hero.searchPlaceholder}
          className="h-10 w-full min-w-0 bg-transparent text-sm text-[#19283B] placeholder:text-[#697782] focus:outline-none sm:text-base"
        />
        {value.trim().length > 0 && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label={t.hero.searchClear}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#697782] hover:bg-[#F5F7F6] hover:text-[#19283B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <button
        type="submit"
        disabled={isSearching}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#19283B] px-5 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#243750] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer sm:px-6"
      >
        {isSearching && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{t.hero.searchButton}</span>
      </button>
    </form>
  );
};
