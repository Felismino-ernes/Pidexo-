import type { TranslationDictionary } from '../../../types/i18n.types';

export const ptTranslations: TranslationDictionary = {
  meta: {
    siteName: 'PIDEXO',
    tagline: 'Suas tarefas com PDF, mais simples',
    defaultTitle: 'PIDEXO — As suas tarefas com PDF, mais simples',
    defaultDescription:
      'Converta, comprima, junte, divida e organize os seus documentos PDF diretamente no navegador, com simplicidade e privacidade.',
  },
  nav: {
    mainNavLabel: 'Navegação principal',
    tools: 'Ferramentas',
    howItWorks: 'Como funciona',
    about: 'Sobre',
    help: 'Ajuda',
    getStarted: 'Começar agora',
    openMenu: 'Abrir menu de navegação',
    closeMenu: 'Fechar menu de navegação',
    languageLabel: 'Idioma',
  },
  hero: {
    headlineStart: 'As suas tarefas com PDF,',
    headlineAccent: 'mais simples.',
    subtitle:
      'Converta, comprima, junte e organize os seus documentos PDF. Tudo num só lugar, sem complicações.',
    searchPlaceholder: 'Que tarefa pretende realizar?',
    searchButton: 'Pesquisar',
    searchClear: 'Limpar pesquisa',
    mostUsedLabel: 'Ferramentas mais utilizadas:',
    noResults: 'Nenhuma ferramenta encontrada para a sua pesquisa.',
  },
  catalog: {
    sectionTitle: 'Ferramentas populares',
    sectionSubtitle: 'Escolha uma ferramenta e resolva a sua tarefa em segundos.',
    allToolsTitle: 'Todas as ferramentas PDF',
    allToolsSubtitle:
      'Explore o conjunto completo de utilitários preparados para otimizar, converter e organizar os seus ficheiros.',
    seoTitle: 'Todas as ferramentas PDF online gratuitas | PIDEXO',
    seoDescription:
      'Explore todas as ferramentas PDF do PIDEXO: comprima, junte, divida, rode, organize páginas e converta imagens diretamente no navegador.',
    viewAllTools: 'Ver todas',
    comingSoonTag: 'Fase seguinte',
    categories: {
      all: 'Todas',
      optimize: 'Otimizar',
      convert: 'Converter',
      organize: 'Organizar',
    },
  },
  howItWorks: {
    title: 'Como funciona',
    subtitle: 'Em apenas 3 passos, resolva a sua tarefa com PDF.',
    cta: 'Começar agora',
    steps: [
      {
        number: '01',
        title: 'Escolha uma ferramenta',
        description: 'Selecione o que pretende fazer com o seu PDF.',
      },
      {
        number: '02',
        title: 'Envie o seu documento',
        description: 'Faça o upload do seu ficheiro com um clique.',
      },
      {
        number: '03',
        title: 'Descarregue o resultado',
        description: 'Obtenha o seu ficheiro pronto para usar.',
      },
    ],
  },
  trust: {
    title: 'Os seus documentos merecem cuidado.',
    subtitle:
      'Uma experiência simples para trabalhar com os seus documentos, com atenção à privacidade e à segurança.',
    items: [
      {
        id: 'simplicity',
        title: 'Simplicidade',
        description: 'Ferramentas fáceis de utilizar.',
      },
      {
        id: 'privacy',
        title: 'Privacidade',
        description: 'Transparência sobre o tratamento dos documentos.',
      },
      {
        id: 'accessibility',
        title: 'Acessibilidade',
        description: 'Utilização diretamente no navegador.',
      },
    ],
  },
  workspace: {
    backToTools: 'Voltar às ferramentas',
    dropzoneTitle: 'Toque para selecionar ou largue os seus ficheiros aqui',
    dropzoneSubtitle: 'Os ficheiros são processados localmente no seu navegador.',
    selectFilesButton: 'Selecionar ficheiro',
    acceptedFormatsLabel: 'Formatos aceites:',
    maxSizeLabel: 'Tamanho máximo:',
    queuedFilesTitle: 'Documentos selecionados',
    clearQueue: 'Limpar lista',
    removeFile: 'Remover ficheiro',
    moveUp: 'Mover para cima',
    moveDown: 'Mover para baixo',
    localExecutionLabel: 'Processamento local no navegador',
    localPrivacyNote: 'Processado diretamente no seu dispositivo. Nenhum ficheiro é enviado para servidores externos.',
    processingProgress: 'A processar documento...',
    loadingThumbnails: 'A carregar pré-visualização das páginas...',
    pagesDetected: 'páginas detetadas',
    selectedPagesCount: 'selecionadas',
    selectAllPages: 'Selecionar todas',
    deselectAllPages: 'Limpar seleção',
    downloadResult: 'Descarregar resultado',
    downloadIndividual: 'Ficheiros individuais',
    startOver: 'Processar outro ficheiro',
    resultReadyTitle: 'Documento pronto',
    originalSizeLabel: 'Tamanho original:',
    outputSizeLabel: 'Tamanho final:',
    sizeReducedBy: 'Redução de',
    alreadyOptimizedNote:
      'Este PDF já se encontra otimizado com este método. O ficheiro original foi preservado para evitar aumento de tamanho.',
    needMoreFilesHint: 'Adicione pelo menos 2 ficheiros PDF para poder juntar.',
    splitOptions: {
      modeLabel: 'Modo de divisão',
      rangesMode: 'Por intervalos de páginas',
      individualMode: 'Todas as páginas separadas',
      rangesLabel: 'Intervalos (ex: 1-3, 5, 7-9)',
      rangesPlaceholder: 'Ex: 1-2, 3-4',
      rangesHelper: 'Separe intervalos por vírgula. Cada entrada gera um PDF.',
    },
    rotateOptions: {
      angleLabel: 'Ângulo de rotação',
      applyToLabel: 'Aplicar a',
      allPages: 'Todas as páginas',
      selectedPagesOnly: 'Apenas páginas selecionadas',
      deg90: '90° direita',
      deg180: '180°',
      deg270: '90° esquerda',
    },
    organizeOptions: {
      instructions: 'Reordene, rode ou remova páginas antes de gerar o PDF final.',
      removeHint: 'Toque nas páginas que pretende remover do documento final.',
      restoreAll: 'Repor todas as páginas',
      rotatePage: 'Rodar página 90°',
      removePage: 'Remover página',
      moveLeft: 'Mover antes',
      moveRight: 'Mover depois',
      remainingPages: 'páginas finais',
    },
    jpgToPdfOptions: {
      layoutLabel: 'Formato das páginas',
      auto: 'Tamanho original da imagem',
      a4Portrait: 'A4 Vertical',
      a4Landscape: 'A4 Horizontal',
    },
    pdfToJpgOptions: {
      qualityLabel: 'Qualidade de exportação',
      standard: 'Normal (mais leve)',
      high: 'Alta resolução',
    },
    compressOptions: {
      modeLabel: 'Método de otimização',
      structuralTitle: 'Otimização estrutural (preserva texto)',
      structuralDesc: 'Compacta fluxos internos sem converter texto em imagem.',
      balancedTitle: 'Otimização equilibrada de imagens',
      balancedDesc: 'Indicado para PDFs digitalizados ou muito pesados.',
      compactTitle: 'Redução máxima de imagens',
      compactDesc: 'Menor tamanho possível para partilha rápida (rasteriza páginas).',
      disclaimer:
        'A redução real depende da estrutura interna e das imagens de cada PDF. Documentos já comprimidos podem não diminuir mais.',
    },
    unavailableConversion: {
      title: 'Conversão documental avançada em avaliação técnica',
      body: 'Uma conversão fiel entre PDF e Word (DOCX) preservando tabelas, colunas, fontes e paginação exige um motor documental dedicado. No PIDEXO, não simulamos conversões nem apresentamos simples extração de texto como conversão fiel para Word.',
      limitationTitle: 'Limitações no navegador',
      limitationBody:
        'Executar motores completos de renderização Office/LibreOffice diretamente no navegador de um telemóvel exige centenas de megabytes de descarga e memória RAM elevada.',
      alternativeTitle: 'Solução técnica prevista',
      alternativeBody:
        'Esta ferramenta será ativada numa fase dedicada com motor de conversão em servidor isolado (sem retenção de ficheiros) e consentimento explícito antes do envio.',
    },
    validationErrors: {
      invalidType: 'Formato não suportado para esta ferramenta.',
      fileTooLarge: 'O ficheiro excede o tamanho máximo permitido.',
      tooManyFiles: 'Número máximo de ficheiros atingido.',
      emptyFile: 'O ficheiro selecionado encontra-se vazio.',
    },
    processingErrors: {
      encryptedPdf:
        'Este PDF está protegido por palavra-passe. Desbloqueie o documento antes de o processar.',
      corruptedPdf:
        'Não foi possível ler este ficheiro. O PDF parece estar corrompido ou num formato inválido.',
      emptySelection: 'Selecione pelo menos um elemento válido antes de continuar.',
      invalidRange: 'O intervalo de páginas indicado é inválido para este documento.',
      allPagesRemoved: 'O documento final deve manter pelo menos uma página.',
      imageDecodeError: 'Não foi possível descodificar uma das imagens selecionadas.',
      unknownError: 'Ocorreu um erro durante o processamento do documento.',
    },
  },
  about: {
    title: 'Sobre o PIDEXO',
    subtitle: 'Construído para tornar a gestão diária de documentos PDF rápida, acessível e transparente.',
    seoTitle: 'Sobre o PIDEXO — Ferramentas PDF simples e privadas',
    seoDescription:
      'Conheça a missão e a arquitetura do PIDEXO: ferramentas PDF criadas para funcionar localmente no navegador com foco em privacidade e uso móvel.',
    missionTitle: 'A nossa missão',
    missionBody:
      'O PIDEXO nasceu com o objetivo de eliminar a complexidade ao lidar com documentos PDF, especialmente em dispositivos móveis. Acreditamos que tarefas essenciais como comprimir, juntar ou organizar páginas devem funcionar diretamente no navegador, sem instalações pesadas nem passos confusos.',
    principlesTitle: 'Pilares da arquitetura',
    principles: [
      {
        title: 'Processamento local prioritário',
        description:
          'Sempre que possível, os documentos são tratados diretamente na memória do navegador para garantir rapidez e privacidade.',
      },
      {
        title: 'Pensado para utilização móvel',
        description:
          'Botões amplos, tipografia legível e suporte a PWA instalável para trabalhar confortavelmente a partir de um smartphone Android.',
      },
      {
        title: 'Transparência técnica',
        description:
          'Sem promessas enganosas, sem armazenamento permanente desnecessário e com regras claras sobre o tratamento dos dados.',
      },
    ],
  },
  help: {
    title: 'Ajuda e Perguntas Frequentes',
    subtitle: 'Respostas rápidas sobre o funcionamento do PIDEXO e a segurança dos seus documentos.',
    seoTitle: 'Ajuda e Perguntas Frequentes | PIDEXO',
    seoDescription:
      'Consulte respostas sobre privacidade local, compatibilidade com Android e PWA, idiomas disponíveis e funcionamento das ferramentas PDF do PIDEXO.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        question: 'Os meus documentos são guardados pelo PIDEXO?',
        answer:
          'Não. As ferramentas de manipulação PDF funcionam localmente no seu navegador, sem enviar nem guardar documentos em servidores externos.',
      },
      {
        question: 'Posso utilizar o PIDEXO no meu telemóvel Android?',
        answer:
          'Sim. Toda a interface foi pensada para ecrãs táteis e pode instalar o PIDEXO no ecrã principal do seu dispositivo como uma aplicação web progressiva (PWA).',
      },
      {
        question: 'Quais os idiomas suportados pela plataforma?',
        answer:
          'O PIDEXO suporta quatro idiomas: Português, Inglês, Espanhol e Francês, com deteção automática e seleção manual.',
      },
      {
        question: 'Porque é que PDF para Word e Word para PDF ainda estão marcados para fase seguinte?',
        answer:
          'Uma conversão fiel entre PDF e DOCX exige motores pesados que ultrapassam a memória ideal do navegador móvel. Em vez de simular conversões com má qualidade, implementaremos essa camada em servidor dedicado numa fase posterior.',
      },
    ],
    contactTitle: 'Precisa de apoio adicional?',
    contactBody: 'Para questões técnicas, sugestões ou suporte, contacte a nossa equipa através do endereço:',
    contactEmail: 'contacto@pidexo.com',
  },
  legal: {
    privacyTitle: 'Política de Privacidade',
    privacyDescription:
      'Saiba como o PIDEXO trata os seus documentos localmente no navegador, guarda preferências essenciais e protege a sua privacidade.',
    privacyUpdated: 'Última atualização: Novembro de 2026',
    privacySections: [
      {
        heading: '1. Tratamento de documentos',
        body: 'O PIDEXO processa os ficheiros localmente no navegador do utilizador sempre que tecnicamente adequado. Os documentos selecionados permanecem em memória temporária durante a sessão e não são armazenados em bases de dados.',
      },
      {
        heading: '2. Preferências locais',
        body: 'Apenas preferências essenciais de interface, como o idioma escolhido, são guardadas localmente no armazenamento do navegador (localStorage).',
      },
      {
        heading: '3. Publicidade e consentimento',
        body: 'Qualquer integração futura de espaços publicitários respeitará os regulamentos aplicáveis de privacidade e consentimento antes de ativar cookies não essenciais.',
      },
    ],
    termsTitle: 'Termos de Utilização',
    termsDescription:
      'Consulte os termos de utilização do PIDEXO, responsabilidade pelos ficheiros processados e direitos de propriedade intelectual.',
    termsUpdated: 'Última atualização: Novembro de 2026',
    termsSections: [
      {
        heading: '1. Utilização do serviço',
        body: 'O PIDEXO disponibiliza ferramentas online para manipulação e conversão de documentos. O utilizador é inteiramente responsável pelo conteúdo dos ficheiros que processa.',
      },
      {
        heading: '2. Disponibilidade e evolução',
        body: 'A plataforma encontra-se em evolução contínua. Novas funcionalidades e motores de conversão são integrados de forma progressiva para garantir estabilidade e segurança.',
      },
      {
        heading: '3. Propriedade intelectual',
        body: 'A marca PIDEXO, o seu logótipo, identidade visual e código de interface pertencem aos respetivos titulares. Os documentos processados pertencem exclusivamente aos seus utilizadores.',
      },
    ],
  },
  ads: {
    label: 'Publicidade',
  },
  pwa: {
    installApp: 'Instalar Pidexo',
    installModalTitle: 'Instalar o PIDEXO no seu dispositivo',
    installModalIntro:
      'Adicione o PIDEXO ao ecrã principal para abrir rapidamente como uma aplicação independente.',
    androidStepsTitle: 'No Android (Chrome ou Edge)',
    androidStep1: '1. Toque no menu do navegador (⋮) no canto superior direito.',
    androidStep2: '2. Selecione "Instalar aplicação" ou "Adicionar ao ecrã principal".',
    iosStepsTitle: 'No iPhone ou iPad (Safari)',
    iosStep1: '1. Toque no botão Partilhar na barra do Safari.',
    iosStep2: '2. Deslize e selecione "Adicionar ao ecrã principal".',
    desktopStepsTitle: 'No computador (Chrome ou Edge)',
    desktopStep1: '1. Clique no ícone de instalação na barra de endereço ou abra o menu (⋮).',
    desktopStep2: '2. Selecione "Instalar PIDEXO" e confirme.',
    close: 'Fechar',
    offlineBadge: 'Sem ligação à internet — As ferramentas locais continuam disponíveis offline.',
    offlineLocalReadyNotice:
      'Encontra-se offline. Esta ferramenta processa ficheiros localmente no dispositivo e continua a funcionar normalmente sem internet.',
    offlineServerToolNotice:
      'Encontra-se sem ligação à internet. As funcionalidades que dependem de processamento em servidor (como conversão fiel PDF e Word) exigem ligação à internet ativa.',
  },
  footer: {
    toolsHeading: 'Ferramentas',
    viewAll: 'Ver todas',
    aboutHeading: 'Sobre o Pidexo',
    ourMission: 'Nossa missão',
    advantages: 'Vantagens',
    faq: 'Perguntas frequentes',
    contactHeading: 'Contacto',
    contactUs: 'Fale connosco',
    help: 'Ajuda',
    privacyPolicy: 'Política de privacidade',
    termsOfUse: 'Termos de utilização',
    copyright: '© 2026 Pidexo. Todos os direitos reservados.',
    madeWithCare: 'Feito para si. Sempre.',
  },
  notFound: {
    title: 'Página não encontrada',
    description: 'O endereço que procura não existe ou foi movido.',
    backHome: 'Voltar à página inicial',
  },
  guides: {
    navLabel: 'Guias práticos',
    title: 'Guias práticos para trabalhar melhor com PDF',
    subtitle: 'Artigos claros e objetivos sobre compressão, organização, conversão e boas práticas de gestão documental.',
    seoTitle: 'Guias práticos sobre documentos PDF | PIDEXO',
    seoDescription:
      'Aprenda a comprimir, juntar, dividir, organizar páginas e escolher o formato certo para os seus documentos PDF com os guias do PIDEXO.',
    breadcrumbHome: 'Início',
    breadcrumbGuides: 'Guias',
    readArticle: 'Ler guia',
    minRead: 'min de leitura',
    publishedLabel: 'Publicado em',
    updatedLabel: 'Atualizado em',
    relatedToolsTitle: 'Ferramentas relacionadas neste guia',
    keyTakeawayTitle: 'Em resumo',
    allGuidesLink: 'Explorar todos os guias práticos',
    homeTeaserTitle: 'Guias práticos para o dia a dia',
    homeTeaserSubtitle: 'Respostas diretas sobre como reduzir peso, juntar anexos ou preparar ficheiros sem complicações.',
  },
  tools: {
    'compress-pdf': {
      title: 'Comprimir PDF',
      shortDescription: 'Reduza o tamanho dos seus ficheiros.',
      longDescription: 'Otimize documentos PDF localmente no seu navegador com opções estruturais ou de imagem.',
      actionLabel: 'Comprimir PDF',
      fileRequirementHint: 'Selecione um ficheiro PDF até 100 MB.',
    },
    'merge-pdf': {
      title: 'Juntar PDF',
      shortDescription: 'Combine vários documentos num só.',
      longDescription: 'Una múltiplos ficheiros PDF na ordem que preferir num único documento organizado.',
      actionLabel: 'Juntar ficheiros',
      fileRequirementHint: 'Selecione entre 2 e 20 ficheiros PDF.',
    },
    'split-pdf': {
      title: 'Dividir PDF',
      shortDescription: 'Separe páginas de um documento.',
      longDescription: 'Extraia intervalos de páginas ou separe um PDF grande em ficheiros individuais.',
      actionLabel: 'Dividir PDF',
      fileRequirementHint: 'Selecione um ficheiro PDF até 100 MB.',
    },
    'pdf-to-word': {
      title: 'PDF para Word',
      shortDescription: 'Converta documentos para edição.',
      longDescription: 'Conversão documental estruturada em avaliação para fase dedicada.',
      actionLabel: 'Converter para Word',
      fileRequirementHint: 'Selecione um ficheiro PDF até 50 MB.',
    },
    'word-to-pdf': {
      title: 'Word para PDF',
      shortDescription: 'Transforme documentos em PDF.',
      longDescription: 'Conversão fiel de DOC e DOCX em avaliação para fase dedicada.',
      actionLabel: 'Converter para PDF',
      fileRequirementHint: 'Selecione um ficheiro .doc ou .docx até 50 MB.',
    },
    'jpg-to-pdf': {
      title: 'JPG para PDF',
      shortDescription: 'Converta imagens em documentos.',
      longDescription: 'Agrupe fotografias e imagens JPG, PNG ou WebP num documento PDF na ordem escolhida.',
      actionLabel: 'Criar PDF',
      fileRequirementHint: 'Selecione até 30 imagens JPG, PNG ou WebP.',
    },
    'pdf-to-jpg': {
      title: 'PDF para JPG',
      shortDescription: 'Extraia imagens das páginas.',
      longDescription: 'Renderize as páginas selecionadas do seu PDF em imagens JPG de elevada nitidez.',
      actionLabel: 'Converter para JPG',
      fileRequirementHint: 'Selecione um ficheiro PDF até 100 MB.',
    },
    'rotate-pdf': {
      title: 'Rodar PDF',
      shortDescription: 'Corrija a orientação das páginas.',
      longDescription: 'Rode todas as páginas ou apenas páginas específicas mantendo o conteúdo original.',
      actionLabel: 'Rodar PDF',
      fileRequirementHint: 'Selecione um ficheiro PDF até 100 MB.',
    },
    'organize-pdf': {
      title: 'Organizar PDF',
      shortDescription: 'Reordene ou remova páginas.',
      longDescription: 'Veja miniaturas das páginas, reordene, rode ou remova páginas num só lugar.',
      actionLabel: 'Guardar PDF organizado',
      fileRequirementHint: 'Selecione um ficheiro PDF até 100 MB.',
    },
    'remove-pages': {
      title: 'Remover páginas',
      shortDescription: 'Elimine páginas indesejadas.',
      longDescription: 'Selecione e apague rapidamente páginas específicas de qualquer documento PDF.',
      actionLabel: 'Exportar sem páginas removidas',
      fileRequirementHint: 'Selecione um ficheiro PDF até 100 MB.',
    },
  },
};
