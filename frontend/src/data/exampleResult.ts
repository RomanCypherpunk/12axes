import { LANG } from '../i18n';
import type { AxisResult, CountryMatch, IdeologyMatch, PersonalityMatch } from '../types/quiz';

export interface ExampleResult {
  ideology: IdeologyMatch;
  country: CountryMatch;
  personality: PersonalityMatch;
  axes: AxisResult[];
}

const pt: ExampleResult[] = [
  {
    ideology: {
      ideologyId: 'socialismo-marxista',
      name: 'Socialismo Marxista',
      category: 'Esquerda Radical',
      description: 'Doutrina original de Marx, que analisa a história como luta de classes e prevê a superação do capitalismo pela revolução do proletariado, com abolição da propriedade privada dos meios de produção e forte crítica à religião.',
      longDescription: 'Doutrina original de Marx, que analisa a história como luta de classes e prevê a superação do capitalismo pela revolução do proletariado, com abolição da propriedade privada dos meios de produção e forte crítica à religião.',
      phrase: 'Quero a revolução do proletariado, abolindo a propriedade privada dos meios de produção e superando a religião como ópio do povo.',
      compatibility: 98
    },
    country: {
      countryId: 'segunda-republica-espanhola',
      name: 'Segunda República Espanhola',
      category: 'República parlamentar laica em conflito',
      description: 'Período marcado pelo biênio conservador, pela vitória da Frente Popular e pela Guerra Civil Espanhola, quando a República defendeu a laicidade e a democracia parlamentar com apoio soviético e brigadas voluntárias contra o fascismo franquista.',
      flagPath: '/countries/flags/segunda-republica-espanhola.png',
      historical: true,
      period: '1933–1939',
      compatibility: 89
    },
    personality: {
      personalityId: 'karl-marx',
      name: 'Karl Marx',
      role: 'Pai do socialismo científico',
      category: 'economista',
      lifespan: '1818–1883',
      description: 'Filósofo e economista alemão, Marx criou o materialismo histórico e a crítica do capitalismo, analisando a luta de classes e a exploração do trabalho, e tornou-se a maior referência do socialismo e do comunismo.',
      imagePath: '/personalities/portraits/karl-marx.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 50,
        rightPercent: 50,
        dominantPole: 'Democracia',
        intensity: 'Equilibrado'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 89,
        rightPercent: 11,
        dominantPole: 'Público',
        intensity: 'Muito forte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 72,
        rightPercent: 28,
        dominantPole: 'Progressista',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'social-desenvolvimentismo',
      name: 'Social-Desenvolvimentismo',
      category: 'Esquerda',
      description: 'Modelo associado aos governos Lula e Dilma que busca crescimento com inclusão social, combinando salário mínimo valorizado, crédito popular, transferência de renda e bancos públicos, sem romper com o mercado.',
      longDescription: 'Modelo associado aos governos Lula e Dilma que busca crescimento com inclusão social, combinando salário mínimo valorizado, crédito popular, transferência de renda e bancos públicos, sem romper com o mercado.',
      phrase: 'Quero crescer distribuindo renda, com salário mínimo valorizado, crédito e bancos públicos, alianças amplas e o mercado preservado.',
      compatibility: 98
    },
    country: {
      countryId: 'cidade-do-mexico',
      name: 'Cidade do México (México)',
      category: 'Região progressista-social',
      description: 'Capital e entidade federativa do México, governada pela esquerda desde 1997, hoje pelo Morena de Clara Brugada. Pioneira na legalização do aborto (2007) e do casamento igualitário (2009), com programas sociais e grande peso urbano, estatal e cultural.',
      flagPath: '/countries/flags/cidade-do-mexico.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'lula-da-silva',
      name: 'Lula da Silva',
      role: 'Presidente do Brasil',
      category: 'politico',
      lifespan: '1945–',
      description: 'Estadista brasileiro, Lula ascendeu do sindicalismo à presidência do Brasil, liderando a esquerda com programas sociais, políticas de combate à pobreza e um projeto de desenvolvimento com forte presença do Estado.',
      imagePath: '/personalities/portraits/lula-da-silva.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 78,
        rightPercent: 22,
        dominantPole: 'Democracia',
        intensity: 'Forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 79,
        rightPercent: 21,
        dominantPole: 'Público',
        intensity: 'Forte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 69,
        rightPercent: 31,
        dominantPole: 'Progressista',
        intensity: 'Inclinado'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarquismo',
      name: 'Anarquismo',
      category: 'Anarquismo',
      description: 'Filosofia que rejeita o Estado e toda autoridade coercitiva, defendendo a organização livre da sociedade por associações voluntárias, cooperação e autogestão, com liberdade e igualdade como valores centrais.',
      longDescription: 'Filosofia que rejeita o Estado e toda autoridade coercitiva, defendendo a organização livre da sociedade por associações voluntárias, cooperação e autogestão, com liberdade e igualdade como valores centrais.',
      phrase: 'Quero uma sociedade sem Estado, organizada por associações voluntárias e apoio mútuo, onde liberdade e igualdade substituem toda autoridade coercitiva.',
      compatibility: 98
    },
    country: {
      countryId: 'aragao-e-catalunha-anarquistas-revolucao-espanhola',
      name: 'Aragão e Catalunha Anarquistas',
      category: 'Anarquismo coletivista-autogestionário',
      description: 'Durante a Revolução Espanhola, regiões de Aragão e Catalunha viveram uma experiência anarquista de coletivização da terra e das fábricas, com autogestão dos trabalhadores e organização social sem Estado central.',
      flagPath: '/countries/flags/aragao-e-catalunha-anarquistas-revolucao-espanhola.png',
      historical: true,
      period: '1936–1939',
      compatibility: 98
    },
    personality: {
      personalityId: 'bakunin',
      name: 'Mikhail Bakunin',
      role: 'Pai do anarquismo coletivista',
      category: 'teorico',
      lifespan: '1814–1876',
      description: 'Revolucionário russo, Bakunin foi o grande teórico do anarquismo coletivista, opondo-se ao Estado e ao marxismo autoritário e defendendo a revolução social espontânea e a livre federação de comunidades e trabalhadores.',
      imagePath: '/personalities/portraits/bakunin.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 80,
        rightPercent: 20,
        dominantPole: 'Democracia',
        intensity: 'Forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 81,
        rightPercent: 19,
        dominantPole: 'Público',
        intensity: 'Forte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 81,
        rightPercent: 19,
        dominantPole: 'Progressista',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'social-democracia-brasileira',
      name: 'Social-Democracia Brasileira',
      category: 'Centro',
      description: 'Corrente do PSDB fundado em 1988 por Covas, Montoro e FHC, que une economia de mercado, Estado social, reforma do Estado e responsabilidade fiscal a parlamentarismo e moderação nos costumes.',
      longDescription: 'Corrente do PSDB fundado em 1988 por Covas, Montoro e FHC, que une economia de mercado, Estado social, reforma do Estado e responsabilidade fiscal a parlamentarismo e moderação nos costumes.',
      phrase: 'Quero uma democracia parlamentar com moeda estável, contas em ordem, privatizações reguladas e um Estado enxuto que cuide de saúde e educação.',
      compatibility: 98
    },
    country: {
      countryId: 'portugal',
      name: 'Portugal',
      category: 'República social-atlântica',
      description: 'República semipresidencialista europeia, Portugal combina democracia consolidada, economia de mercado integrada à União Europeia, Estado social moderado, baixa conflitividade institucional, herança católica secularizada e forte abertura atlântica.',
      flagPath: '/countries/flags/portugal.png',
      historical: false,
      period: '',
      compatibility: 97
    },
    personality: {
      personalityId: 'fernando-henrique-cardoso',
      name: 'Fernando Henrique Cardoso',
      role: '34º Presidente do Brasil',
      category: 'politico',
      lifespan: '1931–',
      description: 'Sociólogo e estadista brasileiro, Fernando Henrique estabilizou a economia com o Plano Real e, como presidente, conduziu reformas liberais, privatizações e a modernização do Estado dentro da social-democracia.',
      imagePath: '/personalities/portraits/fernando-henrique-cardoso.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 75,
        rightPercent: 25,
        dominantPole: 'Democracia',
        intensity: 'Forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 48,
        rightPercent: 52,
        dominantPole: 'Privado',
        intensity: 'Equilibrado'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 69,
        rightPercent: 31,
        dominantPole: 'Progressista',
        intensity: 'Inclinado'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'neoliberalismo-conservador',
      name: 'Neoliberalismo Conservador',
      category: 'Direita',
      description: 'Síntese de livre mercado, privatizações e disciplina fiscal com valores tradicionais, lei e ordem e orgulho nacional, sob democracia parlamentar. Associada a Thatcher e Aznar, enfrenta sindicatos e o Estado de bem-estar.',
      longDescription: 'Síntese de livre mercado, privatizações e disciplina fiscal com valores tradicionais, lei e ordem e orgulho nacional, sob democracia parlamentar. Associada a Thatcher e Aznar, enfrenta sindicatos e o Estado de bem-estar.',
      phrase: 'Quero mercado livre, privatizações e impostos baixos, com sindicatos enfraquecidos, lei e ordem, família e orgulho nacional sob um Parlamento soberano.',
      compatibility: 98
    },
    country: {
      countryId: 'florenca-renascentista',
      name: 'Florença Renascentista',
      category: 'República mercantil-mecenática',
      description: 'Cidade-Estado do Renascimento italiano, Florença uniu capitalismo bancário e comercial, disputas facciosas entre guildas e famílias como os Médici e um mecenato que revolucionou as artes, as letras e o pensamento político.',
      flagPath: '/countries/flags/florenca-renascentista.png',
      historical: true,
      period: '1115–1532',
      compatibility: 94
    },
    personality: {
      personalityId: 'jair-bolsonaro',
      name: 'Jair Bolsonaro',
      role: '38º Presidente do Brasil',
      category: 'politico',
      lifespan: '1955–',
      description: 'Político brasileiro, Bolsonaro chegou à presidência liderando a direita nacionalista e conservadora, com pautas de segurança, valores tradicionais e liberalismo econômico; condenado por tentativa de golpe e inelegível, segue influente na direita.',
      imagePath: '/personalities/portraits/jair-bolsonaro.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 51,
        rightPercent: 49,
        dominantPole: 'Democracia',
        intensity: 'Equilibrado'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 28,
        rightPercent: 72,
        dominantPole: 'Privado',
        intensity: 'Inclinado'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 8,
        rightPercent: 92,
        dominantPole: 'Tradicionalista',
        intensity: 'Muito forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'conservadorismo-autoritario',
      name: 'Conservadorismo Autoritário',
      category: 'Extrema Direita',
      description: 'Vertente que preserva ordem, tradição e hierarquia por meio de um Estado forte, restringindo liberdades e participação política em nome da estabilidade social, da moral, da religião e da autoridade estabelecida.',
      longDescription: 'Vertente que preserva ordem, tradição e hierarquia por meio de um Estado forte, restringindo liberdades e participação política em nome da estabilidade social, da moral, da religião e da autoridade estabelecida.',
      phrase: 'Quero uma ordem hierárquica sustentada por um Estado forte, que proteja a tradição, a religião e os costumes contra a subversão moral.',
      compatibility: 98
    },
    country: {
      countryId: 'brasil-regime-militar',
      name: 'Brasil do Regime Militar',
      category: 'Ditadura desenvolvimentista-conservadora',
      description: 'Regime instaurado em 1964, combinou repressão política, censura e órgãos de segurança com desenvolvimentismo estatal, grandes obras, reserva de mercado e moralismo conservador durante a Guerra Fria.',
      flagPath: '/countries/flags/brasil.gif',
      historical: true,
      period: '1964–1985',
      compatibility: 99
    },
    personality: {
      personalityId: 'emilio-medici',
      name: 'Emílio Garrastazu Médici',
      role: '28º Presidente do Brasil',
      category: 'politico',
      lifespan: '1905–1985',
      description: 'General e ditador brasileiro, Médici governou no período mais repressivo da ditadura militar, unindo forte censura e perseguição política ao chamado milagre econômico de crescimento acelerado e obras faraônicas.',
      imagePath: '/personalities/portraits/emilio-medici.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: 'Autocracia',
        intensity: 'Muito forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 40,
        rightPercent: 60,
        dominantPole: 'Privado',
        intensity: 'Inclinado'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 18,
        rightPercent: 82,
        dominantPole: 'Tradicionalista',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'nacionalismo-varguista',
      name: 'Nacionalismo Varguista',
      category: 'Terceira Posição',
      description: 'Doutrina de Getúlio Vargas no Estado Novo que une nacionalismo econômico, Estado centralizado, sindicatos atrelados ao governo, CLT e estatais como Petrobras e CSN, contra as oligarquias e o liberalismo.',
      longDescription: 'Doutrina de Getúlio Vargas no Estado Novo que une nacionalismo econômico, Estado centralizado, sindicatos atrelados ao governo, CLT e estatais como Petrobras e CSN, contra as oligarquias e o liberalismo.',
      phrase: 'Quero uma nação unida sob um Estado forte, com leis trabalhistas protegendo o trabalhador, indústria e petróleo nacionais e nenhuma oligarquia regional.',
      compatibility: 98
    },
    country: {
      countryId: 'brasil-era-vargas',
      name: 'Brasil (Era Vargas)',
      category: 'Estado nacional-trabalhista',
      description: 'Sob Vargas, o Brasil viveu um regime nacionalista e desenvolvimentista que promoveu industrialização dirigida pelo Estado, legislação trabalhista e centralização do poder, fundando as bases do trabalhismo brasileiro.',
      flagPath: '/countries/flags/brasil-era-vargas.png',
      historical: true,
      period: '1930–1945',
      compatibility: 98
    },
    personality: {
      personalityId: 'getulio-vargas',
      name: 'Getúlio Vargas',
      role: 'Pai do trabalhismo',
      category: 'politico',
      lifespan: '1882–1954',
      description: 'Estadista brasileiro, Vargas moldou o Brasil moderno com nacionalismo desenvolvimentista, industrialização dirigida pelo Estado e legislação trabalhista, fundando o trabalhismo e marcando décadas da política nacional.',
      imagePath: '/personalities/portraits/getulio-vargas.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 24,
        rightPercent: 76,
        dominantPole: 'Autocracia',
        intensity: 'Forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 67,
        rightPercent: 33,
        dominantPole: 'Público',
        intensity: 'Inclinado'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 26,
        rightPercent: 74,
        dominantPole: 'Tradicionalista',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'conservadorismo-libertario',
      name: 'Conservadorismo Libertário',
      category: 'Libertário',
      description: 'Síntese que une livre mercado e Estado mínimo à defesa de tradição, família e ordem, valorizando liberdade individual e responsabilidade pessoal ao lado da preservação dos costumes e das instituições.',
      longDescription: 'Síntese que une livre mercado e Estado mínimo à defesa de tradição, família e ordem, valorizando liberdade individual e responsabilidade pessoal ao lado da preservação dos costumes e das instituições.',
      phrase: 'Quero liberdade econômica e Estado mínimo lado a lado com a tradição, a família e os costumes que sustentam a ordem social.',
      compatibility: 98
    },
    country: {
      countryId: 'suica-zug',
      name: 'Zug (Suíça)',
      category: 'Região cripto-fiscal',
      description: 'Menor cantão suíço e um dos de menor tributação do mundo, Zug atrai holdings e fundações via imposto baixo, sedia a Crypto Valley em torno de Ethereum e aceita pagamento de impostos em bitcoin, sob democracia direta cantonal.',
      flagPath: '/countries/flags/suica-zug.png',
      historical: false,
      period: '',
      compatibility: 92
    },
    personality: {
      personalityId: 'javier-milei',
      name: 'Javier Milei',
      role: 'Presidente da Argentina',
      category: 'economista',
      lifespan: '1970–',
      description: 'Estadista e economista argentino, Milei defende o anarcocapitalismo e o liberalismo radical, propondo cortar drasticamente o Estado, dolarizar a economia e combater a inflação, chegando à presidência da Argentina.',
      imagePath: '/personalities/portraits/javier-milei.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 65,
        rightPercent: 35,
        dominantPole: 'Democracia',
        intensity: 'Inclinado'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 9,
        rightPercent: 91,
        dominantPole: 'Privado',
        intensity: 'Muito forte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 31,
        rightPercent: 69,
        dominantPole: 'Tradicionalista',
        intensity: 'Inclinado'
      }
    ]
  }
];

