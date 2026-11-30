import type { TranslationDictionary } from '../../../types/i18n.types';

export const esTranslations: TranslationDictionary = {
  meta: {
    siteName: 'PIDEXO',
    tagline: 'Tus tareas con PDF, más simples',
    defaultTitle: 'PIDEXO — Tus tareas con PDF, más simples',
    defaultDescription:
      'Convierte, comprime, une, divide y organiza tus documentos PDF directamente en el navegador, con simplicidad y privacidad.',
  },
  nav: {
    mainNavLabel: 'Navegación principal',
    tools: 'Herramientas',
    howItWorks: 'Cómo funciona',
    about: 'Acerca de',
    help: 'Ayuda',
    getStarted: 'Empezar ahora',
    openMenu: 'Abrir menú de navegación',
    closeMenu: 'Cerrar menú de navegación',
    languageLabel: 'Idioma',
  },
  hero: {
    headlineStart: 'Tus tareas con PDF,',
    headlineAccent: 'más simples.',
    subtitle:
      'Convierte, comprime, une y organiza tus documentos PDF. Todo en un solo lugar, sin complicaciones.',
    searchPlaceholder: '¿Qué tarea deseas realizar?',
    searchButton: 'Buscar',
    searchClear: 'Limpiar búsqueda',
    mostUsedLabel: 'Herramientas más utilizadas:',
    noResults: 'No se encontraron herramientas para tu búsqueda.',
  },
  catalog: {
    sectionTitle: 'Herramientas populares',
    sectionSubtitle: 'Elige una herramienta y resuelve tu tarea en segundos.',
    allToolsTitle: 'Todas las herramientas PDF',
    allToolsSubtitle:
      'Explora el conjunto completo de utilidades preparadas para optimizar, convertir y organizar tus archivos.',
    seoTitle: 'Todas las herramientas PDF online gratis | PIDEXO',
    seoDescription:
      'Explora todas las utilidades PDF de PIDEXO: comprime, une, divide, rota, organiza páginas y convierte imágenes directamente en tu navegador.',
    viewAllTools: 'Ver todas',
    comingSoonTag: 'Siguiente fase',
    categories: {
      all: 'Todas',
      optimize: 'Optimizar',
      convert: 'Convertir',
      organize: 'Organizar',
    },
  },
  howItWorks: {
    title: 'Cómo funciona',
    subtitle: 'En solo 3 pasos, resuelve tu tarea con PDF.',
    cta: 'Empezar ahora',
    steps: [
      {
        number: '01',
        title: 'Elige una herramienta',
        description: 'Selecciona lo que deseas hacer con tu PDF.',
      },
      {
        number: '02',
        title: 'Sube tu documento',
        description: 'Selecciona el archivo con un clic.',
      },
      {
        number: '03',
        title: 'Descarga el resultado',
        description: 'Obtén tu archivo listo para usar.',
      },
    ],
  },
  trust: {
    title: 'Tus documentos merecen cuidado.',
    subtitle:
      'Una experiencia sencilla para trabajar con tus documentos, con atención a la privacidad y seguridad.',
    items: [
      {
        id: 'simplicity',
        title: 'Simplicidad',
        description: 'Herramientas fáciles de usar.',
      },
      {
        id: 'privacy',
        title: 'Privacidad',
        description: 'Transparencia sobre el tratamiento de documentos.',
      },
      {
        id: 'accessibility',
        title: 'Accesibilidad',
        description: 'Uso directo en el navegador.',
      },
    ],
  },
  workspace: {
    backToTools: 'Volver a herramientas',
    dropzoneTitle: 'Toca para seleccionar o suelta tus archivos aquí',
    dropzoneSubtitle: 'Los archivos se procesan localmente en tu navegador.',
    selectFilesButton: 'Seleccionar archivo',
    acceptedFormatsLabel: 'Formatos aceptados:',
    maxSizeLabel: 'Tamaño máximo:',
    queuedFilesTitle: 'Documentos seleccionados',
    clearQueue: 'Limpiar lista',
    removeFile: 'Quitar archivo',
    moveUp: 'Subir',
    moveDown: 'Bajar',
    localExecutionLabel: 'Procesamiento local en navegador',
    localPrivacyNote: 'Procesado directamente en tu dispositivo. Ningún archivo se envía a servidores externos.',
    processingProgress: 'Procesando documento...',
    loadingThumbnails: 'Cargando vista previa de páginas...',
    pagesDetected: 'páginas detectadas',
    selectedPagesCount: 'seleccionadas',
    selectAllPages: 'Seleccionar todas',
    deselectAllPages: 'Limpiar selección',
    downloadResult: 'Descargar resultado',
    downloadIndividual: 'Archivos individuales',
    startOver: 'Procesar otro archivo',
    resultReadyTitle: 'Documento listo',
    originalSizeLabel: 'Tamaño original:',
    outputSizeLabel: 'Tamaño final:',
    sizeReducedBy: 'Reducción de',
    alreadyOptimizedNote:
      'Este PDF ya está optimizado con este método. Se conservó el archivo original para evitar aumentar su tamaño.',
    needMoreFilesHint: 'Agrega al menos 2 archivos PDF para poder unirlos.',
    splitOptions: {
      modeLabel: 'Modo de división',
      rangesMode: 'Por rangos de páginas',
      individualMode: 'Cada página por separado',
      rangesLabel: 'Rangos (ej: 1-3, 5, 7-9)',
      rangesPlaceholder: 'Ej: 1-2, 3-4',
      rangesHelper: 'Separa rangos con comas. Cada entrada genera un PDF.',
    },
    rotateOptions: {
      angleLabel: 'Ángulo de rotación',
      applyToLabel: 'Aplicar a',
      allPages: 'Todas las páginas',
      selectedPagesOnly: 'Solo páginas seleccionadas',
      deg90: '90° derecha',
      deg180: '180°',
      deg270: '90° izquierda',
    },
    organizeOptions: {
      instructions: 'Reordena, gira o elimina páginas antes de generar el PDF final.',
      removeHint: 'Toca las páginas que deseas eliminar del documento final.',
      restoreAll: 'Restaurar todas las páginas',
      rotatePage: 'Rotar página 90°',
      removePage: 'Eliminar página',
      moveLeft: 'Mover antes',
      moveRight: 'Mover después',
      remainingPages: 'páginas finales',
    },
    jpgToPdfOptions: {
      layoutLabel: 'Formato de página',
      auto: 'Tamaño original de la imagen',
      a4Portrait: 'A4 Vertical',
      a4Landscape: 'A4 Horizontal',
    },
    pdfToJpgOptions: {
      qualityLabel: 'Calidad de exportación',
      standard: 'Normal (más ligero)',
      high: 'Alta resolución',
    },
    compressOptions: {
      modeLabel: 'Método de optimización',
      structuralTitle: 'Optimización estructural (preserva texto)',
      structuralDesc: 'Compacta flujos internos sin convertir texto en imagen.',
      balancedTitle: 'Optimización equilibrada de imágenes',
      balancedDesc: 'Recomendado para PDF escaneados o con muchas imágenes.',
      compactTitle: 'Reducción máxima de imágenes',
      compactDesc: 'Menor tamaño posible para compartir rápido (rasteriza páginas).',
      disclaimer:
        'La reducción real depende de la estructura interna e imágenes de cada PDF. Los archivos ya comprimidos pueden no reducirse más.',
    },
    unavailableConversion: {
      title: 'Conversión documental avanzada en evaluación técnica',
      body: 'Una conversión fiel entre PDF y Word (DOCX) que conserve tablas, columnas, fuentes y paginación requiere un motor dedicado. En PIDEXO no simulamos conversiones ni presentamos extracción de texto simple como conversión fiel a Word.',
      limitationTitle: 'Limitaciones en el navegador',
      limitationBody:
        'Ejecutar motores completos Office/LibreOffice dentro del navegador móvil requiere descargas de cientos de megabytes y alta memoria RAM.',
      alternativeTitle: 'Solución técnica prevista',
      alternativeBody:
        'Esta herramienta se activará en una fase dedicada con motor de conversión en servidor aislado (sin retención) y consentimiento previo.',
    },
    validationErrors: {
      invalidType: 'Formato no compatible con esta herramienta.',
      fileTooLarge: 'El archivo supera el tamaño máximo permitido.',
      tooManyFiles: 'Número máximo de archivos alcanzado.',
      emptyFile: 'El archivo seleccionado está vacío.',
    },
    processingErrors: {
      encryptedPdf:
        'Este PDF está protegido con contraseña. Desbloquea el documento antes de procesarlo.',
      corruptedPdf:
        'No se pudo leer este archivo. El PDF parece estar dañado o tener un formato inválido.',
      emptySelection: 'Selecciona al menos un elemento válido antes de continuar.',
      invalidRange: 'El rango de páginas indicado no es válido para este documento.',
      allPagesRemoved: 'El documento final debe conservar al menos una página.',
      imageDecodeError: 'No se pudo decodificar una de las imágenes seleccionadas.',
      unknownError: 'Ocurrió un error al procesar el documento.',
    },
  },
  about: {
    title: 'Sobre PIDEXO',
    subtitle: 'Creado para hacer que la gestión diaria de documentos PDF sea rápida, accesible y transparente.',
    seoTitle: 'Sobre PIDEXO — Herramientas PDF simples y privadas',
    seoDescription:
      'Conoce la misión y arquitectura local de PIDEXO: utilidades PDF rápidas, accesibles desde el móvil Android y centradas en tu privacidad.',
    missionTitle: 'Nuestra misión',
    missionBody:
      'PIDEXO nació para eliminar la complejidad al trabajar con documentos PDF, especialmente desde dispositivos móviles. Creemos que tareas esenciales como comprimir, unir o reorganizar páginas deben funcionar directamente en el navegador.',
    principlesTitle: 'Principios de arquitectura',
    principles: [
      {
        title: 'Procesamiento local prioritario',
        description:
          'Siempre que es posible, los archivos se procesan directamente en la memoria del navegador para garantizar rapidez y privacidad.',
      },
      {
        title: 'Diseñado para uso móvil',
        description:
          'Controles táctiles amplios, tipografía legible y soporte PWA instalable para smartphones Android.',
      },
      {
        title: 'Transparencia técnica',
        description:
          'Sin promesas engañosas, sin almacenamiento permanente innecesario y con reglas claras sobre los datos.',
      },
    ],
  },
  help: {
    title: 'Ayuda y Preguntas Frecuentes',
    subtitle: 'Respuestas rápidas sobre el funcionamiento de PIDEXO y el cuidado de tus documentos.',
    seoTitle: 'Ayuda y Preguntas Frecuentes | PIDEXO',
    seoDescription:
      'Encuentra respuestas sobre privacidad local en el navegador, instalación PWA en Android, idiomas disponibles y uso de las herramientas PIDEXO.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        question: '¿PIDEXO guarda mis documentos?',
        answer:
          'No. Las herramientas PDF funcionan localmente en tu navegador sin enviar ni almacenar archivos en servidores externos.',
      },
      {
        question: '¿Puedo usar PIDEXO en mi móvil Android?',
        answer:
          'Sí. Toda la interfaz está optimizada para pantallas táctiles y se puede instalar en la pantalla de inicio como PWA.',
      },
      {
        question: '¿Qué idiomas admite la plataforma?',
        answer:
          'PIDEXO está preparado para cuatro idiomas: portugués, inglés, español y francés.',
      },
      {
        question: '¿Por qué PDF a Word y Word a PDF están marcados para una fase posterior?',
        answer:
          'La conversión fiel entre PDF y DOCX requiere motores pesados que exceden la memoria ideal de un navegador móvil. Se implementarán mediante motor servidor aislado en una fase posterior.',
      },
    ],
    contactTitle: '¿Necesitas ayuda adicional?',
    contactBody: 'Para consultas técnicas o soporte, escribe a nuestro equipo en:',
    contactEmail: 'contacto@pidexo.com',
  },
  legal: {
    privacyTitle: 'Política de Privacidad',
    privacyDescription:
      'Descubre cómo PIDEXO procesa tus documentos localmente en el navegador, guarda preferencias esenciales y protege tu privacidad.',
    privacyUpdated: 'Última actualización: Noviembre de 2026',
    privacySections: [
      {
        heading: '1. Tratamiento de documentos',
        body: 'PIDEXO procesa los archivos directamente en el navegador siempre que sea posible. Los documentos permanecen en memoria temporal durante la sesión.',
      },
      {
        heading: '2. Preferencias locales',
        body: 'Solo las preferencias esenciales de interfaz, como el idioma seleccionado, se almacenan localmente en el navegador (localStorage).',
      },
      {
        heading: '3. Publicidad y consentimiento',
        body: 'Cualquier futura integración publicitaria cumplirá con las normativas vigentes de privacidad y consentimiento.',
      },
    ],
    termsTitle: 'Términos de Uso',
    termsDescription:
      'Consulta los términos de uso de PIDEXO, la responsabilidad sobre los archivos procesados y los derechos de propiedad intelectual.',
    termsUpdated: 'Última actualización: Noviembre de 2026',
    termsSections: [
      {
        heading: '1. Uso del servicio',
        body: 'PIDEXO ofrece herramientas en línea para gestionar documentos. El usuario es responsable del contenido de los archivos que procesa.',
      },
      {
        heading: '2. Disponibilidad y evolución',
        body: 'La plataforma evoluciona de forma continua incorporando progresivamente nuevos motores de procesamiento.',
      },
      {
        heading: '3. Propiedad intelectual',
        body: 'La marca PIDEXO, su logotipo y su código pertenecen a sus titulares. Los documentos procesados pertenecen exclusivamente a los usuarios.',
      },
    ],
  },
  ads: {
    label: 'Publicidad',
  },
  pwa: {
    installApp: 'Instalar Pidexo',
    installModalTitle: 'Instalar PIDEXO en tu dispositivo',
    installModalIntro:
      'Añade PIDEXO a tu pantalla de inicio para abrirlo rápido como una aplicación independiente.',
    androidStepsTitle: 'En Android (Chrome o Edge)',
    androidStep1: '1. Toca el menú del navegador (⋮) en la esquina superior derecha.',
    androidStep2: '2. Selecciona "Instalar aplicación" o "Añadir a pantalla de inicio".',
    iosStepsTitle: 'En iPhone o iPad (Safari)',
    iosStep1: '1. Toca el botón Compartir en la barra de Safari.',
    iosStep2: '2. Desliza y selecciona "Añadir a pantalla de inicio".',
    desktopStepsTitle: 'En ordenador (Chrome o Edge)',
    desktopStep1: '1. Haz clic en el icono de instalar en la barra de direcciones o abre el menú (⋮).',
    desktopStep2: '2. Elige "Instalar PIDEXO" y confirma.',
    close: 'Cerrar',
    offlineBadge: 'Sin conexión — Las herramientas locales siguen funcionando sin internet.',
    offlineLocalReadyNotice:
      'Estás sin conexión. Esta herramienta procesa los archivos localmente en tu dispositivo y funciona con normalidad sin internet.',
    offlineServerToolNotice:
      'Estás sin conexión a internet. Las funciones que dependen de un servidor (como la conversión fiel entre PDF y Word) requieren conexión a internet activa.',
  },
  footer: {
    toolsHeading: 'Herramientas',
    viewAll: 'Ver todas',
    aboutHeading: 'Sobre Pidexo',
    ourMission: 'Nuestra misión',
    advantages: 'Ventajas',
    faq: 'Preguntas frecuentes',
    contactHeading: 'Contacto',
    contactUs: 'Contáctanos',
    help: 'Ayuda',
    privacyPolicy: 'Política de privacidad',
    termsOfUse: 'Términos de uso',
    copyright: '© 2026 Pidexo. Todos los derechos reservados.',
    madeWithCare: 'Hecho para ti. Siempre.',
  },
  notFound: {
    title: 'Página no encontrada',
    description: 'La dirección que buscas no existe o ha sido movida.',
    backHome: 'Volver al inicio',
  },
  guides: {
    navLabel: 'Guías prácticas',
    title: 'Guías prácticas para trabajar mejor con PDF',
    subtitle: 'Artículos claros y útiles sobre compresión, unión, organización de páginas y elección del formato adecuado.',
    seoTitle: 'Guías prácticas sobre documentos PDF | PIDEXO',
    seoDescription:
      'Aprende a comprimir, unir, dividir, organizar páginas y elegir el formato ideal para tus documentos con las guías de PIDEXO.',
    breadcrumbHome: 'Inicio',
    breadcrumbGuides: 'Guías',
    readArticle: 'Leer guía',
    minRead: 'min de lectura',
    publishedLabel: 'Publicado el',
    updatedLabel: 'Actualizado el',
    relatedToolsTitle: 'Herramientas relacionadas',
    keyTakeawayTitle: 'En resumen',
    allGuidesLink: 'Explorar todas las guías',
    homeTeaserTitle: 'Guías prácticas para el día a día',
    homeTeaserSubtitle: 'Respuestas claras para reducir peso, unir archivos y preparar documentos sin complicaciones.',
  },
  tools: {
    'compress-pdf': {
      title: 'Comprimir PDF',
      shortDescription: 'Reduce el tamaño de tus archivos.',
      longDescription: 'Optimiza documentos PDF localmente en tu navegador con modos estructural o de imagen.',
      actionLabel: 'Comprimir PDF',
      fileRequirementHint: 'Selecciona un archivo PDF de hasta 100 MB.',
    },
    'merge-pdf': {
      title: 'Unir PDF',
      shortDescription: 'Combina varios documentos en uno.',
      longDescription: 'Une múltiples archivos PDF en el orden que necesites en un único documento.',
      actionLabel: 'Unir archivos',
      fileRequirementHint: 'Selecciona entre 2 y 20 archivos PDF.',
    },
    'split-pdf': {
      title: 'Dividir PDF',
      shortDescription: 'Separa páginas de un documento.',
      longDescription: 'Extrae rangos de páginas o divide un documento PDF grande en archivos separados.',
      actionLabel: 'Dividir PDF',
      fileRequirementHint: 'Selecciona un archivo PDF de hasta 100 MB.',
    },
    'pdf-to-word': {
      title: 'PDF a Word',
      shortDescription: 'Convierte documentos para editar.',
      longDescription: 'Conversión documental fiel planificada para una fase dedicada.',
      actionLabel: 'Convertir a Word',
      fileRequirementHint: 'Selecciona un archivo PDF de hasta 50 MB.',
    },
    'word-to-pdf': {
      title: 'Word a PDF',
      shortDescription: 'Transforma documentos en PDF.',
      longDescription: 'Conversión fiel de DOC y DOCX planificada para una fase dedicada.',
      actionLabel: 'Convertir a PDF',
      fileRequirementHint: 'Selecciona un archivo .doc o .docx de hasta 50 MB.',
    },
    'jpg-to-pdf': {
      title: 'JPG a PDF',
      shortDescription: 'Convierte imágenes en documentos.',
      longDescription: 'Agrupa fotos e imágenes JPG, PNG o WebP en un documento PDF en el orden elegido.',
      actionLabel: 'Crear PDF',
      fileRequirementHint: 'Selecciona hasta 30 imágenes JPG, PNG o WebP.',
    },
    'pdf-to-jpg': {
      title: 'PDF a JPG',
      shortDescription: 'Extrae imágenes de las páginas.',
      longDescription: 'Renderiza las páginas seleccionadas de tu PDF en imágenes JPG nítidas.',
      actionLabel: 'Convertir a JPG',
      fileRequirementHint: 'Selecciona un archivo PDF de hasta 100 MB.',
    },
    'rotate-pdf': {
      title: 'Rotar PDF',
      shortDescription: 'Corrige la orientación de páginas.',
      longDescription: 'Gira todas las páginas o solo páginas seleccionadas conservando el contenido original.',
      actionLabel: 'Rotar PDF',
      fileRequirementHint: 'Selecciona un archivo PDF de hasta 100 MB.',
    },
    'organize-pdf': {
      title: 'Organizar PDF',
      shortDescription: 'Reordena o elimina páginas.',
      longDescription: 'Visualiza miniaturas, reordena, gira o elimina páginas en un solo lugar.',
      actionLabel: 'Guardar PDF organizado',
      fileRequirementHint: 'Selecciona un archivo PDF de hasta 100 MB.',
    },
    'remove-pages': {
      title: 'Eliminar páginas',
      shortDescription: 'Borra páginas no deseadas.',
      longDescription: 'Selecciona y elimina páginas específicas de cualquier documento PDF.',
      actionLabel: 'Exportar páginas restantes',
      fileRequirementHint: 'Selecciona un archivo PDF de hasta 100 MB.',
    },
  },
};
