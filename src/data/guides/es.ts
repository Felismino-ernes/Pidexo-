import type { GuidesLocaleBundle } from '../../types/guide.types';

export const esGuides: GuidesLocaleBundle = {
  'how-to-compress-pdf': {
    id: 'how-to-compress-pdf',
    slug: 'como-comprimir-un-pdf',
    seoTitle: 'Cómo comprimir un PDF paso a paso | PIDEXO',
    seoDescription:
      'Aprende a comprimir un PDF online gratis en móvil o computadora sin enviar documentos privados a servidores externos.',
    title: 'Cómo comprimir un PDF de forma sencilla y segura',
    excerpt:
      'Descubre cuándo usar compactación estructural u optimización de imágenes para reducir megabytes antes de enviar archivos por correo o portal.',
    readingTimeMinutes: 4,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['compress-pdf', 'split-pdf', 'remove-pages'],
    sections: [
      {
        heading: 'Por qué algunos archivos PDF pesan tanto',
        paragraphs: [
          'Un PDF rara vez pesa mucho por el texto. Casi siempre, el tamaño elevado proviene de fotografías de cámara móvil, escaneos a alta resolución o flujos internos repetidos.',
          'Identificar el origen permite elegir mejor: los PDFs creados desde editores de texto responden bien a la optimización estructural, mientras que los escaneos pesados se reducen más optimizando sus imágenes.',
        ],
      },
      {
        heading: 'Cómo comprimir directamente en tu navegador',
        paragraphs: ['En PIDEXO todo ocurre en la memoria de tu dispositivo, sin instalaciones ni subidas ocultas:'],
        bullets: [
          'Abre Comprimir PDF desde tu smartphone Android o escritorio.',
          'Selecciona el documento y espera el conteo inicial de páginas.',
          'Elige optimización estructural (mantiene texto seleccionable) o reducción equilibrada/máxima de imágenes.',
          'Revisa la comparación de tamaño y descarga el archivo optimizado.',
        ],
      },
      {
        heading: 'Qué ocurre si el tamaño ya no baja más',
        paragraphs: [
          'Cuando un documento ya fue optimizado previamente o solo contiene texto ligero, volver a comprimirlo puede no aportar reducción real. PIDEXO te informa con transparencia y conserva el archivo original intacto.',
        ],
      },
    ],
    keyTakeaway:
      'Empieza por la optimización estructural para preservar texto nítido y reserva la reducción de imágenes para escaneos pesados.',
  },
  'how-to-merge-two-pdfs': {
    id: 'how-to-merge-two-pdfs',
    slug: 'como-unir-dos-pdfs',
    seoTitle: 'Cómo unir dos PDFs en un solo archivo | PIDEXO',
    seoDescription:
      'Aprende a juntar dos o más archivos PDF en el orden exacto directamente en tu navegador, ideal para facturas y dosieres.',
    title: 'Cómo unir dos PDFs en un único documento ordenado',
    excerpt:
      'Evita enviar adjuntos sueltos por correo. Combina dos o más archivos PDF en la secuencia correcta desde móvil o escritorio.',
    readingTimeMinutes: 3,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['merge-pdf', 'organize-pdf', 'compress-pdf'],
    sections: [
      {
        heading: 'Ventajas de enviar un documento unificado',
        paragraphs: [
          'Al presentar un currículum junto a certificados o reunir facturas mensuales, entregar un solo PDF evita que el destinatario pierda páginas o abra archivos en desorden.',
        ],
      },
      {
        heading: 'Pasos para unir dos PDFs en segundos',
        paragraphs: ['Puedes combinar archivos en cualquier dispositivo sin programas adicionales:'],
        bullets: [
          'Accede a Unir PDF y selecciona dos o más documentos (hasta 20 a la vez).',
          'Ordena los archivos con las flechas subir y bajar.',
          'Pulsa Unir archivos para combinar todas las páginas sin perder nitidez.',
          'Descarga tu documento PDF final.',
        ],
      },
      {
        heading: 'Ajuste posterior si hace falta',
        paragraphs: [
          'Si tras unir los archivos detectas una portada duplicada o una hoja vacía, abre el PDF resultante en Organizar PDF o Eliminar páginas para limpiarlo al instante.',
        ],
      },
    ],
    keyTakeaway:
      'Comprueba el orden de los archivos antes de unir y utiliza Organizar PDF para ajustes finos posteriores.',
  },
  'how-to-split-pdf': {
    id: 'how-to-split-pdf',
    slug: 'como-dividir-un-pdf',
    seoTitle: 'Cómo dividir un PDF y extraer páginas | PIDEXO',
    seoDescription:
      'Extrae rangos de páginas o separa cada hoja de un PDF extenso en archivos individuales directamente desde tu navegador.',
    title: 'Cómo dividir un PDF y quedarte solo con lo necesario',
    excerpt:
      '¿Solo necesitas la página firmada de un contrato o un capítulo concreto? Separa rangos o páginas sueltas en segundos.',
    readingTimeMinutes: 3,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['split-pdf', 'remove-pages', 'merge-pdf'],
    sections: [
      {
        heading: 'Rangos personalizados frente a páginas sueltas',
        paragraphs: [
          'Según tu necesidad, puedes extraer un bloque continuo (por ejemplo páginas 4 a 8) o separar todas las páginas en archivos individuales para archivar justificantes uno a uno.',
        ],
      },
      {
        heading: 'Cómo indicar varios rangos correctamente',
        paragraphs: ['En la herramienta Dividir PDF puedes combinar rangos separados por comas:'],
        bullets: [
          'Escribe "1-3" para obtener un único PDF con las tres primeras páginas.',
          'Escribe "1-3, 5, 8-10" para generar tres archivos PDF separados en una sola operación.',
          'Elige el modo de páginas individuales si deseas un archivo PDF distinto por cada hoja.',
          'En Android puedes descargar cada PDF por separado sin descomprimir ningún ZIP.',
        ],
      },
    ],
    keyTakeaway:
      'Usa rangos separados por comas para extraer capítulos completos o el modo individual para archivar hojas sueltas.',
  },
  'how-to-convert-image-to-pdf': {
    id: 'how-to-convert-image-to-pdf',
    slug: 'como-convertir-una-imagen-a-pdf',
    seoTitle: 'Cómo convertir una imagen a PDF en móvil | PIDEXO',
    seoDescription:
      'Transforma fotos JPG, PNG o WebP en un documento PDF ordenado en tu navegador eligiendo entre tamaño original o formato A4.',
    title: 'Cómo convertir una imagen en un PDF listo para enviar',
    excerpt:
      'Agrupa fotos de recibos, apuntes o documentos tomadas con el teléfono en un único PDF compatible con cualquier portal.',
    readingTimeMinutes: 4,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['jpg-to-pdf', 'compress-pdf', 'pdf-to-jpg'],
    sections: [
      {
        heading: 'Por qué los portales piden PDF en vez de JPG',
        paragraphs: [
          'Muchas administraciones, bancos y plataformas educativas rechazan imágenes sueltas. El formato PDF reúne varias páginas en un único archivo ordenado y listo para imprimir.',
        ],
      },
      {
        heading: 'Elegir entre Tamaño original y A4',
        paragraphs: ['En JPG a PDF puedes seleccionar el formato según el destino del documento:'],
        bullets: [
          'Tamaño original: pensado para lectura en pantalla sin añadir márgenes blancos.',
          'A4 Vertical u Horizontal: ideal cuando vas a imprimir el documento o adjuntarlo a trámites.',
          'Compatible con JPG, PNG y WebP desde Android sin marcas de agua.',
        ],
      },
      {
        heading: 'Controlar el peso de fotos de alta resolución',
        paragraphs: [
          'Si varias fotografías de cámara generan un PDF grande, pasa el archivo creado por Comprimir PDF justo después para aligerarlo.',
        ],
      },
    ],
    keyTakeaway:
      'Elige diseño A4 para impresión y combina con Comprimir PDF cuando las fotos de cámara pesen varios megabytes.',
  },
  'how-to-organize-pdf-pages': {
    id: 'how-to-organize-pdf-pages',
    slug: 'como-organizar-paginas-de-un-pdf',
    seoTitle: 'Cómo organizar páginas de un PDF visualmente | PIDEXO',
    seoDescription:
      'Aprende a reordenar, rotar y borrar páginas concretas de un PDF mediante miniaturas visuales directamente en el navegador.',
    title: 'Cómo organizar páginas de un PDF sin complicaciones',
    excerpt:
      'Corrige hojas escaneadas al revés, páginas desordenadas o folios en blanco en una misma sesión visual antes de compartir.',
    readingTimeMinutes: 3,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['organize-pdf', 'rotate-pdf', 'remove-pages'],
    sections: [
      {
        heading: 'Tres correcciones en una sola herramienta',
        paragraphs: [
          'Es habitual recibir escaneos con páginas giradas 90°, dorsos vacíos y hojas desordenadas. Resolver todo desde una sola vista ahorra tiempo y evita exportaciones repetidas.',
        ],
      },
      {
        heading: 'Orden recomendado en Organizar PDF',
        paragraphs: ['Sigue esta secuencia práctica para dejar cualquier documento impecable:'],
        bullets: [
          'Carga tu PDF y espera a que aparezcan las miniaturas numeradas.',
          'Elimina primero las páginas en blanco o duplicadas.',
          'Gira en pasos de 90° las hojas que aparezcan horizontales o invertidas.',
          'Reordena las páginas y pulsa Guardar PDF organizado.',
        ],
      },
    ],
    keyTakeaway:
      'Elimina primero las hojas sobrantes, corrige la orientación después y ajusta la secuencia final antes de exportar.',
  },
  'reduce-pdf-size-without-losing-quality': {
    id: 'reduce-pdf-size-without-losing-quality',
    slug: 'reducir-tamano-pdf-sin-perder-calidad',
    seoTitle: 'Reducir tamaño de un PDF sin perder calidad | PIDEXO',
    seoDescription:
      'Conoce la diferencia entre optimización estructural y reducción de imágenes para aligerar PDFs manteniendo buena legibilidad.',
    title: 'Cómo reducir el tamaño de un PDF sin perder demasiada calidad',
    excerpt:
      'No toda compresión funciona igual. Descubre qué conserva la nitidez del texto y cómo evitar resultados borrosos.',
    readingTimeMinutes: 5,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['compress-pdf', 'split-pdf', 'organize-pdf'],
    sections: [
      {
        heading: 'Compactación estructural frente a rasterización',
        paragraphs: [
          'La optimización estructural reorganiza objetos internos sin recomprimir fotografías ni convertir fuentes vectoriales en imagen, manteniendo nitidez perfecta incluso al hacer zoom.',
          'La optimización basada en imagen reduce mucho el peso de documentos escaneados, aunque conviene evitar niveles extremos si hay letra muy pequeña.',
        ],
      },
      {
        heading: 'Estrategia recomendada para buena lectura',
        paragraphs: ['Antes de aplicar la compresión máxima, sigue estos pasos:'],
        bullets: [
          'Prueba primero la optimización estructural en Comprimir PDF.',
          'Elimina anexos o páginas vacías con Eliminar páginas: menos hojas reducen peso sin pérdida visual alguna.',
          'En documentos escaneados pesados, prueba la optimización equilibrada antes de la máxima y verifica la lectura.',
        ],
      },
    ],
    keyTakeaway:
      'Quitar páginas sobrantes y usar compresión estructural conserva el 100 % de la nitidez; recurre a la reducción de imagen solo en escaneos pesados.',
  },
  'choose-right-document-format': {
    id: 'choose-right-document-format',
    slug: 'como-elegir-formato-correcto-documentos',
    seoTitle: 'Cómo elegir el formato correcto de documento | PIDEXO',
    seoDescription:
      '¿PDF, DOCX, JPG o PNG? Guía práctica para decidir qué formato usar según quieras editar, archivar, imprimir o compartir.',
    title: 'Cómo elegir el formato correcto para tus documentos',
    excerpt:
      'Aprende cuándo enviar PDF, cuándo conservar un archivo Word editable y cuándo exportar páginas como JPG o PNG.',
    readingTimeMinutes: 4,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['jpg-to-pdf', 'pdf-to-jpg', 'merge-pdf'],
    sections: [
      {
        heading: 'Cuándo conviene utilizar PDF',
        paragraphs: [
          'El PDF garantiza que márgenes, tipografías y saltos de página se vean idénticos en móvil, ordenador o impresora. Es la opción recomendada para contratos, facturas, currículos y entregas definitivas.',
        ],
      },
      {
        heading: 'Cuándo usar Word (DOCX) o imagen (JPG/PNG)',
        paragraphs: ['Adapta el formato a lo que la otra persona necesita hacer con el archivo:'],
        bullets: [
          'DOCX (Word): cuando se requiere editar texto, revisar cambios o modificar tablas.',
          'JPG: práctico para fotografías, vistas rápidas de una página en mensajería o diapositivas.',
          'PNG: ideal para capturas de pantalla, gráficos y logotipos con bordes nítidos.',
        ],
      },
      {
        heading: 'Pasar de un formato a otro según la tarea',
        paragraphs: [
          'Agrupa varias fotos de recibos con JPG a PDF para archivar mejor, o extrae una página concreta para una presentación usando PDF a JPG.',
        ],
      },
    ],
    keyTakeaway:
      'Usa PDF para versiones cerradas y archivo, DOCX para edición continua y JPG/PNG para piezas visuales sueltas.',
  },
};