const en: ExampleResult[] = [
  {
    ideology: {
      ideologyId: 'socialismo-marxista',
      name: 'Marxist Socialism',
      category: 'Radical Left',
      description: 'Marx\'s original doctrine, analyzing history as class struggle and predicting capitalism\'s overcoming through proletarian revolution, with abolition of private ownership of the means of production and strong criticism of religion.',
      longDescription: 'Marx\'s original doctrine, analyzing history as class struggle and predicting capitalism\'s overcoming through proletarian revolution, with abolition of private ownership of the means of production and strong criticism of religion.',
      phrase: 'I want the proletarian revolution, abolishing private ownership of the means of production and overcoming religion as the opium of the people.',
      compatibility: 98
    },
    country: {
      countryId: 'segunda-republica-espanhola',
      name: 'Second Spanish Republic',
      category: 'Secular parliamentary republic in conflict',
      description: 'Marked by the conservative biennium, the Popular Front victory, and the Spanish Civil War, the Republic defended secularism and parliamentary democracy with Soviet support and international brigades against Francoist fascism.',
      flagPath: '/countries/flags/segunda-republica-espanhola.png',
      historical: true,
      period: '1933–1939',
      compatibility: 89
    },
    personality: {
      personalityId: 'karl-marx',
      name: 'Karl Marx',
      role: 'Father of scientific socialism',
      category: 'economista',
      lifespan: '1818–1883',
      description: 'A German philosopher and economist, Marx created historical materialism and the critique of capitalism, analyzing class struggle and the exploitation of labor, and became the greatest reference of socialism and communism.',
      imagePath: '/personalities/portraits/karl-marx.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representation',
        leftPole: 'Democracy',
        rightPole: 'Autocracy',
        leftPercent: 50,
        rightPercent: 50,
        dominantPole: 'Democracy',
        intensity: 'Balanced'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 89,
        rightPercent: 11,
        dominantPole: 'Public',
        intensity: 'Very strong'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 72,
        rightPercent: 28,
        dominantPole: 'Progressive',
        intensity: 'Strong'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'socialismo-liberal',
      name: 'Liberal Socialism',
      category: 'Left',
      description: 'Current that unites socialist goals of equality and social justice with the defense of individual freedoms and democracy, combining strong social protection with pluralism, civil rights, and a mixed economy.',
      longDescription: 'Current that unites socialist goals of equality and social justice with the defense of individual freedoms and democracy, combining strong social protection with pluralism, civil rights, and a mixed economy.',
      phrase: 'I want a society that unites socialist equality with full individual freedoms, with democratic pluralism and a mixed economy.',
      compatibility: 98
    },
    country: {
      countryId: 'pais-de-gales',
      name: 'Wales (United Kingdom)',
      category: 'Labour and nationalist constituent nation',
      description: 'A constituent country of the United Kingdom with its own parliament (Senedd), Wales combines official Welsh-English bilingualism, a post-industrial labour and trade-union tradition, universal public healthcare, and a nationalist Plaid Cymru government since 2026.',
      flagPath: '/countries/flags/pais-de-gales.png',
      historical: false,
      period: '',
      compatibility: 98
    },
    personality: {
      personalityId: 'zohran-mamdani',
      name: 'Zohran Mamdani',
      role: 'Mayor of New York City',
      category: 'politico',
      lifespan: '1991–',
      description: 'Mayor of New York City and Uganda-born democratic socialist, Mamdani champions rent freezes, city-owned grocery stores, free buses, and sanctuary-city protections for immigrants, while moderating in office by keeping the police commissioner in place.',
      imagePath: '/personalities/portraits/zohran-mamdani.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representation',
        leftPole: 'Democracy',
        rightPole: 'Autocracy',
        leftPercent: 86,
        rightPercent: 14,
        dominantPole: 'Democracy',
        intensity: 'Strong'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 82,
        rightPercent: 18,
        dominantPole: 'Public',
        intensity: 'Strong'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 85,
        rightPercent: 15,
        dominantPole: 'Progressive',
        intensity: 'Strong'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'liberalismo-pragmatico',
      name: 'Pragmatic Liberalism',
      category: 'Center',
      description: 'Liberalism that defends democracy, individual rights and a market economy, but tests each policy against evidence: it accepts regulation, a safety net and targeted intervention when they fix market failures, as in Clinton\'s Third Way.',
      longDescription: 'Liberalism that defends democracy, individual rights and a market economy, but tests each policy against evidence: it accepts regulation, a safety net and targeted intervention when they fix market failures, as in Clinton\'s Third Way.',
      phrase: 'I want a liberal democracy with open markets and free trade, where regulation and a safety net enter only when evidence shows they work.',
      compatibility: 98
    },
    country: {
      countryId: 'argentina',
      name: 'Argentina',
      category: 'Federal republic with market reforms',
      description: 'A presidential federal republic, Argentina under Javier Milei since 2023 pursues fiscal restraint, deregulation and privatization while retaining public services and aligning with the United States and Israel, breaking with Peronism.',
      flagPath: '/countries/flags/argentina.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'bill-clinton',
      name: 'Bill Clinton',
      role: '42nd U.S. President',
      category: 'politico',
      lifespan: '1946–',
      description: 'President of the United States (1993–2001), Clinton promoted a \'Third Way\' combining fiscal discipline and welfare reform with investment in education and technology, liberalized trade through NAFTA and China\'s WTO accession, and oversaw a period of strong economic growth despite being impeached over a personal scandal.',
      imagePath: '/personalities/portraits/bill-clinton.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representation',
        leftPole: 'Democracy',
        rightPole: 'Autocracy',
        leftPercent: 74,
        rightPercent: 26,
        dominantPole: 'Democracy',
        intensity: 'Strong'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 46,
        rightPercent: 54,
        dominantPole: 'Private',
        intensity: 'Balanced'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 56,
        rightPercent: 44,
        dominantPole: 'Progressive',
        intensity: 'Balanced'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-direita',
      name: 'Right-Wing Populism',
      category: 'Right',
      description: 'Current that mobilizes the people against political and cultural elites, combining nationalism, immigration restriction, traditional values, public religion, strong security, and anti-establishment economic pragmatism around personalist leaders.',
      longDescription: 'Current that mobilizes the people against political and cultural elites, combining nationalism, immigration restriction, traditional values, public religion, strong security, and anti-establishment economic pragmatism around personalist leaders.',
      phrase: 'I want a people united against elites distant from them, with controlled borders, traditional values and a leader who restores order.',
      compatibility: 98
    },
    country: {
      countryId: 'imperio-alemao',
      name: 'German Empire',
      category: 'Constitutional-militarist monarchy',
      description: 'The German imperial state from 1871 to 1918 united Prussian-led federalism, limited constitutional monarchy, male suffrage for the Reichstag, strong Kaiser and chancellor authority, rapid industrialization, militarism, and the foreign policy of a rising power.',
      flagPath: '/countries/flags/imperio-alemao.png',
      historical: true,
      period: '1871–1918',
      compatibility: 94
    },
    personality: {
      personalityId: 'donald-trump',
      name: 'Donald Trump',
      role: '47th U.S. President',
      category: 'politico',
      lifespan: '1946–',
      description: 'An entrepreneur and US president, Trump leads the nationalist populism of the MAGA movement, with tariff protectionism, restrictive immigration policy, and anti-establishment rhetoric that redefined the right.',
      imagePath: '/personalities/portraits/donald-trump.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representation',
        leftPole: 'Democracy',
        rightPole: 'Autocracy',
        leftPercent: 39,
        rightPercent: 61,
        dominantPole: 'Autocracy',
        intensity: 'Leaning'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 25,
        rightPercent: 75,
        dominantPole: 'Private',
        intensity: 'Strong'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 21,
        rightPercent: 79,
        dominantPole: 'Traditionalist',
        intensity: 'Strong'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'neoliberalismo-autoritario',
      name: 'Authoritarian Neoliberalism',
      category: 'Far-Right',
      description: 'Regime that introduces radical free-market policies under a military dictatorship, with privatizations, trade opening and Chicago School economists, restricting unions, parties and opponents in the name of order and anticommunism.',
      longDescription: 'Regime that introduces radical free-market policies under a military dictatorship, with privatizations, trade opening and Chicago School economists, restricting unions, parties and opponents in the name of order and anticommunism.',
      phrase: 'I want open markets, privatizations and fiscal discipline under a strong government, with political order and restrictions on the opposition.',
      compatibility: 98
    },
    country: {
      countryId: 'chile-de-pinochet',
      name: 'Pinochet\'s Chile',
      category: 'Neoliberal military dictatorship',
      description: 'A military dictatorship born of the 1973 coup, Pinochet\'s Chile united severe political repression with the pioneering adoption of neoliberal free-market reforms, deeply marking the country\'s economy and memory.',
      flagPath: '/countries/flags/chile-de-pinochet.png',
      historical: true,
      period: '1973–1990',
      compatibility: 98
    },
    personality: {
      personalityId: 'augusto-pinochet',
      name: 'Augusto Pinochet',
      role: 'Dictator of Chile',
      category: 'politico',
      lifespan: '1915–2006',
      description: 'A Chilean general and dictator, Pinochet overthrew Allende and established an anti-communist military regime, combining political repression, authoritarian conservatism, and neoliberal reforms.',
      imagePath: '/personalities/portraits/augusto-pinochet.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representation',
        leftPole: 'Democracy',
        rightPole: 'Autocracy',
        leftPercent: 14,
        rightPercent: 86,
        dominantPole: 'Autocracy',
        intensity: 'Strong'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 12,
        rightPercent: 88,
        dominantPole: 'Private',
        intensity: 'Very strong'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: 'Traditionalist',
        intensity: 'Very strong'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'fascismo',
      name: 'Fascism',
      category: 'Third Position',
      description: 'Ultranationalist doctrine of national rebirth that rejects liberalism and Marxism, exalts the totalitarian state and the leadership of a single chief, sees action and violence as a means of regeneration, and treats the nation as a secular religion, with variants beyond the Italian regime that gave it its name.',
      longDescription: 'Ultranationalist doctrine of national rebirth that rejects liberalism and Marxism, exalts the totalitarian state and the leadership of a single chief, sees action and violence as a means of regeneration, and treats the nation as a secular religion, with variants beyond the Italian regime that gave it its name.',
      phrase: 'I want a nation exalted under a strong state and a single leader, with militarism, mass mobilization and corporations serving the fatherland.',
      compatibility: 98
    },
    country: {
      countryId: 'china-ming',
      name: 'Ming China',
      category: 'Confucian dynastic empire',
      description: 'Han empire restored by Zhu Yuanzhang: imperial autocracy, a Confucian examination bureaucracy, the Great Wall, household registration, the sea ban, an agrarian base and the voyages of Zheng He.',
      flagPath: '/countries/flags/china-ming.png',
      historical: true,
      period: '1368–1644',
      compatibility: 95
    },
    personality: {
      personalityId: 'mussolini',
      name: 'Benito Mussolini',
      role: 'Founder of fascism',
      category: 'politico',
      lifespan: '1883–1945',
      description: 'The creator of fascism, Mussolini ruled Italy as a totalitarian dictatorship built on a leader cult and a corporatist state. An atheist and anticlerical in his youth, he made the Church a political ally through the 1929 Lateran Pacts, more from expediency than faith.',
      imagePath: '/personalities/portraits/mussolini.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representation',
        leftPole: 'Democracy',
        rightPole: 'Autocracy',
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: 'Autocracy',
        intensity: 'Very strong'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 66,
        rightPercent: 34,
        dominantPole: 'Public',
        intensity: 'Leaning'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 23,
        rightPercent: 77,
        dominantPole: 'Traditionalist',
        intensity: 'Strong'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'minarquismo',
      name: 'Minarchism',
      category: 'Libertarian',
      description: 'Libertarian branch that defends a minimal state limited to police, courts, and defense, leaving everything else to the market and private initiative, to protect individual rights without oppressing freedom.',
      longDescription: 'Libertarian branch that defends a minimal state limited to police, courts, and defense, leaving everything else to the market and private initiative, to protect individual rights without oppressing freedom.',
      phrase: 'I want a minimal state, restricted to police, courts and defense, leaving everything else to the free market and private initiative.',
      compatibility: 98
    },
    country: {
      countryId: 'suica-zug',
      name: 'Zug (Switzerland)',
      category: 'Crypto-fiscal region',
      description: 'Switzerland\'s smallest canton and one of the lowest-taxed jurisdictions in the world, Zug attracts holdings and foundations through low taxation, hosts the Crypto Valley around Ethereum and accepts tax payments in bitcoin, under cantonal direct democracy.',
      flagPath: '/countries/flags/suica-zug.png',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'milton-friedman',
      name: 'Milton Friedman',
      role: 'Father of monetarism',
      category: 'economista',
      lifespan: '1912–2006',
      description: 'An American economist, Friedman led neoliberalism and monetarism, defending free markets, monetary stability, and a smaller state as essential conditions of freedom and prosperity.',
      imagePath: '/personalities/portraits/milton-friedman.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representation',
        leftPole: 'Democracy',
        rightPole: 'Autocracy',
        leftPercent: 68,
        rightPercent: 32,
        dominantPole: 'Democracy',
        intensity: 'Leaning'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: 'Private',
        intensity: 'Very strong'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 50,
        rightPercent: 50,
        dominantPole: 'Progressive',
        intensity: 'Balanced'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarquismo',
      name: 'Anarchism',
      category: 'Anarchist',
      description: 'Philosophy that rejects the state and all coercive authority, defending the free organization of society through voluntary associations, cooperation, and self-management, with freedom and equality as central values.',
      longDescription: 'Philosophy that rejects the state and all coercive authority, defending the free organization of society through voluntary associations, cooperation, and self-management, with freedom and equality as central values.',
      phrase: 'I want a stateless society, organized by voluntary associations and mutual aid, where freedom and equality replace all coercive authority.',
      compatibility: 98
    },
    country: {
      countryId: 'aragao-e-catalunha-anarquistas-revolucao-espanhola',
      name: 'Anarchist Aragon and Catalonia',
      category: 'Collectivist-self-managed anarchism',
      description: 'During the Spanish Revolution, regions of Aragon and Catalonia lived an anarchist experiment of collectivizing land and factories, with workers\' self-management and social organization without a central state.',
      flagPath: '/countries/flags/aragao-e-catalunha-anarquistas-revolucao-espanhola.png',
      historical: true,
      period: '1936–1939',
      compatibility: 98
    },
    personality: {
      personalityId: 'bakunin',
      name: 'Mikhail Bakunin',
      role: 'Collectivist anarchism founder',
      category: 'teorico',
      lifespan: '1814–1876',
      description: 'A Russian revolutionary, Bakunin was the great theorist of collectivist anarchism, opposing the state and authoritarian Marxism and defending spontaneous social revolution and the free federation of communities and workers.',
      imagePath: '/personalities/portraits/bakunin.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representation',
        leftPole: 'Democracy',
        rightPole: 'Autocracy',
        leftPercent: 80,
        rightPercent: 20,
        dominantPole: 'Democracy',
        intensity: 'Strong'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 81,
        rightPercent: 19,
        dominantPole: 'Public',
        intensity: 'Strong'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 81,
        rightPercent: 19,
        dominantPole: 'Progressive',
        intensity: 'Strong'
      }
    ]
  }
];

