export interface HreflangAlternate {
  hreflang: string;
  path: string;
}

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  imagePath?: string;
  noIndex?: boolean;
  alternates?: HreflangAlternate[];
  structuredData?: Array<Record<string, unknown>>;
}
