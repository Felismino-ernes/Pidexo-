import type { TranslationDictionary } from '../../../types/i18n.types';

export const frTranslations: TranslationDictionary = {
  meta: {
    siteName: 'PIDEXO',
    tagline: 'Vos tâches PDF, plus simples',
    defaultTitle: 'PIDEXO — Vos tâches PDF, plus simples',
    defaultDescription:
      'Convertissez, compressez, fusionnez, divisez et organisez vos documents PDF directement dans votre navigateur, avec simplicité et confidentialité.',
  },
  nav: {
    mainNavLabel: 'Navigation principale',
    tools: 'Outils',
    howItWorks: 'Comment ça marche',
    about: 'À propos',
    help: 'Aide',
    getStarted: 'Commencer',
    openMenu: 'Ouvrir le menu de navigation',
    closeMenu: 'Fermer le menu de navigation',
    languageLabel: 'Langue',
  },
  hero: {
    headlineStart: 'Vos tâches PDF,',
    headlineAccent: 'plus simples.',
    subtitle:
      'Convertissez, compressez, fusionnez et organisez vos documents PDF. Tout au même endroit, sans complication.',
    searchPlaceholder: 'Quelle tâche souhaitez-vous effectuer ?',
    searchButton: 'Rechercher',
    searchClear: 'Effacer la recherche',
    mostUsedLabel: 'Outils les plus utilisés :',
    noResults: 'Aucun outil ne correspond à votre recherche.',
  },
  catalog: {
    sectionTitle: 'Outils populaires',
    sectionSubtitle: 'Choisissez un outil et accomplissez votre tâche en quelques secondes.',
    allToolsTitle: 'Tous les outils PDF',
    allToolsSubtitle:
      'Découvrez l’ensemble des utilitaires conçus pour optimiser, convertir et organiser vos fichiers.',
    seoTitle: 'Tous les outils PDF en ligne gratuits | PIDEXO',
    seoDescription:
      'Découvrez tous les outils PDF de PIDEXO : compressez, fusionnez, divisez, pivotez, organisez vos pages et convertissez des images dans le navigateur.',
    viewAllTools: 'Voir tout',
    comingSoonTag: 'Phase suivante',
    categories: {
      all: 'Tous',
      optimize: 'Optimiser',
      convert: 'Convertir',
      organize: 'Organiser',
    },
  },
  howItWorks: {
    title: 'Comment ça marche',
    subtitle: 'Réglez votre tâche PDF en seulement 3 étapes simples.',
    cta: 'Commencer',
    steps: [
      {
        number: '01',
        title: 'Choisissez un outil',
        description: 'Sélectionnez ce que vous souhaitez faire avec votre PDF.',
      },
      {
        number: '02',
        title: 'Importez votre document',
        description: 'Sélectionnez le fichier en un clic.',
      },
      {
        number: '03',
        title: 'Téléchargez le résultat',
        description: 'Récupérez votre fichier prêt à être utilisé.',
      },
    ],
  },
  trust: {
    title: 'Vos documents méritent attention.',
    subtitle:
      'Une expérience simple pour travailler sur vos documents, avec une attention portée à la confidentialité et à la sécurité.',
    items: [
      {
        id: 'simplicity',
        title: 'Simplicité',
        description: 'Des outils faciles à utiliser.',
      },
      {
        id: 'privacy',
        title: 'Confidentialité',
        description: 'Transparence sur le traitement des documents.',
      },
      {
        id: 'accessibility',
        title: 'Accessibilité',
        description: 'Utilisation directe dans le navigateur.',
      },
    ],
  },
  workspace: {
    backToTools: 'Retour aux outils',
    dropzoneTitle: 'Touchez pour sélectionner ou déposez vos fichiers ici',
    dropzoneSubtitle: 'Les fichiers sont traités localement dans votre navigateur.',
    selectFilesButton: 'Sélectionner un fichier',
    acceptedFormatsLabel: 'Formats acceptés :',
    maxSizeLabel: 'Taille maximale :',
    queuedFilesTitle: 'Documents sélectionnés',
    clearQueue: 'Vider la liste',
    removeFile: 'Retirer le fichier',
    moveUp: 'Monter',
    moveDown: 'Descendre',
    localExecutionLabel: 'Traitement local dans le navigateur',
    localPrivacyNote: 'Traité directement sur votre appareil. Aucun fichier n’est envoyé vers des serveurs externes.',
    processingProgress: 'Traitement du document...',
    loadingThumbnails: 'Chargement des aperçus de pages...',
    pagesDetected: 'pages détectées',
    selectedPagesCount: 'sélectionnées',
    selectAllPages: 'Tout sélectionner',
    deselectAllPages: 'Tout désélectionner',
    downloadResult: 'Télécharger le résultat',
    downloadIndividual: 'Fichiers individuels',
    startOver: 'Traiter un autre fichier',
    resultReadyTitle: 'Document prêt',
    originalSizeLabel: 'Taille d’origine :',
    outputSizeLabel: 'Taille finale :',
    sizeReducedBy: 'Réduction de',
    alreadyOptimizedNote:
      'Ce PDF est déjà optimisé avec cette méthode. Le fichier d’origine a été conservé pour éviter d’augmenter sa taille.',
    needMoreFilesHint: 'Ajoutez au moins 2 fichiers PDF pour les fusionner.',
    splitOptions: {
      modeLabel: 'Mode de division',
      rangesMode: 'Par plages de pages',
      individualMode: 'Chaque page séparément',
      rangesLabel: 'Plages (ex : 1-3, 5, 7-9)',
      rangesPlaceholder: 'Ex : 1-2, 3-4',
      rangesHelper: 'Séparez les plages par des virgules. Chaque entrée crée un PDF.',
    },
    rotateOptions: {
      angleLabel: 'Angle de rotation',
      applyToLabel: 'Appliquer à',
      allPages: 'Toutes les pages',
      selectedPagesOnly: 'Pages sélectionnées uniquement',
      deg90: '90° droite',
      deg180: '180°',
      deg270: '90° gauche',
    },
    organizeOptions: {
      instructions: 'Réordonnez, pivotez ou supprimez des pages avant de générer le PDF final.',
      removeHint: 'Touchez les pages à retirer du document final.',
      restoreAll: 'Tout restaurer',
      rotatePage: 'Pivoter de 90°',
      removePage: 'Supprimer la page',
      moveLeft: 'Déplacer avant',
      moveRight: 'Déplacer après',
      remainingPages: 'pages finales',
    },
    jpgToPdfOptions: {
      layoutLabel: 'Mise en page',
      auto: 'Taille d’origine de l’image',
      a4Portrait: 'A4 Portrait',
      a4Landscape: 'A4 Paysage',
    },
    pdfToJpgOptions: {
      qualityLabel: 'Qualité d’exportation',
      standard: 'Normale (plus légère)',
      high: 'Haute résolution',
    },
    compressOptions: {
      modeLabel: 'Méthode d’optimisation',
      structuralTitle: 'Optimisation structurelle (conserve le texte)',
      structuralDesc: 'Compacte les flux internes sans convertir le texte en image.',
      balancedTitle: 'Optimisation équilibrée des images',
      balancedDesc: 'Adapté aux PDF numérisés ou riches en images.',
      compactTitle: 'Réduction maximale des images',
      compactDesc: 'Taille minimale pour partage rapide (rastérise les pages).',
      disclaimer:
        'La réduction réelle dépend de la structure interne et des images de chaque PDF.',
    },
    unavailableConversion: {
      title: 'Conversion documentaire avancée à l’étude',
      body: 'Une conversion fidèle entre PDF et Word (DOCX) conservant tableaux, colonnes et mise en page nécessite un moteur dédié. PIDEXO ne simule pas de conversions.',
      limitationTitle: 'Limites du navigateur',
      limitationBody:
        'L’exécution d’un moteur complet Office/LibreOffice dans un navigateur mobile exige trop de téléchargement et de mémoire RAM.',
      alternativeTitle: 'Solution technique prévue',
      alternativeBody:
        'Cet outil sera activé ultérieurement via un moteur serveur isolé (sans conservation) avec consentement préalable.',
    },
    validationErrors: {
      invalidType: 'Format de fichier non pris en charge par cet outil.',
      fileTooLarge: 'Le fichier dépasse la taille maximale autorisée.',
      tooManyFiles: 'Nombre maximal de fichiers atteint.',
      emptyFile: 'Le fichier sélectionné est vide.',
    },
    processingErrors: {
      encryptedPdf:
        'Ce PDF est protégé par un mot de passe. Déverrouillez-le avant le traitement.',
      corruptedPdf:
        'Impossible de lire ce fichier. Le PDF semble corrompu ou invalide.',
      emptySelection: 'Sélectionnez au moins un élément valide avant de continuer.',
      invalidRange: 'La plage de pages indiquée est invalide pour ce document.',
      allPagesRemoved: 'Le document final doit conserver au moins une page.',
      imageDecodeError: 'Impossible de décoder l’une des images sélectionnées.',
      unknownError: 'Une erreur est survenue pendant le traitement du document.',
    },
  },
  about: {
    title: 'À propos de PIDEXO',
    subtitle: 'Conçu pour rendre la gestion quotidienne des documents PDF rapide, accessible et transparente.',
    seoTitle: 'À propos de PIDEXO — Outils PDF simples et confidentiels',
    seoDescription:
      'Découvrez la mission et l’architecture locale de PIDEXO : des outils PDF conçus pour fonctionner dans votre navigateur mobile et ordinateur.',
    missionTitle: 'Notre mission',
    missionBody:
      'PIDEXO a été pensé pour simplifier le travail avec les documents PDF, particulièrement sur mobile. Les actions essentielles doivent fonctionner directement dans le navigateur sans installation lourde.',
    principlesTitle: 'Principes d’architecture',
    principles: [
      {
        title: 'Traitement local prioritaire',
        description:
          'Dans la mesure du possible, les fichiers sont traités directement dans la mémoire du navigateur.',
      },
      {
        title: 'Ergonomie mobile',
        description:
          'Zones tactiles généreuses, typographie lisible et installation PWA optimisée pour Android.',
      },
      {
        title: 'Transparence technique',
        description:
          'Aucune promesse trompeuse, aucun stockage permanent superflu et des règles claires.',
      },
    ],
  },
  help: {
    title: 'Aide et Foire aux Questions',
    subtitle: 'Réponses rapides sur le fonctionnement de PIDEXO et la sécurité de vos documents.',
    seoTitle: 'Aide et Foire aux Questions | PIDEXO',
    seoDescription:
      'Consultez nos réponses sur le traitement local des fichiers, l’installation PWA sur Android, les langues disponibles et nos outils PDF.',
    faqTitle: 'Questions fréquentes',
    faqs: [
      {
        question: 'PIDEXO conserve-t-il mes documents ?',
        answer:
          'Non. Les outils PDF s’exécutent localement dans votre navigateur sans envoyer ni conserver vos fichiers sur des serveurs externes.',
      },
      {
        question: 'Puis-je utiliser PIDEXO sur mon smartphone Android ?',
        answer:
          'Oui. L’interface est conçue pour le tactile et peut être installée sur votre écran d’accueil en tant que PWA.',
      },
      {
        question: 'Quelles langues sont disponibles ?',
        answer:
          'PIDEXO prend en charge quatre langues : portugais, anglais, espagnol et français.',
      },
      {
        question: 'Pourquoi PDF en Word et Word en PDF sont-ils prévus pour une phase ultérieure ?',
        answer:
          'La conversion fidèle PDF/DOCX nécessite des moteurs serveur dédiés trop lourds pour un navigateur mobile.',
      },
    ],
    contactTitle: 'Besoin d’assistance ?',
    contactBody: 'Pour toute question technique ou suggestion, contactez notre équipe :',
    contactEmail: 'contacto@pidexo.com',
  },
  legal: {
    privacyTitle: 'Politique de confidentialité',
    privacyDescription:
      'Découvrez comment PIDEXO traite vos documents localement dans le navigateur, conserve vos préférences essentielles et protège votre vie privée.',
    privacyUpdated: 'Dernière mise à jour : Novembre 2026',
    privacySections: [
      {
        heading: '1. Traitement des documents',
        body: 'PIDEXO traite les fichiers localement dans le navigateur chaque fois que possible. Les documents restent en mémoire temporaire le temps de la session.',
      },
      {
        heading: '2. Préférences locales',
        body: 'Seules les préférences d’interface essentielles, comme la langue choisie, sont enregistrées dans le navigateur (localStorage).',
      },
      {
        heading: '3. Publicité et consentement',
        body: 'Toute intégration publicitaire future respectera les réglementations en vigueur sur la confidentialité et le consentement.',
      },
    ],
    termsTitle: 'Conditions d’utilisation',
    termsDescription:
      'Consultez les conditions d’utilisation de PIDEXO, la responsabilité liée aux documents traités et les droits de propriété intellectuelle.',
    termsUpdated: 'Dernière mise à jour : Novembre 2026',
    termsSections: [
      {
        heading: '1. Utilisation du service',
        body: 'PIDEXO propose des outils en ligne pour la gestion de documents. L’utilisateur reste seul responsable du contenu des fichiers traités.',
      },
      {
        heading: '2. Disponibilité et évolution',
        body: 'La plateforme évolue de manière continue avec l’ajout progressif de moteurs de traitement.',
      },
      {
        heading: '3. Propriété intellectuelle',
        body: 'La marque PIDEXO, son logo et son interface appartiennent à leurs propriétaires respectifs. Vos documents vous appartiennent.',
      },
    ],
  },
  ads: {
    label: 'Publicité',
  },
  pwa: {
    installApp: 'Installer Pidexo',
    installModalTitle: 'Installer PIDEXO sur votre appareil',
    installModalIntro:
      'Ajoutez PIDEXO à votre écran d’accueil pour l’ouvrir rapidement comme une application autonome.',
    androidStepsTitle: 'Sur Android (Chrome ou Edge)',
    androidStep1: '1. Touchez le menu du navigateur (⋮) en haut à droite.',
    androidStep2: '2. Sélectionnez « Installer l’application » ou « Ajouter à l’écran d’accueil ».',
    iosStepsTitle: 'Sur iPhone ou iPad (Safari)',
    iosStep1: '1. Touchez le bouton Partager dans la barre Safari.',
    iosStep2: '2. Faites défiler et touchez « Sur l’écran d’accueil ».',
    desktopStepsTitle: 'Sur ordinateur (Chrome ou Edge)',
    desktopStep1: '1. Cliquez sur l’icône d’installation dans la barre d’adresse ou ouvrez le menu (⋮).',
    desktopStep2: '2. Sélectionnez « Installer PIDEXO » puis confirmez.',
    close: 'Fermer',
    offlineBadge: 'Mode hors ligne — Les outils locaux restent fonctionnels sans internet.',
    offlineLocalReadyNotice:
      'Vous êtes hors ligne. Cet outil traite les documents localement sur votre appareil et fonctionne normalement sans connexion internet.',
    offlineServerToolNotice:
      'Vous êtes actuellement hors ligne. Les fonctionnalités dépendant d’un serveur (comme la conversion fidèle PDF et Word) nécessitent une connexion internet active.',
  },
  footer: {
    toolsHeading: 'Outils',
    viewAll: 'Voir tout',
    aboutHeading: 'À propos de Pidexo',
    ourMission: 'Notre mission',
    advantages: 'Avantages',
    faq: 'FAQ',
    contactHeading: 'Contact',
    contactUs: 'Nous contacter',
    help: 'Aide',
    privacyPolicy: 'Politique de confidentialité',
    termsOfUse: 'Conditions d’utilisation',
    copyright: '© 2026 Pidexo. Tous droits réservés.',
    madeWithCare: 'Fait pour vous. Toujours.',
  },
  notFound: {
    title: 'Page introuvable',
    description: 'L’adresse demandée n’existe pas ou a été déplacée.',
    backHome: 'Retour à l’accueil',
  },
  guides: {
    navLabel: 'Guides pratiques',
    title: 'Guides pratiques pour gérer vos documents PDF',
    subtitle: 'Articles clairs et utiles sur la compression, la fusion, l’organisation de pages et le choix du bon format.',
    seoTitle: 'Guides pratiques sur les documents PDF | PIDEXO',
    seoDescription:
      'Apprenez à compresser, fusionner, diviser, organiser des pages et choisir le bon format de document grâce aux guides PIDEXO.',
    breadcrumbHome: 'Accueil',
    breadcrumbGuides: 'Guides',
    readArticle: 'Lire le guide',
    minRead: 'min de lecture',
    publishedLabel: 'Publié le',
    updatedLabel: 'Mis à jour le',
    relatedToolsTitle: 'Outils associés à ce guide',
    keyTakeawayTitle: 'À retenir',
    allGuidesLink: 'Parcourir tous les guides',
    homeTeaserTitle: 'Guides pratiques du quotidien',
    homeTeaserSubtitle: 'Conseils concrets pour alléger vos PDF, réunir des pièces et choisir le format adapté.',
  },
  tools: {
    'compress-pdf': {
      title: 'Compresser PDF',
      shortDescription: 'Réduisez la taille de vos fichiers.',
      longDescription: 'Optimisez vos documents PDF localement dans votre navigateur.',
      actionLabel: 'Compresser PDF',
      fileRequirementHint: 'Sélectionnez un fichier PDF jusqu’à 100 Mo.',
    },
    'merge-pdf': {
      title: 'Fusionner PDF',
      shortDescription: 'Combinez plusieurs fichiers en un seul.',
      longDescription: 'Assemblez plusieurs documents PDF dans l’ordre de votre choix.',
      actionLabel: 'Fusionner',
      fileRequirementHint: 'Sélectionnez entre 2 et 20 fichiers PDF.',
    },
    'split-pdf': {
      title: 'Diviser PDF',
      shortDescription: 'Séparez les pages d’un document.',
      longDescription: 'Extrayez des plages de pages ou divisez un grand document PDF.',
      actionLabel: 'Diviser PDF',
      fileRequirementHint: 'Sélectionnez un fichier PDF jusqu’à 100 Mo.',
    },
    'pdf-to-word': {
      title: 'PDF en Word',
      shortDescription: 'Convertissez pour éditer.',
      longDescription: 'Conversion fidèle prévue pour une phase dédiée.',
      actionLabel: 'Convertir en Word',
      fileRequirementHint: 'Sélectionnez un fichier PDF jusqu’à 50 Mo.',
    },
    'word-to-pdf': {
      title: 'Word en PDF',
      shortDescription: 'Transformez vos documents en PDF.',
      longDescription: 'Conversion fidèle DOC/DOCX prévue pour une phase dédiée.',
      actionLabel: 'Convertir en PDF',
      fileRequirementHint: 'Sélectionnez un fichier .doc ou .docx jusqu’à 50 Mo.',
    },
    'jpg-to-pdf': {
      title: 'JPG en PDF',
      shortDescription: 'Convertissez des images en document.',
      longDescription: 'Regroupez vos images JPG, PNG ou WebP dans un document PDF.',
      actionLabel: 'Créer le PDF',
      fileRequirementHint: 'Sélectionnez jusqu’à 30 images JPG, PNG ou WebP.',
    },
    'pdf-to-jpg': {
      title: 'PDF en JPG',
      shortDescription: 'Extrayez les images des pages.',
      longDescription: 'Exportez chaque page sélectionnée sous forme d’image JPG.',
      actionLabel: 'Convertir en JPG',
      fileRequirementHint: 'Sélectionnez un fichier PDF jusqu’à 100 Mo.',
    },
    'rotate-pdf': {
      title: 'Pivoter PDF',
      shortDescription: 'Corrigez l’orientation des pages.',
      longDescription: 'Faites pivoter toutes les pages ou uniquement les pages sélectionnées.',
      actionLabel: 'Pivoter PDF',
      fileRequirementHint: 'Sélectionnez un fichier PDF jusqu’à 100 Mo.',
    },
    'organize-pdf': {
      title: 'Organiser PDF',
      shortDescription: 'Réordonnez ou supprimez des pages.',
      longDescription: 'Visualisez les miniatures, réordonnez, pivotez ou supprimez des pages.',
      actionLabel: 'Enregistrer le PDF',
      fileRequirementHint: 'Sélectionnez un fichier PDF jusqu’à 100 Mo.',
    },
    'remove-pages': {
      title: 'Supprimer pages',
      shortDescription: 'Retirez les pages indésirables.',
      longDescription: 'Sélectionnez et supprimez des pages précises de votre document PDF.',
      actionLabel: 'Exporter les pages conservées',
      fileRequirementHint: 'Sélectionnez un fichier PDF jusqu’à 100 Mo.',
    },
  },
};
