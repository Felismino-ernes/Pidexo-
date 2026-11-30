import type { ToolId } from './tool.types';

export type SupportedLocale = 'pt' | 'en' | 'es' | 'fr';

export interface LocaleOption {
  code: SupportedLocale;
  label: string;
  nativeName: string;
}

export interface ToolTranslation {
  title: string;
  shortDescription: string;
  longDescription: string;
  actionLabel: string;
  fileRequirementHint: string;
}

export interface TranslationDictionary {
  meta: {
    siteName: string;
    tagline: string;
    defaultTitle: string;
    defaultDescription: string;
  };
  nav: {
    mainNavLabel: string;
    tools: string;
    howItWorks: string;
    about: string;
    help: string;
    getStarted: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    headlineStart: string;
    headlineAccent: string;
    subtitle: string;
    searchPlaceholder: string;
    searchButton: string;
    searchClear: string;
    mostUsedLabel: string;
    noResults: string;
  };
  catalog: {
    sectionTitle: string;
    sectionSubtitle: string;
    allToolsTitle: string;
    allToolsSubtitle: string;
    seoTitle: string;
    seoDescription: string;
    viewAllTools: string;
    comingSoonTag: string;
    categories: {
      all: string;
      optimize: string;
      convert: string;
      organize: string;
    };
  };
  howItWorks: {
    title: string;
    subtitle: string;
    cta: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  trust: {
    title: string;
    subtitle: string;
    items: Array<{
      id: 'simplicity' | 'privacy' | 'accessibility';
      title: string;
      description: string;
    }>;
  };
  workspace: {
    backToTools: string;
    dropzoneTitle: string;
    dropzoneSubtitle: string;
    selectFilesButton: string;
    acceptedFormatsLabel: string;
    maxSizeLabel: string;
    queuedFilesTitle: string;
    clearQueue: string;
    removeFile: string;
    moveUp: string;
    moveDown: string;
    localExecutionLabel: string;
    localPrivacyNote: string;
    processingProgress: string;
    loadingThumbnails: string;
    pagesDetected: string;
    selectedPagesCount: string;
    selectAllPages: string;
    deselectAllPages: string;
    downloadResult: string;
    downloadIndividual: string;
    startOver: string;
    resultReadyTitle: string;
    originalSizeLabel: string;
    outputSizeLabel: string;
    sizeReducedBy: string;
    alreadyOptimizedNote: string;
    needMoreFilesHint: string;
    splitOptions: {
      modeLabel: string;
      rangesMode: string;
      individualMode: string;
      rangesLabel: string;
      rangesPlaceholder: string;
      rangesHelper: string;
    };
    rotateOptions: {
      angleLabel: string;
      applyToLabel: string;
      allPages: string;
      selectedPagesOnly: string;
      deg90: string;
      deg180: string;
      deg270: string;
    };
    organizeOptions: {
      instructions: string;
      removeHint: string;
      restoreAll: string;
      rotatePage: string;
      removePage: string;
      moveLeft: string;
      moveRight: string;
      remainingPages: string;
    };
    jpgToPdfOptions: {
      layoutLabel: string;
      auto: string;
      a4Portrait: string;
      a4Landscape: string;
    };
    pdfToJpgOptions: {
      qualityLabel: string;
      standard: string;
      high: string;
    };
    compressOptions: {
      modeLabel: string;
      structuralTitle: string;
      structuralDesc: string;
      balancedTitle: string;
      balancedDesc: string;
      compactTitle: string;
      compactDesc: string;
      disclaimer: string;
    };
    unavailableConversion: {
      title: string;
      body: string;
      limitationTitle: string;
      limitationBody: string;
      alternativeTitle: string;
      alternativeBody: string;
    };
    validationErrors: {
      invalidType: string;
      fileTooLarge: string;
      tooManyFiles: string;
      emptyFile: string;
    };
    processingErrors: {
      encryptedPdf: string;
      corruptedPdf: string;
      emptySelection: string;
      invalidRange: string;
      allPagesRemoved: string;
      imageDecodeError: string;
      unknownError: string;
    };
  };
  about: {
    title: string;
    subtitle: string;
    seoTitle: string;
    seoDescription: string;
    missionTitle: string;
    missionBody: string;
    principlesTitle: string;
    principles: Array<{
      title: string;
      description: string;
    }>;
  };
  help: {
    title: string;
    subtitle: string;
    seoTitle: string;
    seoDescription: string;
    faqTitle: string;
    faqs: Array<{
      question: string;
      answer: string;
    }>;
    contactTitle: string;
    contactBody: string;
    contactEmail: string;
  };
  legal: {
    privacyTitle: string;
    privacyDescription: string;
    privacyUpdated: string;
    privacySections: Array<{
      heading: string;
      body: string;
    }>;
    termsTitle: string;
    termsDescription: string;
    termsUpdated: string;
    termsSections: Array<{
      heading: string;
      body: string;
    }>;
  };
  ads: {
    label: string;
  };
  pwa: {
    installApp: string;
    installModalTitle: string;
    installModalIntro: string;
    androidStepsTitle: string;
    androidStep1: string;
    androidStep2: string;
    iosStepsTitle: string;
    iosStep1: string;
    iosStep2: string;
    desktopStepsTitle: string;
    desktopStep1: string;
    desktopStep2: string;
    close: string;
    offlineBadge: string;
    offlineLocalReadyNotice: string;
    offlineServerToolNotice: string;
  };
  footer: {
    toolsHeading: string;
    viewAll: string;
    aboutHeading: string;
    ourMission: string;
    advantages: string;
    faq: string;
    contactHeading: string;
    contactUs: string;
    help: string;
    privacyPolicy: string;
    termsOfUse: string;
    copyright: string;
    madeWithCare: string;
  };
  notFound: {
    title: string;
    description: string;
    backHome: string;
  };
  guides: {
    navLabel: string;
    title: string;
    subtitle: string;
    seoTitle: string;
    seoDescription: string;
    breadcrumbHome: string;
    breadcrumbGuides: string;
    readArticle: string;
    minRead: string;
    publishedLabel: string;
    updatedLabel: string;
    relatedToolsTitle: string;
    keyTakeawayTitle: string;
    allGuidesLink: string;
    homeTeaserTitle: string;
    homeTeaserSubtitle: string;
  };
  tools: Record<ToolId, ToolTranslation>;
}
