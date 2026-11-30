import type { ToolPagesLocaleBundle } from './types';

export const ptToolPages: ToolPagesLocaleBundle = {
  ui: {
    breadcrumbHome: 'Início',
    breadcrumbTools: 'Ferramentas',
    stepsTitle: 'Como utilizar passo a passo',
    benefitsTitle: 'Benefícios',
    limitationsTitle: 'Limitações e transparência',
    faqTitle: 'Perguntas frequentes sobre esta ferramenta',
    relatedTitle: 'Ferramentas relacionadas',
    relatedSubtitle: 'Continue o trabalho com o seu documento usando outras ferramentas do PIDEXO.',
  },
  tools: {
    'compress-pdf': {
      seoTitle: 'Comprimir PDF online gratuitamente | PIDEXO',
      seoDescription:
        'Reduza o tamanho dos seus ficheiros PDF diretamente no navegador. Escolha o nível de otimização e descarregue o resultado sem enviar documentos.',
      h1: 'Comprimir PDF online gratuitamente',
      lead: 'Reduza o tamanho dos seus documentos PDF de forma simples. Escolha um ficheiro, aplique a otimização disponível e descarregue o resultado.',
      steps: [
        'Escolha o seu PDF a partir do telemóvel ou computador.',
        'Aguarde a análise inicial da estrutura e do número de páginas.',
        'Selecione o método de otimização pretendido e inicie a compressão.',
        'Descarregue o ficheiro final e compare o tamanho original com o resultado.',
      ],
      benefits: [
        'Processamento executado localmente no navegador sem enviar documentos.',
        'Opção estrutural que preserva texto selecionável e nitidez vetorial.',
        'Comparação transparente entre o tamanho original e o ficheiro final.',
      ],
      limitations: [
        'A redução obtida depende sempre do conteúdo interno e das imagens do documento.',
        'PDFs já comprimidos podem não diminuir mais sem perda de qualidade.',
        'Ficheiros protegidos por palavra-passe precisam de ser desbloqueados primeiro.',
      ],
      editorialTitle: 'Quando e como otimizar documentos PDF',
      editorialParagraphs: [
        'Muitos formulários públicos, portais académicos e clientes de correio eletrónico impõem limites estritos de megabytes por anexo. A compressão permite enviar contratos, relatórios ou digitalizações sem dividir desnecessariamente o documento.',
        'No PIDEXO, pode optar entre compactação estrutural — que reorganiza fluxos internos mantendo texto pesquisável — ou otimização baseada em imagem, recomendada quando um PDF digitalizado contém fotografias em resolução excessiva.',
      ],
      faqs: [
        {
          question: 'A compressão reduz sempre o tamanho do PDF?',
          answer:
            'Não necessariamente. Documentos compostos apenas por texto simples já costumam ser compactos. Se o método escolhido não reduzir o tamanho, o PIDEXO avisa e preserva o ficheiro original.',
        },
        {
          question: 'O texto continua selecionável após comprimir?',
          answer:
            'Sim, no modo de otimização estrutural o texto permanece integralmente selecionável. Nos modos de redução de imagem, as páginas são convertidas em imagens otimizadas.',
        },
        {
          question: 'Os meus ficheiros ficam guardados em algum servidor?',
          answer:
            'Não. Toda a análise e otimização ocorrem diretamente na memória do seu navegador.',
        },
      ],
    },
    'merge-pdf': {
      seoTitle: 'Juntar PDF online gratuitamente | PIDEXO',
      seoDescription:
        'Combine vários ficheiros PDF num único documento organizado. Reordene os ficheiros no telemóvel ou computador e descarregue na hora.',
      h1: 'Juntar PDF online gratuitamente',
      lead: 'Combine vários documentos PDF num único ficheiro ordenado. Ideal para reunir faturas, anexos ou capítulos num só envio.',
      steps: [
        'Selecione dois ou mais ficheiros PDF no seu dispositivo.',
        'Ajuste a ordem dos documentos com as setas para cima e para baixo.',
        'Clique em Juntar ficheiros para combinar todas as páginas.',
        'Descarregue o documento PDF unificado.',
      ],
      benefits: [
        'Suporta até 20 ficheiros PDF numa única operação.',
        'Ordenação simples e adaptada a ecrãs táteis em smartphones Android.',
        'Preserva fontes, texto e imagens originais de cada documento.',
      ],
      limitations: [
        'Todos os PDFs selecionados têm de estar desbloqueados (sem palavra-passe).',
        'Documentos muito extensos podem exigir mais memória RAM no telemóvel.',
      ],
      editorialTitle: 'Unir vários PDFs sem perder a organização',
      editorialParagraphs: [
        'Ao enviar candidaturas, processos administrativos ou relatórios mensais, juntar vários PDFs num só documento evita anexos dispersos e garante que o destinatário lê as páginas na sequência certa.',
        'Depois de juntar os documentos, pode abrir o ficheiro resultante na ferramenta Organizar PDF para remover capas repetidas ou ajustar páginas específicas.',
      ],
      faqs: [
        {
          question: 'Posso alterar a ordem dos PDFs antes de juntar?',
          answer:
            'Sim. Utilize os botões de mover para cima e para baixo na lista de ficheiros até definir a sequência exata.',
        },
        {
          question: 'Existe limite de páginas ao juntar PDFs?',
          answer:
            'Pode juntar até 20 ficheiros de cada vez com até 100 MB por ficheiro, dependendo da memória disponível no seu dispositivo.',
        },
        {
          question: 'A qualidade do texto ou das imagens diminui?',
          answer:
            'Não. As páginas são copiadas estruturalmente sem recompressão destrutiva.',
        },
      ],
    },
    'split-pdf': {
      seoTitle: 'Dividir PDF online gratuitamente | PIDEXO',
      seoDescription:
        'Separe páginas ou intervalos específicos de qualquer documento PDF diretamente no navegador, com exportação em PDF ou ZIP.',
      h1: 'Dividir PDF online gratuitamente',
      lead: 'Extraia apenas as páginas que precisa ou separe um documento extenso em ficheiros individuais em poucos segundos.',
      steps: [
        'Carregue o documento PDF que pretende dividir.',
        'Aguarde a contagem automática de páginas do ficheiro.',
        'Escolha entre intervalos personalizados (ex.: 1-3, 5) ou páginas individuais.',
        'Descarregue o PDF extraído ou o pacote ZIP com todos os ficheiros.',
      ],
      benefits: [
        'Suporte a múltiplos intervalos separados por vírgula numa única execução.',
        'Exportação direta em PDF quando gera apenas um ficheiro, ou ZIP organizado para vários.',
        'Permite descarregar ficheiros individuais diretamente após o processamento.',
      ],
      limitations: [
        'Os intervalos indicados não podem ultrapassar o número total de páginas do documento.',
        'PDFs encriptados com palavra-passe devem ser desbloqueados antes de dividir.',
      ],
      editorialTitle: 'Extrair apenas o essencial de documentos longos',
      editorialParagraphs: [
        'Em vez de partilhar um manual completo de dezenas de páginas, dividir um PDF permite enviar apenas o capítulo, recibo ou página assinada que interessa ao destinatário.',
        'No smartphone Android, pode também descarregar cada PDF separado individualmente sem precisar de extrair ficheiros ZIP manualmente.',
      ],
      faqs: [
        {
          question: 'Como escrevo vários intervalos de páginas?',
          answer:
            'Separe cada intervalo ou página isolada com uma vírgula, por exemplo: 1-3, 5, 8-10.',
        },
        {
          question: 'Posso separar todas as páginas de uma só vez?',
          answer:
            'Sim. Selecione o modo "Todas as páginas separadas" para gerar um ficheiro PDF por página.',
        },
        {
          question: 'O ficheiro original é alterado?',
          answer:
            'Não. O seu documento original permanece intacto no dispositivo.',
        },
      ],
    },
    'pdf-to-word': {
      seoTitle: 'PDF para Word — Estado técnico | PIDEXO',
      seoDescription:
        'Conheça a arquitetura e os planos de conversão fiel de PDF para Word (DOCX) no PIDEXO com total transparência técnica.',
      h1: 'PDF para Word',
      lead: 'Conversão documental estruturada entre PDF e formato editável DOCX. Consulte o estado atual e as razões técnicas da nossa abordagem.',
      steps: [
        'Consulte abaixo as limitações técnicas da conversão fiel no navegador.',
        'Avalie as alternativas locais disponíveis para reutilizar conteúdos do seu PDF.',
        'Acompanhe a ativação futura do motor documental dedicado.',
      ],
      benefits: [
        'Transparência total sem simular conversões enganosas nem destruir tabelas.',
        'Arquitetura já preparada para integração segura em fase dedicada.',
      ],
      limitations: [
        'Indisponível em execução 100% local no navegador nesta fase.',
        'Exige consentimento explícito quando ligada a processamento remoto isolado.',
      ],
      editorialTitle: 'Porque não simulamos a conversão de PDF para Word',
      editorialParagraphs: [
        'Um ficheiro PDF armazena posições visuais exatas de letras e linhas, ao passo que um documento Word (DOCX) organiza parágrafos fluidos, estilos e tabelas. Converter apenas texto simples sem preservar essa estrutura gera ficheiros desformatados.',
        'Para garantir resultados fiáveis aos utilizadores, esta funcionalidade será ativada apenas com um motor documental próprio capaz de reconstruir a formatação com precisão.',
      ],
      faqs: [
        {
          question: 'Posso extrair imagens de um PDF enquanto esta ferramenta aguarda ativação?',
          answer:
            'Sim. Pode utilizar a ferramenta PDF para JPG para converter páginas em imagens nítidas.',
        },
        {
          question: 'Os meus documentos são enviados para algum lado ao abrir esta página?',
          answer:
            'Não. Não existe envio de ficheiros nem processamento oculto nesta página.',
        },
      ],
    },
    'word-to-pdf': {
      seoTitle: 'Word para PDF — Estado técnico | PIDEXO',
      seoDescription:
        'Informação transparente sobre a conversão fiel de ficheiros DOC e DOCX para PDF e os requisitos técnicos para preservar a paginação.',
      h1: 'Word para PDF',
      lead: 'Transformação fiel de documentos DOC e DOCX em PDF preservando tipos de letra, margens e tabelas. Consulte os detalhes técnicos desta etapa.',
      steps: [
        'Reveja os requisitos técnicos para renderização fiel de ficheiros Word.',
        'Utilize ferramentas complementares como Juntar PDF ou Comprimir PDF para documentos já em PDF.',
        'Acompanhe a futura integração de motor documental dedicado.',
      ],
      benefits: [
        'Compromisso com fidelidade tipográfica e de layout antes de ativar a ferramenta.',
        'Zero ficheiros enviados sem informação prévia e consentimento do utilizador.',
      ],
      limitations: [
        'Motores completos de paginação DOCX ultrapassam o peso recomendável para execução local em telemóvel.',
        'Ativação prevista para fase posterior com infraestrutura isolada sem retenção.',
      ],
      editorialTitle: 'Desafios de converter DOCX para PDF com rigor',
      editorialParagraphs: [
        'Diferenças mínimas nas métricas de tipos de letra, quebras de página ou tabelas complexas podem deslocar assinaturas e rodapés quando um ficheiro DOCX não é processado por um motor compatível.',
        'Por esse motivo, o PIDEXO reserva esta ferramenta para uma implementação dedicada que assegure resultados consistentes entre computador e smartphone.',
      ],
      faqs: [
        {
          question: 'Já posso juntar ou comprimir PDFs criados noutro programa?',
          answer:
            'Sim. Depois de guardar o seu documento em PDF no seu editor habitual, pode comprimir, juntar, dividir ou rodar no PIDEXO.',
        },
        {
          question: 'Existe algum custo oculto?',
          answer:
            'Não. Todas as ferramentas locais disponíveis no PIDEXO são gratuitas e transparentes.',
        },
      ],
    },
    'jpg-to-pdf': {
      seoTitle: 'JPG para PDF online gratuitamente | PIDEXO',
      seoDescription:
        'Converta fotografias e imagens JPG, PNG ou WebP num único documento PDF ordenado, diretamente no navegador e sem marca de água.',
      h1: 'JPG para PDF online gratuitamente',
      lead: 'Agrupe imagens JPG, PNG ou WebP num único documento PDF pronto para enviar ou imprimir, na ordem exata em que precisa.',
      steps: [
        'Selecione uma ou mais imagens JPG, PNG ou WebP do seu dispositivo.',
        'Reordene as imagens na lista usando os controlos de posição.',
        'Escolha o formato das páginas (tamanho original ou A4).',
        'Clique em Criar PDF e descarregue o documento gerado.',
      ],
      benefits: [
        'Compatível com JPG, PNG e WebP capturados em smartphones Android.',
        'Permite manter o tamanho original da imagem ou ajustar a página A4.',
        'Sem marcas de água nem envio de fotografias pessoais para servidores.',
      ],
      limitations: [
        'Máximo de 30 imagens por operação com até 50 MB por ficheiro.',
        'Imagens muito grandes podem aumentar o tamanho do PDF resultante (pode comprimir depois).',
      ],
      editorialTitle: 'Transformar fotografias de documentos em PDF num instante',
      editorialParagraphs: [
        'Fotografar faturas, recibos ou apontamentos no telemóvel e convertê-los num único PDF facilita o arquivo e evita enviar dezenas de imagens soltas por mensagem.',
        'Se o PDF final ficar pesado devido à resolução da câmara, utilize de seguida a ferramenta Comprimir PDF para reduzir o tamanho.',
      ],
      faqs: [
        {
          question: 'Aceita imagens PNG e WebP além de JPG?',
          answer:
            'Sim. Pode misturar imagens JPG, PNG e WebP no mesmo documento PDF.',
        },
        {
          question: 'Qual formato de página devo escolher?',
          answer:
            'Escolha "Tamanho original" para visualização em ecrã sem margens, ou "A4 Vertical/Horizontal" se pretende imprimir o documento.',
        },
        {
          question: 'Posso reordenar as fotos antes de gerar o PDF?',
          answer:
            'Sim. Use as setas junto a cada imagem na lista antes de clicar em Criar PDF.',
        },
      ],
    },
    'pdf-to-jpg': {
      seoTitle: 'PDF para JPG online gratuitamente | PIDEXO',
      seoDescription:
        'Converta páginas de um documento PDF em imagens JPG nítidas no navegador. Selecione páginas específicas e descarregue em JPG ou ZIP.',
      h1: 'PDF para JPG online gratuitamente',
      lead: 'Transforme páginas individuais ou todo o seu documento PDF em imagens JPG prontas para apresentações, redes sociais ou arquivo.',
      steps: [
        'Escolha o documento PDF no seu telemóvel ou computador.',
        'Aguarde o carregamento das miniaturas para pré-visualizar as páginas.',
        'Selecione as páginas que pretende exportar e escolha a qualidade.',
        'Clique em Converter para JPG e descarregue as imagens.',
      ],
      benefits: [
        'Permite selecionar apenas as páginas desejadas antes de converter.',
        'Dois níveis de qualidade: Normal (mais leve) e Alta resolução.',
        'Exporta diretamente em JPG para 1 página ou ZIP + ficheiros individuais para várias.',
      ],
      limitations: [
        'PDFs com muitas páginas em alta resolução consomem mais memória no telemóvel.',
        'O texto passa a fazer parte da imagem (deixa de ser editável).',
      ],
      editorialTitle: 'Extrair páginas PDF como imagens de alta nitidez',
      editorialParagraphs: [
        'Converter uma página de PDF para JPG é particularmente útil quando precisa de inserir um gráfico, certificado ou página específica numa apresentação ou partilhar rapidamente num telemóvel.',
        'Se precisar do processo inverso para voltar a agrupar imagens num documento, experimente a ferramenta JPG para PDF.',
      ],
      faqs: [
        {
          question: 'Posso converter apenas uma página do PDF para JPG?',
          answer:
            'Sim. Clique em "Limpar seleção", toque apenas na página pretendida e converta diretamente para um ficheiro JPG.',
        },
        {
          question: 'Qual a diferença entre qualidade Normal e Alta resolução?',
          answer:
            'A qualidade Normal gera ficheiros mais leves e rápidos; a Alta resolução renderiza em escala superior para melhor leitura de texto pequeno.',
        },
      ],
    },
    'rotate-pdf': {
      seoTitle: 'Rodar PDF online gratuitamente | PIDEXO',
      seoDescription:
        'Corrija a orientação de páginas PDF em 90° ou 180° diretamente no navegador, aplicando a todo o documento ou apenas às páginas escolhidas.',
      h1: 'Rodar PDF online gratuitamente',
      lead: 'Corrija páginas viradas ao contrário ou de lado em segundos, mantendo intacto todo o texto e a qualidade vetorial do documento.',
      steps: [
        'Carregue o ficheiro PDF que pretende corrigir.',
        'Escolha o ângulo de rotação (90° direita, 180° ou 90° esquerda).',
        'Defina se pretende rodar todas as páginas ou apenas algumas selecionadas.',
        'Clique em Rodar PDF e descarregue o documento corrigido.',
      ],
      benefits: [
        'Pré-visualização instantânea do novo ângulo sobre as miniaturas.',
        'Permite selecionar páginas individuais sem afetar o resto do documento.',
        'Alteração estrutural sem perda de qualidade nem recompressão.',
      ],
      limitations: [
        'Ficheiros protegidos por palavra-passe precisam de ser desbloqueados primeiro.',
      ],
      editorialTitle: 'Corrigir documentos digitalizados com orientação errada',
      editorialParagraphs: [
        'É muito comum que scanners de escritório ou fotografias gerem páginas horizontais num relatório vertical. Rodar apenas essas páginas torna a leitura confortável tanto em computador como em smartphone.',
        'A rotação atualiza diretamente a orientação interna da página PDF, preservando a nitidez absoluta de textos e gráficos.',
      ],
      faqs: [
        {
          question: 'Posso rodar apenas a página 3 de um PDF?',
          answer:
            'Sim. Escolha "Apenas páginas selecionadas", selecione a página 3 nas miniaturas e aplique a rotação.',
        },
        {
          question: 'A rotação fica guardada permanentemente no ficheiro?',
          answer:
            'Sim. O PDF descarregado já abre com a orientação corrigida em qualquer leitor.',
        },
      ],
    },
    'organize-pdf': {
      seoTitle: 'Organizar PDF online gratuitamente | PIDEXO',
      seoDescription:
        'Reordene, rode ou remova páginas de um documento PDF com pré-visualização visual das miniaturas, diretamente no navegador.',
      h1: 'Organizar PDF online gratuitamente',
      lead: 'Reorganize a sequência das páginas do seu PDF, corrija orientações individuais ou elimine folhas desnecessárias num único ecrã.',
      steps: [
        'Selecione o ficheiro PDF no seu dispositivo.',
        'Visualize as miniaturas numeradas de todas as páginas.',
        'Mova páginas para a esquerda/direita, rode 90° ou remova as indesejadas.',
        'Clique em Guardar PDF organizado para descarregar o novo ficheiro.',
      ],
      benefits: [
        'Controlo visual completo: reordenar, rodar e remover na mesma sessão.',
        'Botão para repor todas as páginas caso queira recomeçar antes de exportar.',
        'Execução 100% local com total privacidade.',
      ],
      limitations: [
        'O documento final tem de manter pelo menos uma página.',
        'PDFs com centenas de páginas podem demorar alguns segundos a gerar todas as miniaturas no telemóvel.',
      ],
      editorialTitle: 'Arrumar documentos extensos antes de enviar',
      editorialParagraphs: [
        'Depois de juntar vários anexos ou digitalizar folhas fora de ordem, organizar o PDF garante uma apresentação profissional e coesa.',
        'Todas as alterações são aplicadas numa única exportação limpa sem degradar a qualidade original do documento.',
      ],
      faqs: [
        {
          question: 'Posso desfazer se remover uma página por engano?',
          answer:
            'Sim. Antes de exportar, clique em "Repor todas as páginas" para restaurar a ordem e as páginas originais.',
        },
        {
          question: 'Posso combinar vários PDFs e depois organizá-los?',
          answer:
            'Sim. Utilize primeiro a ferramenta Juntar PDF e abra o ficheiro resultante em Organizar PDF.',
        },
      ],
    },
    'remove-pages': {
      seoTitle: 'Remover páginas de PDF gratuitamente | PIDEXO',
      seoDescription:
        'Elimine páginas em branco ou indesejadas de qualquer documento PDF rapidamente e sem instalar programas.',
      h1: 'Remover páginas de PDF gratuitamente',
      lead: 'Apague rapidamente folhas em branco, capas repetidas ou secções desnecessárias do seu documento PDF diretamente no navegador.',
      steps: [
        'Selecione o ficheiro PDF no seu telemóvel ou computador.',
        'Veja as miniaturas de cada página do documento.',
        'Toque em Remover página nas folhas que pretende eliminar.',
        'Exporte e descarregue o PDF apenas com as páginas finais.',
      ],
      benefits: [
        'Interface direta focada na remoção rápida de páginas específicas.',
        'Possibilidade de repor todas as páginas antes da exportação final.',
        'Preserva integralmente a qualidade das páginas mantidas.',
      ],
      limitations: [
        'Não é possível exportar um PDF vazio (pelo menos 1 página deve permanecer).',
      ],
      editorialTitle: 'Limpar páginas em branco e anexos desnecessários',
      editorialParagraphs: [
        'Digitalizações frente e verso geram frequentemente páginas em branco intercaladas que aumentam o tamanho e dificultam a leitura. Removê-las torna o documento mais limpo e leve.',
        'Se precisar de extrair blocos inteiros de páginas para ficheiros separados, experimente também a ferramenta Dividir PDF.',
      ],
      faqs: [
        {
          question: 'O ficheiro original perde páginas no meu telemóvel?',
          answer:
            'Não. O PIDEXO gera um novo ficheiro PDF descarregável e mantém o original intacto.',
        },
        {
          question: 'Posso remover várias páginas de uma só vez?',
          answer:
            'Sim. Remova todas as páginas que não pretende nas miniaturas e clique uma única vez no botão de exportação.',
        },
      ],
    },
  },
};