const es: ExampleResult[] = [
  {
    ideology: {
      ideologyId: 'marxismo-leninismo',
      name: 'Marxismo-leninismo',
      category: 'Izquierda radical',
      description: 'Rama revolucionaria del marxismo que defiende la toma del poder por un partido de vanguardia y la dictadura del proletariado, con economía planificada y colectivización; fue el fundamento de los regímenes comunistas del siglo XX.',
      longDescription: 'Rama revolucionaria del marxismo que defiende la toma del poder por un partido de vanguardia y la dictadura del proletariado, con economía planificada y colectivización; fue el fundamento de los regímenes comunistas del siglo XX.',
      phrase: 'Quiero una sociedad gobernada por un partido de vanguardia, con dictadura del proletariado y una economía planificada y colectivizada.',
      compatibility: 98
    },
    country: {
      countryId: 'uniao-sovietica-urss',
      name: 'Unión Soviética (URSS)',
      category: 'Socialismo planificado de partido único',
      description: 'Primer Estado socialista del mundo, la URSS fue una federación de partido único con economía planificada y poder centralizado, que se convirtió en superpotencia global y polo del comunismo durante la Guerra Fría.',
      flagPath: '/countries/flags/uniao-sovietica-urss.png',
      historical: true,
      period: '1922–1991',
      compatibility: 98
    },
    personality: {
      personalityId: 'che-guevara',
      name: 'Che Guevara',
      role: 'Ícono de la Revolución cubana',
      category: 'ativista',
      lifespan: '1928–1967',
      description: 'Revolucionario argentino que lideró la guerrilla junto a Fidel Castro en Cuba, defendiendo la lucha armada y el internacionalismo revolucionario. Ministro cubano, murió intentando exportar la revolución a Bolivia y se convirtió en ícono global de la izquierda radical.',
      imagePath: '/personalities/portraits/che-guevara.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representación',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 16,
        rightPercent: 84,
        dominantPole: 'Autocracia',
        intensity: 'Fuerte'
      },
      {
        axisId: 'economia',
        label: 'Economía',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 92,
        rightPercent: 8,
        dominantPole: 'Público',
        intensity: 'Muy fuerte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 50,
        rightPercent: 50,
        dominantPole: 'Progresista',
        intensity: 'Equilibrado'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'social-democracia',
      name: 'Socialdemocracia',
      category: 'Izquierda',
      description: 'Corriente que busca conciliar capitalismo y justicia social mediante la democracia, y defiende mercados regulados, un Estado de bienestar fuerte, derechos laborales y redistribución para reducir las desigualdades sociales.',
      longDescription: 'Corriente que busca conciliar capitalismo y justicia social mediante la democracia, y defiende mercados regulados, un Estado de bienestar fuerte, derechos laborales y redistribución para reducir las desigualdades sociales.',
      phrase: 'Quiero una sociedad de mercados regulados y un Estado de bienestar fuerte, con derechos laborales y redistribución por medios democráticos.',
      compatibility: 98
    },
    country: {
      countryId: 'londres',
      name: 'Londres (Reino Unido)',
      category: 'Región cosmopolita y laborista',
      description: 'Capital británica y mayor centro financiero de Europa, Londres es cosmopolita y votó contra el Brexit. Gobernada desde 2016 por el laborista Sadiq Khan, tiene una zona de ultra bajas emisiones (ULEZ) en toda la ciudad y objetivos de vivienda asequible.',
      flagPath: '/countries/flags/londres.png',
      historical: false,
      period: '',
      compatibility: 97
    },
    personality: {
      personalityId: 'pedro-sanchez',
      name: 'Pedro Sánchez',
      role: 'Presidente del Gobierno',
      category: 'politico',
      lifespan: '1972–',
      description: 'Líder del PSOE y presidente del Gobierno desde 2018, Sánchez gobierna en coalición con la izquierda y apoyo independentista; impulsa aborto, eutanasia, regularización de migrantes y un tope del 2% a los alquileres, y rechaza el objetivo OTAN de gasto militar del 5% del PIB.',
      imagePath: '/personalities/portraits/pedro-sanchez.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representación',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 74,
        rightPercent: 26,
        dominantPole: 'Democracia',
        intensity: 'Fuerte'
      },
      {
        axisId: 'economia',
        label: 'Economía',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 66,
        rightPercent: 34,
        dominantPole: 'Público',
        intensity: 'Inclinado'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 84,
        rightPercent: 16,
        dominantPole: 'Progresista',
        intensity: 'Fuerte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'centrismo-social',
      name: 'Centrismo social',
      category: 'Centro',
      description: 'Rama centrista que acepta la economía de mercado pero prioriza la protección social, los servicios públicos, las reformas graduales y el consenso institucional para reducir la desigualdad sin ruptura política ni polarización permanente.',
      longDescription: 'Rama centrista que acepta la economía de mercado pero prioriza la protección social, los servicios públicos, las reformas graduales y el consenso institucional para reducir la desigualdad sin ruptura política ni polarización permanente.',
      phrase: 'Quiero un mercado equilibrado por una fuerte protección social, con reformas graduales y consenso institucional que reduzcan la desigualdad.',
      compatibility: 98
    },
    country: {
      countryId: 'belgica-de-alberto-i',
      name: 'Bélgica de Alberto I',
      category: 'Monarquía constitucional liberal-católica',
      description: 'Monarquía constitucional industrial bajo el rey Alberto I: neutralidad violada en 1914 y resistencia a la ocupación, sufragio universal masculino, sociedad muy católica y pilarizada, la cuestión lingüística y dominio colonial en el Congo.',
      flagPath: '/countries/flags/belgica-de-alberto-i.png',
      historical: true,
      period: '1909–1934',
      compatibility: 97
    },
    personality: {
      personalityId: 'adolfo-suarez',
      name: 'Adolfo Suárez',
      role: 'Arquitecto de la Transición',
      category: 'politico',
      lifespan: '1932–2014',
      description: 'Exministro del Movimiento franquista que fue presidente del Gobierno de España (1976–1981) durante la Transición: impulsó la Ley para la Reforma Política, legalizó el Partido Comunista, firmó los Pactos de la Moncloa y siguió sentado durante el intento de golpe de 1981.',
      imagePath: '/personalities/portraits/adolfo-suarez.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representación',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 74,
        rightPercent: 26,
        dominantPole: 'Democracia',
        intensity: 'Fuerte'
      },
      {
        axisId: 'economia',
        label: 'Economía',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 59,
        rightPercent: 41,
        dominantPole: 'Público',
        intensity: 'Inclinado'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 26,
        rightPercent: 74,
        dominantPole: 'Tradicionalista',
        intensity: 'Fuerte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'conservadorismo-pragmatico',
      name: 'Conservadurismo pragmático',
      category: 'Derecha',
      description: 'Conservadurismo que protege instituciones, familia y orden sin rigidez doctrinal: admite reformas graduales y concesiones para conservar lo esencial, en la línea de Burke y Disraeli, en lugar de restaurar un pasado idealizado.',
      longDescription: 'Conservadurismo que protege instituciones, familia y orden sin rigidez doctrinal: admite reformas graduales y concesiones para conservar lo esencial, en la línea de Burke y Disraeli, en lugar de restaurar un pasado idealizado.',
      phrase: 'Quiero conservar la familia, la fe cívica y las instituciones mediante reformas graduales, con parlamento, orden y un mercado atemperado por el deber de una sola nación.',
      compatibility: 98
    },
    country: {
      countryId: 'lituania',
      name: 'Lituania',
      category: 'República semipresidencialista atlantista',
      description: 'República semipresidencialista báltica, Lituania salió de la URSS en 1990 y pertenece a la UE, el euro y la OTAN, con fuerte hostilidad hacia Rusia, alto gasto militar, apoyo a Ucrania, una economía abierta y una sociedad de mayoría católica en proceso de secularización.',
      flagPath: '/countries/flags/lituania.png',
      historical: false,
      period: '',
      compatibility: 97
    },
    personality: {
      personalityId: 'alberto-nunez-feijoo',
      name: 'Alberto Núñez Feijóo',
      role: 'Presidente del PP',
      category: 'politico',
      lifespan: '1961–',
      description: 'Líder del PP desde 2022 y presidente de la Xunta de Galicia (2009–2022). Candidato a la presidencia, propone eximir del IRPF al salario mínimo, auditar el gasto, inmigración con cupos y expulsiones, revisar la eutanasia y votar contra la ley trans, pero mantiene el aborto.',
      imagePath: '/personalities/portraits/alberto-nunez-feijoo.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representación',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 84,
        rightPercent: 16,
        dominantPole: 'Democracia',
        intensity: 'Fuerte'
      },
      {
        axisId: 'economia',
        label: 'Economía',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 48,
        rightPercent: 52,
        dominantPole: 'Privado',
        intensity: 'Equilibrado'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 43,
        rightPercent: 57,
        dominantPole: 'Tradicionalista',
        intensity: 'Equilibrado'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'nacionalismo-franquista',
      name: 'Nacionalismo Franquista',
      category: 'Extrema derecha',
      description: 'Doctrina de Francisco Franco en España (1939–1975): nacionalcatolicismo, Estado unitario bajo el Caudillo, partido único (FET y de las JONS), Ejército e Iglesia como pilares, anticomunismo, autarquía inicial y después tecnocracia del Opus Dei.',
      longDescription: 'Doctrina de Francisco Franco en España (1939–1975): nacionalcatolicismo, Estado unitario bajo el Caudillo, partido único (FET y de las JONS), Ejército e Iglesia como pilares, anticomunismo, autarquía inicial y después tecnocracia del Opus Dei.',
      phrase: 'Quiero una España una y católica bajo el Caudillo, con Ejército e Iglesia como pilares, partido único, sindicato vertical y fin de los nacionalismos regionales.',
      compatibility: 98
    },
    country: {
      countryId: 'espanha-franquista',
      name: 'España franquista',
      category: 'Dictadura nacionalcatólica',
      description: 'Nacida de la Guerra Civil, la España de Franco fue un régimen autoritario, católico y corporativista que unió nacionalismo y represión política, y duró hasta la transición democrática tras la muerte del dictador.',
      flagPath: '/countries/flags/espanha-franquista.png',
      historical: true,
      period: '1939–1975',
      compatibility: 98
    },
    personality: {
      personalityId: 'francisco-franco',
      name: 'Francisco Franco',
      role: 'Caudillo de España',
      category: 'politico',
      lifespan: '1892–1975',
      description: 'General y dictador español, Franco ganó la Guerra Civil y gobernó durante décadas un régimen nacionalista, católico y autoritario, reprimiendo a los opositores y preservando un orden corporativista hasta su muerte.',
      imagePath: '/personalities/portraits/francisco-franco.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representación',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 4,
        rightPercent: 96,
        dominantPole: 'Autocracia',
        intensity: 'Muy fuerte'
      },
      {
        axisId: 'economia',
        label: 'Economía',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 41,
        rightPercent: 59,
        dominantPole: 'Privado',
        intensity: 'Inclinado'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Tradicionalista',
        intensity: 'Muy fuerte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'falangismo',
      name: 'Falangismo',
      category: 'Tercera posición',
      description: 'Nacionalismo autoritario español de inspiración católica y sindicalista, creado por José Antonio Primo de Rivera sobre el corporativismo de la dictadura de su padre, Miguel; defiende un Estado corporativo, la unidad nacional y la jerarquía, y fue pilar del franquismo.',
      longDescription: 'Nacionalismo autoritario español de inspiración católica y sindicalista, creado por José Antonio Primo de Rivera sobre el corporativismo de la dictadura de su padre, Miguel; defiende un Estado corporativo, la unidad nacional y la jerarquía, y fue pilar del franquismo.',
      phrase: 'Quiero un Estado católico y corporativo, unido bajo un jefe autoritario, con sindicatos verticales que organicen el trabajo y comercio protegido.',
      compatibility: 98
    },
    country: {
      countryId: 'china-de-chiang-kai-shek',
      name: 'China de Chiang Kai-shek',
      category: 'República nacionalista de partido único',
      description: 'República gobernada por el Kuomintang en el continente: tutela de partido único, nacionalismo y los Tres Principios del Pueblo, el Movimiento Vida Nueva, represión de los comunistas, guerra contra Japón y guerra civil hasta 1949.',
      flagPath: '/countries/flags/china-de-chiang-kai-shek.png',
      historical: true,
      period: '1928–1949',
      compatibility: 98
    },
    personality: {
      personalityId: 'jose-antonio-primo-de-rivera',
      name: 'José Antonio Primo de Rivera',
      role: 'Fundador de la Falange',
      category: 'politico',
      lifespan: '1903–1936',
      description: 'Fundador de la Falange Española, Primo de Rivera creó el sindicalismo nacional, defendiendo un Estado corporativista, nacionalista y católico contra el liberalismo y el marxismo, y se convirtió en mártir de la derecha franquista.',
      imagePath: '/personalities/portraits/jose-antonio-primo-de-rivera.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representación',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 21,
        rightPercent: 79,
        dominantPole: 'Autocracia',
        intensity: 'Fuerte'
      },
      {
        axisId: 'economia',
        label: 'Economía',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 42,
        rightPercent: 58,
        dominantPole: 'Privado',
        intensity: 'Inclinado'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 15,
        rightPercent: 85,
        dominantPole: 'Tradicionalista',
        intensity: 'Fuerte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'conservadorismo-libertario',
      name: 'Conservadurismo libertario',
      category: 'Libertario',
      description: 'Síntesis que une mercados libres y Estado mínimo con la defensa de la tradición, la familia y el orden, y valora la libertad individual y la responsabilidad personal junto con la preservación de las costumbres y las instituciones.',
      longDescription: 'Síntesis que une mercados libres y Estado mínimo con la defensa de la tradición, la familia y el orden, y valora la libertad individual y la responsabilidad personal junto con la preservación de las costumbres y las instituciones.',
      phrase: 'Quiero libertad económica y un Estado mínimo junto con la tradición, la familia y las costumbres que sostienen el orden social.',
      compatibility: 98
    },
    country: {
      countryId: 'suica-zug',
      name: 'Zug (Suiza)',
      category: 'Región criptofiscal',
      description: 'Cantón más pequeño de Suiza y una de las jurisdicciones con menos impuestos del mundo, Zug atrae holdings y fundaciones con baja tributación, alberga el Crypto Valley en torno a Ethereum y acepta pagos de impuestos en bitcoin, bajo democracia directa cantonal.',
      flagPath: '/countries/flags/suica-zug.png',
      historical: false,
      period: '',
      compatibility: 92
    },
    personality: {
      personalityId: 'javier-milei',
      name: 'Javier Milei',
      role: 'Presidente de Argentina',
      category: 'economista',
      lifespan: '1970–',
      description: 'Estadista y economista argentino, Milei defiende el anarcocapitalismo y el liberalismo radical, proponiendo recortar drásticamente el Estado, dolarizar la economía y combatir la inflación, y llegó a la presidencia de Argentina.',
      imagePath: '/personalities/portraits/javier-milei.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representación',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 65,
        rightPercent: 35,
        dominantPole: 'Democracia',
        intensity: 'Inclinado'
      },
      {
        axisId: 'economia',
        label: 'Economía',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 9,
        rightPercent: 91,
        dominantPole: 'Privado',
        intensity: 'Muy fuerte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 31,
        rightPercent: 69,
        dominantPole: 'Tradicionalista',
        intensity: 'Inclinado'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarcossindicalismo',
      name: 'Anarcosindicalismo',
      category: 'Anarquista',
      description: 'Corriente que ve en los sindicatos revolucionarios la base para derrocar el capitalismo mediante la acción directa y la huelga general, y organiza la producción por los propios trabajadores en una sociedad libre y sin Estado.',
      longDescription: 'Corriente que ve en los sindicatos revolucionarios la base para derrocar el capitalismo mediante la acción directa y la huelga general, y organiza la producción por los propios trabajadores en una sociedad libre y sin Estado.',
      phrase: 'Quiero sindicatos revolucionarios que derroquen el capitalismo mediante la acción directa y la huelga general, con los trabajadores controlando la producción, sin Estado.',
      compatibility: 98
    },
    country: {
      countryId: 'aragao-e-catalunha-anarquistas-revolucao-espanhola',
      name: 'Aragón y Cataluña anarquistas',
      category: 'Anarquismo colectivista y autogestionado',
      description: 'Durante la Revolución española, regiones de Aragón y Cataluña vivieron un experimento anarquista de colectivización de tierras y fábricas, con autogestión obrera y organización social sin un Estado central.',
      flagPath: '/countries/flags/aragao-e-catalunha-anarquistas-revolucao-espanhola.png',
      historical: true,
      period: '1936–1939',
      compatibility: 98
    },
    personality: {
      personalityId: 'durruti',
      name: 'Buenaventura Durruti',
      role: 'Líder anarquista español',
      category: 'ativista',
      lifespan: '1896–1936',
      description: 'Revolucionario anarcosindicalista español, Durruti fue figura central de la Revolución española, al frente de milicias obreras y de la colectivización durante la guerra civil, y símbolo del anarquismo militante.',
      imagePath: '/personalities/portraits/durruti.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representación',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 78,
        rightPercent: 22,
        dominantPole: 'Democracia',
        intensity: 'Fuerte'
      },
      {
        axisId: 'economia',
        label: 'Economía',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 78,
        rightPercent: 22,
        dominantPole: 'Público',
        intensity: 'Fuerte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 86,
        rightPercent: 14,
        dominantPole: 'Progresista',
        intensity: 'Fuerte'
      }
    ]
  }
];

