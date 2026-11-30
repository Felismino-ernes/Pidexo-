import type { ToolPagesLocaleBundle } from './types';

export const esToolPages: ToolPagesLocaleBundle = {
  ui: {
    breadcrumbHome: 'Inicio',
    breadcrumbTools: 'Herramientas',
    stepsTitle: 'Instrucciones paso a paso',
    benefitsTitle: 'Beneficios',
    limitationsTitle: 'Limitaciones y transparencia',
    faqTitle: 'Preguntas frecuentes sobre esta herramienta',
    relatedTitle: 'Herramientas relacionadas',
    relatedSubtitle: 'Continúa trabajando con tu documento usando otras herramientas de PIDEXO.',
  },
  tools: {
    'compress-pdf': {
      seoTitle: 'Comprimir PDF online gratis | PIDEXO',
      seoDescription:
        'Reduce el tamaño de tus archivos PDF directamente en el navegador. Elige el método de optimización y descarga el resultado con total privacidad.',
      h1: 'Comprimir PDF online gratis',
      lead: 'Reduce el tamaño de tus documentos PDF de forma sencilla. Elige un archivo, aplica la optimización disponible y descarga el resultado.',
      steps: [
        'Elige tu PDF desde el móvil o computadora.',
        'Espera el análisis inicial de estructura y número de páginas.',
        'Selecciona el método de optimización deseado e inicia el proceso.',
        'Descarga el archivo final y compara el tamaño original con el resultado.',
      ],
      benefits: [
        'Procesamiento local en el navegador sin enviar archivos a servidores.',
        'Opción estructural que conserva texto seleccionable y nitidez vectorial.',
        'Comparación transparente entre tamaño original y archivo final.',
      ],
      limitations: [
        'La reducción real depende siempre del contenido interno e imágenes del documento.',
        'Los PDFs ya comprimidos pueden no reducirse más sin pérdida de calidad.',
        'Los archivos protegidos con contraseña deben desbloquearse primero.',
      ],
      editorialTitle: 'Cuándo y cómo optimizar documentos PDF',
      editorialParagraphs: [
        'Muchos formularios públicos, portales académicos y servicios de correo electrónico establecen límites estrictos de tamaño por archivo adjunto. Comprimir un PDF facilita enviar contratos, dosieres o escaneos sin fragmentarlos.',
        'En PIDEXO puedes elegir entre compactación estructural —que conserva texto seleccionable— u optimización basada en imagen, recomendada cuando un PDF escaneado contiene fotografías muy pesadas.',
      ],
      faqs: [
        {
          question: '¿La compresión siempre reduce el tamaño del PDF?',
          answer:
            'No necesariamente. Los documentos con solo texto suelen ser compactos. Si el método elegido no reduce el tamaño, PIDEXO te avisa y conserva el original.',
        },
        {
          question: '¿El texto sigue siendo seleccionable tras comprimir?',
          answer:
            'Sí, en el modo de optimización estructural. En los modos basados en imagen, las páginas se convierten en imágenes optimizadas.',
        },
        {
          question: '¿Mis archivos se guardan en algún servidor?',
          answer: 'No. Todo el análisis y la compresión se realizan en la memoria de tu navegador.',
        },
      ],
    },
    'merge-pdf': {
      seoTitle: 'Unir PDF online gratis | PIDEXO',
      seoDescription:
        'Combina varios archivos PDF en un solo documento ordenado desde el navegador. Reordena fácilmente en móvil o escritorio.',
      h1: 'Unir PDF online gratis',
      lead: 'Combina varios documentos PDF en un único archivo ordenado. Ideal para reunir facturas, anexos o capítulos en un solo envío.',
      steps: [
        'Selecciona dos o más archivos PDF en tu dispositivo.',
        'Ajusta el orden de los documentos con los botones subir y bajar.',
        'Pulsa Unir archivos para combinar todas las páginas.',
        'Descarga el documento PDF unificado.',
      ],
      benefits: [
        'Admite hasta 20 archivos PDF en una sola operación.',
        'Ordenación táctil pensada para pantallas de smartphones Android.',
        'Conserva fuentes, texto e imágenes originales de cada documento.',
      ],
      limitations: [
        'Todos los PDFs seleccionados deben estar desbloqueados (sin contraseña).',
        'Documentos muy extensos pueden requerir más memoria RAM en teléfonos antiguos.',
      ],
      editorialTitle: 'Unir varios PDFs sin perder el orden',
      editorialParagraphs: [
        'Enviar un único archivo organizado en lugar de múltiples adjuntos sueltos facilita que el destinatario lea todas las páginas en la secuencia correcta.',
        'Después de unir tus documentos, puedes abrir el resultado en Organizar PDF para eliminar portadas repetidas o reubicar páginas concretas.',
      ],
      faqs: [
        {
          question: '¿Puedo cambiar el orden antes de unir?',
          answer: 'Sí. Utiliza las flechas para subir y bajar en la lista hasta fijar la secuencia exacta.',
        },
        {
          question: '¿Cuál es el límite de archivos al unir PDFs?',
          answer:
            'Puedes unir hasta 20 archivos por lote (hasta 100 MB por archivo), según la memoria disponible en tu dispositivo.',
        },
        {
          question: '¿Disminuye la calidad del texto o las imágenes?',
          answer: 'No. Las páginas se copian estructuralmente sin recompresión destructiva.',
        },
      ],
    },
    'split-pdf': {
      seoTitle: 'Dividir PDF online gratis | PIDEXO',
      seoDescription:
        'Extrae rangos de páginas o separa cada página de un documento PDF directamente en tu navegador con descarga en PDF o ZIP.',
      h1: 'Dividir PDF online gratis',
      lead: 'Extrae únicamente las páginas que necesitas o separa un documento extenso en archivos individuales en segundos.',
      steps: [
        'Carga el documento PDF que deseas dividir.',
        'Espera el conteo automático de páginas.',
        'Indica rangos personalizados (ej.: 1-3, 5) o selecciona todas las páginas separadas.',
        'Descarga el PDF extraído o el paquete ZIP con todos los archivos.',
      ],
      benefits: [
        'Soporta múltiples rangos separados por comas en una misma ejecución.',
        'Exporta directamente en PDF para un solo resultado o ZIP con enlaces individuales.',
        'Permite descargar cada archivo por separado desde Android sin descomprimir ZIP.',
      ],
      limitations: [
        'Los rangos indicados no pueden superar el número total de páginas del documento.',
        'Los PDFs cifrados con contraseña deben desbloquearse antes de dividir.',
      ],
      editorialTitle: 'Extraer solo lo esencial de documentos largos',
      editorialParagraphs: [
        'En lugar de compartir un manual completo de decenas de páginas, dividir un PDF permite enviar únicamente la factura, el capítulo o la página firmada que importa.',
        'Cuando se generan varios archivos, PIDEXO ofrece tanto el archivo ZIP completo como descargas individuales para mayor comodidad en el móvil.',
      ],
      faqs: [
        {
          question: '¿Cómo indico varios rangos de páginas?',
          answer: 'Separa cada rango o página suelta con una coma, por ejemplo: 1-3, 5, 8-10.',
        },
        {
          question: '¿Puedo separar todas las páginas de una vez?',
          answer: 'Sí. Selecciona el modo de páginas individuales para generar un PDF por cada página.',
        },
        {
          question: '¿Se modifica el archivo original?',
          answer: 'No. Tu documento original permanece intacto en el dispositivo.',
        },
      ],
    },
    'pdf-to-word': {
      seoTitle: 'PDF a Word — Estado técnico | PIDEXO',
      seoDescription:
        'Consulta los requisitos técnicos y la hoja de ruta transparente de PIDEXO para convertir PDF a Word (DOCX) con fidelidad.',
      h1: 'PDF a Word',
      lead: 'Conversión documental estructurada entre PDF y formato editable DOCX. Revisa el estado actual y las limitaciones en navegador.',
      steps: [
        'Consulta abajo por qué una conversión fiel a DOCX exige un motor dedicado.',
        'Utiliza herramientas locales como PDF a JPG si necesitas extraer páginas hoy.',
        'Sigue la activación futura en infraestructura aislada con consentimiento previo.',
      ],
      benefits: [
        'Transparencia total sin simular conversiones engañosas ni romper tablas.',
        'Arquitectura preparada para procesamiento seguro sin retención de archivos.',
      ],
      limitations: [
        'No disponible en ejecución 100 % local en navegador en esta fase.',
        'Requerirá consentimiento explícito antes de utilizar un motor remoto aislado.',
      ],
      editorialTitle: 'Por qué no simulamos la conversión PDF a Word',
      editorialParagraphs: [
        'Un archivo PDF almacena coordenadas fijas para cada carácter, mientras que un documento Word (DOCX) organiza párrafos fluidos, estilos y tablas. Extraer texto sin reconstruir la estructura produce documentos desordenados.',
        'Para garantizar resultados fiables, PIDEXO reserva esta función para un motor documental propio sin retención y con aviso claro al usuario.',
      ],
      faqs: [
        {
          question: '¿Puedo extraer imágenes de un PDF mientras tanto?',
          answer: 'Sí. Puedes usar PDF a JPG para exportar páginas nítidas como imágenes en tu navegador.',
        },
        {
          question: '¿Se envían archivos a servidores al abrir esta página?',
          answer: 'No. No existe envío de documentos ni procesamiento oculto en esta página.',
        },
      ],
    },
    'word-to-pdf': {
      seoTitle: 'Word a PDF — Estado técnico | PIDEXO',
      seoDescription:
        'Información transparente sobre la conversión fiel de archivos DOC y DOCX a PDF preservando fuentes y paginación en PIDEXO.',
      h1: 'Word a PDF',
      lead: 'Transformación fiel de documentos DOC y DOCX a PDF preservando tipografías, márgenes y tablas. Revisa los detalles técnicos.',
      steps: [
        'Revisa los requisitos de renderizado fiel para formatos Office.',
        'Usa Comprimir, Unir u Organizar PDF para documentos ya exportados a PDF.',
        'Sigue la futura integración del motor documental dedicado.',
      ],
      benefits: [
        'Compromiso con la fidelidad de diseño, fuentes y saltos de página.',
        'Cero archivos enviados sin información previa y consentimiento.',
      ],
      limitations: [
        'Los motores completos de maquetación Office superan el tamaño ideal en navegador móvil.',
        'Planificada para una fase posterior con infraestructura aislada sin retención.',
      ],
      editorialTitle: 'El reto de convertir DOCX a PDF con precisión',
      editorialParagraphs: [
        'Pequeñas variaciones en métricas tipográficas o tablas complejas pueden desplazar firmas y pies de página si no se utiliza un motor de maquetación completo.',
        'Cuando guardes tu documento como PDF desde tu procesador de textos habitual, todas las herramientas locales de PIDEXO funcionarán al instante.',
      ],
      faqs: [
        {
          question: '¿Puedo procesar PDFs creados desde Word hoy mismo?',
          answer: 'Sí. Una vez exportado como PDF, puedes comprimirlo, unirlo, dividirlo o rotarlo en PIDEXO.',
        },
        {
          question: '¿Las herramientas locales tienen algún coste oculto?',
          answer: 'No. Todas las herramientas PDF disponibles en PIDEXO son gratuitas y transparentes.',
        },
      ],
    },
    'jpg-to-pdf': {
      seoTitle: 'JPG a PDF online gratis | PIDEXO',
      seoDescription:
        'Convierte imágenes JPG, PNG y WebP en un único documento PDF ordenado directamente en el navegador y sin marcas de agua.',
      h1: 'JPG a PDF online gratis',
      lead: 'Agrupa imágenes JPG, PNG o WebP en un documento PDF listo para compartir o imprimir, en el orden exacto que prefieras.',
      steps: [
        'Selecciona una o varias imágenes JPG, PNG o WebP en tu dispositivo.',
        'Ajusta el orden en la lista usando los controles de posición.',
        'Elige el formato de página (Tamaño original o A4).',
        'Pulsa Crear PDF y descarga el documento generado.',
      ],
      benefits: [
        'Compatible con JPG, PNG y WebP capturados en smartphones Android.',
        'Permite mantener el tamaño original o ajustar a página A4 vertical u horizontal.',
        'Sin marcas de agua ni subida de fotos personales a servidores.',
      ],
      limitations: [
        'Máximo 30 imágenes por operación y hasta 50 MB por imagen.',
        'Fotos de alta resolución pueden generar PDFs grandes (puedes comprimirlos después).',
      ],
      editorialTitle: 'Convertir fotos de recibos o apuntes en PDF',
      editorialParagraphs: [
        'Fotografiar facturas, recibos o apuntes desde el móvil y agruparlos en un solo PDF simplifica el archivo y evita enviar decenas de imágenes sueltas.',
        'Si el PDF final resulta pesado por la resolución de la cámara, pásalo a continuación por la herramienta Comprimir PDF.',
      ],
      faqs: [
        {
          question: '¿Puedo mezclar imágenes PNG, WebP y JPG en el mismo PDF?',
          answer: 'Sí. Puedes combinar imágenes JPG, PNG y WebP dentro de un mismo documento.',
        },
        {
          question: '¿Qué formato de página conviene elegir?',
          answer:
            'Elige Tamaño original para ver en pantalla sin márgenes, o A4 Vertical/Horizontal si vas a imprimir el documento.',
        },
        {
          question: '¿Puedo reordenar las fotos antes de generar el PDF?',
          answer: 'Sí. Usa las flechas junto a cada imagen en la lista antes de crear el PDF.',
        },
      ],
    },
    'pdf-to-jpg': {
      seoTitle: 'PDF a JPG online gratis | PIDEXO',
      seoDescription:
        'Convierte páginas de un PDF en imágenes JPG nítidas en tu navegador. Elige páginas específicas y descarga en JPG o ZIP.',
      h1: 'PDF a JPG online gratis',
      lead: 'Transforma páginas seleccionadas o todo un documento PDF en imágenes JPG nítidas listas para presentaciones o mensajería.',
      steps: [
        'Elige el archivo PDF en tu móvil o computadora.',
        'Espera la carga de las miniaturas para previsualizar las páginas.',
        'Selecciona las páginas que deseas exportar y elige la calidad.',
        'Pulsa Convertir a JPG y descarga tus imágenes.',
      ],
      benefits: [
        'Selección individual de páginas para exportar solo lo necesario.',
        'Dos niveles de calidad: Normal (más ligero) y Alta resolución.',
        'Descarga directa en JPG para una página o paquete ZIP e individuales para varias.',
      ],
      limitations: [
        'PDFs extensos en alta resolución consumen más memoria en dispositivos móviles.',
        'Las imágenes exportadas dejan de contener texto seleccionable.',
      ],
      editorialTitle: 'Exportar páginas PDF como imágenes nítidas',
      editorialParagraphs: [
        'Convertir una página PDF a JPG resulta muy práctico para insertar gráficos en presentaciones, guardar certificados o compartir una hoja puntual por WhatsApp.',
        'Si necesitas realizar el proceso inverso para agrupar imágenes en un documento, prueba JPG a PDF.',
      ],
      faqs: [
        {
          question: '¿Puedo convertir solo una página a JPG?',
          answer: 'Sí. Limpia la selección, marca una sola página y descarga el archivo JPG directamente.',
        },
        {
          question: '¿Qué diferencia hay entre calidad Normal y Alta resolución?',
          answer:
            'La calidad Normal genera archivos más ligeros; la Alta resolución renderiza a mayor escala para leer mejor textos pequeños.',
        },
      ],
    },
    'rotate-pdf': {
      seoTitle: 'Rotar PDF online gratis | PIDEXO',
      seoDescription:
        'Corrige la orientación de páginas PDF en 90°, 180° o 270° directamente en tu navegador sin perder calidad.',
      h1: 'Rotar PDF online gratis',
      lead: 'Gira todas las páginas o solo páginas concretas conservando el texto y los gráficos vectoriales originales intactos.',
      steps: [
        'Selecciona el archivo PDF que quieres corregir.',
        'Elige el ángulo de rotación (90° derecha, 180° o 90° izquierda).',
        'Aplica a todas las páginas o selecciona páginas concretas en las miniaturas.',
        'Pulsa Rotar PDF y descarga el documento corregido.',
      ],
      benefits: [
        'Vista previa instantánea del nuevo ángulo sobre las miniaturas.',
        'Permite girar páginas individuales sin alterar el resto del documento.',
        'Rotación estructural sin pérdida de calidad ni recompresión.',
      ],
      limitations: [
        'Los PDFs protegidos con contraseña deben desbloquearse primero.',
        'Documentos con cientos de páginas pueden tardar unos segundos en generar miniaturas en móvil.',
      ],
      editorialTitle: 'Corregir documentos escaneados con orientación incorrecta',
      editorialParagraphs: [
        'Es frecuente que escáneres o fotografías mezclen hojas horizontales dentro de un informe vertical. Girar solo esas páginas devuelve una lectura cómoda en cualquier pantalla.',
        'La rotación actualiza directamente la orientación interna de la página PDF manteniendo intacta la nitidez de textos y gráficos.',
      ],
      faqs: [
        {
          question: '¿Puedo rotar únicamente la página 3 de un PDF?',
          answer:
            'Sí. Selecciona el modo de páginas concretas, marca la página 3 en las miniaturas y aplica la rotación.',
        },
        {
          question: '¿La rotación queda guardada de forma permanente?',
          answer: 'Sí. El PDF descargado se abrirá con la orientación corregida en cualquier visor.',
        },
      ],
    },
    'organize-pdf': {
      seoTitle: 'Organizar PDF online gratis | PIDEXO',
      seoDescription:
        'Reordena, gira o elimina páginas de un PDF con vista previa en miniaturas directamente en el navegador.',
      h1: 'Organizar PDF online gratis',
      lead: 'Reordena páginas, gira hojas individuales o elimina las sobrantes en un único espacio visual.',
      steps: [
        'Carga tu documento PDF desde el dispositivo.',
        'Revisa las miniaturas numeradas de todas las páginas.',
        'Mueve páginas, gira 90° o elimina las hojas innecesarias.',
        'Pulsa Guardar PDF organizado y descarga el resultado.',
      ],
      benefits: [
        'Reordenar, rotar y eliminar páginas en una misma sesión local.',
        'Botón para restaurar todas las páginas si deseas empezar de nuevo antes de exportar.',
        'Ejecución 100 % privada directamente en el navegador.',
      ],
      limitations: [
        'El documento final debe conservar al menos una página.',
        'PDFs muy largos pueden tardar unos segundos en renderizar todas las miniaturas en móvil.',
      ],
      editorialTitle: 'Ordenar documentos extensos antes de enviarlos',
      editorialParagraphs: [
        'Ideal tras unir varios archivos adjuntos o escanear hojas fuera de orden: organizar el PDF garantiza una presentación limpia y profesional.',
        'Todos los cambios se aplican en una única exportación limpia sin degradar la calidad del documento original.',
      ],
      faqs: [
        {
          question: '¿Puedo restaurar una página eliminada por error antes de exportar?',
          answer: 'Sí. Pulsa Restaurar todas las páginas en cualquier momento antes de guardar el archivo.',
        },
        {
          question: '¿Puedo unir varios PDFs y luego reorganizar sus páginas?',
          answer: 'Sí. Usa primero Unir PDF y abre el archivo resultante en Organizar PDF.',
        },
      ],
    },
    'remove-pages': {
      seoTitle: 'Eliminar páginas de PDF gratis | PIDEXO',
      seoDescription:
        'Borra páginas en blanco o no deseadas de cualquier PDF de forma rápida, visual y privada en el navegador.',
      h1: 'Eliminar páginas de PDF gratis',
      lead: 'Elimina hojas en blanco, portadas repetidas o secciones innecesarias de tu PDF en segundos.',
      steps: [
        'Selecciona tu archivo PDF en el móvil o computadora.',
        'Visualiza las miniaturas de cada página.',
        'Pulsa Eliminar página en las hojas que quieras quitar.',
        'Exporta y descarga el PDF final limpio.',
      ],
      benefits: [
        'Limpieza visual rápida manteniendo intactas las páginas conservadas.',
        'Opción de restaurar páginas antes de generar el PDF definitivo.',
        'El archivo original permanece intacto en tu dispositivo.',
      ],
      limitations: [
        'No es posible exportar un PDF vacío (debe quedar al menos una página).',
        'Los PDFs cifrados requieren desbloqueo previo.',
      ],
      editorialTitle: 'Limpiar páginas en blanco de escaneos',
      editorialParagraphs: [
        'Los escáneres a doble cara suelen generar hojas vacías intercaladas que aumentan el peso del documento y molestan al leer. Quitarlas mejora al instante el resultado.',
        'Si necesitas extraer bloques de páginas hacia varios documentos separados, prueba también Dividir PDF.',
      ],
      faqs: [
        {
          question: '¿El archivo original en mi dispositivo pierde páginas?',
          answer: 'No. PIDEXO crea un nuevo archivo PDF descargable y conserva el original sin cambios.',
        },
        {
          question: '¿Puedo eliminar varias páginas a la vez?',
          answer: 'Sí, quita todas las páginas sobrantes en la cuadrícula y pulsa una vez en exportar.',
        },
      ],
    },
  },
};
