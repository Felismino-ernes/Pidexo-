import type { TranslationDictionary } from '../../../types/i18n.types';

export const enTranslations: TranslationDictionary = {
  meta: {
    siteName: 'PIDEXO',
    tagline: 'Your PDF tasks, made simpler',
    defaultTitle: 'PIDEXO — Your PDF tasks, made simpler',
    defaultDescription:
      'Convert, compress, merge, split, and organize your PDF documents directly in your browser with clarity and privacy.',
  },
  nav: {
    mainNavLabel: 'Primary navigation',
    tools: 'Tools',
    howItWorks: 'How it works',
    about: 'About',
    help: 'Help',
    getStarted: 'Get started',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    languageLabel: 'Language',
  },
  hero: {
    headlineStart: 'Your PDF tasks,',
    headlineAccent: 'made simpler.',
    subtitle:
      'Convert, compress, merge, and organize your PDF documents. Everything in one place, without complications.',
    searchPlaceholder: 'Which task do you want to perform?',
    searchButton: 'Search',
    searchClear: 'Clear search',
    mostUsedLabel: 'Most used tools:',
    noResults: 'No tools matched your search query.',
  },
  catalog: {
    sectionTitle: 'Popular tools',
    sectionSubtitle: 'Choose a tool and complete your document task in seconds.',
    allToolsTitle: 'All PDF tools',
    allToolsSubtitle:
      'Explore the full toolkit designed to optimize, convert, and organize your files.',
    seoTitle: 'All free online PDF tools | PIDEXO',
    seoDescription:
      'Browse all PIDEXO PDF utilities: compress, merge, split, rotate, organize pages, and convert images right inside your browser.',
    viewAllTools: 'View all',
    comingSoonTag: 'Next phase',
    categories: {
      all: 'All',
      optimize: 'Optimize',
      convert: 'Convert',
      organize: 'Organize',
    },
  },
  howItWorks: {
    title: 'How it works',
    subtitle: 'Complete your PDF task in just 3 simple steps.',
    cta: 'Get started',
    steps: [
      {
        number: '01',
        title: 'Choose a tool',
        description: 'Select what you want to do with your PDF.',
      },
      {
        number: '02',
        title: 'Upload your document',
        description: 'Pick your file with a single click.',
      },
      {
        number: '03',
        title: 'Download the result',
        description: 'Get your processed file ready to use.',
      },
    ],
  },
  trust: {
    title: 'Your documents deserve care.',
    subtitle:
      'A clean experience for working with your documents, built with attention to privacy and security.',
    items: [
      {
        id: 'simplicity',
        title: 'Simplicity',
        description: 'Tools designed to feel effortless.',
      },
      {
        id: 'privacy',
        title: 'Privacy',
        description: 'Clear transparency on how documents are handled.',
      },
      {
        id: 'accessibility',
        title: 'Accessibility',
        description: 'Runs directly in your browser.',
      },
    ],
  },
  workspace: {
    backToTools: 'Back to tools',
    dropzoneTitle: 'Tap to select or drop your files here',
    dropzoneSubtitle: 'Files are processed locally inside your browser.',
    selectFilesButton: 'Select file',
    acceptedFormatsLabel: 'Accepted formats:',
    maxSizeLabel: 'Max file size:',
    queuedFilesTitle: 'Selected documents',
    clearQueue: 'Clear list',
    removeFile: 'Remove file',
    moveUp: 'Move up',
    moveDown: 'Move down',
    localExecutionLabel: 'Local browser processing',
    localPrivacyNote: 'Processed directly on your device. No files are uploaded to external servers.',
    processingProgress: 'Processing document...',
    loadingThumbnails: 'Loading page previews...',
    pagesDetected: 'pages detected',
    selectedPagesCount: 'selected',
    selectAllPages: 'Select all',
    deselectAllPages: 'Clear selection',
    downloadResult: 'Download result',
    downloadIndividual: 'Individual files',
    startOver: 'Process another file',
    resultReadyTitle: 'Document ready',
    originalSizeLabel: 'Original size:',
    outputSizeLabel: 'Final size:',
    sizeReducedBy: 'Reduced by',
    alreadyOptimizedNote:
      'This PDF is already optimized with this method. The original file was kept to avoid increasing file size.',
    needMoreFilesHint: 'Add at least 2 PDF files to merge them.',
    splitOptions: {
      modeLabel: 'Split mode',
      rangesMode: 'By page ranges',
      individualMode: 'Every page separately',
      rangesLabel: 'Ranges (e.g. 1-3, 5, 7-9)',
      rangesPlaceholder: 'e.g. 1-2, 3-4',
      rangesHelper: 'Separate ranges with commas. Each entry creates one PDF.',
    },
    rotateOptions: {
      angleLabel: 'Rotation angle',
      applyToLabel: 'Apply to',
      allPages: 'All pages',
      selectedPagesOnly: 'Selected pages only',
      deg90: '90° right',
      deg180: '180°',
      deg270: '90° left',
    },
    organizeOptions: {
      instructions: 'Reorder, rotate, or remove pages before exporting the final PDF.',
      removeHint: 'Tap pages you want to remove from the final document.',
      restoreAll: 'Restore all pages',
      rotatePage: 'Rotate page 90°',
      removePage: 'Remove page',
      moveLeft: 'Move earlier',
      moveRight: 'Move later',
      remainingPages: 'final pages',
    },
    jpgToPdfOptions: {
      layoutLabel: 'Page layout',
      auto: 'Original image size',
      a4Portrait: 'A4 Portrait',
      a4Landscape: 'A4 Landscape',
    },
    pdfToJpgOptions: {
      qualityLabel: 'Export quality',
      standard: 'Standard (lighter)',
      high: 'High resolution',
    },
    compressOptions: {
      modeLabel: 'Optimization method',
      structuralTitle: 'Structural optimization (keeps text selectable)',
      structuralDesc: 'Compacts internal PDF streams without rasterizing text.',
      balancedTitle: 'Balanced image optimization',
      balancedDesc: 'Recommended for scanned or image-heavy PDFs.',
      compactTitle: 'Maximum image reduction',
      compactDesc: 'Smallest file size for fast sharing (rasterizes pages).',
      disclaimer:
        'Actual size reduction depends on the internal structure and images in your PDF. Already-compressed files may not shrink further.',
    },
    unavailableConversion: {
      title: 'Advanced document conversion under technical evaluation',
      body: 'Faithful conversion between PDF and Word (DOCX) preserving tables, columns, fonts, and pagination requires a dedicated document engine. PIDEXO never fakes conversions or disguises plain text extraction as faithful Word conversion.',
      limitationTitle: 'Browser limitations',
      limitationBody:
        'Running full Office/LibreOffice rendering engines directly inside a mobile browser requires hundreds of megabytes of downloads and high RAM usage.',
      alternativeTitle: 'Planned technical solution',
      alternativeBody:
        'This tool will be activated in a dedicated phase using an isolated server-side conversion engine (zero retention) with clear user consent before upload.',
    },
    validationErrors: {
      invalidType: 'Unsupported file format for this tool.',
      fileTooLarge: 'The selected file exceeds the maximum allowed size.',
      tooManyFiles: 'Maximum number of files reached.',
      emptyFile: 'The selected file is empty.',
    },
    processingErrors: {
      encryptedPdf:
        'This PDF is password-protected. Please unlock the document before processing.',
      corruptedPdf:
        'Could not read this file. The PDF appears corrupted or invalid.',
      emptySelection: 'Please select at least one valid item before continuing.',
      invalidRange: 'The specified page range is invalid for this document.',
      allPagesRemoved: 'The final PDF must retain at least one page.',
      imageDecodeError: 'Unable to decode one of the selected images.',
      unknownError: 'An unexpected error occurred while processing the document.',
    },
  },
  about: {
    title: 'About PIDEXO',
    subtitle: 'Built to make daily PDF document management fast, accessible, and transparent.',
    seoTitle: 'About PIDEXO — Simple and private PDF tools',
    seoDescription:
      'Discover PIDEXO’s mission and local-first architecture designed for fast, private PDF workflows on desktop and Android mobile browsers.',
    missionTitle: 'Our mission',
    missionBody:
      'PIDEXO was created to remove friction when working with PDF files, especially on mobile devices. Essential tasks like compressing, merging, or removing pages should work cleanly inside the browser without heavy software or confusing steps.',
    principlesTitle: 'Architecture principles',
    principles: [
      {
        title: 'Local-first processing',
        description:
          'Whenever possible, files are handled directly in browser memory for speed and strong privacy.',
      },
      {
        title: 'Mobile-first ergonomics',
        description:
          'Large touch targets, clear typography, and installable PWA support tailored for Android smartphones.',
      },
      {
        title: 'Technical transparency',
        description:
          'No misleading claims, no unnecessary persistent document storage, and clear data handling rules.',
      },
    ],
  },
  help: {
    title: 'Help & Frequently Asked Questions',
    subtitle: 'Quick answers on how PIDEXO works and how your documents are handled.',
    seoTitle: 'Help & Frequently Asked Questions | PIDEXO',
    seoDescription:
      'Find answers about local browser privacy, Android PWA installation, supported languages, and PIDEXO PDF tool capabilities.',
    faqTitle: 'Frequently asked questions',
    faqs: [
      {
        question: 'Does PIDEXO store my documents?',
        answer:
          'No. PDF tools run locally inside your browser without uploading or retaining user documents on external servers.',
      },
      {
        question: 'Can I use PIDEXO on my Android smartphone?',
        answer:
          'Yes. The entire interface is optimized for touch screens and can be installed to your home screen as a Progressive Web App (PWA).',
      },
      {
        question: 'Which languages are supported?',
        answer:
          'PIDEXO supports four languages: Portuguese, English, Spanish, and French, with automatic browser detection and manual switching.',
      },
      {
        question: 'Why are PDF to Word and Word to PDF marked for a later phase?',
        answer:
          'Faithful PDF/DOCX layout conversion requires heavy rendering engines unsuitable for mobile browser RAM. Rather than simulating poor conversions, we will deploy a dedicated isolated backend option later.',
      },
    ],
    contactTitle: 'Need additional support?',
    contactBody: 'For technical questions, feedback, or support, reach out to our team at:',
    contactEmail: 'contacto@pidexo.com',
  },
  legal: {
    privacyTitle: 'Privacy Policy',
    privacyDescription:
      'Learn how PIDEXO handles your documents locally in your browser, stores essential preferences, and protects your privacy.',
    privacyUpdated: 'Last updated: November 2026',
    privacySections: [
      {
        heading: '1. Document handling',
        body: 'PIDEXO processes documents directly within the user browser whenever technically feasible. Selected files stay in temporary session memory and are not saved to databases.',
      },
      {
        heading: '2. Local preferences',
        body: 'Only essential interface preferences, such as your selected language, are stored locally in browser storage (localStorage).',
      },
      {
        heading: '3. Advertising & consent',
        body: 'Any future advertising integration will comply with applicable privacy and consent standards before enabling non-essential cookies.',
      },
    ],
    termsTitle: 'Terms of Use',
    termsDescription:
      'Review PIDEXO’s terms of use, user responsibility for processed files, platform availability, and intellectual property rights.',
    termsUpdated: 'Last updated: November 2026',
    termsSections: [
      {
        heading: '1. Service usage',
        body: 'PIDEXO provides online tools for document manipulation and conversion. Users remain solely responsible for the content of the files they process.',
      },
      {
        heading: '2. Availability & evolution',
        body: 'The platform evolves continuously. New features and processing engines are rolled out progressively to ensure stability and security.',
      },
      {
        heading: '3. Intellectual property',
        body: 'The PIDEXO brand, logo, visual identity, and interface code belong to their respective owners. Processed documents remain the exclusive property of their users.',
      },
    ],
  },
  ads: {
    label: 'Advertisement',
  },
  pwa: {
    installApp: 'Install Pidexo',
    installModalTitle: 'Install PIDEXO on your device',
    installModalIntro:
      'Add PIDEXO to your home screen or desktop for fast access as a standalone app.',
    androidStepsTitle: 'On Android (Chrome or Edge)',
    androidStep1: '1. Tap the browser menu (⋮) in the top-right corner.',
    androidStep2: '2. Select "Install app" or "Add to Home screen".',
    iosStepsTitle: 'On iPhone or iPad (Safari)',
    iosStep1: '1. Tap the Share button in the Safari toolbar.',
    iosStep2: '2. Scroll down and tap "Add to Home Screen".',
    desktopStepsTitle: 'On Desktop (Chrome or Edge)',
    desktopStep1: '1. Click the install icon in the address bar or open the browser menu (⋮).',
    desktopStep2: '2. Choose "Install PIDEXO" and confirm.',
    close: 'Close',
    offlineBadge: 'Offline mode — Local PDF tools continue to work without internet.',
    offlineLocalReadyNotice:
      'You are offline. This tool processes documents locally on your device and works normally without an internet connection.',
    offlineServerToolNotice:
      'You are currently offline. Features that depend on server-side processing (such as faithful PDF and Word conversion) require an active internet connection.',
  },
  footer: {
    toolsHeading: 'Tools',
    viewAll: 'View all',
    aboutHeading: 'About Pidexo',
    ourMission: 'Our mission',
    advantages: 'Benefits',
    faq: 'FAQ',
    contactHeading: 'Contact',
    contactUs: 'Contact us',
    help: 'Help',
    privacyPolicy: 'Privacy policy',
    termsOfUse: 'Terms of use',
    copyright: '© 2026 Pidexo. All rights reserved.',
    madeWithCare: 'Made for you. Always.',
  },
  notFound: {
    title: 'Page not found',
    description: 'The page you are looking for does not exist or has been moved.',
    backHome: 'Back to home',
  },
  guides: {
    navLabel: 'Guides',
    title: 'Practical guides for everyday PDF tasks',
    subtitle: 'Clear, helpful articles covering PDF compression, merging, page organization, and document format choices.',
    seoTitle: 'Practical PDF guides & tutorials | PIDEXO',
    seoDescription:
      'Learn how to compress, merge, split, organize pages, and pick the best document format with practical step-by-step guides from PIDEXO.',
    breadcrumbHome: 'Home',
    breadcrumbGuides: 'Guides',
    readArticle: 'Read guide',
    minRead: 'min read',
    publishedLabel: 'Published',
    updatedLabel: 'Updated',
    relatedToolsTitle: 'Tools mentioned in this guide',
    keyTakeawayTitle: 'Key takeaway',
    allGuidesLink: 'Browse all practical guides',
    homeTeaserTitle: 'Practical document guides',
    homeTeaserSubtitle: 'Clear explanations to shrink files, combine attachments, and pick the right format.',
  },
  tools: {
    'compress-pdf': {
      title: 'Compress PDF',
      shortDescription: 'Reduce the size of your files.',
      longDescription: 'Optimize PDF documents locally in your browser with structural or image-based modes.',
      actionLabel: 'Compress PDF',
      fileRequirementHint: 'Select one PDF file up to 100 MB.',
    },
    'merge-pdf': {
      title: 'Merge PDF',
      shortDescription: 'Combine multiple files into one.',
      longDescription: 'Join multiple PDF documents in the exact order you need into a single clean file.',
      actionLabel: 'Merge files',
      fileRequirementHint: 'Select between 2 and 20 PDF files.',
    },
    'split-pdf': {
      title: 'Split PDF',
      shortDescription: 'Separate pages from a document.',
      longDescription: 'Extract page ranges or split a large PDF document into individual files.',
      actionLabel: 'Split PDF',
      fileRequirementHint: 'Select one PDF file up to 100 MB.',
    },
    'pdf-to-word': {
      title: 'PDF to Word',
      shortDescription: 'Convert documents for editing.',
      longDescription: 'Faithful document conversion planned for a dedicated server-assisted phase.',
      actionLabel: 'Convert to Word',
      fileRequirementHint: 'Select one PDF file up to 50 MB.',
    },
    'word-to-pdf': {
      title: 'Word to PDF',
      shortDescription: 'Turn documents into PDF.',
      longDescription: 'Faithful DOC/DOCX conversion planned for a dedicated server-assisted phase.',
      actionLabel: 'Convert to PDF',
      fileRequirementHint: 'Select one .doc or .docx file up to 50 MB.',
    },
    'jpg-to-pdf': {
      title: 'JPG to PDF',
      shortDescription: 'Convert images into documents.',
      longDescription: 'Combine JPG, PNG, or WebP photos into a clean PDF document in your chosen order.',
      actionLabel: 'Create PDF',
      fileRequirementHint: 'Select up to 30 JPG, PNG, or WebP images.',
    },
    'pdf-to-jpg': {
      title: 'PDF to JPG',
      shortDescription: 'Extract images from pages.',
      longDescription: 'Render selected PDF pages into crisp JPG image files.',
      actionLabel: 'Convert to JPG',
      fileRequirementHint: 'Select one PDF file up to 100 MB.',
    },
    'rotate-pdf': {
      title: 'Rotate PDF',
      shortDescription: 'Fix page orientation.',
      longDescription: 'Rotate all pages or specific pages while preserving original content.',
      actionLabel: 'Rotate PDF',
      fileRequirementHint: 'Select one PDF file up to 100 MB.',
    },
    'organize-pdf': {
      title: 'Organize PDF',
      shortDescription: 'Reorder or remove pages.',
      longDescription: 'Preview page thumbnails, reorder, rotate, or delete pages in one workspace.',
      actionLabel: 'Save organized PDF',
      fileRequirementHint: 'Select one PDF file up to 100 MB.',
    },
    'remove-pages': {
      title: 'Remove pages',
      shortDescription: 'Delete unwanted pages.',
      longDescription: 'Select and delete specific pages from any PDF document in seconds.',
      actionLabel: 'Export remaining pages',
      fileRequirementHint: 'Select one PDF file up to 100 MB.',
    },
  },
};