const de: ExampleResult[] = [
  {
    ideology: {
      ideologyId: 'socialismo-marxista',
      name: 'Marxistischer Sozialismus',
      category: 'Radikale Linke',
      description: 'Ursprüngliche Lehre von Marx: Geschichte als Klassenkampf analysieren und die Überwindung des Kapitalismus durch die proletarische Revolution vorhersagen, mit Abschaffung des Privateigentums an den Produktionsmitteln und scharfer Religionskritik.',
      longDescription: 'Ursprüngliche Lehre von Marx: Geschichte als Klassenkampf analysieren und die Überwindung des Kapitalismus durch die proletarische Revolution vorhersagen, mit Abschaffung des Privateigentums an den Produktionsmitteln und scharfer Religionskritik.',
      phrase: 'Ich will die proletarische Revolution, die das Privateigentum an den Produktionsmitteln abschafft und die Religion als Opium des Volkes überwindet.',
      compatibility: 98
    },
    country: {
      countryId: 'segunda-republica-espanhola',
      name: 'Zweite Spanische Republik',
      category: 'Säkulare parlamentarische Republik im Konflikt',
      description: 'Geprägt vom konservativen Biennium, dem Sieg der Volksfront und dem Spanischen Bürgerkrieg, verteidigte die Republik Laizismus und parlamentarische Demokratie mit sowjetischer Unterstützung und Internationalen Brigaden gegen den franquistischen Faschismus.',
      flagPath: '/countries/flags/segunda-republica-espanhola.png',
      historical: true,
      period: '1933–1939',
      compatibility: 89
    },
    personality: {
      personalityId: 'karl-marx',
      name: 'Karl Marx',
      role: 'Begründer des Marxismus',
      category: 'economista',
      lifespan: '1818–1883',
      description: 'Der deutsche Philosoph und Ökonom Marx schuf den historischen Materialismus und die Kritik des Kapitalismus, analysierte Klassenkampf und Ausbeutung der Arbeit und wurde zum größten Bezugspunkt von Sozialismus und Kommunismus.',
      imagePath: '/personalities/portraits/karl-marx.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Repräsentation',
        leftPole: 'Demokratie',
        rightPole: 'Autokratie',
        leftPercent: 50,
        rightPercent: 50,
        dominantPole: 'Demokratie',
        intensity: 'Ausgeglichen'
      },
      {
        axisId: 'economia',
        label: 'Wirtschaft',
        leftPole: 'Öffentlich',
        rightPole: 'Privat',
        leftPercent: 89,
        rightPercent: 11,
        dominantPole: 'Öffentlich',
        intensity: 'Sehr stark'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressiv',
        rightPole: 'Traditionalistisch',
        leftPercent: 72,
        rightPercent: 28,
        dominantPole: 'Progressiv',
        intensity: 'Stark'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'socialismo',
      name: 'Sozialismus',
      category: 'Linke',
      description: 'Breite Lehre, die gesellschaftliches oder kollektives Eigentum an den Produktionsmitteln und Wirtschaftsplanung fordert, um die kapitalistische Ausbeutung zu überwinden, und sowohl den revolutionären als auch den reformistischen Weg dorthin akzeptiert.',
      longDescription: 'Breite Lehre, die gesellschaftliches oder kollektives Eigentum an den Produktionsmitteln und Wirtschaftsplanung fordert, um die kapitalistische Ausbeutung zu überwinden, und sowohl den revolutionären als auch den reformistischen Weg dorthin akzeptiert.',
      phrase: 'Ich will eine Gesellschaft ohne Ausbeutung, mit kollektiven Produktionsmitteln und Wirtschaftsplanung statt kapitalistischem Markt.',
      compatibility: 98
    },
    country: {
      countryId: 'berlim',
      name: 'Berlin (Deutschland)',
      category: 'Progressiver metropolitaner Stadtstaat',
      description: 'Als Hauptstadt und Stadtstaat machte Berlin 2026 erstmals Die Linke zur stärksten Partei. Bekannt ist es für interventionistische Mietpolitik (Volksentscheid 2021 zur Enteignung großer Vermieter), Bohème-Kultur und vielfältige Zuwanderung.',
      flagPath: '/countries/flags/berlim.png',
      historical: false,
      period: '',
      compatibility: 94
    },
    personality: {
      personalityId: 'friedrich-engels',
      name: 'Friedrich Engels',
      role: 'Mitautor des Manifests',
      category: 'teorico',
      lifespan: '1820–1895',
      description: 'Deutscher revolutionärer Theoretiker: Engels verfasste mit Marx das Kommunistische Manifest, finanzierte Marx mit der Fabrik seiner Familie, führte die Unterdrückung der Frau und den Staat auf das Privateigentum zurück und studierte den Krieg als revolutionäre Kunst.',
      imagePath: '/personalities/portraits/friedrich-engels.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Repräsentation',
        leftPole: 'Demokratie',
        rightPole: 'Autokratie',
        leftPercent: 76,
        rightPercent: 24,
        dominantPole: 'Demokratie',
        intensity: 'Stark'
      },
      {
        axisId: 'economia',
        label: 'Wirtschaft',
        leftPole: 'Öffentlich',
        rightPole: 'Privat',
        leftPercent: 85,
        rightPercent: 15,
        dominantPole: 'Öffentlich',
        intensity: 'Stark'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressiv',
        rightPole: 'Traditionalistisch',
        leftPercent: 76,
        rightPercent: 24,
        dominantPole: 'Progressiv',
        intensity: 'Stark'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'ordoliberalismo',
      name: 'Ordoliberalismus',
      category: 'Mitte',
      description: 'Deutsche liberale Freiburger Schule (Eucken, Rüstow, Müller-Armack): freier Markt innerhalb fester, vom Staat garantierter Regeln, gegen Monopole und zentrale Planung, mit christlich-ethischer Grundlage und Sozialpolitik. Ursprung der sozialen Marktwirtschaft.',
      longDescription: 'Deutsche liberale Freiburger Schule (Eucken, Rüstow, Müller-Armack): freier Markt innerhalb fester, vom Staat garantierter Regeln, gegen Monopole und zentrale Planung, mit christlich-ethischer Grundlage und Sozialpolitik. Ursprung der sozialen Marktwirtschaft.',
      phrase: 'Ich will einen freien Markt, der durch feste staatliche Regeln diszipliniert wird, die Monopole verhindern und die soziale Marktwirtschaft tragen.',
      compatibility: 98
    },
    country: {
      countryId: 'madrid',
      name: 'Autonome Gemeinschaft Madrid (Spanien)',
      category: 'Liberal-konservative Region',
      description: 'Die Autonome Gemeinschaft um die spanische Hauptstadt wird seit 1995 von der Volkspartei regiert und wurde unter Isabel Díaz Ayuso zum Schaufenster für niedrige Steuern, wirtschaftliche Freiheit, Schulwahl und die Anziehung von Kapital und lateinamerikanischen Einwanderern.',
      flagPath: '/countries/flags/madrid.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'ludwig-erhard',
      name: 'Ludwig Erhard',
      role: 'Vater des Wirtschaftswunders',
      category: 'economista',
      lifespan: '1897–1977',
      description: 'Als Vater des deutschen Wirtschaftswunders setzte Erhard die ordoliberale soziale Marktwirtschaft um, die regulierten freien Wettbewerb, Geldwertstabilität und Sozialstaat verband, und regierte später als Bundeskanzler.',
      imagePath: '/personalities/portraits/ludwig-erhard.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Repräsentation',
        leftPole: 'Demokratie',
        rightPole: 'Autokratie',
        leftPercent: 80,
        rightPercent: 20,
        dominantPole: 'Demokratie',
        intensity: 'Stark'
      },
      {
        axisId: 'economia',
        label: 'Wirtschaft',
        leftPole: 'Öffentlich',
        rightPole: 'Privat',
        leftPercent: 32,
        rightPercent: 68,
        dominantPole: 'Privat',
        intensity: 'Tendenz'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressiv',
        rightPole: 'Traditionalistisch',
        leftPercent: 40,
        rightPercent: 60,
        dominantPole: 'Traditionalistisch',
        intensity: 'Tendenz'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'nacionalismo',
      name: 'Nationalismus',
      category: 'Rechte',
      description: 'Ideologie, die die Nation zum zentralen Wert macht, ihre Souveränität, Einheit und Identität verteidigt und die Interessen des Volkes und des Nationalstaats über äußere Einflüsse und Globalismus stellt.',
      longDescription: 'Ideologie, die die Nation zum zentralen Wert macht, ihre Souveränität, Einheit und Identität verteidigt und die Interessen des Volkes und des Nationalstaats über äußere Einflüsse und Globalismus stellt.',
      phrase: 'Ich will eine in die nationale Identität assimilierte Gesellschaft, mit strenger Ordnung und einer nach außen geschützten Wirtschaft im Namen der Souveränität des Volkes.',
      compatibility: 98
    },
    country: {
      countryId: 'republica-de-veneza',
      name: 'Republik Venedig',
      category: 'Oligarchisch-merkantile Republik',
      description: 'Venedig, eine mächtige mittelalterliche Handelsrepublik, wurde von einer Handelsoligarchie regiert, die den Mittelmeerhandel beherrschte, und vereinte jahrhundertelang stabile Institutionen, eine starke Flotte und immense Wirtschaftsmacht.',
      flagPath: '/countries/flags/republica-de-veneza.png',
      historical: true,
      period: '697–1797',
      compatibility: 96
    },
    personality: {
      personalityId: 'hegel',
      name: 'Georg Wilhelm Friedrich Hegel',
      role: 'Deutscher Idealist',
      category: 'filosofo',
      lifespan: '1770–1831',
      description: 'Der deutsche Philosoph Hegel verstand die Geschichte als dialektische Entfaltung der Freiheit und sah im vernünftigen Staat, über der bürgerlichen Gesellschaft und dem isolierten Individuum, die konkrete Verwirklichung der Sittlichkeit.',
      imagePath: '/personalities/portraits/hegel.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Repräsentation',
        leftPole: 'Demokratie',
        rightPole: 'Autokratie',
        leftPercent: 38,
        rightPercent: 62,
        dominantPole: 'Autokratie',
        intensity: 'Tendenz'
      },
      {
        axisId: 'economia',
        label: 'Wirtschaft',
        leftPole: 'Öffentlich',
        rightPole: 'Privat',
        leftPercent: 54,
        rightPercent: 46,
        dominantPole: 'Öffentlich',
        intensity: 'Ausgeglichen'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressiv',
        rightPole: 'Traditionalistisch',
        leftPercent: 29,
        rightPercent: 71,
        dominantPole: 'Traditionalistisch',
        intensity: 'Tendenz'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'neoliberalismo-autoritario',
      name: 'Autoritärer Neoliberalismus',
      category: 'Extreme Rechte',
      description: 'Regime, das unter einer Militärdiktatur radikale Freimarktpolitik einführt, mit Privatisierungen, Handelsöffnung und Ökonomen der Chicagoer Schule, und im Namen von Ordnung und Antikommunismus Gewerkschaften, Parteien und Gegner einschränkt.',
      longDescription: 'Regime, das unter einer Militärdiktatur radikale Freimarktpolitik einführt, mit Privatisierungen, Handelsöffnung und Ökonomen der Chicagoer Schule, und im Namen von Ordnung und Antikommunismus Gewerkschaften, Parteien und Gegner einschränkt.',
      phrase: 'Ich will offene Märkte, Privatisierungen und Haushaltsdisziplin unter einer starken Regierung, mit politischer Ordnung und Beschränkungen für die Opposition.',
      compatibility: 98
    },
    country: {
      countryId: 'chile-de-pinochet',
      name: 'Pinochets Chile',
      category: 'Neoliberale Militärdiktatur',
      description: 'Pinochets Chile, eine aus dem Putsch von 1973 hervorgegangene Militärdiktatur, vereinte schwere politische Repression mit der Pionierrolle bei der Einführung neoliberaler Freimarktreformen und prägte Wirtschaft und Erinnerung des Landes tief.',
      flagPath: '/countries/flags/chile-de-pinochet.png',
      historical: true,
      period: '1973–1990',
      compatibility: 98
    },
    personality: {
      personalityId: 'augusto-pinochet',
      name: 'Augusto Pinochet',
      role: 'Diktator Chiles',
      category: 'politico',
      lifespan: '1915–2006',
      description: 'Der chilenische General und Diktator Pinochet stürzte Allende und errichtete ein antikommunistisches Militärregime, das politische Repression, autoritären Konservatismus und neoliberale Reformen verband.',
      imagePath: '/personalities/portraits/augusto-pinochet.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Repräsentation',
        leftPole: 'Demokratie',
        rightPole: 'Autokratie',
        leftPercent: 14,
        rightPercent: 86,
        dominantPole: 'Autokratie',
        intensity: 'Stark'
      },
      {
        axisId: 'economia',
        label: 'Wirtschaft',
        leftPole: 'Öffentlich',
        rightPole: 'Privat',
        leftPercent: 12,
        rightPercent: 88,
        dominantPole: 'Privat',
        intensity: 'Sehr stark'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressiv',
        rightPole: 'Traditionalistisch',
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: 'Traditionalistisch',
        intensity: 'Sehr stark'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'corporativismo',
      name: 'Korporatismus',
      category: 'Dritte Position',
      description: 'Modell, das die Gesellschaft in Korporationen von Arbeitern und Arbeitgebern gliedert, die in den Staat eingebunden sind, und statt Konflikt oder freiem Wettbewerb Klassenharmonie und gelenkte wirtschaftliche Zusammenarbeit anstrebt.',
      longDescription: 'Modell, das die Gesellschaft in Korporationen von Arbeitern und Arbeitgebern gliedert, die in den Staat eingebunden sind, und statt Konflikt oder freiem Wettbewerb Klassenharmonie und gelenkte wirtschaftliche Zusammenarbeit anstrebt.',
      phrase: 'Ich will eine Gesellschaft, die in Korporationen von Arbeitgebern und Arbeitern gegliedert und in den Staat eingebunden ist, in gelenkter Harmonie zwischen den Klassen.',
      compatibility: 98
    },
    country: {
      countryId: 'imperio-alemao',
      name: 'Deutsches Kaiserreich',
      category: 'Konstitutionell-militaristische Monarchie',
      description: 'Der deutsche Kaiserstaat von 1871 bis 1918 vereinte preußisch geführten Föderalismus, beschränkte konstitutionelle Monarchie, Männerwahlrecht zum Reichstag, starke Autorität von Kaiser und Kanzler, rasche Industrialisierung, Militarismus und die Außenpolitik einer aufstrebenden Macht.',
      flagPath: '/countries/flags/imperio-alemao.png',
      historical: true,
      period: '1871–1918',
      compatibility: 96
    },
    personality: {
      personalityId: 'bismarck',
      name: 'Otto von Bismarck',
      role: 'Reichsgründer',
      category: 'politico',
      lifespan: '1815–1898',
      description: 'Bismarck, der Einiger Deutschlands, schuf den ersten modernen Wohlfahrtsstaat, nutzte konservative Sozialreformen, um den Sozialismus einzudämmen und die Ordnung zu stärken, und steuerte jahrzehntelang die europäische Diplomatie.',
      imagePath: '/personalities/portraits/bismarck.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Repräsentation',
        leftPole: 'Demokratie',
        rightPole: 'Autokratie',
        leftPercent: 24,
        rightPercent: 76,
        dominantPole: 'Autokratie',
        intensity: 'Stark'
      },
      {
        axisId: 'economia',
        label: 'Wirtschaft',
        leftPole: 'Öffentlich',
        rightPole: 'Privat',
        leftPercent: 55,
        rightPercent: 45,
        dominantPole: 'Öffentlich',
        intensity: 'Ausgeglichen'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressiv',
        rightPole: 'Traditionalistisch',
        leftPercent: 39,
        rightPercent: 61,
        dominantPole: 'Traditionalistisch',
        intensity: 'Tendenz'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'libertarianismo-hoppeano',
      name: 'Hoppeanischer Libertarismus',
      category: 'Libertär',
      description: 'Mit Hans-Hermann Hoppe verbundene Strömung, die Anarchokapitalismus, absolutes Privateigentum und Demokratiekritik vereint und gesellschaftliche Ordnungen auf Grundlage von Vertrag, freiwilligem Zusammenschluss und privater Autorität verteidigt.',
      longDescription: 'Mit Hans-Hermann Hoppe verbundene Strömung, die Anarchokapitalismus, absolutes Privateigentum und Demokratiekritik vereint und gesellschaftliche Ordnungen auf Grundlage von Vertrag, freiwilligem Zusammenschluss und privater Autorität verteidigt.',
      phrase: 'Ich will eine Ordnung absoluten Privateigentums, geregelt durch Verträge und durch Gemeinschaften, die ihre eigenen Regeln setzen, ohne Demokratie und ohne Staat.',
      compatibility: 98
    },
    country: {
      countryId: 'liechtenstein',
      name: 'Liechtenstein',
      category: 'Liberale Rentier-Monarchie',
      description: 'Liechtenstein, ein winziges europäisches Fürstentum, ist eine wohlhabende konstitutionelle Monarchie mit starker lokaler Autonomie, einer liberalen Wirtschaft auf Basis von Finanzwesen und Industrie und einem der höchsten Pro-Kopf-Einkommen der Welt.',
      flagPath: '/countries/flags/liechtenstein.png',
      historical: false,
      period: '',
      compatibility: 90
    },
    personality: {
      personalityId: 'hoppe',
      name: 'Hans-Hermann Hoppe',
      role: 'Anarchokapitalist',
      category: 'economista',
      lifespan: '1949–',
      description: 'Der deutsche Ökonom Hoppe radikalisierte den Anarchokapitalismus, verteidigte absolutes Privateigentum und kritisierte die Demokratie als ein System, das die Freiheit aushöhlt, und schlug Gesellschaftsordnungen auf Grundlage freiwilliger Verträge vor.',
      imagePath: '/personalities/portraits/hoppe.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Repräsentation',
        leftPole: 'Demokratie',
        rightPole: 'Autokratie',
        leftPercent: 42,
        rightPercent: 58,
        dominantPole: 'Autokratie',
        intensity: 'Tendenz'
      },
      {
        axisId: 'economia',
        label: 'Wirtschaft',
        leftPole: 'Öffentlich',
        rightPole: 'Privat',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Privat',
        intensity: 'Sehr stark'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressiv',
        rightPole: 'Traditionalistisch',
        leftPercent: 28,
        rightPercent: 72,
        dominantPole: 'Traditionalistisch',
        intensity: 'Stark'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarquismo-egoista',
      name: 'Egoistischer Anarchismus',
      category: 'Anarchistisch',
      description: 'Von Max Stirner in Der Einzige und sein Eigentum (1844) begründete Strömung, die Staat, Moral, Religion und Rechte als Spuk verwirft und freiwillige Vereine von Egoisten vorschlägt, die sich nur so lange zusammenschließen, wie es ihnen nützt.',
      longDescription: 'Von Max Stirner in Der Einzige und sein Eigentum (1844) begründete Strömung, die Staat, Moral, Religion und Rechte als Spuk verwirft und freiwillige Vereine von Egoisten vorschlägt, die sich nur so lange zusammenschließen, wie es ihnen nützt.',
      phrase: 'Ich will den Einzigen, frei von Gott, Moral und Staat, verbündet mit Egoisten nur so lange, wie es sich lohnt, und im Besitz nur dessen, was seine Macht hält.',
      compatibility: 98
    },
    country: {
      countryId: 'eua-new-hampshire',
      name: 'New Hampshire (Vereinigte Staaten)',
      category: 'Libertär-fiskalische Region',
      description: 'New Hampshire, ein kleiner Bundesstaat im Nordosten der Vereinigten Staaten, ist bekannt für seine starke libertäre Kultur, niedrige Steuern, das Fehlen einer staatlichen Einkommensteuer und ein Motto, das die Freiheit über alles stellt.',
      flagPath: '/countries/flags/eua-new-hampshire.png',
      historical: false,
      period: '',
      compatibility: 92
    },
    personality: {
      personalityId: 'max-stirner',
      name: 'Max Stirner',
      role: 'Egoistischer Anarchist',
      category: 'filosofo',
      lifespan: '1806–1856',
      description: 'Der deutsche Philosoph Stirner ist der große Bezugspunkt des egoistischen Anarchismus, verwirft Staat, Moral und Institutionen als unterdrückende Abstraktionen und stellt das souveräne Individuum und seine Interessen in den Mittelpunkt von allem.',
      imagePath: '/personalities/portraits/max-stirner.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Repräsentation',
        leftPole: 'Demokratie',
        rightPole: 'Autokratie',
        leftPercent: 51,
        rightPercent: 49,
        dominantPole: 'Demokratie',
        intensity: 'Ausgeglichen'
      },
      {
        axisId: 'economia',
        label: 'Wirtschaft',
        leftPole: 'Öffentlich',
        rightPole: 'Privat',
        leftPercent: 32,
        rightPercent: 68,
        dominantPole: 'Privat',
        intensity: 'Tendenz'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressiv',
        rightPole: 'Traditionalistisch',
        leftPercent: 75,
        rightPercent: 25,
        dominantPole: 'Progressiv',
        intensity: 'Stark'
      }
    ]
  }
];

