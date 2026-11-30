import type { GuidesLocaleBundle } from '../../types/guide.types';

export const ptGuides: GuidesLocaleBundle = {
  'how-to-compress-pdf': {
    id: 'how-to-compress-pdf',
    slug: 'como-comprimir-um-pdf',
    seoTitle: 'Como comprimir um PDF passo a passo | PIDEXO',
    seoDescription:
      'Aprenda a comprimir um PDF online gratuitamente no telemóvel ou computador sem enviar ficheiros para servidores externos.',
    title: 'Como comprimir um PDF de forma simples e segura',
    excerpt:
      'Saiba quando usar compressão estrutural ou otimização de imagens para reduzir megabytes antes de enviar documentos por e-mail ou portal público.',
    readingTimeMinutes: 4,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['compress-pdf', 'split-pdf', 'remove-pages'],
    sections: [
      {
        heading: 'Porque é que alguns PDFs ficam tão pesados?',
        paragraphs: [
          'Um ficheiro PDF raramente pesa muito por causa do texto. Na maioria das vezes, o tamanho elevado resulta de fotografias tiradas com a câmara do telemóvel, digitalizações a alta resolução (300 DPI ou mais) ou fluxos de objetos duplicados criados ao exportar repetidamente o documento.',
          'Compreender a origem do peso ajuda a escolher o método certo: se o ficheiro foi gerado diretamente a partir de um processador de texto, uma otimização estrutural costuma bastar; se veio de um scanner, reduzir a resolução das imagens traz maior poupança.',
        ],
      },
      {
        heading: 'Passo a passo para comprimir no navegador',
        paragraphs: [
          'Com o PIDEXO, não precisa de instalar aplicações nem enviar contratos ou faturas para a nuvem:',
        ],
        bullets: [
          'Abra a ferramenta Comprimir PDF no seu telemóvel Android ou computador.',
          'Selecione o ficheiro PDF e aguarde a leitura inicial do número de páginas.',
          'Escolha entre otimização estrutural (mantém texto selecionável) ou redução equilibrada/máxima de imagens.',
          'Verifique a comparação de tamanho apresentada após o processamento e descarregue o resultado.',
        ],
      },
      {
        heading: 'Quando o tamanho não reduz mais',
        paragraphs: [
          'Se o seu PDF já foi altamente comprimido anteriormente ou contém apenas texto simples em poucas páginas, tentar comprimi-lo novamente pode gerar um ficheiro igual ou maior. Nesses casos transparentes, o PIDEXO avisa e preserva o ficheiro original intacto.',
        ],
      },
    ],
    keyTakeaway:
      'Comece sempre pela otimização estrutural para manter texto selecionável e recorra à redução de imagens apenas em PDFs digitalizados pesados.',
  },
  'how-to-merge-two-pdfs': {
    id: 'how-to-merge-two-pdfs',
    slug: 'como-juntar-dois-pdfs',
    seoTitle: 'Como juntar dois PDFs num único ficheiro | PIDEXO',
    seoDescription:
      'Descubra como juntar dois ou mais ficheiros PDF na ordem certa diretamente no navegador, ideal para faturas, candidaturas e anexos.',
    title: 'Como juntar dois PDFs num só documento organizado',
    excerpt:
      'Evite enviar vários anexos dispersos por e-mail. Veja como combinar dois ou mais PDFs na sequência exata e ajustar páginas depois.',
    readingTimeMinutes: 3,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['merge-pdf', 'organize-pdf', 'compress-pdf'],
    sections: [
      {
        heading: 'Vantagens de enviar um PDF único',
        paragraphs: [
          'Quando envia um currículo com carta de apresentação, ou um conjunto de faturas e comprovativos para a contabilidade, enviar múltiplos anexos soltos aumenta o risco de o destinatário abrir os ficheiros fora de ordem ou esquecer um deles.',
          'Juntar os PDFs num único documento garante que todas as páginas são lidas na sequência pretendida em qualquer leitor.',
        ],
      },
      {
        heading: 'Como unir dois PDFs no telemóvel ou computador',
        paragraphs: ['O processo demora menos de um minuto e funciona integralmente no seu dispositivo:'],
        bullets: [
          'Aceda à ferramenta Juntar PDF e selecione os dois (ou até 20) ficheiros.',
          'Utilize as setas para cima e para baixo para confirmar qual o PDF que aparece primeiro.',
          'Toque em Juntar ficheiros para gerar o documento combinado sem perda de nitidez.',
          'Descarregue o PDF final pronto a partilhar.',
        ],
      },
      {
        heading: 'Dica prática após juntar documentos',
        paragraphs: [
          'Se reparar que ficou uma folha em branco no meio ou uma capa repetida depois de juntar os ficheiros, abra o documento resultante em Organizar PDF ou Remover páginas para fazer a limpeza final.',
        ],
      },
    ],
    keyTakeaway:
      'Confirme sempre a ordem dos ficheiros antes de combinar e utilize Organizar PDF caso precise de remover páginas específicas no documento final.',
  },
  'how-to-split-pdf': {
    id: 'how-to-split-pdf',
    slug: 'como-dividir-um-pdf',
    seoTitle: 'Como dividir um PDF e extrair páginas | PIDEXO',
    seoDescription:
      'Aprenda a dividir um PDF longo em páginas isoladas ou intervalos específicos sem instalar software e com download em PDF ou ZIP.',
    title: 'Como dividir um PDF e extrair apenas as páginas certas',
    excerpt:
      'Precisa apenas da página assinada de um contrato ou de um capítulo específico de um manual? Veja como separar páginas em segundos.',
    readingTimeMinutes: 3,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['split-pdf', 'remove-pages', 'merge-pdf'],
    sections: [
      {
        heading: 'Dividir por intervalos vs. páginas individuais',
        paragraphs: [
          'Há duas situações frequentes ao dividir um documento: extrair um bloco contínuo (por exemplo, as páginas 4 a 8 de um relatório) ou separar cada página num ficheiro independente para arquivar recibos mensais.',
          'Saber distinguir qual o modo necessário poupa tempo na organização das pastas e evita duplicar documentos desnecessariamente.',
        ],
      },
      {
        heading: 'Como escrever intervalos de páginas corretamente',
        paragraphs: [
          'Na ferramenta Dividir PDF, pode combinar intervalos e páginas isoladas usando vírgulas:',
        ],
        bullets: [
          'Escreva "1-3" para criar um único PDF com as páginas 1, 2 e 3.',
          'Escreva "1-3, 5, 8-10" para gerar três PDFs separados correspondentes a cada grupo.',
          'Escolha "Todas as páginas separadas" se quiser exatamente um ficheiro PDF por página.',
          'No telemóvel Android, pode descarregar cada PDF individualmente sem precisar de extrair o ficheiro ZIP.',
        ],
      },
    ],
    keyTakeaway:
      'Use intervalos separados por vírgula para extrair capítulos e o modo individual quando quiser arquivar cada folha separadamente.',
  },
  'how-to-convert-image-to-pdf': {
    id: 'how-to-convert-image-to-pdf',
    slug: 'como-converter-uma-imagem-em-pdf',
    seoTitle: 'Como converter uma imagem em PDF no telemóvel | PIDEXO',
    seoDescription:
      'Veja como transformar fotografias JPG, PNG ou WebP em um documento PDF ordenado, com escolha entre tamanho original e formato A4.',
    title: 'Como converter uma imagem em PDF pronto para enviar',
    excerpt:
      'Transforme fotografias de documentos, recibos ou apontamentos tiradas no smartphone num ficheiro PDF limpo e compatível com qualquer portal.',
    readingTimeMinutes: 4,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['jpg-to-pdf', 'compress-pdf', 'pdf-to-jpg'],
    sections: [
      {
        heading: 'Porque os portais exigem PDF em vez de JPG',
        paragraphs: [
          'Muitos portais bancários, entidades públicas e plataformas académicas recusam ficheiros de imagem isolados como JPG ou PNG. O formato PDF agrupa várias páginas numa única peça uniforme e facilita a leitura e impressão em tamanho padrão.',
        ],
      },
      {
        heading: 'Escolher entre Tamanho Original e A4',
        paragraphs: [
          'Ao utilizar a ferramenta JPG para PDF do PIDEXO, pode selecionar a apresentação ideal consoante o destino do ficheiro:',
        ],
        bullets: [
          'Tamanho original: ideal para leitura em ecrã sem margens brancas adicionadas.',
          'A4 Vertical ou Horizontal: recomendado quando o documento será impresso ou arquivado junto a outros formulários.',
          'Suporte direto para imagens JPG, PNG e WebP capturadas no Android, sem marcas de água.',
        ],
      },
      {
        heading: 'Controlar o tamanho final do PDF',
        paragraphs: [
          'As câmaras atuais capturam imagens com vários megabytes por fotografia. Se criar um PDF com muitas fotos e o ficheiro ultrapassar o limite do portal, passe o PDF gerado pela ferramenta Comprimir PDF logo de seguida.',
        ],
      },
    ],
    keyTakeaway:
      'Escolha formato A4 se o PDF for para imprimir e combine com Comprimir PDF caso as fotografias originais sejam muito pesadas.',
  },
  'how-to-organize-pdf-pages': {
    id: 'how-to-organize-pdf-pages',
    slug: 'como-organizar-paginas-de-um-pdf',
    seoTitle: 'Como organizar páginas de um PDF visualmente | PIDEXO',
    seoDescription:
      'Aprenda a reordenar, rodar e eliminar páginas soltas de um documento PDF através de miniaturas diretamente no navegador.',
    title: 'Como organizar páginas de um PDF sem complicações',
    excerpt:
      'Digitalizou folhas fora de ordem ou com orientação trocada? Veja como arrumar páginas visualmente antes de partilhar o documento.',
    readingTimeMinutes: 3,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['organize-pdf', 'rotate-pdf', 'remove-pages'],
    sections: [
      {
        heading: 'Resolver três problemas numa única sessão',
        paragraphs: [
          'Depois de digitalizar documentos em casa ou juntar anexos de várias origens, é habitual encontrar páginas trocadas, uma folha deitada a 90° e uma página final em branco.',
          'Em vez de repetir três exportações em ferramentas distintas, pode corrigir tudo num único fluxo visual.',
        ],
      },
      {
        heading: 'Boas práticas ao reorganizar documentos',
        paragraphs: ['Siga esta sequência simples na ferramenta Organizar PDF:'],
        bullets: [
          'Carregue o PDF e aguarde a renderização das miniaturas numeradas.',
          'Elimine primeiro as páginas em branco ou repetidas para limpar a grelha.',
          'Rode em incrementos de 90° as folhas digitalizadas na horizontal.',
          'Ajuste a ordem final com os controlos de movimento e clique em Guardar PDF organizado.',
        ],
      },
    ],
    keyTakeaway:
      'Remova páginas inúteis primeiro, corrija a orientação em seguida e deixe a ordenação final para o último passo antes de exportar.',
  },
  'reduce-pdf-size-without-losing-quality': {
    id: 'reduce-pdf-size-without-losing-quality',
    slug: 'como-reduzir-tamanho-pdf-sem-perder-qualidade',
    seoTitle: 'Reduzir tamanho de PDF sem perder qualidade | PIDEXO',
    seoDescription:
      'Entenda o equilíbrio real entre compressão estrutural e otimização de imagem para diminuir PDFs mantendo boa legibilidade.',
    title: 'Como reduzir o tamanho de um PDF sem perder demasiada qualidade',
    excerpt:
      'Nem todas as compressões funcionam igual. Descubra o que afeta a nitidez do texto e das imagens e como evitar ficheiros desfocados.',
    readingTimeMinutes: 5,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['compress-pdf', 'split-pdf', 'organize-pdf'],
    sections: [
      {
        heading: 'A diferença entre otimização estrutural e rasterização',
        paragraphs: [
          'A otimização estrutural reorganiza objetos internos e fluxos de dados do PDF sem tocar nos pixéis das imagens nem transformar texto vetorial em imagem. Isto significa perda visual zero, mantendo letras nítidas mesmo ao ampliar a 400%.',
          'Já a otimização de imagens renderiza ou recomprime páginas para reduzir fortemente o peso. É excelente para digitalizações pesadas, mas reduz a nitidez se aplicada com agressividade excessiva em textos muito pequenos.',
        ],
      },
      {
        heading: 'Estratégia recomendada para manter boa leitura',
        paragraphs: ['Para obter o menor tamanho possível sem sacrificar a legibilidade:'],
        bullets: [
          'Teste primeiro o modo estrutural no Comprimir PDF.',
          'Se o PDF contiver dezenas de páginas desnecessárias, remova-as primeiro em Remover páginas — cortar folhas inúteis reduz tamanho com zero perda de qualidade.',
          'Caso o ficheiro seja uma digitalização pesada, experimente a otimização equilibrada antes da redução máxima e confira sempre o resultado ampliando uma página com texto pequeno.',
        ],
      },
    ],
    keyTakeaway:
      'Remover páginas dispensáveis e aplicar compressão estrutural preserva 100% da nitidez original; use redução de imagens apenas quando o documento tiver scans pesados.',
  },
  'choose-right-document-format': {
    id: 'choose-right-document-format',
    slug: 'como-escolher-formato-certo-documentos',
    seoTitle: 'Como escolher o formato certo para documentos | PIDEXO',
    seoDescription:
      'PDF, DOCX, JPG ou PNG? Guia prático para decidir que formato usar consoante queira editar, arquivar, imprimir ou partilhar.',
    title: 'Como escolher o formato certo para os seus documentos',
    excerpt:
      'Saiba quando enviar PDF, quando manter um ficheiro Word editável e quando exportar páginas em imagem JPG.',
    readingTimeMinutes: 4,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['jpg-to-pdf', 'pdf-to-jpg', 'merge-pdf'],
    sections: [
      {
        heading: 'Quando utilizar PDF',
        paragraphs: [
          'O PDF foi criado para garantir que o documento apresenta exatamente o mesmo aspeto em qualquer computador, telemóvel ou impressora. É a escolha certa para contratos, faturas, currículos, formulários oficiais e apresentações concluídas.',
        ],
      },
      {
        heading: 'Quando preferir Word (DOCX) ou Imagem (JPG/PNG)',
        paragraphs: ['Cada formato tem um propósito claro no fluxo de trabalho:'],
        bullets: [
          'DOCX (Word): utilize quando o destinatário precisa de rever, comentar ou editar texto e tabelas de forma contínua.',
          'JPG: ideal para fotografias, partilha rápida de uma única página em aplicações de mensagens ou inserção em diapositivos.',
          'PNG: indicado para capturas de ecrã, logótipos ou gráficos simples que exigem bordas perfeitas sem artefactos de compressão.',
        ],
      },
      {
        heading: 'Combinar formatos de forma prática',
        paragraphs: [
          'Se recebeu vários comprovativos em imagem mas precisa de um formato universal para arquivo, agrupe-os com JPG para PDF. Se precisa apenas de uma figura dentro de um relatório PDF para colocar numa apresentação, use PDF para JPG.',
        ],
      },
    ],
    keyTakeaway:
      'Use PDF para versões finais e arquivo, DOCX para edição colaborativa e JPG quando precisar apenas de partilhar uma página visual rapidamente.',
  },
};
