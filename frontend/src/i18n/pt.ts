// Dicionário de UI em português: só é baixado por quem abre o site em português.
import type { PersonalityCategory, ProfileDimension } from '../types/quiz';
import type { Strings } from './index';

export const pt: Strings = {
  htmlLang: 'pt-BR',
  docTitle: 'Teste Político Grátis: qual é a sua ideologia política? | 12 Axes',
  loadingAnalysis: 'Carregando análise política...',
  loadingQuiz: 'Carregando quiz...',
  loadingResult: 'Carregando resultado...',
  tryAgain: 'Tentar novamente',
  crashTitle: 'Algo deu errado',
  crashBody: 'A página encontrou um erro inesperado. Recarregue para tentar de novo.',
  crashBodyWithProgress: 'A página encontrou um erro inesperado, mas suas respostas estão guardadas. Recarregue e escolha continuar de onde parou.',
  crashReload: 'Recarregar a página',
  resumeTitle: 'Continue de onde parou',
  resumeBody: (answered, total) => `Você já respondeu ${answered} de ${total} perguntas. Suas respostas estão guardadas neste navegador.`,
  resumeContinue: 'Continuar',
  continueTo: (total) => `Continuar para ${total} perguntas`,
  resumeDiscard: 'Começar de novo',
  resumeUnavailable: 'Não foi possível retomar o quiz anterior. Comece um novo.',
  heroYourResult: 'Seu resultado',
  heroMatch: (name) => `de compatibilidade com ${name}`,
  heroNearestPerson: 'Personalidade mais próxima',
  heroNearestCurrent: 'País atual mais próximo',
  heroNearestHistorical: 'País histórico mais próximo',
  doneTitle: 'Você já fez o teste',
  doneBody: (name) => `Seu resultado foi ${name}. Ele está guardado neste navegador, é só abrir de novo.`,
  lastResultTitle: 'Seu último resultado',
  doneView: 'Ver resultados',
  doneRetake: 'Refazer o teste',
  editAnswersButton: 'Editar respostas',
  simulateButton: 'Simular livremente',
  simulateApply: 'Aplicar',
  simulateRevert: 'Reverter alterações',
  simulateCancel: 'Cancelar',
  editAnswersTitle: 'Editar respostas',
  editAnswersGroupsAria: 'Eixos',
  editAnswersArchetype: 'Arquétipo',
  editAnswersReligion: 'Sua religião',
  editAnswersChanged: (count) => (count === 0 ? 'Nenhuma alteração' : count === 1 ? '1 resposta alterada' : `${count} respostas alteradas`),
  editAnswersCancel: 'Cancelar',
  editAnswersSave: 'Gravar respostas',
  editAnswersSaving: 'Recalculando…',
  editAnswersDiscard: 'Descartar as alterações que você ainda não salvou?',
  editAnswersLoading: 'Carregando suas respostas…',
  editAnswersUnavailable: 'Não foi possível abrir suas respostas: as perguntas mudaram depois que você fez o teste.',
  skipToContent: 'Pular para o conteúdo',
  backToStartAria: 'Voltar para o início',
  mainNavAria: 'Navegação principal',
  navHow: 'Como funciona',
  navAxes: '12 Eixos',
  navSpectrum: 'Espectro',
  navFaq: 'FAQ',
  navBooks: 'Livros',
  navArchetypes: 'Arquétipos',
  navIdealCountry: 'País ideal',
  headerSearchPlaceholder: 'Buscar perfis…',
  headerSearchParty: 'Movimento',
  navValues: 'Valores',
  peopleValuesTitle: 'Valores',
  peopleSharedValuesTitle: 'Valores em comum',
  peopleNavValues: 'Valores',
  peopleNavSharedValues: 'Em comum',
  navIdeologies: 'Ideologias',
  navPersonalities: 'Personalidades',
  navCountries: 'Países',
  navParties: 'Partidos',
  navCompare: 'Comparar',
  navSupport: 'Apoie',
  langToggleLabel: 'EN',
  langToggleAria: 'Idioma',
  redoQuiz: 'Refazer quiz',
  regionLabel: "Região",
  regionRecommended: "Recomendado",
  regionShortNames: { latam: "América Latina", europe: "América do Norte e Europa", asia: "Ásia e Austrália", global: "Mundo todo" },
  religionNoneShort: "Sem religião",
  regionQuestion: "Escolha a região do seu quiz",
  regionHelp: "Escolha a região para o resultado mostrar só personalidades, partidos e países dela, como políticos do seu país. A Europa inclui a Rússia e a América do Norte; a Ásia inclui o Oriente Médio e a Oceania. Ideologias de outros lugares (como o peronismo ou o socialismo chinês) também ficam de fora. Em Mundo todo, você vê todo o catálogo, inclusive a África.",
  regionNames: { latam: "Apenas América Latina", europe: "Apenas América do Norte e Europa", asia: "Apenas Ásia e Oceania", global: "Mundo todo" },
  religionLabel: 'Religião',
  religionFilterToggle: 'Filtro de religião',
  religionQuestion: 'Você segue alguma religião? Usamos isso só para ajustar as recomendações.',
  religionNone: 'Sem religião, agnóstico ou ateu',
  religionNames: {
    christianity: 'Cristianismo',
    judaism: 'Judaísmo',
    islam: 'Islamismo',
    buddhism: 'Budismo',
    hinduism: 'Hinduísmo',
    other: 'Outra religião'
  },
  denominationLabel: 'Vertente cristã',
  denominationQuestion: 'Qual é a sua vertente cristã? Usamos isso só para ajustar as recomendações.',
  denominationNames: { catholic: 'Católica', protestant: 'Protestante', orthodox: 'Ortodoxa' },
  denominationOther: 'Outra',
  islamBranchLabel: 'Vertente islâmica',
  islamBranchQuestion: 'Qual é a sua vertente do islamismo? Usamos isso só para ajustar as recomendações.',
  islamBranchNames: { sunni: 'Sunita', shia: 'Xiita', islam: 'Outro' },
  restartQuiz: 'Reiniciar quiz',
  h1Pre: 'Você sabe mesmo qual é a sua ',
  h1Em: 'ideologia política',
  h1Post: '?',
  introLead:
    'Talvez você esteja se classificando errado. Em poucos minutos, descubra sua ideologia real, o país que mais pensa como você e o líder político mais parecido com suas ideias.',
  startQuiz: 'Descobrir meu perfil',
  seeAxes: 'Ver os 12 eixos',
  heroLabels: ['Gratuito', 'Anônimo', 'Rápido', 'Resultado imediato'],
  heroTeaserLabel: 'match',
  heroTeaserTag: 'Exemplo de resultado',
  heroDeckDot: (position, total) => `Ver exemplo ${position} de ${total}`,
  heroDeckAlt: (ideology) => `Exemplo do cartão de resultado compartilhável: ${ideology}`,
  formats: {
    short: {
      label: 'Curta',
      questionCount: '36 perguntas',
      description: 'Resultado rápido, ideal para uma primeira leitura do seu perfil',
      duration: 'Aprox. 5 min',
      action: 'Começar versão curta'
    },
    extended: {
      label: 'Completa',
      questionCount: '60 perguntas',
      description: 'Mais precisão para aproximar seu resultado dos perfis ideológicos.',
      duration: 'Aprox. 9 min',
      action: 'Começar versão completa'
    },
    extreme: {
      label: 'Extrema',
      questionCount: '240 perguntas',
      description: 'Mais perguntas, resultado mais preciso.',
      duration: 'Aprox. 30 min',
      action: 'Começar versão extrema'
    }
  },
  axisInfoAria: (label) => `O que significa o eixo ${label}?`,
  questionHelpAria: 'Entender esta pergunta',
  questionHelpLabel: 'Entenda',
  themeToDarkAria: 'Ativar modo escuro',
  themeToLightAria: 'Ativar modo claro',
  questionHelpTitle: 'Sobre esta pergunta',
  questionHelpAgree: 'Se você concorda',
  questionHelpDisagree: 'Se você discorda',
  questionHelpNote: 'Vale lembrar',
  questionHelpExample: 'Exemplo',
  closeLabel: 'Fechar',
  personalityInfoAria: (name) => `Ver detalhes de ${name}`,
  closenessTitle: 'O que te aproxima',
  closenessYou: 'Você',
  insight: {
    closeTitle: (name) => `O que te aproxima de ${name}`,
    closeNone: (name) => `Em nenhum eixo você e ${name} têm uma posição claramente igual.`,
    closeAxis: (axis, phrase, youPct, otherPct, name, gap) =>
      `Em ${axis}, os dois têm ${phrase}. Você está em ${youPct}% desse lado e ${name} em ${otherPct}%${gap < 8 ? ', praticamente no mesmo ponto' : gap < 15 ? ', bem próximos' : ', com intensidades diferentes'}.`,
    apartTitle: 'Onde vocês se afastam',
    apartNone: (name) => `Você e ${name} não ficam muito longe em nenhum eixo.`,
    apartAxis: (axis, you, other, name, gap) => `Em ${axis}, vocês se afastam: você tem ${you}, enquanto ${name} tem ${other}. A distância entre os dois nesse eixo é de ${gap} ${gap === 1 ? 'ponto' : 'pontos'}.`,
    apartTiny: (axis, name, gap) =>
      `Em ${axis}, a maior diferença entre você e ${name} é de apenas ${gap} ${gap === 1 ? 'ponto' : 'pontos'}: vocês ficam praticamente no mesmo ponto.`,
    apartSame: (axis, phrase, youPct, otherPct, name, gap) =>
      `Em ${axis}, vocês pendem para o mesmo lado, mas com intensidades diferentes: os dois têm ${phrase}, você a ${youPct}% e ${name} a ${otherPct}%. A distância entre os dois nesse eixo é de ${gap} ${gap === 1 ? 'ponto' : 'pontos'}.`,
    balanced: 'uma posição equilibrada',
    poles: {
      estrutura: { left: 'preferência por mais autonomia para estados e regiões', right: 'preferência por um governo central mais forte' },
      representacao: { left: 'defesa da democracia e das eleições livres', right: 'defesa de um poder concentrado em um líder ou grupo' },
      poder: { left: 'prioridade para a segurança e a ordem', right: 'prioridade para as liberdades individuais' },
      imigracao: { left: 'preferência pela assimilação à cultura do país', right: 'defesa da convivência entre várias culturas' },
      diplomacia: { left: 'confiança na força militar', right: 'preferência pela paz e pela negociação' },
      intervencao: { left: 'preferência por ficar fora de disputas externas', right: 'ênfase na defesa do interesse nacional' },
      economia: { left: 'ênfase na propriedade e nos serviços públicos', right: 'ênfase na propriedade e na iniciativa privada' },
      controle: { left: 'preferência por uma economia planejada e regulada', right: 'preferência pelo livre mercado e por pouca regulação' },
      comercio: { left: 'defesa da proteção à indústria nacional', right: 'defesa da abertura ao comércio internacional' },
      religiao: { left: 'preferência por separar religião e política', right: 'defesa de mais religião na vida pública' },
      moral: { left: 'valores sociais progressistas', right: 'valores sociais tradicionais' },
      tecnologia: { left: 'confiança na tecnologia e na indústria', right: 'preferência por soluções mais naturais' }
    }
  },
  compareEyebrow: 'Análise comparativa',
  compareTitle: 'Análise comparativa',
  compareLead: 'Escolha uma personalidade, país ou ideologia e veja, eixo por eixo, onde você se aproxima ou se afasta.',
  compareSearchLabel: 'Buscar perfil para comparar',
  compareSearchPlaceholder: 'Busque uma personalidade, país ou ideologia',
  compareView: 'Visualizar',
  compareFieldCaption: 'Personalidade, país ou ideologia',
  compareFullView: 'Ver comparação completa',
  compareExamplePlaceholder: 'Ex.: Getúlio Vargas',
  compareAxesTitle: 'Seus 12 eixos',
  compareNoResults: 'Nenhum perfil encontrado.',
  compareLoading: 'Comparando…',
  compareLoadError: 'Não foi possível carregar a comparação. Tente de novo.',
  compareTypeLabels: { personality: 'Personalidade', country: 'País', ideology: 'Ideologia', party: 'Partido ou organização' },
  compareAxisAdverbs: {
    estrutura: 'estruturalmente',
    economia: 'economicamente',
    comercio: 'comercialmente',
    religiao: 'religiosamente',
    moral: 'moralmente',
    tecnologia: 'tecnologicamente',
    diplomacia: 'diplomaticamente'
  },
  compareClosestLine: (adverb, name) => `Você é ${adverb} compatível com ${name}.`,
  compareFarthestLine: (adverb, name) => `Você é ${adverb} distante de ${name}.`,
  compareClosestFallback: (axis, name) => `Em ${axis}, você é compatível com ${name}.`,
  compareFarthestFallback: (axis, name) => `Em ${axis}, você é distante de ${name}.`,
  compareIdentical: (name) => `Você e ${name} têm posições praticamente idênticas em todos os eixos.`,
  compareNearestLine: (axis, name) => `Seu eixo mais próximo de ${name} é ${axis}.`,
  compareNoFarLine: (name) => `Nenhum eixo está muito distante de ${name}.`,
  compareValues: (pole, you, them, name) => `${pole}: você ${you}% · ${name} ${them}%.`,
  compareOptionAria: (name, type) => `${name}, ${type}`,
  comparePageDocTitle: 'Comparar perfis | 12 Axes',
  comparePageTitle: 'Lado a lado, nos 12 eixos',
  comparePageLead: 'Escolha de 2 a 3 perfis, entre ideologias, personalidades, países e partidos, e veja lado a lado os 12 eixos, a bússola política e a compatibilidade entre eles.',
  comparePageProfilesTitle: 'Perfis',
  comparePageNeedMore: 'Escolha mais um perfil para comparar.',
  comparePageFull: 'Até 3 perfis. Remova um para escolher outro.',
  comparePageRemove: 'Remover',
  comparePageRemoveAria: (name) => `Remover ${name} da comparação`,
  comparePageUnknown: 'Perfil não encontrado',
  comparePageNotFound: 'Um dos perfis deste link não existe. Remova-o e escolha outro.',
  comparePageAxesTitle: 'Os 12 eixos',
  comparePageAxisAria: (axis, values) => `${axis}: ${values}`,
  comparePageCompassAria: (points) => `Bússola política: ${points}`,
  comparePagePointAria: (name, right, authoritarian, traditional) =>
    `${name}, ${right}% à direita, ${authoritarian}% autoritário, ${traditional}% tradicionalista`,
  comparePageLegendAria: 'Legenda da bússola',
  comparePagePairsTitle: 'Compatibilidade entre eles',
  comparePageSignatureTitle: 'O que os distingue',
  comparePageIdeologyTitle: 'Ideologia mais próxima',
  comparePageNavIdeologies: 'Ideologias',
  comparePageNavAxes: '12 Eixos',
  comparePageNavSignature: 'Distinção',
  comparePageNavCountries: 'Países',
  comparePageNavParties: 'Partidos',
  comparePageNavCompass: 'Bússola',
  comparePageNavCompatibility: 'Compatibilidade',
  comparePageCommonLabel: 'Em comum',
  comparePageNearestFor: (name) => `Mais perto de ${name}`,
  comparePageCountriesTitle: 'Países mais próximos',
  comparePagePartiesTitle: 'Partidos mais próximos',
  comparePageBalanced: 'Equilibrado',
  comparePageUnitPoints: 'pts',
  comparePageUnitPoint: 'pt',
  comparePageDivergeCap: (high, low, points) => `${high} e ${low} ficam a ${points} ${points === 1 ? 'ponto' : 'pontos'} um do outro nesse eixo.`,
  comparePageAgreeCap: (points) => `Aqui eles se encontram: só ${points} ${points === 1 ? 'ponto' : 'pontos'} de diferença.`,
  comparePageOpposite: 'Lados opostos',
  comparePageOppositeCount: (count, total) => `Em ${count} dos ${total} eixos eles ficam em lados opostos.`,
  comparePageNoOpposite: 'Nenhum eixo coloca os perfis em lados opostos.',
  comparePageDiverge: 'Onde mais divergem',
  comparePageAgree: 'Onde mais concordam',
  comparePagePairLabel: 'Compatibilidade',
  peopleTitle: 'Compare com outra pessoa',
  peopleLead: 'Cole o link do resultado de outra pessoa e veja, eixo por eixo, onde vocês se aproximam ou se afastam.',
  peopleNameLabel: 'Nome da outra pessoa',
  peopleNameCaption: 'Nome',
  peopleUrlCaption: 'Link do resultado',
  peopleNamePlaceholder: 'Ex.: João',
  peopleUrlLabel: 'Link do resultado da outra pessoa',
  peopleUrlPlaceholder: 'Cole o link aqui',
  peoplePaste: 'Colar',
  peoplePasteBlocked: 'O navegador não deixou ler a área de transferência. Cole o link no campo com Ctrl+V.',
  peoplePasteBlockedTouch: 'Não consegui ler a área de transferência. Toque e segure no campo do link e escolha Colar.',
  peoplePasteEmpty: 'Não há nada copiado. Copie o link do resultado e toque em Colar.',
  peopleCompare: 'Comparar',
  peopleNameRequired: 'Escreva o nome da outra pessoa.',
  peopleLinkMissing: (keys) => `Este link não tem todos os eixos (faltam: ${keys}). Cole o link completo do resultado.`,
  peopleLinkInvalid: (keys) => `Valor inválido no link (${keys}). Cada eixo vai de 0 a 100.`,
  peopleYou: 'Você',
  peopleOther: 'Outra pessoa',
  peopleBoth: 'Vocês',
  compareBoth: 'Os dois',
  peopleGroup: 'Vocês',
  compareGroup: 'Juntos',
  peopleShare: 'Compartilhar comparação',
  shareCompareLabel: 'COMPARAÇÃO',
  shareCompareFilePrefix: '12axes-comparacao',
  shareCompareTitle: (percent) => `Nossa compatibilidade política: ${percent}% | 12axes.vercel.app`,
  shareCompareMessage: (other, percent, mine, theirs, url) =>
    `Comparei meu perfil político com o de ${other} no Quiz Político 12 Axes!\n\n` +
    `🤝 Compatibilidade entre nós: ${percent}%\n\n` +
    `💡 Minha ideologia:\n${mine}\n\n` +
    `💡 Ideologia de ${other}:\n${theirs}\n\n` +
    `👉 Veja a comparação e faça o teste:\n${url}`,
  peopleSignatureTitle: 'O que distingue vocês',
  peopleDiverge: 'Onde mais divergem',
  peopleAgree: 'Onde mais concordam',
  peopleAgreeCap: (points) => `Aqui vocês se encontram: só ${points} ${points === 1 ? 'ponto' : 'pontos'} de diferença.`,
  peopleOppositeCount: (count, total) => `Em ${count} dos ${total} eixos vocês ficam em lados opostos.`,
  peopleNoOpposite: 'Nenhum eixo coloca vocês em lados opostos.',
  peopleBlocked: 'O navegador bloqueou a nova aba.',
  peopleRename: (name) => `Editar o nome de ${name}`,
  peopleAddTitle: 'Adicionar outra pessoa ou perfil',
  peopleAddTabPerson: 'Pessoa',
  peopleAddTabCatalog: 'Perfil do catálogo',
  peopleCatalogError: 'Não foi possível carregar esse perfil. Tente de novo.',
  peopleAdd: 'Adicionar',
  peopleRemove: (name) => `Remover ${name}`,
  peoplePageTitleMany: 'Vocês, nos 12 eixos',
  peopleNameInputLabel: 'Nome',
  peopleOpenLink: 'Abrir a comparação',
  peoplePersonalitiesTitle: 'Personalidades mais próximas',
  peopleArchetypesTitle: 'Arquétipos',
  peoplePairsTitle: 'Compatibilidade entre vocês',
  peopleNavPersonalities: 'Personalidades',
  peoplePageDocTitle: 'Comparar com outra pessoa | 12 Axes',
  peoplePageTitle: 'Vocês dois, nos 12 eixos',
  peoplePagePeopleTitle: 'Pessoas',
  peoplePageBadLink: 'Este link de comparação está incompleto. Abra o seu resultado e use "Compare com outra pessoa".',
  peoplePageLoadError: 'Não foi possível carregar a comparação. Tente de novo.',
  peoplePageLoading: 'Comparando…',
  axisExplanations: {
    estrutura:
      'Mede se você prefere poder distribuído entre estados, municípios e comunidades locais ou um Estado nacional unitário com leis e comando mais uniformes.',
    representacao:
      'Compara confiança em eleições, oposição e instituições democráticas com preferência por liderança forte, tecnocracia, monarquia ou regimes autoritários.',
    poder:
      'Avalia o equilíbrio entre ordem, vigilância, punição e controle estatal versus privacidade, liberdade individual e autonomia civil.',
    imigracao:
      'Observa se você valoriza assimilação cultural, idioma e identidade nacional ou multiculturalismo, abertura migratória e pluralidade de costumes.',
    diplomacia:
      'Analisa sua posição sobre Forças Armadas, armamento, dissuasão e intervenção militar em contraste com negociação, pacifismo e organismos internacionais.',
    intervencao:
      'Mede a inclinação entre não intervencionismo externo e soberania nacional mais assertiva, nacionalismo geopolítico e defesa ativa de interesses nacionais.',
    economia:
      'Compara preferência por propriedade pública, estatais e serviços coletivos com propriedade privada, privatização e protagonismo empresarial.',
    controle:
      'Avalia planejamento estatal, regulação e política econômica ativa contra livre mercado, baixa interferência, autonomia monetária e competição.',
    comercio:
      'Mede protecionismo, soberania produtiva e defesa da indústria nacional contra globalismo, livre comércio e integração econômica internacional.',
    religiao:
      'Compara laicidade, separação entre religião e Estado e crítica a privilégios religiosos com influência pública da fé e valores religiosos.',
    moral:
      'Avalia progressismo cultural, direitos civis e mudanças sociais em contraste com tradição, família, costumes e conservadorismo moral.',
    tecnologia:
      'Mede entusiasmo por tecnologia, IA, engenharia genética e desenvolvimento técnico contra cautela ambiental e preservacionista.'
  },
  homeAxes: {},
  spectrumCatalog: (count, names) => `${count} ideologias no catálogo, como ${names}.`,
  spectrumItems: [
    {
      id: 'left-radical',
      label: 'Esquerda radical',
      tone: 'darkred',
      description:
        'Comunismo revolucionário ou totalitário de partido único, com economia planificada, forte centralização e concentração do poder do Estado.'
    },
    {
      id: 'left',
      label: 'Esquerda',
      tone: 'green',
      description:
        'Defende social-democracia, progressismo e maior intervenção do Estado na economia dentro da democracia liberal.'
    },
    {
      id: 'center',
      label: 'Centro',
      tone: 'gray',
      description:
        'Busca equilíbrio entre esquerda e direita, mercado e Estado, reformas e estabilidade, com posicionamento político moderado ou pragmático.'
    },
    {
      id: 'right',
      label: 'Direita',
      tone: 'blue',
      description:
        'Defende conservadorismo, liberalismo econômico e nacionalismo moderado dentro da democracia liberal.'
    },
    {
      id: 'right-extreme',
      label: 'Extrema direita',
      tone: 'navy',
      description:
        'Reacionarismo, nacionalismo étnico, monarquismo absoluto, teocracias e autoritarismos de direita, que defendem hierarquias rígidas e rejeitam a democracia liberal ou desconfiam dela.'
    },
    {
      id: 'third-position',
      label: 'Terceira posição',
      tone: 'purple',
      description:
        'Nem capitalismo liberal nem comunismo marxista: reúne fascismos, nacional-socialismos, socialismos nacionais, corporativismos e outras vias próprias, fora do eixo tradicional esquerda-direita.'
    },
    {
      id: 'libertarian',
      label: 'Libertário',
      tone: 'amber',
      description:
        'Defende Estado mínimo, livre mercado, propriedade privada e liberdades individuais, sem propor a abolição total do Estado.'
    },
    {
      id: 'anarchist',
      label: 'Anarquista',
      tone: 'charcoal',
      description:
        'Rejeita o Estado e toda autoridade coercitiva, defendendo organização social livre, voluntária e autogerida, de esquerda ou de direita.'
    }
  ],
  faqItems: [
    {
      question: 'O teste é confiável?',
      answer:
        'O teste político 12 Axes é confiável como ferramenta de leitura e comparação de posicionamento político. Ele usa perguntas distribuídas por 12 eixos para reduzir vieses de um único tema, mas não substitui estudo, debate ou análise acadêmica.'
    },
    {
      question: 'Quanto tempo demora?',
      answer:
        'A versão curta demora cerca de 5 minutos. A versão completa leva aproximadamente 9 minutos. A versão extrema, com 240 perguntas, pode levar cerca de 30 minutos.'
    },
    {
      question: 'Posso refazer?',
      answer:
        'Sim. Você pode refazer o quiz político quantas vezes quiser, inclusive escolhendo outra profundidade para comparar se o resultado muda.'
    },
    {
      question: 'Existe resposta certa?',
      answer:
        'Não existe resposta certa. O teste ideológico mede preferências sobre democracia, monarquia, federalismo, imigração, religião na política, política econômica, comércio internacional, liberalismo, conservadorismo, progressismo e outros temas.'
    },
    {
      question: 'Como o algoritmo calcula?',
      answer:
        'Cada resposta soma pontos em um polo específico. O algoritmo calcula percentuais por eixo, compara seu vetor ideológico com perfis de correntes políticas, países e personalidades, e retorna as maiores compatibilidades.'
    },
    {
      question: 'O resultado muda?',
      answer:
        'Pode mudar se suas opiniões mudarem, se você responder com mais nuance ou se fizer uma versão mais longa. A versão extrema tende a reduzir oscilações por usar mais perguntas.'
    },
    {
      question: 'O teste é científico?',
      answer:
        'O 12 Axes não é um instrumento científico validado clinicamente. Ele é um teste político educativo, inspirado em modelos de espectro político e quiz ideológico, útil para reflexão e comparação.'
    },
    {
      question: 'Posso compartilhar?',
      answer:
        'Sim. Ao terminar, você pode compartilhar seu resultado para discutir ideologia política, espectro político, esquerda, direita, centro e os 12 eixos com outras pessoas.'
    },
    {
      question: 'O teste coleta dados?',
      answer:
        'O teste é anônimo e não exige cadastro. As respostas são usadas para calcular o resultado no momento do quiz, sem pedir nome, e-mail ou identificação pessoal.'
    },
    {
      question: 'Posso responder pelo celular?',
      answer:
        'Sim. A interface foi pensada para celular e desktop, então você pode fazer o teste político pelo navegador do smartphone.'
    },
    {
      question: 'O que é o 12 Axes?',
      answer: 'O 12 Axes é um teste político gratuito que mede sua posição em 12 eixos (estrutura do Estado, representação, liberdades, imigração, diplomacia, intervenção, economia, controle econômico, comércio, religião, moral e tecnologia) e mostra sua ideologia política, país e personalidade compatíveis.'
    },
    {
      question: 'O 12 Axes tem bússola política (political compass)?',
      answer: 'Sim. No fim do resultado há uma bússola política em dois eixos, esquerda × direita e autoridade × liberdade, com uma barra de progressismo × tradicionalismo. Ela resume seus 12 eixos de forma visual, mas não substitui a análise completa.'
    },
    {
      question: 'Como descobrir minha ideologia política compatível?',
      answer: 'Faça o quiz político, com 36, 60 ou 240 perguntas. O resultado mostra as ideologias mais compatíveis com as suas respostas, com a porcentagem de compatibilidade e a posição de cada uma nos 12 eixos.'
    },
    {
      question: 'Posso descobrir qual país ou personalidade combina comigo?',
      answer: 'Sim. Além da ideologia, o resultado compara seu perfil com países atuais, regimes históricos e personalidades políticas, mostrando os mais compatíveis e os mais distantes de você.'
    },
    {
      question: 'Quantas perguntas tem o quiz de política?',
      answer: 'Há três versões: a rápida, com 36 perguntas, a completa, com 60, e a extrema, com 240. Todas cobrem os mesmos 12 eixos; quanto mais perguntas, mais preciso tende a ser o resultado.'
    }
  ],
  howDemo: {
    statements: ["Compras em sites estrangeiros deveriam ser livres de impostos.", "Igrejas e templos deveriam pagar impostos como qualquer outra organização.", "A maior parte dos impostos deveria ficar no estado ou município onde foi arrecadada."],
    hint: "Escolha uma resposta e veja o eixo se mexer.",
    next: "Próxima afirmação",
    start: "Começar o teste"
  },
  howTitle: 'Como funciona o quiz político 12 Axes',
  howLead:
    'Um teste de ideologia política simples e visual: você responde a afirmações, o 12 Axes calcula seus percentuais e mostra onde você está no espectro político em cada dimensão.',
  steps: [
    {
      title: 'Responda às perguntas',
      text: 'Concorde ou discorde de afirmações sobre economia, Estado, liberdades civis, valores, religião, política externa e tecnologia.'
    },
    {
      title: 'Análise em 12 eixos',
      text: 'Cada resposta posiciona você em 12 eixos ideológicos independentes - do livre mercado ao planejamento, do nacionalismo ao globalismo.'
    },
    {
      title: 'Descubra seu perfil',
      text: 'Receba seu perfil ideológico, ideologias mais compatíveis, país mais próximo, personalidade relacionada e resultado por eixo.'
    }
  ],
  axesGuideTitle: 'O que significa cada eixo?',
  axesGuideLead:
    'O teste ideológico 12 Axes analisa federalismo, representação política, democracia, eleições, imigração, comércio internacional, religião na política, política econômica, moral e tecnologia em dimensões separadas.',
  homeExampleNote: 'Exemplo com dados reais do catálogo. O seu resultado também traz partidos, bússola política, país ideal e livros recomendados.',
  discoveryTitle: 'Um retrato completo das suas convicções políticas',
  discoveryLead:
    'Mais do que esquerda ou direita: seu resultado mostra com quem, onde e com que intensidade suas ideias realmente combinam.',
  discoveryItems: [
    { icon: 'ideology', title: 'Sua ideologia', text: 'Qual corrente política combina com você' },
    { icon: 'country', title: 'Seu país', text: 'Que nação pensa parecido com você' },
    { icon: 'personality', title: 'Seu líder político', text: 'Qual figura histórica é seu par ideológico' },
    { icon: 'books', title: 'Livros recomendados', text: 'Uma obra de cada personalidade compatível com você' },
    { icon: 'profile', title: 'Seu perfil', text: 'Um retrato completo das suas convicções' },
    { icon: 'compatibility', title: 'Compatibilidade', text: 'O quanto você realmente concorda com sua própria ideologia' }
  ],
  spectrumTitle: 'Descubra seu espectro político',
  spectrumLead:
    'O resultado ajuda a visualizar seu posicionamento político entre esquerda, direita e centro, além de identificar formas mais radicais, autoritárias ou libertárias que não cabem nesse eixo, como extrema direita, esquerda radical, terceira posição, libertarianismo e anarquismo.',
  homeArchetypesTitle: (count) => `${count} arquétipos. Qual deles é o seu?`,
  homeArchetypesPrev: 'Arquétipos anteriores',
  homeArchetypesNext: 'Próximos arquétipos',
  homeArchetypesAll: 'Ver todos os arquétipos',
  faqShowAll: (count) => `Ver todas as ${count} perguntas`,
  faqShowLess: 'Ver menos perguntas',
  faqTitle: 'Perguntas frequentes',
  faqLead: 'Tudo o que as pessoas costumam perguntar antes de fazer o teste.',
  navStart: 'Começar',
  navTakeTest: 'Fazer o teste',
  menuAria: 'Abrir menu',
  roseAria: 'Rosa dos 12 eixos',
  spectrumBarAria: 'Barra do espectro político com as oito categorias',
  versionsTitle: 'Escolha a profundidade',
  versionsLead:
    'Comece pelo quiz rápido ou aprofunde sua análise para um retrato mais preciso do seu perfil ideológico. Todas as versões usam os mesmos 12 eixos e retornam o resultado imediatamente.',
  variantTitlePre: 'Você quer velocidade ou ',
  variantTitleEm: 'precisão?',
  backToStart: 'Voltar ao início',
  depthLabel: 'Precisão',
  depthAria: (level) => `Precisão ${level} de 3`,
  recommended: 'Recomendada',
  formatNotes: ['Todas as versões usam os mesmos 12 eixos', 'Anônimo, sem cadastro', 'Resultado imediato'],
  variantLead:
    'A versão curta revela o resultado de forma rápida. A completa aumenta a precisão para aproximar melhor seu resultado dos perfis ideológicos.',
  quizNavAria: 'Navegação do quiz',
  autoAdvance: 'Avançar ao responder',
  answerModeAria: 'Formato de resposta',
  answerModeButtons: 'Botões',
  answerModeSlider: 'Barra',
  sliderAria: 'Barra de resposta',
  sliderDisagree: 'Discordo',
  sliderAgree: 'Concordo',
  sliderStages: ['Discordo totalmente', 'Discordo', 'Discordo parcialmente', 'Neutro ou depende', 'Concordo parcialmente', 'Concordo', 'Concordo totalmente'],
  sliderReading: (percent, stage) => `${percent}%: ${stage}`,
  swapQuestion: 'Trocar',
  swapQuestionAria: 'Trocar esta pergunta por outra do mesmo tema',
  back: 'Voltar',
  next: 'Avançar',
  calculating: 'Calculando…',
  seeResult: 'Ver resultado',
  archetypeSkip: 'Pular',
  errMissingAnswer: 'Ainda falta responder esta pergunta antes de ver o resultado.',
  errLoadQuiz: 'Não foi possível carregar o quiz.',
  errCalc: 'Não foi possível calcular o resultado.',
  errImage: 'Não foi possível gerar a imagem do resultado.',
  errHttp: (status) => `Erro HTTP ${status}`,
  resultsH1Pre: 'Seu perfil ',
  resultsH1Em: 'ideológico',
  resultsLead: (count) =>
    `Análise baseada em ${count} respostas distribuídas em 12 dimensões fundamentais da ideologia política. Confira sua posição em cada eixo e suas correspondências ideológicas.`,
  resultsLeadShared:
    'Resultado compartilhado: a posição em cada um dos 12 eixos políticos e as correspondências ideológicas calculadas a partir dele. Faça o teste para descobrir o seu.',
  resultsSummaryAria: 'Resumo da análise',
  metaTop: 'Top match',
  axesSectionEyebrow: 'Eixos políticos',
  axesSectionTitle: 'Seus 12 eixos',
  proximityEyebrow: 'Proximidade ideológica',
  otherMatches: 'Outras ideologias',
  navOnThisPage: 'Nesta página',
  resultsNavReport: 'Análise completa',
  resultsNavPremiumGroup: 'Relatório completo',
  resultsNavCompareGroup: 'Comparativo',
  resultsNavProfileGroup: 'Seu perfil',
  resultsNavMatchGroup: 'Compatibilidade',
  resultsNavPartyGroup: 'Partidos e Ideologias',
  resultsNavOtherPerson: 'Outra pessoa',
  resultsNavCompareAnalysis: 'Análise comparativa',
  resultsNavAxisByAxis: 'Eixo a eixo',
  resultsNavDisagree: 'Discordâncias',
  resultsNavGovernment: 'Governo ideal',
  resultsNavAreaCountries: 'Países por área',
  resultsNavTimeline: 'Linha do tempo',
  resultsNavLiving: 'Para viver',
  resultsNavAxes: '12 eixos',
  resultsNavSignature: 'Distinção',
  resultsNavCountries: 'Países',
  resultsNavConflicts: 'Conflitos',
  resultsNavMap: 'Mapa',
  mapTitle: 'Mapa de compatibilidade',
  mapRegions: { world: 'Mundo', 'south-america': 'América do Sul', 'north-america': 'América do Norte', europe: 'Europa', asia: 'Ásia', 'middle-east': 'Oriente Médio', africa: 'África', oceania: 'Oceania' },
  mapNoProfile: 'sem perfil no catálogo',
  mapLead: 'Na região {region}, o país mais próximo de você é {country}, com {pct}% de compatibilidade.',
  mapLeadWorld: 'No mundo, o país atual mais próximo de você é {country}, com {pct}% de compatibilidade.',
  mapLegendLess: 'Menos',
  mapLegendMore: 'Mais compatível',
  resultsNavPersonalities: 'Personalidades',
  resultsNavElections: 'Eleições',
  resultsNavAreas: 'Áreas',
  resultsNavBooks: 'Livros',
  resultsNavParties: 'Partidos',
  resultsNavIdeologies: 'Ideologias',
  resultsNavCompass: 'Bússola',
  resultsNavValues: 'Valores',
  resultsNavSpectra: 'Espectros',
  spectraTitle: 'Espectros políticos',
  spectraClosest: (ideology) => `Ideologia mais próxima: ${ideology}`,
  valuesSectionTitle: 'Seus valores',
  valuesNeutralTag: 'Posição equilibrada',
  valueInfoAria: (name) => `Ver detalhes de ${name}`,
  compassTitle: 'Bússola política',
  compassAuthoritarian: 'Autoridade',
  compassLibertarian: 'Liberdade',
  compassLeft: 'Esquerda',
  compassRight: 'Direita',
  compassProgressive: 'Progressismo',
  compassTraditionalist: 'Tradicionalismo',
  compassQuadrants: {
    authLeft: 'Esquerda autoritária',
    authRight: 'Direita autoritária',
    libLeft: 'Esquerda libertária',
    libRight: 'Direita libertária'
  },
  compassInfo: {
    aria: 'Ver o que sua posição na bússola significa'
  },
  compassSpectrumLabels: {
    'esq-radical': 'Esquerda radical',
    esquerda: 'Esquerda',
    centro: 'Centrista',
    direita: 'Direita',
    'ext-direita': 'Extrema direita',
    terceira: 'Terceira posição',
    libertario: 'Libertário',
    anarquismo: 'Anarquista'
  },
  compassEconomicLabels: {
    socialism: 'Socialismo',
    left: 'Esquerda',
    centerLeft: 'Centro-esquerda',
    center: 'Centro',
    centerRight: 'Centro-direita',
    right: 'Direita',
    capitalism: 'Capitalismo'
  },
  compassEconomicMethodLabels: {
    planned: 'economia planejada',
    market: 'economia de mercado'
  },
  compassSpectrumDescriptions: {
    'esq-radical': 'Você tende a buscar uma transformação profunda da sociedade, com igualdade material, propriedade coletiva e um Estado forte a serviço de quem trabalha, rompendo com a ordem econômica atual.',
    esquerda: 'Você tende a defender mais igualdade e proteção social, com um Estado que reduz desigualdades por meio de serviços públicos, direitos trabalhistas e redistribuição.',
    centro: 'Você tende a buscar equilíbrio entre posições opostas, combinando mercado e Estado, mudança e estabilidade, e a desconfiar de soluções que vêm de um lado só.',
    direita: 'Você tende a valorizar a ordem, a tradição, a responsabilidade individual e a livre iniciativa, com um Estado mais limitado na economia e atento à segurança e aos valores da nação.',
    'ext-direita': 'Você tende a priorizar hierarquia, identidade nacional e autoridade forte, colocando segurança e ordem acima da pluralidade e da contestação.',
    terceira: 'Você tende a rejeitar tanto o capitalismo liberal quanto o comunismo, unindo Estado forte e economia dirigida à nação, à comunidade e à tradição.',
    libertario: 'Você tende a colocar a liberdade individual acima de tudo: o mínimo de Estado, mercado livre e respeito às escolhas de cada pessoa, na vida privada e na economia.',
    anarquismo: 'Você tende a desconfiar de toda autoridade centralizada e a defender uma sociedade organizada pela cooperação voluntária e pela autogestão, sem Estado nem hierarquias impostas.'
  },
  compassEconomicDescriptions: {
    socialism: 'Você tende a defender a propriedade coletiva ou pública dos meios de produção, com o Estado e a sociedade, e não o mercado, no centro da economia.',
    left: 'Você tende a defender uma economia com forte papel do Estado: grandes serviços e empresas públicas, planejamento e ampla redistribuição, com o mercado em segundo plano.',
    centerLeft: 'Você tende a aceitar o mercado, mas com forte presença do Estado: serviços públicos amplos, empresas públicas em setores-chave e redistribuição para reduzir desigualdades.',
    center: 'Você tende a buscar um meio-termo econômico, com mercado e Estado em papéis equilibrados: empresas públicas onde forem estratégicas e espaço para a iniciativa privada.',
    centerRight: 'Você tende a confiar mais no mercado e na iniciativa privada, com um Estado menor e regras claras, sem abrir mão de alguma proteção social.',
    right: 'Você tende a defender o mercado e a propriedade privada, com poucas empresas estatais, concorrência como motor da economia e intervenção do Estado só onde for necessária.',
    capitalism: 'Você tende a defender a propriedade privada dos meios de produção e o livre mercado com poucas restrições, com o Estado reduzido ao mínimo e a concorrência como motor da economia.'
  },
  compassSocialLabels: {
    veryProgressive: 'Fortemente progressista',
    progressive: 'Progressista',
    moderate: 'Moderado',
    traditional: 'Tradicionalista',
    veryTraditional: 'Fortemente tradicionalista'
  },
  compassSocialDescriptions: {
    veryProgressive: 'Você tende a defender com força a liberdade de costumes, a diversidade e a mudança social, vendo as tradições como algo a ser questionado e atualizado.',
    progressive: 'Você tende a apoiar a liberdade de costumes, a diversidade e a igualdade de direitos, abrindo-se a novas formas de família, cultura e identidade.',
    moderate: 'Você tende a equilibrar tradição e mudança, preservando o que funciona nos costumes e aceitando mudanças graduais, sem posições extremas em temas morais.',
    traditional: 'Você tende a valorizar a família, a religião e os costumes herdados, preferindo mudanças graduais e desconfiando de rupturas rápidas nos valores sociais.',
    veryTraditional: 'Você tende a defender com força a família, a fé e os costumes tradicionais como base da sociedade, resistindo a mudanças que os alterem.'
  },
  compassAria: (right, authoritarian, traditional) =>
    `Sua posição: ${right}% rumo à direita, ${authoritarian}% rumo ao autoritarismo e ${traditional}% rumo ao tradicionalismo.`,
  countriesSectionTitle: 'Países mais próximos de você',
  countryCurrentTab: 'País atual',
  countryGroupCurrent: 'Atuais',
  countryGroupHistorical: 'Históricos',
  countryGroupRegion: 'Regiões',
  countryHistoricalTab: 'Experiência histórica',
  countriesDistantTitle: 'Os mais distantes de você',
  partiesSectionTitle: 'Partidos mais próximos de você',
  partyCurrentTab: 'Partido atual',
  partyHistoricalTab: 'Partido histórico',
  partiesDistantTitle: 'Os mais distantes de você',
  partyLogoAlt: (name) => `Símbolo de ${name}`,
  partyLogoUnavailable: 'Símbolo indisponível',
  personalityCurrentTab: 'Atual',
  personalityHistoricalTab: 'Histórica',
  personalitiesSectionTitle: 'Personalidades mais próximas de você',
  personalitiesByAreaTitle: 'Também próximos, por área de atuação',
  dimensionsTitle: 'Também próximos, por dimensão do seu perfil',
  dimensionLabels: {
    political: 'Politicamente',
    social: 'Socialmente',
    economic: 'Economicamente',
  },
  booksEyebrow: 'Para ir além',
  booksTitle: 'Para ler',
  booksTopLabel: 'Mais próxima de você',
  booksAuthorLabel: 'Autor',
  booksLead: 'Uma obra de cada uma das personalidades mais próximas dos seus resultados.',
  booksWhy: (pct) => `${pct}% compatível`,
  booksYearBc: (year) => `${year} a.C.`,
  booksCta: 'Ver na Amazon',
  areasGeneralTitle: 'Os mais próximos dos seus resultados',
  areasSectionTitle: 'Os mais próximos por área de atuação',
  areasTabsAria: 'Modo de exibição das personalidades',
  areasGeneralTab: 'Compatibilidade geral',
  areasByAreaTab: 'Área de atuação',
  exportCsv: 'Exportar planilha',
  paywallTitle: 'Relatório completo',
  paywallLead: 'Entenda o seu pensamento de mundo eixo a eixo, saiba qual país ou região atual tem a sua cara e muito mais.',
  paywallUnlockTitle: 'Tenha acesso ao resultado completo das suas visões políticas',
  paywallPreviewTitles: [
    'Análise completa, eixo a eixo',
    'Onde você mais discorda',
    'Seu governo ideal',
    'Sua linha do tempo ideológica',
    '10 países ou regiões para viver'
  ],
  paywallModalTag: 'Seu relatório completo',
  paywallModalTitle: 'Tenha acesso ao resultado completo das suas visões políticas',
  paywallModalLead: 'Entenda o seu pensamento de mundo eixo a eixo, saiba qual país ou região atual tem a sua cara e muito mais.',
  paywallPdfTitle: 'Leve o seu relatório completo em PDF',
  paywallPdfLead: 'A análise dos 12 eixos, o seu governo ideal e os países para viver, num PDF para guardar e reler quando quiser.',
  paywallIncludesTitle: 'O que você desbloqueia:',
  paywallIncludes: [
    { lead: 'Seu governo ideal:', text: 'nove cargos ocupados por quem pensa como você.' },
    { lead: 'Para qual país se mudar:', text: 'os 10 países mais próximos dos seus ideais.' },
    { lead: 'Onde você mais discorda:', text: 'da ideologia, da figura e do país mais parecidos com você.' },
    { lead: 'Os 12 eixos, um por um:', text: 'o que cada posição sua revela, por que ela é elogiada e por que é criticada.' },
    { lead: 'Sua linha do tempo:', text: 'quem pensava como você, da Antiguidade ao século XXI.' },
    { lead: 'Seu líder ideal por área:', text: 'política, economia, filosofia e mais.' },
    { lead: 'Ranking completo e PDF:', text: 'todo o catálogo em planilha, e o relatório para guardar.' }
  ],
  paywallOnce: 'pagamento único, sem assinatura',
  paywallBlockCta: {
    axes: 'Desbloquear minha análise completa',
    disagree: 'Desbloquear meu relatório completo',
    government: 'Desbloquear meu governo ideal',
    timeline: 'Desbloquear minha linha do tempo',
    countries: 'Desbloquear minhas 10 regiões'
  },
  paywallTeaser: {
    axisTag: 'Seu eixo mais marcante',
    disagreeWith: (name) => `Os 3 eixos em que você mais se afasta de ${name}.`,
    seats: ['Líder político', 'Vice-líder político', 'Responsável pela Economia'],
    eras: ['Antiguidade', 'Idade Média'],
    topCountry: 'O mais próximo hoje'
  },
  paywallInstant: 'Liberado na hora, com o link de acesso também no seu e-mail.',
  paywallGuarantee: 'Garantia de 7 Dias',
  paywallPayWith: 'Forma de pagamento: Pix',
  paywallPrice: 'R$ 14,99',
  paywallCta: 'Desbloquear meu relatório completo',
  paywallChecking: 'Confirmando o seu pagamento...',
  paywallProblems: {
    denied: 'Este pagamento não vale para este resultado, ou foi reembolsado.',
    unavailable: 'Serviço indisponível no momento, tente novamente em alguns instantes.',
    timeout: 'O pagamento ainda não foi confirmado. Se você pagou com Pix, pode levar alguns minutos.'
  },
  paywallRetry: 'Conferir de novo',
  paywallOpening: 'Abrindo o pagamento...',
  paywallEmailLabel: 'Seu e-mail',
  paywallEmailPlaceholder: 'voce@exemplo.com',
  paywallEmailInvalid: 'Digite um e-mail válido.',
  unlockedTag: 'Pagamento confirmado',
  unlockedTitle: 'Seu relatório completo foi desbloqueado!',
  unlockedLead: 'Você já pode acessar o seu relatório completo, para abrir depois, guarde o link de acesso abaixo.',
  unlockedCta: 'Ver relatório',
  unlockedCopy: 'Copiar link de acesso',
  unlockedCopied: 'Link copiado!',
  areasLockedTitle: 'Qual é a sua personalidade mais compatível em cada área?',
  areasLockedText: 'Veja a personalidade mais compatível com você em política, economia, filosofia e nas demais áreas de atuação.',
  areasLockedCta: 'Desbloquear meu relatório completo',
  personalitiesDistantTitle: 'As mais distantes de você',
  ideologyDistantTitle: 'A ideologia mais distante de você',
  aboutIdeology: (ideology) => `Sobre o ${ideology}`,
  knowMoreAbout: (name) => `Saber mais sobre ${name}`,
  viewProfile: 'Ver perfil',
  showLess: 'Mostrar menos',
  matchTopKicker: 'Mais compatível',
  dimensionsTitleShort: 'Também próximos, por dimensão',
  phraseNote: (ideology) => `É assim que alguém do ${ideology} resumiria a sociedade que quer.`,
  signatureTitle: 'O que te distingue',
  signatureUnusualLabel: 'Posição mais incomum',
  signatureCommonLabel: 'Posição mais comum',
  signatureUnusualLead: (pole, percent) => `Você puxa mais para ${pole.toLowerCase()} que ${Math.round(percent)}% das ideologias do catálogo.`,
  signatureUnusualLeadMax: (pole) => `Nenhuma ideologia do catálogo puxa tanto para ${pole.toLowerCase()} quanto você.`,
  signatureUnusualLeadBalanced: (axis, pole, percent) =>
    `Sua posição em ${axis} é de meio-termo. Mesmo assim, isso já te coloca mais para ${pole.toLowerCase()} que ${Math.round(percent)}% das ideologias do catálogo.`,
  signatureUnusualNote: (axis) => `De todos os 12 eixos, ${axis} é onde você mais se afasta do conjunto. É o traço que mais te diferencia.`,
  signatureCommonLead: (axis) => `Sua posição em ${axis} é praticamente a mediana do catálogo.`,
  signatureCommonNote: (pole) => `Aqui você está em terreno comum. Não puxa para ${pole.toLowerCase()} nem para o polo oposto.`,
  signatureCommonNoteBalanced: (axis) => `Você fica no centro em ${axis}, e o catálogo também. É onde seu perfil menos se distingue.`,
  tensionLabel: 'Sua tensão interna',
  tensionCombo: (firstPole, secondPole) => `${firstPole} e ${secondPole} ao mesmo tempo`,
  tensionRare: (count, total) => `Só ${count} das ${total} ideologias do catálogo juntam essas duas posições.`,
  tensionUnique: 'Nenhuma ideologia do catálogo junta essas duas posições.',
  tensionExamples: (names) => `Quem chega perto: ${names}.`,
  tensionNote: (firstAxis, secondAxis) => `No catálogo, ${firstAxis} e ${secondAxis} costumam andar na mesma direção. Você inverte esse padrão.`,
  signatureMedian: 'Mediana das ideologias',
  signatureYou: 'Você',
  signatureBigCap: (pole) => `das ideologias puxam menos que você para ${pole.toLowerCase()}.`,
  signatureAtMedian: 'Na mediana',
  signatureAtCentre: 'No centro',
  tensionRareShort: (count, total) => `Só ${count} de ${total} ideologias juntam essas duas posições.`,
  tensionSentence: (c, a, b) => `Apenas ${c} ${c === 1 ? 'ideologia junta' : 'ideologias juntam'} ${a} e ${b}: um traço incomum do seu pensamento.`,
  tensionSentenceUnique: (a, b) => `Nenhuma ideologia do catálogo junta ${a} e ${b}: um traço único do seu pensamento.`,
  personalityCategories: {
    politico: 'Política',
    religioso: 'Religião',
    economista: 'Economia',
    filosofo: 'Filosofia',
    teorico: 'Teoria política',
    empresario: 'Empresariado',
    intelectual: 'Vida intelectual',
    ativista: 'Ativismo',
  },
  redoAnalysis: 'Refazer análise',
  share: 'Compartilhar',
  saveOrShare: 'Compartilhar resultado',
  generatingPng: 'Gerando PNG...',
  sharePreviewTitle: 'Seu cartão de resultado',
  sharePreviewCompareTitle: 'Cartão da comparação',
  sharePreviewAlt: 'Prévia do seu cartão de resultado para compartilhar',
  sharePreviewLoading: 'Gerando a prévia do seu cartão',
  generatingPdf: 'Gerando PDF...',
  downloadPdf: 'Download PDF',
  downloadPdfFull: 'Baixe seu relatório completo em PDF',
  report: {
    fileName: '12axes-relatorio',
    docLabel: 'Relatório completo',
    headerLabel: (ideology) => `Relatório do perfil político · ${ideology}`,
    kpiCountry: 'País mais próximo',
    kpiPersonality: 'Personalidade',
    kpiAxes: 'Eixos analisados',
    kpiAnswered: (count) => `${count} perguntas respondidas`,
    tocTitle: 'Neste relatório',
    generatedOn: (date) => `Gerado em ${date}`,
    axesIntro: 'Sua posição em cada um dos 12 eixos. A barra parte do centro (50%) em direção ao polo para onde você pende; o selo indica a intensidade.',
    intensityLegend: 'Intensidade',
    intensityLevels: ['Equilibrado · até 57%', 'Inclinado · 58 a 72%', 'Forte · 73 a 87%', 'Muito forte · 88% ou mais'],
    alsoClose: 'Também próximos, por dimensão do seu perfil',
    continued: 'continuação',
    areasIntro: 'As personalidades do catálogo cujo perfil nos 12 eixos mais se parece com o seu.',
    booksIntro: 'Uma obra de cada uma das personalidades mais próximas dos seus resultados.',
    aboutTitle: 'Sobre este relatório',
    aboutText: 'O 12 Axes compara suas respostas com perfis de ideologias, países e personalidades nos mesmos 12 eixos. A compatibilidade mede proximidade entre perfis; não é diagnóstico científico nem rótulo definitivo. Suas respostas não são armazenadas.',
    ctaTitle: 'Refaça o teste ou compartilhe'
  },
  shareFilePrefix: '12axes-perfil',
  shareCountriesFilePrefix: '12axes-paises',
  shareCountriesTitle: 'Os países mais próximos do meu perfil | 12axes.vercel.app',
  shareCountriesMessage: (country, percent) =>
    `Veja os países mais próximos do meu perfil político no Quiz Político 12 Axes!\n\n` +
    `🌎 País atual mais compatível:\n` +
    `${country} - ${percent}% de compatibilidade\n\n` +
    `👉 Faça o teste e descubra os seus:\nhttps://12axes.vercel.app/`,
  shareCountriesCta: 'Compartilhar países',
  sharePersonalitiesCta: 'Compartilhar personalidades',
  electionsClosestLabel: 'Candidato mais próximo de você',
  electionsEnded: 'Encerrada',
  electionsPickAria: 'Escolher o país da eleição',
  shareElectionsHeader: 'Eleições',
  electionsNotice: 'Afinidade ideológica com as posições do candidato, não é recomendação de voto.',
  shareElectionsCta: 'Compartilhar candidato',
  electionsShareHeadline: (name, party) => `Meu candidato mais compatível é ${name}${party ? `, ${party}` : ''}`,
  shareElectionsFilePrefix: '12axes-eleicoes',
  shareElectionsTitle: 'O candidato mais próximo do meu perfil | 12axes.vercel.app',
  shareElectionsMessage: (candidate, party, percent) => `${candidate}${party ? `, ${party}` : ''}: ${percent}% de compatibilidade comigo. Faça o teste e descubra o seu: 12axes.vercel.app`,
  sharePartiesCta: 'Compartilhar partidos',
  shareCompassCta: 'Compartilhar valores e bússola',
  shareMapCta: 'Compartilhar mapa',
  shareMapFilePrefix: '12axes-mapa',
  shareMapTitle: 'Meu mapa de compatibilidade | 12axes.vercel.app',
  shareMapMessage: (country, pct) => `O país mais compatível comigo nesta região é ${country}, com ${pct}%. Descubra o seu em 12axes.vercel.app`,
  shareGovernmentCta: 'Compartilhar governo',
  shareAreasCta: 'Compartilhar países por área',
  shareAreasHeader: 'Países por área',
  shareAreasFilePrefix: '12axes-paises-por-area',
  shareAreasTitle: 'Os países mais próximos de mim por área | 12axes.vercel.app',
  shareAreasMessage: 'Descubra quais países mais combinam com você em política, economia, sociedade e mais, no Quiz Político 12 Axes: 12axes.vercel.app',
  shareTimelineCta: 'Compartilhar linha do tempo',
  shareLivingCta: 'Compartilhar países para viver',
  shareIdealGovernment: 'GOVERNO IDEAL',
  shareTimeline: 'LINHA DO TEMPO',
  shareLiving: 'PAÍSES PARA VIVER',
  shareBestEra: 'Época mais compatível',
  shareGovernmentFilePrefix: '12axes-governo-ideal',
  shareGovernmentTitle: 'Meu governo ideal | 12axes.vercel.app',
  shareGovernmentMessage: (leader) =>
    `Veja o meu governo ideal no Quiz Político 12 Axes!\n\n` +
    `🏛️ Líder político:\n${leader}\n\n` +
    `👉 Faça o teste e monte o seu:\nhttps://12axes.vercel.app/`,
  shareTimelineFilePrefix: '12axes-linha-do-tempo',
  shareTimelineTitle: 'Minha linha do tempo ideológica | 12axes.vercel.app',
  shareTimelineMessage: (era) =>
    `Veja a minha linha do tempo ideológica no Quiz Político 12 Axes!\n\n` +
    `⏳ Época mais compatível:\n${era}\n\n` +
    `👉 Faça o teste e descubra a sua:\nhttps://12axes.vercel.app/`,
  shareLivingFilePrefix: '12axes-paises-para-viver',
  shareLivingTitle: 'Os países onde eu viveria | 12axes.vercel.app',
  shareLivingMessage: (country, percent) =>
    `Veja os países onde eu me sentiria em casa, segundo o Quiz Político 12 Axes!\n\n` +
    `🌎 Mais compatível:\n${country} - ${percent}% de compatibilidade\n\n` +
    `👉 Faça o teste e descubra os seus:\nhttps://12axes.vercel.app/`,
  shareNearbyPersonalities: 'PERSONALIDADES PRÓXIMAS',
  shareNearbyParties: 'PARTIDOS PRÓXIMOS',
  shareValuesCompass: 'Valores e bússola',
  sharePersonalitiesFilePrefix: '12axes-personalidades',
  sharePersonalitiesTitle: 'As personalidades mais próximas do meu perfil | 12axes.vercel.app',
  sharePersonalitiesMessage: (name, percent) =>
    `Veja as personalidades mais próximas do meu perfil político no Quiz Político 12 Axes!\n\n` +
    `👤 Personalidade mais compatível:\n` +
    `${name} - ${percent}% de compatibilidade\n\n` +
    `👉 Faça o teste e descubra as suas:\nhttps://12axes.vercel.app/`,
  sharePartiesFilePrefix: '12axes-partidos',
  sharePartiesTitle: 'Os partidos mais próximos do meu perfil | 12axes.vercel.app',
  sharePartiesMessage: (name, percent) =>
    `Veja os partidos mais próximos do meu perfil político no Quiz Político 12 Axes!\n\n` +
    `🏛️ Partido atual mais compatível:\n` +
    `${name} - ${percent}% de compatibilidade\n\n` +
    `👉 Faça o teste e descubra os seus:\nhttps://12axes.vercel.app/`,
  shareCompassFilePrefix: '12axes-bussola',
  shareCompassTitle: 'Meus valores e minha bússola política | 12axes.vercel.app',
  shareCompassMessage: (ideology) =>
    `Veja meus valores e minha bússola política no Quiz Político 12 Axes!\n\n` +
    `💡 Minha ideologia:\n${ideology}\n\n` +
    `👉 Faça o teste e descubra os seus:\nhttps://12axes.vercel.app/`,
  shareMessage: (ideology, ideologyPct, country, countryPct, personality, personalityPct) =>
    `Descobri meu perfil ideológico no Quiz Político 12 Axes!\n\n` +
    `💡 Ideologia mais compatível:\n` +
    `${ideology} - ${ideologyPct}% de compatibilidade\n\n` +
    `🌎 País/Nação mais compatível:\n` +
    `${country} - ${countryPct}% de compatibilidade\n\n` +
    `👤 Personalidade mais compatível:\n` +
    `${personality} - ${personalityPct}% de compatibilidade\n\n` +
    `👉 Faça o teste e compartilhe seu resultado:\nhttps://12axes.vercel.app/`,
  progress: (current, total) => `Pergunta ${current} de ${total}`,
  progressDone: (percent) => `${percent}% concluído`,
  archetypeHeader: 'Identificando seu arquétipo',
  archetypeStep: (current, total) => `${current} de ${total}`,
  progressAria: (percent) => `Progresso do quiz: ${percent}%`,
  answersAria: 'Opções de resposta',
  countryKicker: 'País mais compatível',
  flagLabel: 'Bandeira',
  flagHistoricLabel: 'Bandeira / símbolo histórico',
  flagAlt: (label, name) => `${label} de ${name}`,
  flagUnavailable: 'Bandeira indisponível',
  flagUnavailableAria: (name) => `Bandeira indisponível de ${name}`,
  personalityKicker: 'Personalidade mais compatível',
  portraitAlt: (name) => `Retrato de ${name}`,
  portraitUnavailableAria: (name) => `Retrato indisponível de ${name}`,
  compatibilityAria: (pct) => `Compatibilidade: ${pct} por cento`,
  matchWord: 'compatível',
  compatibilityLevels: {
    veryHigh: 'Compatibilidade muito alta',
    high: 'Compatibilidade alta',
    medium: 'Compatibilidade média',
    low: 'Compatibilidade baixa',
    veryLow: 'Compatibilidade muito baixa'
  },
  shareTitle: 'Seu perfil ideológico | 12axes.vercel.app',
  shareTopMatch: 'Top match',
  shareCountry: 'País mais compatível',
  sharePersonality: 'Personalidade',
  shareResultLabel: 'MEU RESULTADO',
  shareMostCompatible: 'MAIS COMPATÍVEL',
  shareYourAxes: 'SEUS 12 EIXOS',
  shareOtherPersonalities: 'OUTRAS PERSONALIDADES',
  shareNearbyCountries: 'PAÍSES PRÓXIMOS',
  shareCountryCurrent: 'Atual',
  shareCountryHistorical: 'Histórico',
  shareCountryRegion: 'Região',
  shareElectionsParty: 'Partido',
  shareSpectraCta: 'Compartilhar espectros',
  shareSpectraClosest: 'Ideologias mais próximas',
  shareSpectraFilePrefix: '12axes-espectros',
  shareSpectraTitle: 'Meus espectros políticos | 12axes.vercel.app',
  shareSpectraMessage: (spectrum, pct) => `Meu espectro político mais próximo é ${spectrum}, com ${pct}%. Descubra o seu em 12axes.vercel.app`,
  shareFooterCta: 'DESCUBRA SEU PERFIL',
  shareFooterUrl: '12AXES.VERCEL.APP',
  supportTitle: '',
  ossTitle: 'Um projeto independente e transparente',
  ossLead: 'Você não precisa confiar na nossa palavra. O código do 12 Axes é público: dá para ver como cada resposta é pontuada, como a compatibilidade é calculada e de onde vêm os perfis.',
  ossCards: [
    { title: 'Independente', text: 'Sem vínculo com partidos, governos ou campanhas. Ninguém paga para aparecer no seu resultado.' },
    { title: 'Auditável', text: 'A pontuação das respostas e o cálculo de compatibilidade estão no código, sem caixa-preta.' },
    { title: 'Verificável', text: 'Perguntas, ideologias, países e personalidades ficam em arquivos versionados, com histórico público.' },
    { title: 'Colaborativo', text: 'Achou uma pergunta enviesada ou um perfil impreciso? Abra uma issue ou envie um pull request.' }
  ],
  ossBarText: 'Leia o código, audite os dados e contribua pelo GitHub.',
  ossGithubCta: 'Ver no GitHub',
  footerRights: '© 2026. Todos os direitos reservados',
  footerProject: 'Projeto',
  footerExplore: 'Explorar',
  footerAbout: 'Sobre',
  footerContribute: 'Contribuições',
  footerLicense: 'Licença',
  footerFullReport: 'Relatório Completo',
  footerTerms: 'Termos de uso',
  footerPrivacy: 'Privacidade',
  footerRefund: 'Reembolso',
  footerReport: 'Reportar',
  feedbackTitle: 'Encontrou um problema ou tem uma ideia?',
  feedbackReport: 'Reportar um problema',
  feedbackSuggest: 'Sugerir melhoria',
  supportTitleEm: 'Apoie',
  supportLead:
    'O 12 Axes é independente e gratuito. Se o teste te ajudou a entender melhor sua ideologia política, considere fazer uma doação via Pix ou criptomoedas para manter o projeto no ar.',
  supportPrivacyNote: 'Não coletamos dados. Para doar sem se identificar, use criptomoedas.',
  supportCopy: 'Copiar',
  supportCopied: 'Copiado!',
  supportCopyAria: (label) => `Copiar endereço de ${label}`,
  supportCoins: [
    {
      id: 'pix',
      name: 'Pix',
      network: 'Chave aleatória',
      address: 'bf3e8e0b-27fe-4845-b5e2-358ca0281847'
    },
    {
      id: 'btc',
      name: 'Bitcoin',
      network: 'On-chain',
      address: 'bc1qsuy8r8gvl39apjykqzlgh7hku79ecarezhz2zj'
    },
    {
      id: 'lightning',
      name: 'Bitcoin',
      network: 'Lightning',
      address: 'lnurl1dp68gurn8ghj7ampd3kx2ar0veekzar0wd5xjtnrdakj7tnhv4kxctttdehhwm30d3h82unvwqhk2ctnw3jhymnsv96kcwfsa0gczg'
    },
    {
      id: 'eth',
      name: 'Ethereum',
      network: 'ERC-20',
      address: '0xDe821e55D6101AA42D05DBf2C07ad0BB866C23a5'
    },
    {
      id: 'usdt',
      name: 'Dólar Tether (USDT)',
      network: 'Ethereum',
      address: '0xDe821e55D6101AA42D05DBf2C07ad0BB866C23a5'
    },
    {
      id: 'xmr',
      name: 'Monero',
      network: 'XMR',
      address:
        '85Du1EuRPkybMVXTVptC6z31dsGPpTthsiMKM3yjY7YE24BUCkyNMd9Q82kwe5CvE7BegtDTNxaG8VwYdVvTgbjDU6DpuN1'
    }
  ]
};