const it: ExampleResult[] = [
  {
    ideology: {
      ideologyId: 'comunismo',
      name: 'Comunismo',
      category: 'Sinistra radicale',
      description: 'Fase finale teorizzata da Marx ed Engels: una società senza classi né Stato e senza proprietà privata dei mezzi di produzione, con produzione collettiva e distribuzione secondo il bisogno, che supera il capitalismo e la fase socialista di transizione.',
      longDescription: 'Fase finale teorizzata da Marx ed Engels: una società senza classi né Stato e senza proprietà privata dei mezzi di produzione, con produzione collettiva e distribuzione secondo il bisogno, che supera il capitalismo e la fase socialista di transizione.',
      phrase: 'Voglio una società senza classi né Stato, senza proprietà privata, in cui ciascuno produce e riceve secondo il proprio bisogno.',
      compatibility: 98
    },
    country: {
      countryId: 'cuba-de-fidel-castro',
      name: 'Cuba di Fidel Castro',
      category: 'Repubblica socialista a partito unico',
      description: 'Governata da Fidel Castro dal 1959 al 2008, Cuba divenne uno Stato socialista a partito unico, con un\'economia nazionalizzata, sanità e istruzione universali, un\'alleanza sovietica, repressione dei dissidenti, esilio di massa e scontro con gli Stati Uniti, dall\'embargo alla crisi dei missili.',
      flagPath: '/countries/flags/cuba-de-fidel-castro.png',
      historical: true,
      period: '1959–2008',
      compatibility: 94
    },
    personality: {
      personalityId: 'gramsci',
      name: 'Antonio Gramsci',
      role: 'Teorico dell\'egemonia',
      category: 'teorico',
      lifespan: '1891–1937',
      description: 'Teorico marxista italiano, Gramsci sviluppò il concetto di egemonia culturale, mostrando come le classi dominanti governino attraverso il consenso, e sostenne la lotta culturale come via per la trasformazione sociale.',
      imagePath: '/personalities/portraits/gramsci.png',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 40,
        rightPercent: 60,
        dominantPole: 'Autocrazia',
        intensity: 'Tendente'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 95,
        rightPercent: 5,
        dominantPole: 'Pubblico',
        intensity: 'Molto forte'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 70,
        rightPercent: 30,
        dominantPole: 'Progressista',
        intensity: 'Tendente'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'eurocomunismo',
      name: 'Eurocomunismo',
      category: 'Sinistra',
      description: 'Corrente comunista dell\'Europa occidentale degli anni Settanta che cercava una via nazionale al socialismo attraverso elezioni, pluralismo di partiti e libertà civili, indipendente da Mosca, con un\'economia mista sotto pianificazione democratica.',
      longDescription: 'Corrente comunista dell\'Europa occidentale degli anni Settanta che cercava una via nazionale al socialismo attraverso elezioni, pluralismo di partiti e libertà civili, indipendente da Mosca, con un\'economia mista sotto pianificazione democratica.',
      phrase: 'Voglio costruire il socialismo con elezioni e pluralismo, libertà civili, autonomia nazionale e pianificazione economica democratica.',
      compatibility: 98
    },
    country: {
      countryId: 'cidade-do-mexico',
      name: 'Città del Messico (Messico)',
      category: 'Regione progressista e sociale',
      description: 'Capitale ed entità federale del Messico, governata dalla sinistra dal 1997 e oggi da Clara Brugada di Morena. Pioniera nella legalizzazione dell\'aborto (2007) e del matrimonio egualitario (2009), con programmi sociali e grande peso urbano, statale e culturale.',
      flagPath: '/countries/flags/cidade-do-mexico.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'enrico-berlinguer',
      name: 'Enrico Berlinguer',
      role: 'Padre dell\'eurocomunismo',
      category: 'politico',
      lifespan: '1922–1984',
      description: 'Alla guida del Partito Comunista Italiano, Berlinguer sostenne una via democratica e pluralista al socialismo, prese le distanze dal modello sovietico e propose il Compromesso storico con la Democrazia Cristiana.',
      imagePath: '/personalities/portraits/enrico-berlinguer.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 88,
        rightPercent: 12,
        dominantPole: 'Democrazia',
        intensity: 'Molto forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 75,
        rightPercent: 25,
        dominantPole: 'Pubblico',
        intensity: 'Forte'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 61,
        rightPercent: 39,
        dominantPole: 'Progressista',
        intensity: 'Tendente'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'democracia-crista',
      name: 'Democrazia cristiana',
      category: 'Centro',
      description: 'Corrente centrista che applica i valori cristiani alla politica democratica, difendendo economia sociale di mercato, famiglia, solidarietà e bene comune come fondamento di istituzioni libere e pluraliste.',
      longDescription: 'Corrente centrista che applica i valori cristiani alla politica democratica, difendendo economia sociale di mercato, famiglia, solidarietà e bene comune come fondamento di istituzioni libere e pluraliste.',
      phrase: 'Voglio una democrazia pluralista guidata dai valori cristiani, con un\'economia sociale di mercato che sostiene la famiglia e il bene comune.',
      compatibility: 98
    },
    country: {
      countryId: 'timor-leste',
      name: 'Timor Est',
      category: 'Giovane democrazia semipresidenziale',
      description: 'Giovane democrazia semipresidenziale, Timor Est ha ottenuto l\'indipendenza dall\'Indonesia nel 2002 dopo 24 anni di occupazione, è a maggioranza cattolica, usa il dollaro USA, dipende dal suo fondo sovrano petrolifero ed è entrato nell\'ASEAN nel 2025.',
      flagPath: '/countries/flags/timor-leste.png',
      historical: false,
      period: '',
      compatibility: 93
    },
    personality: {
      personalityId: 'aldo-moro',
      name: 'Aldo Moro',
      role: 'Presidente del Consiglio',
      category: 'politico',
      lifespan: '1916–1978',
      description: 'Leader della Democrazia Cristiana e presidente del Consiglio, orchestrò l\'apertura a sinistra e il Compromesso storico con il Partito Comunista, poi rapito e ucciso dalle Brigate Rosse.',
      imagePath: '/personalities/portraits/aldo-moro.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 88,
        rightPercent: 12,
        dominantPole: 'Democrazia',
        intensity: 'Molto forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 79,
        rightPercent: 21,
        dominantPole: 'Pubblico',
        intensity: 'Forte'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 26,
        rightPercent: 74,
        dominantPole: 'Tradizionalista',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'liberalismo-conservador',
      name: 'Liberalismo conservatore',
      category: 'Destra',
      description: 'Sintesi che unisce libero mercato e libertà economiche all\'apprezzamento di tradizione, ordine e istituzioni, difendendo un cambiamento prudente e la stabilità sociale entro la cornice della democrazia liberale.',
      longDescription: 'Sintesi che unisce libero mercato e libertà economiche all\'apprezzamento di tradizione, ordine e istituzioni, difendendo un cambiamento prudente e la stabilità sociale entro la cornice della democrazia liberale.',
      phrase: 'Voglio una società che unisca il libero mercato a tradizione e istituzioni, cambiando con prudenza entro la cornice della democrazia liberale.',
      compatibility: 98
    },
    country: {
      countryId: 'goias',
      name: 'Goiás (Brasile)',
      category: 'Regione conservatrice agroesportatrice',
      description: 'Stato del Centro-Ovest, il Goiás ha un\'economia di agribusiness, miniere e agroindustria, un elettorato conservatore ed evangelico, la più grande rete di scuole a gestione militare del paese e l\'influenza di Brasília nei suoi dintorni.',
      flagPath: '/countries/flags/goias.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'silvio-berlusconi',
      name: 'Silvio Berlusconi',
      role: 'Premier italiano e magnate',
      category: 'politico',
      lifespan: '1936–2023',
      description: 'Magnate dei media e quattro volte presidente del Consiglio, fondò Forza Italia, inaugurando un\'epoca di populismo mediatico di centrodestra che combinava liberalismo economico e politica sociale conservatrice.',
      imagePath: '/personalities/portraits/silvio-berlusconi.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 68,
        rightPercent: 32,
        dominantPole: 'Democrazia',
        intensity: 'Tendente'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: 'Privato',
        intensity: 'Molto forte'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 23,
        rightPercent: 77,
        dominantPole: 'Tradizionalista',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'arqueofuturismo',
      name: 'Archeofuturismo',
      category: 'Estrema destra',
      description: 'Dottrina coniata da Guillaume Faye che fonde valori arcaici, gerarchici e tradizionalisti — identità etnica, spiritualità ed ethos guerriero — con l\'accoglimento senza riserve della tecnologia avanzata, sostenendo che un imminente collasso di civiltà costringerà l\'umanità a combinare ordine sociale tribale e scienza ipermoderna.',
      longDescription: 'Dottrina coniata da Guillaume Faye che fonde valori arcaici, gerarchici e tradizionalisti — identità etnica, spiritualità ed ethos guerriero — con l\'accoglimento senza riserve della tecnologia avanzata, sostenendo che un imminente collasso di civiltà costringerà l\'umanità a combinare ordine sociale tribale e scienza ipermoderna.',
      phrase: 'Voglio un ordine tribale e gerarchico rinato dal collasso, che fonda tradizioni arcaiche con scienza ipermoderna e tecnologia senza restrizioni.',
      compatibility: 98
    },
    country: {
      countryId: 'imperio-napoleonico',
      name: 'Impero napoleonico',
      category: 'Monarchia autoritaria e militarista',
      description: 'Sotto Napoleone Bonaparte, il Primo Impero francese concentrò il potere assoluto nell\'imperatore, impose il Codice civile e un\'amministrazione centralizzata nell\'Europa conquistata e sostenne la propria espansione territoriale con guerre continue e un esercito di leva di massa.',
      flagPath: '/countries/flags/imperio-napoleonico.png',
      historical: true,
      period: '1804–1815',
      compatibility: 94
    },
    personality: {
      personalityId: 'marinetti',
      name: 'Filippo Tommaso Marinetti',
      role: 'Fondatore del Futurismo',
      category: 'teorico',
      lifespan: '1876–1944',
      description: 'Poeta italiano, Marinetti fondò il futurismo, esaltando velocità, macchina, guerra e la rottura con il passato, e si avvicinò al fascismo, unendo avanguardia artistica e nazionalismo rivoluzionario.',
      imagePath: '/personalities/portraits/marinetti.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 21,
        rightPercent: 79,
        dominantPole: 'Autocrazia',
        intensity: 'Forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 49,
        rightPercent: 51,
        dominantPole: 'Privato',
        intensity: 'Equilibrato'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 25,
        rightPercent: 75,
        dominantPole: 'Tradizionalista',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'fascismo',
      name: 'Fascismo',
      category: 'Terza posizione',
      description: 'Dottrina ultranazionalista di rinascita nazionale che rifiuta liberalismo e marxismo, esalta lo Stato totalitario e la guida di un unico capo, vede azione e violenza come mezzi di rigenerazione e tratta la nazione come una religione laica, con varianti oltre il regime italiano che le diede il nome.',
      longDescription: 'Dottrina ultranazionalista di rinascita nazionale che rifiuta liberalismo e marxismo, esalta lo Stato totalitario e la guida di un unico capo, vede azione e violenza come mezzi di rigenerazione e tratta la nazione come una religione laica, con varianti oltre il regime italiano che le diede il nome.',
      phrase: 'Voglio una nazione esaltata sotto uno Stato forte e un unico capo, con militarismo, mobilitazione di massa e corporazioni al servizio della patria.',
      compatibility: 98
    },
    country: {
      countryId: 'republica-social-italiana',
      name: 'Repubblica Sociale Italiana',
      category: 'Dittatura fascista collaborazionista',
      description: 'Stato fantoccio nazista nell\'Italia settentrionale, creato da Mussolini dopo l\'armistizio del 1943 e sotto occupazione tedesca. Regime fascista repubblicano che prometteva la «socializzazione» dell\'economia e combatté una guerra civile contro i partigiani fino al 1945.',
      flagPath: '/countries/flags/republica-social-italiana.png',
      historical: true,
      period: '1943–1945',
      compatibility: 98
    },
    personality: {
      personalityId: 'mussolini',
      name: 'Benito Mussolini',
      role: 'Fondatore del fascismo',
      category: 'politico',
      lifespan: '1883–1945',
      description: 'Creatore del fascismo, Mussolini governò l\'Italia con una dittatura totalitaria fondata sul culto del capo e sullo Stato corporativo. Ateo e anticlericale in gioventù, fece della Chiesa un alleato politico con i Patti Lateranensi del 1929, più per convenienza che per fede.',
      imagePath: '/personalities/portraits/mussolini.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: 'Autocrazia',
        intensity: 'Molto forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 66,
        rightPercent: 34,
        dominantPole: 'Pubblico',
        intensity: 'Tendente'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 23,
        rightPercent: 77,
        dominantPole: 'Tradizionalista',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'conservadorismo-libertario',
      name: 'Conservatorismo libertario',
      category: 'Libertario',
      description: 'Sintesi che unisce libero mercato e Stato minimo alla difesa di tradizione, famiglia e ordine, valorizzando libertà individuale e responsabilità personale insieme alla preservazione di costumi e istituzioni.',
      longDescription: 'Sintesi che unisce libero mercato e Stato minimo alla difesa di tradizione, famiglia e ordine, valorizzando libertà individuale e responsabilità personale insieme alla preservazione di costumi e istituzioni.',
      phrase: 'Voglio libertà economica e uno Stato minimo insieme alla tradizione, alla famiglia e ai costumi che sostengono l\'ordine sociale.',
      compatibility: 98
    },
    country: {
      countryId: 'suica-zug',
      name: 'Zugo (Svizzera)',
      category: 'Regione cripto-fiscale',
      description: 'Il più piccolo cantone svizzero e una delle giurisdizioni con meno tasse al mondo, Zugo attira holding e fondazioni con una bassa tassazione, ospita la Crypto Valley attorno a Ethereum e accetta pagamenti di imposte in bitcoin, sotto la democrazia diretta cantonale.',
      flagPath: '/countries/flags/suica-zug.png',
      historical: false,
      period: '',
      compatibility: 92
    },
    personality: {
      personalityId: 'javier-milei',
      name: 'Javier Milei',
      role: 'Presidente dell\'Argentina',
      category: 'economista',
      lifespan: '1970–',
      description: 'Statista ed economista argentino, Milei sostiene l\'anarcocapitalismo e il liberalismo radicale, proponendo di tagliare drasticamente lo Stato, dollarizzare l\'economia e combattere l\'inflazione, fino ad arrivare alla presidenza dell\'Argentina.',
      imagePath: '/personalities/portraits/javier-milei.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 65,
        rightPercent: 35,
        dominantPole: 'Democrazia',
        intensity: 'Tendente'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 9,
        rightPercent: 91,
        dominantPole: 'Privato',
        intensity: 'Molto forte'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 31,
        rightPercent: 69,
        dominantPole: 'Tradizionalista',
        intensity: 'Tendente'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarquismo',
      name: 'Anarchismo',
      category: 'Anarchico',
      description: 'Filosofia che rifiuta lo Stato e ogni autorità coercitiva, difendendo la libera organizzazione della società tramite associazioni volontarie, cooperazione e autogestione, con libertà e uguaglianza come valori centrali.',
      longDescription: 'Filosofia che rifiuta lo Stato e ogni autorità coercitiva, difendendo la libera organizzazione della società tramite associazioni volontarie, cooperazione e autogestione, con libertà e uguaglianza come valori centrali.',
      phrase: 'Voglio una società senza Stato, organizzata da associazioni volontarie e mutuo soccorso, dove libertà e uguaglianza sostituiscono ogni autorità coercitiva.',
      compatibility: 98
    },
    country: {
      countryId: 'aragao-e-catalunha-anarquistas-revolucao-espanhola',
      name: 'Aragona e Catalogna anarchiche',
      category: 'Anarchismo collettivista e autogestito',
      description: 'Durante la Rivoluzione spagnola, regioni dell\'Aragona e della Catalogna vissero un esperimento anarchico di collettivizzazione di terre e fabbriche, con autogestione operaia e organizzazione sociale senza uno Stato centrale.',
      flagPath: '/countries/flags/aragao-e-catalunha-anarquistas-revolucao-espanhola.png',
      historical: true,
      period: '1936–1939',
      compatibility: 97
    },
    personality: {
      personalityId: 'errico-malatesta',
      name: 'Errico Malatesta',
      role: 'Teorico anarchico',
      category: 'ativista',
      lifespan: '1853–1932',
      description: 'Anarchico comunista italiano, Malatesta trascorse decenni in clandestinità e in esilio organizzando insurrezioni e giornali operai, sostenendo l\'abolizione dello Stato e della proprietà privata attraverso l\'azione diretta e rifiutando sia il parlamentarismo sia la dittatura bolscevica.',
      imagePath: '/personalities/portraits/errico-malatesta.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 81,
        rightPercent: 19,
        dominantPole: 'Democrazia',
        intensity: 'Forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 80,
        rightPercent: 20,
        dominantPole: 'Pubblico',
        intensity: 'Forte'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 84,
        rightPercent: 16,
        dominantPole: 'Progressista',
        intensity: 'Forte'
      }
    ]
  }
];

