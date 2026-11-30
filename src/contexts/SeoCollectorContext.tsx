import React, { createContext, useContext } from 'react';
import type { SupportedLocale } from '../types/i18n.types';
import type { SeoMetadata } from '../types/seo.types';

export interface CollectedSeoPayload {
  metadata: SeoMetadata;
  locale: SupportedLocale;
}

type SeoCollectorFn = (payload: CollectedSeoPayload) => void;

const SeoCollectorContext = createContext<SeoCollectorFn | null>(null);

export const SeoCollectorProvider: React.FC<{
  onCollect: SeoCollectorFn;
  children: React.ReactNode;
}> = ({ onCollect, children }) => (
  <SeoCollectorContext.Provider value={onCollect}>{children}</SeoCollectorContext.Provider>
);

export function useSeoCollector(): SeoCollectorFn | null {
  return useContext(SeoCollectorContext);
}