const ru: ExampleResult[] = [
  {
    ideology: {
      ideologyId: 'marxismo-leninismo',
      name: 'Марксизм-ленинизм',
      category: 'Радикальные левые',
      description: 'Революционное направление марксизма, выступающее за захват власти партией-авангардом и диктатуру пролетариата, с плановой экономикой и коллективизацией; основа коммунистических режимов XX века.',
      longDescription: 'Революционное направление марксизма, выступающее за захват власти партией-авангардом и диктатуру пролетариата, с плановой экономикой и коллективизацией; основа коммунистических режимов XX века.',
      phrase: 'Я хочу общество, которым правит партия-авангард, с диктатурой пролетариата и плановой, коллективизированной экономикой.',
      compatibility: 98
    },
    country: {
      countryId: 'uniao-sovietica-urss',
      name: 'Советский Союз (СССР)',
      category: 'Однопартийный плановый социализм',
      description: 'Первое в мире социалистическое государство, СССР был однопартийной федерацией с плановой экономикой и централизованной властью, ставшей мировой сверхдержавой и полюсом коммунизма во время холодной войны.',
      flagPath: '/countries/flags/uniao-sovietica-urss.png',
      historical: true,
      period: '1922–1991',
      compatibility: 96
    },
    personality: {
      personalityId: 'lenin',
      name: 'Владимир Ленин',
      role: 'Лидер Русской революции',
      category: 'politico',
      lifespan: '1870–1924',
      description: 'Вождь Русской революции 1917 года и основатель Советского Союза, Ленин теоретически обосновал партию-авангард, диктатуру пролетариата и империализм как высшую стадию капитализма, определив коммунизм XX века.',
      imagePath: '/personalities/portraits/lenin.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 22,
        rightPercent: 78,
        dominantPole: 'Автократия',
        intensity: 'Сильно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 89,
        rightPercent: 11,
        dominantPole: 'Государство',
        intensity: 'Очень сильно'
      },
      {
        axisId: 'moral',
        label: 'Мораль',
        leftPole: 'Прогрессизм',
        rightPole: 'Традиционализм',
        leftPercent: 54,
        rightPercent: 46,
        dominantPole: 'Прогрессизм',
        intensity: 'Сбалансированно'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'social-democracia',
      name: 'Социал-демократия',
      category: 'Левые',
      description: 'Течение, стремящееся примирить капитализм и социальную справедливость через демократию, отстаивая регулируемые рынки, сильное государство всеобщего благосостояния, трудовые права и перераспределение для сокращения социальных неравенств.',
      longDescription: 'Течение, стремящееся примирить капитализм и социальную справедливость через демократию, отстаивая регулируемые рынки, сильное государство всеобщего благосостояния, трудовые права и перераспределение для сокращения социальных неравенств.',
      phrase: 'Я хочу общество регулируемых рынков и сильного государства всеобщего благосостояния, с трудовыми правами и перераспределением демократическими средствами.',
      compatibility: 98
    },
    country: {
      countryId: 'bolivia',
      name: 'Боливия',
      category: 'Многонационально-народная республика',
      description: 'Андская президентская республика, Боливия отмечена руководством коренных народов, защитой природных ресурсов и проектом многонационального государства, соединяющим экономический национализм и широкое народное участие.',
      flagPath: '/countries/flags/bolivia.gif',
      historical: false,
      period: '',
      compatibility: 94
    },
    personality: {
      personalityId: 'mikhail-gorbachev',
      name: 'Михаил Горбачев',
      role: 'Последний лидер СССР',
      category: 'politico',
      lifespan: '1931–2022',
      description: 'Последний лидер Советского Союза, Горбачев начал перестройку и гласность, либерализовал экономику и прессу, сократил ядерный арсенал вместе с Западом и допустил падение Берлинской стены, ускорив крах коммунистического блока.',
      imagePath: '/personalities/portraits/mikhail-gorbachev.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 71,
        rightPercent: 29,
        dominantPole: 'Демократия',
        intensity: 'Умеренно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 70,
        rightPercent: 30,
        dominantPole: 'Государство',
        intensity: 'Умеренно'
      },
      {
        axisId: 'moral',
        label: 'Мораль',
        leftPole: 'Прогрессизм',
        rightPole: 'Традиционализм',
        leftPercent: 42,
        rightPercent: 58,
        dominantPole: 'Традиционализм',
        intensity: 'Умеренно'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'terceira-via',
      name: 'Третий путь',
      category: 'Центр',
      description: 'Обновление левоцентризма 1990-х годов при Блэре, Клинтоне и Гидденсе, принимающее глобализированные рынки и бюджетную дисциплину, заменяющее пособия активацией занятости, жесткое к преступности и поддерживающее либеральные интервенции.',
      longDescription: 'Обновление левоцентризма 1990-х годов при Блэре, Клинтоне и Гидденсе, принимающее глобализированные рынки и бюджетную дисциплину, заменяющее пособия активацией занятости, жесткое к преступности и поддерживающее либеральные интервенции.',
      phrase: 'Я хочу глобализированный рынок с государством, инвестирующим в образование, меняющим пособия на работу и жестким к преступности и ее причинам.',
      compatibility: 98
    },
    country: {
      countryId: 'madrid',
      name: 'Мадридское сообщество (Испания)',
      category: 'Либерально-консервативный регион',
      description: 'Автономное сообщество вокруг испанской столицы, Мадрид с 1995 года управляется Народной партией и при Изабель Диас Аюсо стал витриной низких налогов, экономической свободы, выбора школы и привлечения капитала и латиноамериканских иммигрантов.',
      flagPath: '/countries/flags/madrid.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'boris-yeltsin',
      name: 'Борис Ельцин',
      role: 'Первый президент России',
      category: 'politico',
      lifespan: '1931–2007',
      description: 'Первый президент постсоветской России, порвал с Коммунистической партией, возглавил сопротивление путчу 1991 года и распустил СССР. Провёл шоковую терапию, обстрелял парламент в 1993 году и начал первую чеченскую войну.',
      imagePath: '/personalities/portraits/boris-yeltsin.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 64,
        rightPercent: 36,
        dominantPole: 'Демократия',
        intensity: 'Умеренно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 34,
        rightPercent: 66,
        dominantPole: 'Частное',
        intensity: 'Умеренно'
      },
      {
        axisId: 'moral',
        label: 'Мораль',
        leftPole: 'Прогрессизм',
        rightPole: 'Традиционализм',
        leftPercent: 31,
        rightPercent: 69,
        dominantPole: 'Традиционализм',
        intensity: 'Умеренно'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'monarquismo-iluminista',
      name: 'Просвещенная монархия',
      category: 'Правые',
      description: 'Просвещенный абсолютизм: суверенный монарх, правящий разумом, «все для народа, ничего посредством народа», с бюрократией экспертов, образованием и реформами против Церкви и дворянства, от Фридриха II до Иосифа II.',
      longDescription: 'Просвещенный абсолютизм: суверенный монарх, правящий разумом, «все для народа, ничего посредством народа», с бюрократией экспертов, образованием и реформами против Церкви и дворянства, от Фридриха II до Иосифа II.',
      phrase: 'Я хочу просвещенного монарха, первого слугу государства, реформирующего разумом, с мудрецами и терпимостью: все для народа, ничего посредством народа.',
      compatibility: 98
    },
    country: {
      countryId: 'ruanda',
      name: 'Руанда',
      category: 'Авторитарное государство развития',
      description: 'Авторитарное государство развития под Полом Кагаме с 2000 года, Руанда восстановилась после геноцида 1994 года, запрещает этнический дискурс, ограничивает оппозицию, растет с упором на технологии и, по данным ООН, поддерживает M23 в Конго.',
      flagPath: '/countries/flags/ruanda.png',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'pedro-o-grande',
      name: 'Петр Великий',
      role: 'Царь России',
      category: 'politico',
      lifespan: '1672–1725',
      description: 'Царь России с 1682 по 1725 год, Петр I принудительно модернизировал Российскую империю, европеизировал дворянство, создал флот и подчинил Православную церковь государству.',
      imagePath: '/personalities/portraits/pedro-o-grande.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 4,
        rightPercent: 96,
        dominantPole: 'Автократия',
        intensity: 'Очень сильно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 55,
        rightPercent: 45,
        dominantPole: 'Государство',
        intensity: 'Сбалансированно'
      },
      {
        axisId: 'moral',
        label: 'Мораль',
        leftPole: 'Прогрессизм',
        rightPole: 'Традиционализм',
        leftPercent: 48,
        rightPercent: 52,
        dominantPole: 'Традиционализм',
        intensity: 'Сбалансированно'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'teocratismo-cristao',
      name: 'Христианский теократизм',
      category: 'Крайне правые',
      description: 'Христианская теократическая доктрина, подчиняющая политическую власть религиозной, считающая, что божественный закон и Церковь должны управлять государством и нравами, от средневекового и папского ультрамонтанства до современных проектов реконструкционизма.',
      longDescription: 'Христианская теократическая доктрина, подчиняющая политическую власть религиозной, считающая, что божественный закон и Церковь должны управлять государством и нравами, от средневекового и папского ультрамонтанства до современных проектов реконструкционизма.',
      phrase: 'Я хочу общество, которым правит божественный закон, с Церковью выше государства и нравами, подчиненными религиозной власти.',
      compatibility: 98
    },
    country: {
      countryId: 'imperio-etiope',
      name: 'Эфиопская империя',
      category: 'Православная феодальная имперская монархия',
      description: 'Монархия Соломоновой династии, одной из старейших в мире, Эфиопская империя сопротивлялась европейской колонизации при Адуа в 1896 году, имела государственную православную церковь, феодальную систему и модернизацию при Хайле Селассие вплоть до переворота Дерга в 1974 году.',
      flagPath: '/countries/flags/imperio-etiope.png',
      historical: true,
      period: 'ок. 1270–1974',
      compatibility: 97
    },
    personality: {
      personalityId: 'nicolau-ii',
      name: 'Николай II',
      role: 'Последний царь России',
      category: 'politico',
      lifespan: '1868–1918',
      description: 'Последний царь России, Николай II правил как самодержец, неохотно уступавший власть, привел страну к поражению в Первой мировой войне на фоне экономического и социального кризиса и был низложен и казнен большевиками в 1918 году после Русской революции.',
      imagePath: '/personalities/portraits/nicolau-ii.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 22,
        rightPercent: 78,
        dominantPole: 'Автократия',
        intensity: 'Сильно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 29,
        rightPercent: 71,
        dominantPole: 'Частное',
        intensity: 'Умеренно'
      },
      {
        axisId: 'moral',
        label: 'Мораль',
        leftPole: 'Прогрессизм',
        rightPole: 'Традиционализм',
        leftPercent: 10,
        rightPercent: 90,
        dominantPole: 'Традиционализм',
        intensity: 'Очень сильно'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'quarta-teoria-politica',
      name: 'Четвертая политическая теория',
      category: 'Третья позиция',
      description: 'Теория Александра Дугина, отвергающая либерализм, коммунизм и фашизм и предлагающая многополярный мир, основанный на цивилизациях, традиции и коллективной идентичности, против глобализма и западной гегемонии.',
      longDescription: 'Теория Александра Дугина, отвергающая либерализм, коммунизм и фашизм и предлагающая многополярный мир, основанный на цивилизациях, традиции и коллективной идентичности, против глобализма и западной гегемонии.',
      phrase: 'Я хочу многополярный мир цивилизаций, укорененных в традиции и коллективной идентичности, поднятый против глобализма и западной гегемонии.',
      compatibility: 98
    },
    country: {
      countryId: 'esparta',
      name: 'Спарта',
      category: 'Дисциплинарная военная олигархия',
      description: 'Милитаристский город-государство Древней Греции, Спарта организовала все общество вокруг войны, со смешанным режимом царей и совета, жесткой дисциплиной, аскетизмом и господством над обширным покоренным населением.',
      flagPath: '/countries/flags/esparta.png',
      historical: true,
      period: 'ок. 900–192 BC',
      compatibility: 98
    },
    personality: {
      personalityId: 'aleksandr-dugin',
      name: 'Александр Дугин',
      role: 'Теоретик евразийства',
      category: 'teorico',
      lifespan: '1962–',
      description: 'Российский философ, Дугин сформулировал Четвертую политическую теорию и евразийство, предложив многополярный мир, основанный на цивилизациях и традиции, против либерализма и глобализма, и повлиял на националистические правые.',
      imagePath: '/personalities/portraits/aleksandr-dugin.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 20,
        rightPercent: 80,
        dominantPole: 'Автократия',
        intensity: 'Сильно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 66,
        rightPercent: 34,
        dominantPole: 'Государство',
        intensity: 'Умеренно'
      },
      {
        axisId: 'moral',
        label: 'Мораль',
        leftPole: 'Прогрессизм',
        rightPole: 'Традиционализм',
        leftPercent: 12,
        rightPercent: 88,
        dominantPole: 'Традиционализм',
        intensity: 'Очень сильно'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarcocapitalismo',
      name: 'Анархо-капитализм',
      category: 'Либертарианцы',
      description: 'Течение, предлагающее упразднить государство и организовать все общество через договоры и свободные рынки, где безопасность, правосудие и услуги предоставляют конкурирующие частные компании при абсолютных правах собственности.',
      longDescription: 'Течение, предлагающее упразднить государство и организовать все общество через договоры и свободные рынки, где безопасность, правосудие и услуги предоставляют конкурирующие частные компании при абсолютных правах собственности.',
      phrase: 'Я хочу упразднить государство и организовать все через договоры и свободные рынки, где безопасность и правосудие продают частные компании.',
      compatibility: 98
    },
    country: {
      countryId: 'eua-new-hampshire',
      name: 'Нью-Гэмпшир (Соединенные Штаты)',
      category: 'Либертарианско-фискальный регион',
      description: 'Небольшой штат на северо-востоке Соединенных Штатов, Нью-Гэмпшир известен сильной либертарианской культурой, низкими налогами, отсутствием подоходного налога штата и девизом, превозносящим свободу превыше всего.',
      flagPath: '/countries/flags/eua-new-hampshire.png',
      historical: false,
      period: '',
      compatibility: 92
    },
    personality: {
      personalityId: 'rothbard',
      name: 'Мюррей Ротбард',
      role: 'Отец анархо-капитализма',
      category: 'economista',
      lifespan: '1926–1995',
      description: 'Американский экономист, Ротбард был главным формулировщиком анархо-капитализма, отстаивая упразднение государства, абсолютную частную собственность и предоставление безопасности и правосудия свободным рынком.',
      imagePath: '/personalities/portraits/rothbard.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 78,
        rightPercent: 22,
        dominantPole: 'Демократия',
        intensity: 'Сильно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 6,
        rightPercent: 94,
        dominantPole: 'Частное',
        intensity: 'Очень сильно'
      },
      {
        axisId: 'moral',
        label: 'Мораль',
        leftPole: 'Прогрессизм',
        rightPole: 'Традиционализм',
        leftPercent: 54,
        rightPercent: 46,
        dominantPole: 'Прогрессизм',
        intensity: 'Сбалансированно'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarquismo-kropotkiniano',
      name: 'Анархизм Кропоткина',
      category: 'Анархисты',
      description: 'Течение Петра Кропоткина, видящее во взаимопомощи закон природы и предлагающее федерированные коммуны, соединение земледелия и промышленности, науку на службе всем и этику солидарности без государства.',
      longDescription: 'Течение Петра Кропоткина, видящее во взаимопомощи закон природы и предлагающее федерированные коммуны, соединение земледелия и промышленности, науку на службе всем и этику солидарности без государства.',
      phrase: 'Я хочу свободные коммуны, федерированные взаимопомощью, соединяющие поле и завод, где все делится по потребности и нет никакого государства.',
      compatibility: 98
    },
    country: {
      countryId: 'aragao-e-catalunha-anarquistas-revolucao-espanhola',
      name: 'Анархистские Арагон и Каталония',
      category: 'Коллективистский самоуправляемый анархизм',
      description: 'Во время Испанской революции регионы Арагон и Каталония пережили анархистский эксперимент коллективизации земли и фабрик, с рабочим самоуправлением и общественной организацией без центрального государства.',
      flagPath: '/countries/flags/aragao-e-catalunha-anarquistas-revolucao-espanhola.png',
      historical: true,
      period: '1936–1939',
      compatibility: 98
    },
    personality: {
      personalityId: 'kropotkin',
      name: 'Петр Кропоткин',
      role: 'Отец анархо-коммунизма',
      category: 'teorico',
      lifespan: '1842–1921',
      description: 'Российский теоретик анархизма, Кропоткин развил анархо-коммунизм и идею взаимопомощи как фактора эволюции, отстаивая безгосударственное общество, основанное на сотрудничестве, науке и свободной ассоциации.',
      imagePath: '/personalities/portraits/kropotkin.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 79,
        rightPercent: 21,
        dominantPole: 'Демократия',
        intensity: 'Сильно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 79,
        rightPercent: 21,
        dominantPole: 'Государство',
        intensity: 'Сильно'
      },
      {
        axisId: 'moral',
        label: 'Мораль',
        leftPole: 'Прогрессизм',
        rightPole: 'Традиционализм',
        leftPercent: 81,
        rightPercent: 19,
        dominantPole: 'Прогрессизм',
        intensity: 'Сильно'
      }
    ]
  }
];

const fr: ExampleResult[] = [
  {
    ideology: {
      ideologyId: 'socialismo-marxista',
      name: 'Socialisme marxiste',
      category: 'Gauche radicale',
      description: 'Doctrine originelle de Marx, analysant l’histoire comme lutte des classes et prédisant le dépassement du capitalisme par la révolution prolétarienne, avec l’abolition de la propriété privée des moyens de production et une forte critique de la religion.',
      longDescription: 'Doctrine originelle de Marx, analysant l’histoire comme lutte des classes et prédisant le dépassement du capitalisme par la révolution prolétarienne, avec l’abolition de la propriété privée des moyens de production et une forte critique de la religion.',
      phrase: 'Je veux la révolution prolétarienne, abolissant la propriété privée des moyens de production et dépassant la religion comme opium du peuple.',
      compatibility: 98
    },
    country: {
      countryId: 'segunda-republica-espanhola',
      name: 'Seconde République espagnole',
      category: 'République parlementaire laïque en conflit',
      description: 'Marquée par le biennat conservateur, la victoire du Front populaire et la guerre civile espagnole, la République défendit la laïcité et la démocratie parlementaire avec le soutien soviétique et les brigades internationales contre le fascisme franquiste.',
      flagPath: '/countries/flags/segunda-republica-espanhola.png',
      historical: true,
      period: '1933–1939',
      compatibility: 89
    },
    personality: {
      personalityId: 'karl-marx',
      name: 'Karl Marx',
      role: 'Père du marxisme',
      category: 'economista',
      lifespan: '1818–1883',
      description: 'Philosophe et économiste allemand, Marx créa le matérialisme historique et la critique du capitalisme, analysant la lutte des classes et l’exploitation du travail, et devint la plus grande référence du socialisme et du communisme.',
      imagePath: '/personalities/portraits/karl-marx.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 50,
        rightPercent: 50,
        dominantPole: 'Démocratie',
        intensity: 'Équilibré'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 89,
        rightPercent: 11,
        dominantPole: 'Public',
        intensity: 'Très fort'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 72,
        rightPercent: 28,
        dominantPole: 'Progressiste',
        intensity: 'Fort'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'socialismo-liberal',
      name: 'Socialisme libéral',
      category: 'Gauche',
      description: 'Courant qui unit les objectifs socialistes d’égalité et de justice sociale à la défense des libertés individuelles et de la démocratie, combinant une forte protection sociale avec le pluralisme, les droits civils et une économie mixte.',
      longDescription: 'Courant qui unit les objectifs socialistes d’égalité et de justice sociale à la défense des libertés individuelles et de la démocratie, combinant une forte protection sociale avec le pluralisme, les droits civils et une économie mixte.',
      phrase: 'Je veux une société qui unit l’égalité socialiste à de pleines libertés individuelles, avec un pluralisme démocratique et une économie mixte.',
      compatibility: 98
    },
    country: {
      countryId: 'pais-de-gales',
      name: 'Pays de Galles (Royaume-Uni)',
      category: 'Nation constitutive travailliste et nationaliste',
      description: 'Nation constitutive du Royaume-Uni dotée de son propre parlement (Senedd), le Pays de Galles combine bilinguisme officiel gallois-anglais, tradition ouvrière et syndicale postindustrielle, santé publique universelle et un gouvernement nationaliste du Plaid Cymru depuis 2026.',
      flagPath: '/countries/flags/pais-de-gales.png',
      historical: false,
      period: '',
      compatibility: 98
    },
    personality: {
      personalityId: 'albert-camus',
      name: 'Albert Camus',
      role: 'Philosophe de l’absurde',
      category: 'filosofo',
      lifespan: '1913–1960',
      description: 'Écrivain franco-algérien et prix Nobel 1957, Camus combattit dans la Résistance, rompit avec Sartre en condamnant les camps soviétiques dans L’Homme révolté et défendit une Algérie plurielle contre le terrorisme des deux bords.',
      imagePath: '/personalities/portraits/albert-camus.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 88,
        rightPercent: 12,
        dominantPole: 'Démocratie',
        intensity: 'Très fort'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 76,
        rightPercent: 24,
        dominantPole: 'Public',
        intensity: 'Fort'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 72,
        rightPercent: 28,
        dominantPole: 'Progressiste',
        intensity: 'Tendance'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'terceira-via',
      name: 'Troisième voie',
      category: 'Centre',
      description: 'Renouveau du centre gauche des années 1990 sous Blair, Clinton et Giddens, qui accepte les marchés mondialisés et la discipline budgétaire, remplace l’aide sociale par l’activation par le travail, est ferme contre le crime et soutient des interventions libérales.',
      longDescription: 'Renouveau du centre gauche des années 1990 sous Blair, Clinton et Giddens, qui accepte les marchés mondialisés et la discipline budgétaire, remplace l’aide sociale par l’activation par le travail, est ferme contre le crime et soutient des interventions libérales.',
      phrase: 'Je veux un marché mondialisé avec un État qui investit dans l’éducation, échange l’aide sociale contre le travail et est ferme contre le crime et ses causes.',
      compatibility: 98
    },
    country: {
      countryId: 'inglaterra',
      name: 'Angleterre (Royaume-Uni)',
      category: 'Pays constitutif libéral-conservateur',
      description: 'Plus grande nation constitutive du Royaume-Uni, l’Angleterre est gouvernée directement par Westminster sans parlement propre, avec une Église d’Angleterre établie, un service public de santé (NHS), un centre financier à Londres, une majorité pour le Brexit et un vote populiste croissant.',
      flagPath: '/countries/flags/inglaterra.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'macron',
      name: 'Emmanuel Macron',
      role: 'Président de la France',
      category: 'politico',
      lifespan: '1977–',
      description: 'Homme d’État français, Macron accéda à la présidence de la France en réformateur centriste et libéral, défendant les marchés, l’intégration européenne et des réformes économiques, cherchant à dépasser le clivage traditionnel entre gauche et droite.',
      imagePath: '/personalities/portraits/macron.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 65,
        rightPercent: 35,
        dominantPole: 'Démocratie',
        intensity: 'Tendance'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 44,
        rightPercent: 56,
        dominantPole: 'Privé',
        intensity: 'Équilibré'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 69,
        rightPercent: 31,
        dominantPole: 'Progressiste',
        intensity: 'Tendance'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'nacionalismo-gaullista',
      name: 'Nationalisme gaulliste',
      category: 'Droite',
      description: 'Doctrine de Charles de Gaulle qui allie grandeur nationale, indépendance à l’égard des blocs, dissuasion nucléaire propre, présidence forte avec plébiscites et dirigisme économique avec participation des travailleurs.',
      longDescription: 'Doctrine de Charles de Gaulle qui allie grandeur nationale, indépendance à l’égard des blocs, dissuasion nucléaire propre, présidence forte avec plébiscites et dirigisme économique avec participation des travailleurs.',
      phrase: 'Je veux une nation grande et indépendante des blocs, avec un président fort, des plébiscites, sa propre force nucléaire et une économie dirigée par l’État.',
      compatibility: 98
    },
    country: {
      countryId: 'hungria',
      name: 'Hongrie',
      category: 'République nationale et illibérale',
      description: 'République parlementaire d’Europe de l’Est, la Hongrie est gouvernée selon ce qu’on appelle une démocratie illibérale, unissant nationalisme, conservatisme chrétien, souveraineté face à l’Union européenne et fort contrôle des médias et des institutions.',
      flagPath: '/countries/flags/hungria.gif',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'charles-de-gaulle',
      name: 'Charles de Gaulle',
      role: 'Fondateur de la Ve République',
      category: 'politico',
      lifespan: '1890–1970',
      description: 'Président de la France (1959-1969) et chef de la Résistance pendant la Seconde Guerre mondiale, de Gaulle fonda la Ve République avec une présidence forte, retira la France du commandement militaire intégré de l’OTAN et bâtit un arsenal nucléaire indépendant pour garantir une autonomie stratégique libre d’alliances subordonnées.',
      imagePath: '/personalities/portraits/charles-de-gaulle.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 52,
        rightPercent: 48,
        dominantPole: 'Démocratie',
        intensity: 'Équilibré'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 56,
        rightPercent: 44,
        dominantPole: 'Public',
        intensity: 'Équilibré'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 24,
        rightPercent: 76,
        dominantPole: 'Traditionaliste',
        intensity: 'Fort'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'bonapartismo',
      name: 'Bonapartisme',
      category: 'Extrême droite',
      description: 'Courant césariste qui légitime par plébiscite un chef charismatique au-dessus des partis, combinant autorité personnelle, centralisation bureaucratique, mobilisation militaire et réformes modernisatrices menées par l’État.',
      longDescription: 'Courant césariste qui légitime par plébiscite un chef charismatique au-dessus des partis, combinant autorité personnelle, centralisation bureaucratique, mobilisation militaire et réformes modernisatrices menées par l’État.',
      phrase: 'Je veux une nation mobilisée par un chef plébiscitaire au-dessus des partis, modernisant l’État et dirigeant avec autorité les secteurs stratégiques.',
      compatibility: 98
    },
    country: {
      countryId: 'imperio-napoleonico',
      name: 'Empire napoléonien',
      category: 'Monarchie autoritaire et militariste',
      description: 'Sous Napoléon Bonaparte, le Premier Empire français concentra le pouvoir absolu dans l’empereur, imposa le Code civil et une administration centralisée à travers l’Europe conquise et soutint son expansion territoriale par une guerre continue et une armée de conscription de masse.',
      flagPath: '/countries/flags/imperio-napoleonico.png',
      historical: true,
      period: '1804–1815',
      compatibility: 99
    },
    personality: {
      personalityId: 'napoleao-bonaparte',
      name: 'Napoléon Bonaparte',
      role: 'Empereur des Français',
      category: 'politico',
      lifespan: '1769–1821',
      description: 'Général et empereur français, Napoléon consolida les réformes administratives et juridiques de la Révolution tout en concentrant le pouvoir personnel, étendant militairement la France et façonnant un autoritarisme modernisateur européen.',
      imagePath: '/personalities/portraits/napoleao-bonaparte.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: 'Autocratie',
        intensity: 'Très fort'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 41,
        rightPercent: 59,
        dominantPole: 'Privé',
        intensity: 'Tendance'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 25,
        rightPercent: 75,
        dominantPole: 'Traditionaliste',
        intensity: 'Fort'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'cesarismo',
      name: 'Césarisme',
      category: 'Troisième position',
      description: 'Tradition impériale romaine qui, de Jules César à Justinien en passant par Auguste, Néron et Marc Aurèle, concentre l’armée, la loi et l’administration dans le souverain tout en préservant les institutions, le ravitaillement populaire et la souveraineté sur un empire divers.',
      longDescription: 'Tradition impériale romaine qui, de Jules César à Justinien en passant par Auguste, Néron et Marc Aurèle, concentre l’armée, la loi et l’administration dans le souverain tout en préservant les institutions, le ravitaillement populaire et la souveraineté sur un empire divers.',
      phrase: 'Je veux un empire sous un seul commandement, soutenu par l’armée, la loi et les dieux de la cité, avec du pain pour le peuple et des frontières défendues.',
      compatibility: 98
    },
    country: {
      countryId: 'el-salvador',
      name: 'Salvador',
      category: 'République sécuritaire et numérique',
      description: 'République présidentielle d’Amérique centrale, le Salvador s’est fait connaître par sa politique de sécurité ferme contre les gangs et son adoption du bitcoin, unissant un fort soutien populaire et la concentration du pouvoir dans l’exécutif.',
      flagPath: '/countries/flags/el-salvador.png',
      historical: false,
      period: '',
      compatibility: 94
    },
    personality: {
      personalityId: 'napoleao-iii',
      name: 'Napoléon III',
      role: 'Dernier empereur français',
      category: 'politico',
      lifespan: '1808–1873',
      description: 'Neveu de Napoléon Bonaparte, élu président de la Seconde République française puis proclamé empereur en 1852, Napoléon III modernisa Paris par les travaux urbains d’Haussmann, promut l’industrialisation et le libre-échange, mais mena la France au désastre dans la guerre franco-prussienne de 1870, qui mit fin à son règne.',
      imagePath: '/personalities/portraits/napoleao-iii.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 20,
        rightPercent: 80,
        dominantPole: 'Autocratie',
        intensity: 'Fort'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 44,
        rightPercent: 56,
        dominantPole: 'Privé',
        intensity: 'Équilibré'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 39,
        rightPercent: 61,
        dominantPole: 'Traditionaliste',
        intensity: 'Tendance'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'voluntarismo',
      name: 'Volontaryisme',
      category: 'Libertarien',
      description: 'Doctrine d\'Auberon Herbert qui rejette la contrainte étatique : impôts, école et assistance deviennent volontaires, et la force n\'est admise que pour défendre la liberté et la propriété de chacun.',
      longDescription: 'Doctrine d\'Auberon Herbert qui rejette la contrainte étatique : impôts, école et assistance deviennent volontaires, et la force n\'est admise que pour défendre la liberté et la propriété de chacun.',
      phrase: 'Je veux une société de pure coopération volontaire, sans impôts, école ni assistance obligatoires, et une force qui ne protège que la liberté et la propriété.',
      compatibility: 98
    },
    country: {
      countryId: 'suica-zug',
      name: 'Zoug (Suisse)',
      category: 'Région crypto-fiscale',
      description: 'Plus petit canton de Suisse et l’une des juridictions les moins imposées au monde, Zoug attire holdings et fondations par une faible fiscalité, abrite la Crypto Valley autour d’Ethereum et accepte le paiement des impôts en bitcoin, sous la démocratie directe cantonale.',
      flagPath: '/countries/flags/suica-zug.png',
      historical: false,
      period: '',
      compatibility: 94
    },
    personality: {
      personalityId: 'bastiat',
      name: 'Frédéric Bastiat',
      role: 'Économiste libéral classique',
      category: 'economista',
      lifespan: '1801–1850',
      description: 'Économiste français, Bastiat défendit le libre-échange et un gouvernement limité avec clarté et ironie, dénonçant le protectionnisme et ce que l’on ne voit pas dans les politiques économiques, devenant un classique de la pensée libérale.',
      imagePath: '/personalities/portraits/bastiat.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 75,
        rightPercent: 25,
        dominantPole: 'Démocratie',
        intensity: 'Fort'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 12,
        rightPercent: 88,
        dominantPole: 'Privé',
        intensity: 'Très fort'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 40,
        rightPercent: 60,
        dominantPole: 'Traditionaliste',
        intensity: 'Tendance'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'mutualismo-proudhoniano',
      name: 'Mutualisme proudhonien',
      category: 'Anarchiste',
      description: 'Doctrine originelle de Proudhon, dénonçant la propriété comme un vol et prônant le crédit mutuel gratuit, le fédéralisme de communautés autonomes et la possession par l’usage, avec de fortes réserves morales sur le progrès et les mœurs.',
      longDescription: 'Doctrine originelle de Proudhon, dénonçant la propriété comme un vol et prônant le crédit mutuel gratuit, le fédéralisme de communautés autonomes et la possession par l’usage, avec de fortes réserves morales sur le progrès et les mœurs.',
      phrase: 'Je veux abolir la propriété comme vol, avec un crédit mutuel gratuit et une fédération de communes autonomes où la possession découle de l’usage.',
      compatibility: 98
    },
    country: {
      countryId: 'ucrania-territorio-livre',
      name: 'Territoire libre (Ukraine)',
      category: 'Anarchisme de milices paysannes',
      description: 'Pendant la révolution russe, le Territoire libre de Makhno fut une expérience anarchiste en Ukraine, avec des communes paysannes autogérées et des milices populaires qui rejetaient à la fois l’État blanc et le pouvoir bolchevique.',
      flagPath: '/countries/flags/ucrania-territorio-livre.png',
      historical: true,
      period: '1918–1921',
      compatibility: 86
    },
    personality: {
      personalityId: 'proudhon',
      name: 'Pierre-Joseph Proudhon',
      role: 'Premier anarchiste déclaré',
      category: 'teorico',
      lifespan: '1809–1865',
      description: 'Philosophe français, Proudhon fut le premier à se déclarer anarchiste et formula le mutualisme, défendant l’échange équitable, le crédit gratuit et la propriété fondée sur l’usage, avec la célèbre formule selon laquelle la propriété, c’est le vol.',
      imagePath: '/personalities/portraits/proudhon.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 82,
        rightPercent: 18,
        dominantPole: 'Démocratie',
        intensity: 'Fort'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 72,
        rightPercent: 28,
        dominantPole: 'Public',
        intensity: 'Fort'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 18,
        rightPercent: 82,
        dominantPole: 'Traditionaliste',
        intensity: 'Fort'
      }
    ]
  }
];

const zh: ExampleResult[] = [
  {
    ideology: {
      ideologyId: 'socialismo-marxista',
      name: '马克思主义社会主义',
      category: '激进左翼',
      description: '马克思的原初学说，把历史分析为阶级斗争，预言资本主义将被无产阶级革命超越，废除生产资料私有制，并强烈批判宗教。',
      longDescription: '马克思的原初学说，把历史分析为阶级斗争，预言资本主义将被无产阶级革命超越，废除生产资料私有制，并强烈批判宗教。',
      phrase: '我希望无产阶级革命废除生产资料私有制，超越作为人民鸦片的宗教。',
      compatibility: 98
    },
    country: {
      countryId: 'segunda-republica-espanhola',
      name: '西班牙第二共和国',
      category: '冲突中的世俗议会共和国',
      description: '经历保守派两年、人民阵线胜利和内战，共和国捍卫世俗和议会民主，在苏联支持和国际纵队帮助下对抗佛朗哥法西斯。',
      flagPath: '/countries/flags/segunda-republica-espanhola.png',
      historical: true,
      period: '1933–1939',
      compatibility: 89
    },
    personality: {
      personalityId: 'karl-marx',
      name: '卡尔·马克思',
      role: '科学社会主义创始人',
      category: 'economista',
      lifespan: '1818–1883',
      description: '德国哲学家和经济学家马克思创立历史唯物主义和资本主义批判，分析阶级斗争和劳动剥削，是社会主义和共产主义最大的思想来源。',
      imagePath: '/personalities/portraits/karl-marx.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 50,
        rightPercent: 50,
        dominantPole: '民主',
        intensity: '均衡'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 89,
        rightPercent: 11,
        dominantPole: '公有',
        intensity: '非常明显'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 72,
        rightPercent: 28,
        dominantPole: '进步主义',
        intensity: '明显'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-esquerda',
      name: '左翼民粹主义',
      category: '左翼',
      description: '动员人民反对经济精英的流派，以反建制的大众话语主张再分配、公共控制、国家主权、公投式民主和广泛社会政策。',
      longDescription: '动员人民反对经济精英的流派，以反建制的大众话语主张再分配、公共控制、国家主权、公投式民主和广泛社会政策。',
      phrase: '我希望动员人民反对经济精英，通过全民公决，由国家把财富再分配给底层。',
      compatibility: 98
    },
    country: {
      countryId: 'cidade-do-mexico',
      name: '墨西哥城（墨西哥）',
      category: '进步社会型地区',
      description: '墨西哥首都和联邦实体，1997年起由左翼执政，现由国家复兴运动党的布鲁加达主政。率先实现堕胎合法化（2007年）和同性婚姻（2009年），社会项目多，城市、政府和文化分量重。',
      flagPath: '/countries/flags/cidade-do-mexico.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'lula-da-silva',
      name: '卢拉',
      role: '巴西总统',
      category: 'politico',
      lifespan: '1945–',
      description: '巴西政治家卢拉从工会活动走到总统之位，以社会项目、扶贫政策和强国家的发展方案引领左翼。',
      imagePath: '/personalities/portraits/lula-da-silva.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 78,
        rightPercent: 22,
        dominantPole: '民主',
        intensity: '明显'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 79,
        rightPercent: 21,
        dominantPole: '公有',
        intensity: '明显'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 69,
        rightPercent: 31,
        dominantPole: '进步主义',
        intensity: '偏向'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'terceira-via',
      name: '第三条道路',
      category: '中间派',
      description: '1990年代布莱尔、克林顿和吉登斯推动的中左翼革新，接受全球化市场和财政纪律，以促进就业取代福利，对犯罪强硬并支持自由派干预。',
      longDescription: '1990年代布莱尔、克林顿和吉登斯推动的中左翼革新，接受全球化市场和财政纪律，以促进就业取代福利，对犯罪强硬并支持自由派干预。',
      phrase: '我希望市场全球化，国家投资教育、以工作换福利，对犯罪及其根源毫不手软。',
      compatibility: 98
    },
    country: {
      countryId: 'inglaterra',
      name: '英格兰（英国）',
      category: '自由保守构成国',
      description: '英国最大的构成国，英格兰没有自己的议会、由威斯敏斯特直接治理，有国教英格兰教会、国民医疗服务体系和伦敦金融中心，脱欧公投中多数赞成，民粹票数上升。',
      flagPath: '/countries/flags/inglaterra.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'macron',
      name: '埃马纽埃尔·马克龙',
      role: '法国总统',
      category: 'politico',
      lifespan: '1977–',
      description: '法国政治家马克龙以中间派自由改革者身份当选总统，主张市场、欧洲一体化和经济改革，试图超越左右对立。',
      imagePath: '/personalities/portraits/macron.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 65,
        rightPercent: 35,
        dominantPole: '民主',
        intensity: '偏向'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 44,
        rightPercent: 56,
        dominantPole: '私有',
        intensity: '均衡'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 69,
        rightPercent: 31,
        dominantPole: '进步主义',
        intensity: '偏向'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-direita',
      name: '右翼民粹主义',
      category: '右翼',
      description: '动员人民反对政治和文化精英的流派，以个人化领袖为中心，结合民族主义、限制移民、传统价值、公共宗教、强力安全和反建制的经济实用主义。',
      longDescription: '动员人民反对政治和文化精英的流派，以个人化领袖为中心，结合民族主义、限制移民、传统价值、公共宗教、强力安全和反建制的经济实用主义。',
      phrase: '我希望人民团结起来反对脱离群众的精英，边境受控、价值传统，由领袖恢复秩序。',
      compatibility: 98
    },
    country: {
      countryId: 'imperio-alemao',
      name: '德意志帝国',
      category: '立宪军国君主国',
      description: '1871年至1918年的德意志帝国结合普鲁士主导的联邦制、有限立宪君主制、帝国议会男子普选、皇帝与首相的强大权威、快速工业化、军国主义和崛起大国的外交。',
      flagPath: '/countries/flags/imperio-alemao.png',
      historical: true,
      period: '1871–1918',
      compatibility: 94
    },
    personality: {
      personalityId: 'donald-trump',
      name: '唐纳德·特朗普',
      role: '美国第47任总统',
      category: 'politico',
      lifespan: '1946–',
      description: '企业家、美国总统特朗普领导MAGA运动的民族民粹主义，以关税保护、限制移民和反建制话语重新定义右翼。',
      imagePath: '/personalities/portraits/donald-trump.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 39,
        rightPercent: 61,
        dominantPole: '专制',
        intensity: '偏向'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 25,
        rightPercent: 75,
        dominantPole: '私有',
        intensity: '明显'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 21,
        rightPercent: 79,
        dominantPole: '传统主义',
        intensity: '明显'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'neoliberalismo-autoritario',
      name: '威权新自由主义',
      category: '极右翼',
      description: '在军事独裁下推行激进自由市场政策的政体，实行私有化、贸易开放、任用芝加哥学派经济学家，以秩序和反共之名限制工会、政党和反对者。',
      longDescription: '在军事独裁下推行激进自由市场政策的政体，实行私有化、贸易开放、任用芝加哥学派经济学家，以秩序和反共之名限制工会、政党和反对者。',
      phrase: '我希望在强力政府下开放市场、私有化、严守财政纪律，维持政治秩序并限制反对派。',
      compatibility: 98
    },
    country: {
      countryId: 'chile-de-pinochet',
      name: '皮诺切特时期的智利',
      category: '新自由主义军事独裁',
      description: '1973年政变产生的军事独裁，皮诺切特的智利把严酷政治镇压与率先推行新自由主义市场改革结合起来，深刻影响了国家经济和记忆。',
      flagPath: '/countries/flags/chile-de-pinochet.png',
      historical: true,
      period: '1973–1990',
      compatibility: 98
    },
    personality: {
      personalityId: 'augusto-pinochet',
      name: '奥古斯托·皮诺切特',
      role: '智利独裁者',
      category: 'politico',
      lifespan: '1915–2006',
      description: '智利将军和独裁者皮诺切特推翻阿连德，建立反共军政府，结合政治镇压、威权保守和新自由主义改革。',
      imagePath: '/personalities/portraits/augusto-pinochet.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 14,
        rightPercent: 86,
        dominantPole: '专制',
        intensity: '明显'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 12,
        rightPercent: 88,
        dominantPole: '私有',
        intensity: '非常明显'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: '传统主义',
        intensity: '非常明显'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'fascismo',
      name: '法西斯主义',
      category: '第三立场',
      description: '鼓吹民族复兴的极端民族主义学说，拒斥自由主义和马克思主义，颂扬极权国家和唯一领袖，视行动和暴力为再生手段，把民族当作世俗宗教；除得名于意大利政权的版本外还有多种变体。',
      longDescription: '鼓吹民族复兴的极端民族主义学说，拒斥自由主义和马克思主义，颂扬极权国家和唯一领袖，视行动和暴力为再生手段，把民族当作世俗宗教；除得名于意大利政权的版本外还有多种变体。',
      phrase: '我希望民族在强力国家和唯一领袖之下得到颂扬，实行军国主义、群众动员，以法团服务祖国。',
      compatibility: 98
    },
    country: {
      countryId: 'republica-social-italiana',
      name: '意大利社会共和国',
      category: '法西斯通敌独裁',
      description: '1943年停战后墨索里尼在德占意大利北部建立的纳粹傀儡国。是许诺经济“社会化”的共和法西斯政权，与游击队打内战直至1945年。',
      flagPath: '/countries/flags/republica-social-italiana.png',
      historical: true,
      period: '1943–1945',
      compatibility: 98
    },
    personality: {
      personalityId: 'mussolini',
      name: '贝尼托·墨索里尼',
      role: '法西斯主义创始人',
      category: 'politico',
      lifespan: '1883–1945',
      description: '法西斯主义创始人，墨索里尼以领袖崇拜和法团国家实行极权独裁。青年时无神论反教权，后因1929年《拉特兰条约》与教会结盟，出于权宜多于信仰。',
      imagePath: '/personalities/portraits/mussolini.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: '专制',
        intensity: '非常明显'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 66,
        rightPercent: 34,
        dominantPole: '公有',
        intensity: '偏向'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 23,
        rightPercent: 77,
        dominantPole: '传统主义',
        intensity: '明显'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarcocapitalismo',
      name: '无政府资本主义',
      category: '自由意志主义',
      description: '主张废除国家、全社会通过契约和自由市场组织起来的流派，安全、司法和服务由相互竞争的私营公司在绝对产权下提供。',
      longDescription: '主张废除国家、全社会通过契约和自由市场组织起来的流派，安全、司法和服务由相互竞争的私营公司在绝对产权下提供。',
      phrase: '我希望废除国家，一切靠契约和自由市场组织，安全与司法由私营公司出售。',
      compatibility: 98
    },
    country: {
      countryId: 'eua-new-hampshire',
      name: '新罕布什尔州（美国）',
      category: '自由意志财税地区',
      description: '美国东北部小州，新罕布什尔以浓厚的自由意志主义文化、低税、不征州所得税和把自由置于一切之上的州训闻名。',
      flagPath: '/countries/flags/eua-new-hampshire.png',
      historical: false,
      period: '',
      compatibility: 92
    },
    personality: {
      personalityId: 'rothbard',
      name: '默里·罗斯巴德',
      role: '无政府资本主义之父',
      category: 'economista',
      lifespan: '1926–1995',
      description: '美国经济学家罗斯巴德是无政府资本主义的主要阐述者，主张废除国家、绝对私有产权，由自由市场提供安全和司法。',
      imagePath: '/personalities/portraits/rothbard.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 78,
        rightPercent: 22,
        dominantPole: '民主',
        intensity: '明显'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 6,
        rightPercent: 94,
        dominantPole: '私有',
        intensity: '非常明显'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 54,
        rightPercent: 46,
        dominantPole: '进步主义',
        intensity: '均衡'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarquismo',
      name: '无政府主义',
      category: '无政府主义',
      description: '拒绝国家和一切强制权威的哲学，主张通过自愿结社、合作和自我管理自由组织社会，以自由和平等为核心价值。',
      longDescription: '拒绝国家和一切强制权威的哲学，主张通过自愿结社、合作和自我管理自由组织社会，以自由和平等为核心价值。',
      phrase: '我希望建立无国家社会，以自愿结社和互助组织起来，让自由和平等取代一切强制权威。',
      compatibility: 98
    },
    country: {
      countryId: 'aragao-e-catalunha-anarquistas-revolucao-espanhola',
      name: '无政府主义的阿拉贡与加泰罗尼亚',
      category: '集体自治无政府主义',
      description: '西班牙革命期间，阿拉贡和加泰罗尼亚部分地区进行无政府主义实验，土地和工厂集体化、工人自治，不设中央国家组织社会。',
      flagPath: '/countries/flags/aragao-e-catalunha-anarquistas-revolucao-espanhola.png',
      historical: true,
      period: '1936–1939',
      compatibility: 98
    },
    personality: {
      personalityId: 'bakunin',
      name: '米哈伊尔·巴枯宁',
      role: '集体无政府主义创始人',
      category: 'teorico',
      lifespan: '1814–1876',
      description: '俄国革命家巴枯宁是集体无政府主义大理论家，反对国家和威权马克思主义，主张自发社会革命和社区与劳动者的自由联合。',
      imagePath: '/personalities/portraits/bakunin.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 80,
        rightPercent: 20,
        dominantPole: '民主',
        intensity: '明显'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 81,
        rightPercent: 19,
        dominantPole: '公有',
        intensity: '明显'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 81,
        rightPercent: 19,
        dominantPole: '进步主义',
        intensity: '明显'
      }
    ]
  }
];

export const EXAMPLE_RESULTS: ExampleResult[] = LANG === 'pt' ? pt : LANG === 'es' ? es : LANG === 'de' ? de : LANG === 'it' ? it : LANG === 'ru' ? ru : LANG === 'fr' ? fr : LANG === 'zh' ? zh : en;
