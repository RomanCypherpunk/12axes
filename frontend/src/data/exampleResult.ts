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
      name: 'Marxismo',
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
        leftPole: 'Progressismo',
        rightPole: 'Tradicionalismo',
        leftPercent: 72,
        rightPercent: 28,
        dominantPole: 'Progressismo',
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
        leftPole: 'Progressismo',
        rightPole: 'Tradicionalismo',
        leftPercent: 69,
        rightPercent: 31,
        dominantPole: 'Progressismo',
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
        leftPole: 'Progressismo',
        rightPole: 'Tradicionalismo',
        leftPercent: 81,
        rightPercent: 19,
        dominantPole: 'Progressismo',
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
        leftPole: 'Progressismo',
        rightPole: 'Tradicionalismo',
        leftPercent: 69,
        rightPercent: 31,
        dominantPole: 'Progressismo',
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
        leftPole: 'Progressismo',
        rightPole: 'Tradicionalismo',
        leftPercent: 8,
        rightPercent: 92,
        dominantPole: 'Tradicionalismo',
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
        leftPole: 'Progressismo',
        rightPole: 'Tradicionalismo',
        leftPercent: 18,
        rightPercent: 82,
        dominantPole: 'Tradicionalismo',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'nacionalismo-varguista',
      name: 'Varguismo',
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
        leftPole: 'Progressismo',
        rightPole: 'Tradicionalismo',
        leftPercent: 26,
        rightPercent: 74,
        dominantPole: 'Tradicionalismo',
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
        leftPole: 'Progressismo',
        rightPole: 'Tradicionalismo',
        leftPercent: 31,
        rightPercent: 69,
        dominantPole: 'Tradicionalismo',
        intensity: 'Inclinado'
      }
    ]
  }
];

const en: ExampleResult[] = [
  {
    ideology: {
      ideologyId: 'socialismo-marxista',
      name: 'Marxism',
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
        leftPole: 'Progressivism',
        rightPole: 'Traditionalism',
        leftPercent: 72,
        rightPercent: 28,
        dominantPole: 'Progressivism',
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
        leftPole: 'Progressivism',
        rightPole: 'Traditionalism',
        leftPercent: 85,
        rightPercent: 15,
        dominantPole: 'Progressivism',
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
        leftPole: 'Progressivism',
        rightPole: 'Traditionalism',
        leftPercent: 56,
        rightPercent: 44,
        dominantPole: 'Progressivism',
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
        leftPole: 'Progressivism',
        rightPole: 'Traditionalism',
        leftPercent: 21,
        rightPercent: 79,
        dominantPole: 'Traditionalism',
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
        leftPole: 'Progressivism',
        rightPole: 'Traditionalism',
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: 'Traditionalism',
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
        leftPole: 'Progressivism',
        rightPole: 'Traditionalism',
        leftPercent: 23,
        rightPercent: 77,
        dominantPole: 'Traditionalism',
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
        leftPole: 'Progressivism',
        rightPole: 'Traditionalism',
        leftPercent: 50,
        rightPercent: 50,
        dominantPole: 'Progressivism',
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
        leftPole: 'Progressivism',
        rightPole: 'Traditionalism',
        leftPercent: 81,
        rightPercent: 19,
        dominantPole: 'Progressivism',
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
        rightPole: 'Tradicionalismo',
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
        rightPole: 'Tradicionalismo',
        leftPercent: 84,
        rightPercent: 16,
        dominantPole: 'Progresista',
        intensity: 'Fuerte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'centrismo',
      name: 'Centrismo',
      category: 'Centro',
      description: 'Posición política que busca el equilibrio entre izquierda y derecha, valora la moderación, el pragmatismo y el consenso, y combina elementos de distintas corrientes para evitar los extremos y favorecer reformas graduales.',
      longDescription: 'Posición política que busca el equilibrio entre izquierda y derecha, valora la moderación, el pragmatismo y el consenso, y combina elementos de distintas corrientes para evitar los extremos y favorecer reformas graduales.',
      phrase: 'Quiero moderación y pragmatismo entre izquierda y derecha, combinando lo mejor de cada corriente en reformas graduales que eviten los extremos.',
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
        rightPole: 'Tradicionalismo',
        leftPercent: 26,
        rightPercent: 74,
        dominantPole: 'Tradicionalismo',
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
        rightPole: 'Tradicionalismo',
        leftPercent: 43,
        rightPercent: 57,
        dominantPole: 'Tradicionalismo',
        intensity: 'Equilibrado'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'nacionalismo-franquista',
      name: 'Franquismo',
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
        rightPole: 'Tradicionalismo',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Tradicionalismo',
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
        rightPole: 'Tradicionalismo',
        leftPercent: 15,
        rightPercent: 85,
        dominantPole: 'Tradicionalismo',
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
        rightPole: 'Tradicionalismo',
        leftPercent: 31,
        rightPercent: 69,
        dominantPole: 'Tradicionalismo',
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
        rightPole: 'Tradicionalismo',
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
        leftPole: 'Progressismo',
        rightPole: 'Tradizionalista',
        leftPercent: 70,
        rightPercent: 30,
        dominantPole: 'Progressismo',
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
        leftPole: 'Progressismo',
        rightPole: 'Tradizionalista',
        leftPercent: 61,
        rightPercent: 39,
        dominantPole: 'Progressismo',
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
        leftPole: 'Progressismo',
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
        leftPole: 'Progressismo',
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
        leftPole: 'Progressismo',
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
        leftPole: 'Progressismo',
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
        leftPole: 'Progressismo',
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
        leftPole: 'Progressismo',
        rightPole: 'Tradizionalista',
        leftPercent: 84,
        rightPercent: 16,
        dominantPole: 'Progressismo',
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
      ideologyId: 'integralismo-brasileiro',
      name: 'Бразильский интегрализм',
      category: 'Третья позиция',
      description: 'Авторитарное националистическое движение, возникшее в Бразилии 1930-х годов, христианское и корпоративное, с девизом «Бог, Отечество и Семья», массовой эстетикой и противостоянием либерализму и коммунизму.',
      longDescription: 'Авторитарное националистическое движение, возникшее в Бразилии 1930-х годов, христианское и корпоративное, с девизом «Бог, Отечество и Семья», массовой эстетикой и противостоянием либерализму и коммунизму.',
      phrase: 'Я хочу родину под девизом «Бог, Отечество и Семья», с сильным государством и национальным руководством, против либерализма и коммунизма.',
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
      ideologyId: 'socialismo-chines',
      name: '中国社会主义',
      category: '激进左翼',
      description: '与习近平相联系的21世纪中共学说，结合党的集中领导和社会主义现代化，主张民族复兴、公有制为主体，以及容纳私营企业和科技创新的社会主义市场经济。',
      longDescription: '与习近平相联系的21世纪中共学说，结合党的集中领导和社会主义现代化，主张民族复兴、公有制为主体，以及容纳私营企业和科技创新的社会主义市场经济。',
      phrase: '我希望在党的领导下实现中国现代化，把计划与市场结合，靠科技自立自强走向共同富裕。',
      compatibility: 98
    },
    country: {
      countryId: 'chongqing',
      name: '重庆（中国）',
      category: '工业统制型市镇',
      description: '中国面积最大的直辖市，重庆兼有重工业、汽车生产基地和开往欧洲的货运班列，以及薄熙来的“重庆模式”（公租房、打黑、唱红歌），该模式于2012年终结。',
      flagPath: '/countries/flags/chongqing.png',
      historical: false,
      period: '',
      compatibility: 99
    },
    personality: {
      personalityId: 'jiang-zemin',
      name: '江泽民',
      role: '中国前领导人',
      category: 'politico',
      lifespan: '1926–2022',
      description: '1989至2002年任中共中央总书记，江泽民在天安门事件后维护一党执政，取缔法轮功，提出“三个代表”，推动入世和国企改革。',
      imagePath: '/personalities/portraits/jiang-zemin.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 12,
        rightPercent: 88,
        dominantPole: '专制',
        intensity: '非常明显'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 68,
        rightPercent: 32,
        dominantPole: '公有',
        intensity: '偏向'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 35,
        rightPercent: 65,
        dominantPole: '传统主义',
        intensity: '偏向'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'socialismo',
      name: '社会主义',
      category: '左翼',
      description: '主张生产资料社会或集体所有、以经济计划克服资本主义剥削的广义学说，革命和改良两条道路都接受。',
      longDescription: '主张生产资料社会或集体所有、以经济计划克服资本主义剥削的广义学说，革命和改良两条道路都接受。',
      phrase: '我希望社会没有剥削，生产资料归集体，以经济计划取代资本主义市场。',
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
      ideologyId: 'tridemismo',
      name: '三民主义',
      category: '中间派',
      description: '孙中山的共和学说，以民族、民权、民生三大主义表述，其纲领设想过渡性的训政、主权在民和社会经济改革。',
      longDescription: '孙中山的共和学说，以民族、民权、民生三大主义表述，其纲领设想过渡性的训政、主权在民和社会经济改革。',
      phrase: '我希望解放民族，经革命训政后把政权交给人民，以国家建设保障民生。',
      compatibility: 98
    },
    country: {
      countryId: 'mexico-de-cardenas',
      name: '卡德纳斯时期的墨西哥',
      category: '民族农业民粹',
      description: '卡德纳斯主义鼎盛时期的政府，以石油国有化、村社土改、吸纳工农、大众世俗化和强势总统领导标志着墨西哥革命的制度化。',
      flagPath: '/countries/flags/mexico-de-cardenas.png',
      historical: true,
      period: '1934–1940',
      compatibility: 94
    },
    personality: {
      personalityId: 'sun-yat-sen',
      name: '孙中山',
      role: '现代中国之父',
      category: 'politico',
      lifespan: '1866–1925',
      description: '中国政治家孙中山领导推翻帝制的革命、建立中华民国，提出融民族、民权、民生于一体的三民主义。',
      imagePath: '/personalities/portraits/sun-yat-sen.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 58,
        rightPercent: 42,
        dominantPole: '民主',
        intensity: '偏向'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 70,
        rightPercent: 30,
        dominantPole: '公有',
        intensity: '偏向'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 35,
        rightPercent: 65,
        dominantPole: '传统主义',
        intensity: '偏向'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'confucionismo',
      name: '儒家思想',
      category: '右翼',
      description: '把政治秩序建立在君主德行、礼制等级和孝道之上的学说，推崇贤能官僚和道德教化，胜过强制性法律或民众参与。',
      longDescription: '把政治秩序建立在君主德行、礼制等级和孝道之上的学说，推崇贤能官僚和道德教化，胜过强制性法律或民众参与。',
      phrase: '我希望秩序建立在君德、孝道和贤能官僚之上，而非强制法律或投票。',
      compatibility: 98
    },
    country: {
      countryId: 'tadjiquistao',
      name: '塔吉克斯坦',
      category: '世俗世袭独裁',
      description: '塔吉克斯坦自1992年起由拉赫蒙执政，权力逐步移交其子，反对党被取缔，打压伊斯兰主义者和头巾，经济靠侨汇和铝业，依赖俄中。',
      flagPath: '/countries/flags/tadjiquistao.png',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'confucio',
      name: '孔子',
      role: '儒家创始人',
      category: 'religioso',
      lifespan: '551–479 BC',
      description: '中国古代哲人孔子创立以德行、社会和谐、尊重等级和传统为基础的伦理，数千年来塑造中国文化、道德和政治。',
      imagePath: '/personalities/portraits/confucio.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 22,
        rightPercent: 78,
        dominantPole: '专制',
        intensity: '明显'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 59,
        rightPercent: 41,
        dominantPole: '公有',
        intensity: '偏向'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 24,
        rightPercent: 76,
        dominantPole: '传统主义',
        intensity: '明显'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'imperialismo',
      name: '帝国主义',
      category: '极右翼',
      description: '主张本国在领土、军事和经济上向其他民族和地区扩张、以军事和政治实力维持服务于宗主国利益的殖民地和势力范围的学说。',
      longDescription: '主张本国在领土、军事和经济上向其他民族和地区扩张、以军事和政治实力维持服务于宗主国利益的殖民地和势力范围的学说。',
      phrase: '我希望强大的国家扩张领土和世界影响力，以强大军事和经济实力为后盾。',
      compatibility: 98
    },
    country: {
      countryId: 'china-de-chiang-kai-shek',
      name: '蒋介石时期的中国',
      category: '民族主义一党共和国',
      description: '国民党统治大陆的中华民国：一党训政、民族主义和三民主义、新生活运动、清剿共产党、抗日战争，以及持续到1949年的内战。',
      flagPath: '/countries/flags/china-de-chiang-kai-shek.png',
      historical: true,
      period: '1928–1949',
      compatibility: 100
    },
    personality: {
      personalityId: 'chiang-kai-shek',
      name: '蒋介石',
      role: '国民党领袖',
      category: 'politico',
      lifespan: '1887–1975',
      description: '国民党和中华民国领导人蒋介石领导对共产党和日本占领的斗争，1949年败退后在台湾实行一党统治和戒严，坚决反共、威权发展。',
      imagePath: '/personalities/portraits/chiang-kai-shek.png',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 12,
        rightPercent: 88,
        dominantPole: '专制',
        intensity: '非常明显'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 39,
        rightPercent: 61,
        dominantPole: '私有',
        intensity: '偏向'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 12,
        rightPercent: 88,
        dominantPole: '传统主义',
        intensity: '非常明显'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'capitalismo-de-estado',
      name: '国家资本主义',
      category: '第三立场',
      description: '国家拥有或控制战略企业并在市场经济中以营利方式经营的制度，借主权基金、公共银行和计划使私人资本服从政府目标。',
      longDescription: '国家拥有或控制战略企业并在市场经济中以营利方式经营的制度，借主权基金、公共银行和计划使私人资本服从政府目标。',
      phrase: '我希望国家作为股东掌控战略部门，在市场中逐利竞争，让私人资本服从国家计划。',
      compatibility: 98
    },
    country: {
      countryId: 'tadjiquistao',
      name: '塔吉克斯坦',
      category: '世俗世袭独裁',
      description: '塔吉克斯坦自1992年起由拉赫蒙执政，权力逐步移交其子，反对党被取缔，打压伊斯兰主义者和头巾，经济靠侨汇和铝业，依赖俄中。',
      flagPath: '/countries/flags/tadjiquistao.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'chiang-ching-kuo',
      name: '蒋经国',
      role: '台湾总统',
      category: 'politico',
      lifespan: '1910–1988',
      description: '蒋介石之子，曾留苏，掌管国民党情治系统，历任台湾行政院长和总统（1978–88年），推行十大建设，晚年解除戒严、开启民主转型。',
      imagePath: '/personalities/portraits/chiang-ching-kuo.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 30,
        rightPercent: 70,
        dominantPole: '专制',
        intensity: '偏向'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 59,
        rightPercent: 41,
        dominantPole: '公有',
        intensity: '偏向'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 18,
        rightPercent: 82,
        dominantPole: '传统主义',
        intensity: '明显'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'minarquismo',
      name: '最小政府主义',
      category: '自由意志主义',
      description: '自由意志主义分支，主张国家仅限于警察、法院和国防，其余交给市场和私人积极性，保护个人权利而不压迫自由。',
      longDescription: '自由意志主义分支，主张国家仅限于警察、法院和国防，其余交给市场和私人积极性，保护个人权利而不压迫自由。',
      phrase: '我希望政府最小化，仅限警察、法院和国防，其余留给自由市场和私人积极性。',
      compatibility: 98
    },
    country: {
      countryId: 'suica-zug',
      name: '楚格州（瑞士）',
      category: '加密财政地区',
      description: '瑞士最小的州之一，也是全球税率最低的地区之一，楚格以低税吸引控股公司和基金会，是以太坊所在的“加密谷”，接受比特币缴税，实行州直接民主。',
      flagPath: '/countries/flags/suica-zug.png',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'milton-friedman',
      name: '米尔顿·弗里德曼',
      role: '货币主义之父',
      category: 'economista',
      lifespan: '1912–2006',
      description: '美国经济学家弗里德曼引领新自由主义和货币主义，认为自由市场、货币稳定和更小的政府是自由与繁荣的必要条件。',
      imagePath: '/personalities/portraits/milton-friedman.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 68,
        rightPercent: 32,
        dominantPole: '民主',
        intensity: '偏向'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: '私有',
        intensity: '非常明显'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 50,
        rightPercent: 50,
        dominantPole: '进步主义',
        intensity: '均衡'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarcodistributismo',
      name: '无政府分配主义',
      category: '无政府主义',
      description: '无政府主义与分配主义的综合，主张广泛分配财产和小规模生产，由没有国家和大垄断的自治社区和合作社组织。',
      longDescription: '无政府主义与分配主义的综合，主张广泛分配财产和小规模生产，由没有国家和大垄断的自治社区和合作社组织。',
      phrase: '我希望财产广泛分配给合作社和自治社区，小规模生产，没有国家和垄断。',
      compatibility: 98
    },
    country: {
      countryId: 'eua-oregon',
      name: '俄勒冈州（美国）',
      category: '生态进步地区',
      description: '西海岸州，俄勒冈实行邮寄投票和公民倡议，环保意识强、宗教色彩在全美最淡之列，毒品和协助死亡法律宽松，经济靠林业、科技和葡萄酒。',
      flagPath: '/countries/flags/eua-oregon.png',
      historical: false,
      period: '',
      compatibility: 91
    },
    personality: {
      personalityId: 'zhuangzi',
      name: '庄子',
      role: '道家哲学家',
      category: 'filosofo',
      lifespan: '约369–约286 BC',
      description: '战国道家哲人、《庄子》作者，推崇逍遥自在、相对主义和简朴自然的生活，拒绝出仕，鄙夷世俗道德和国家野心。',
      imagePath: '/personalities/portraits/zhuangzi.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 86,
        rightPercent: 14,
        dominantPole: '民主',
        intensity: '明显'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 48,
        rightPercent: 52,
        dominantPole: '私有',
        intensity: '均衡'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 73,
        rightPercent: 27,
        dominantPole: '进步主义',
        intensity: '明显'
      }
    ]
  }
];

const hi: ExampleResult[] = [
  {
    ideology: {
      ideologyId: 'marxismo-leninismo',
      name: 'मार्क्सवाद-लेनिनवाद',
      category: 'उग्र वामपंथ',
      description: 'मार्क्सवाद की क्रांतिकारी शाखा, जो अग्रदल द्वारा सत्ता पर क़ब्ज़े और सर्वहारा की तानाशाही, नियोजित अर्थव्यवस्था और सामूहिकीकरण की पैरवी करती है; 20वीं सदी के साम्यवादी शासनों की नींव।',
      longDescription: 'मार्क्सवाद की क्रांतिकारी शाखा, जो अग्रदल द्वारा सत्ता पर क़ब्ज़े और सर्वहारा की तानाशाही, नियोजित अर्थव्यवस्था और सामूहिकीकरण की पैरवी करती है; 20वीं सदी के साम्यवादी शासनों की नींव।',
      phrase: 'मुझे अग्रदल के शासन वाला समाज चाहिए, सर्वहारा की तानाशाही और नियोजित, सामूहिक अर्थव्यवस्था के साथ।',
      compatibility: 100
    },
    country: {
      countryId: 'china-maoista',
      name: 'माओवादी चीन',
      category: 'एकदलीय सामूहिकतावादी साम्यवाद',
      description: 'माओ के दौर में क्रांतिकारी चीन सामूहिक अर्थव्यवस्था और निरंतर जन-लामबंदी वाला एकदलीय कम्युनिस्ट राज्य था, जिसकी पहचान महान छलांग और सांस्कृतिक क्रांति जैसे अभियान रहे।',
      flagPath: '/countries/flags/china-maoista.png',
      historical: true,
      period: '1949–1976',
      compatibility: 96
    },
    personality: {
      personalityId: 'lenin',
      name: 'व्लादिमीर लेनिन',
      role: 'रूसी क्रांति के नेता',
      category: 'politico',
      lifespan: '1870–1924',
      description: '1917 की रूसी क्रांति के नेता और सोवियत संघ के संस्थापक लेनिन ने अग्रदल, सर्वहारा की तानाशाही और पूँजीवाद की अंतिम अवस्था के रूप में साम्राज्यवाद का सिद्धांत गढ़ा, जिसने 20वीं सदी का साम्यवाद आकार दिया।',
      imagePath: '/personalities/portraits/lenin.jpg',
      compatibility: 99
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'प्रतिनिधित्व',
        leftPole: 'लोकतंत्र',
        rightPole: 'निरंकुशता',
        leftPercent: 30,
        rightPercent: 70,
        dominantPole: 'निरंकुशता',
        intensity: 'झुकाव'
      },
      {
        axisId: 'economia',
        label: 'अर्थव्यवस्था',
        leftPole: 'सार्वजनिक',
        rightPole: 'निजी',
        leftPercent: 92,
        rightPercent: 8,
        dominantPole: 'सार्वजनिक',
        intensity: 'बहुत प्रबल'
      },
      {
        axisId: 'moral',
        label: 'नैतिकता',
        leftPole: 'प्रगतिशील',
        rightPole: 'परंपरावादी',
        leftPercent: 52,
        rightPercent: 48,
        dominantPole: 'प्रगतिशील',
        intensity: 'संतुलित'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'nacionalismo-progressista',
      name: 'प्रगतिशील राष्ट्रवाद',
      category: 'वामपंथ',
      description: 'राष्ट्रीय संप्रभुता, आर्थिक संरक्षण और जन-समावेश को प्रगतिशील सामाजिक सुधारों से जोड़ने वाली धारा, जो ऐसा राज्य चाहती है जो अधिकार, समानता और समावेश बढ़ाते हुए राष्ट्र की रक्षा करे।',
      longDescription: 'राष्ट्रीय संप्रभुता, आर्थिक संरक्षण और जन-समावेश को प्रगतिशील सामाजिक सुधारों से जोड़ने वाली धारा, जो ऐसा राज्य चाहती है जो अधिकार, समानता और समावेश बढ़ाते हुए राष्ट्र की रक्षा करे।',
      phrase: 'मुझे संप्रभु, आर्थिक रूप से संरक्षित राष्ट्र चाहिए, जो प्रगतिशील सामाजिक सुधारों से अधिकार और समानता बढ़ाए।',
      compatibility: 100
    },
    country: {
      countryId: 'cidade-do-mexico',
      name: 'मेक्सिको सिटी (मेक्सिको)',
      category: 'प्रगतिशील सामाजिक क्षेत्र',
      description: 'राजधानी और संघीय इकाई, 1997 से वाम शासित, अब मोरेना की क्लारा ब्रुगादा; गर्भपात (2007) और समलैंगिक विवाह (2009) वैध करने में अग्रणी, सामाजिक कार्यक्रम और भारी शहरी-सांस्कृतिक वज़न।',
      flagPath: '/countries/flags/cidade-do-mexico.png',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'jawaharlal-nehru',
      name: 'जवाहरलाल नेहरू',
      role: 'भारत के पहले प्रधानमंत्री',
      category: 'politico',
      lifespan: '1889–1964',
      description: 'स्वतंत्र भारत के पहले प्रधानमंत्री ने धर्मनिरपेक्ष लोकतांत्रिक गणराज्य रचा, फ़ेबियन-प्रेरित समाजवादी नियोजन व सरकारी औद्योगीकरण अपनाया, गुटनिरपेक्ष आंदोलन का नेतृत्व किया और कश्मीर व चीन से संघर्ष झेले।',
      imagePath: '/personalities/portraits/jawaharlal-nehru.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'प्रतिनिधित्व',
        leftPole: 'लोकतंत्र',
        rightPole: 'निरंकुशता',
        leftPercent: 88,
        rightPercent: 12,
        dominantPole: 'लोकतंत्र',
        intensity: 'बहुत प्रबल'
      },
      {
        axisId: 'economia',
        label: 'अर्थव्यवस्था',
        leftPole: 'सार्वजनिक',
        rightPole: 'निजी',
        leftPercent: 63,
        rightPercent: 37,
        dominantPole: 'सार्वजनिक',
        intensity: 'झुकाव'
      },
      {
        axisId: 'moral',
        label: 'नैतिकता',
        leftPole: 'प्रगतिशील',
        rightPole: 'परंपरावादी',
        leftPercent: 76,
        rightPercent: 24,
        dominantPole: 'प्रगतिशील',
        intensity: 'प्रबल'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'social-democracia',
      name: 'सामाजिक लोकतंत्र',
      category: 'वामपंथ',
      description: 'लोकतंत्र के ज़रिए पूँजीवाद और सामाजिक न्याय का मेल चाहने वाली धारा, जो असमानता घटाने के लिए विनियमित बाज़ार, मज़बूत कल्याणकारी राज्य, श्रम अधिकार और पुनर्वितरण की पैरवी करती है।',
      longDescription: 'लोकतंत्र के ज़रिए पूँजीवाद और सामाजिक न्याय का मेल चाहने वाली धारा, जो असमानता घटाने के लिए विनियमित बाज़ार, मज़बूत कल्याणकारी राज्य, श्रम अधिकार और पुनर्वितरण की पैरवी करती है।',
      phrase: 'मुझे विनियमित बाज़ार और मज़बूत कल्याणकारी राज्य वाला समाज चाहिए, लोकतांत्रिक तरीक़े से श्रम अधिकारों और पुनर्वितरण के साथ।',
      compatibility: 100
    },
    country: {
      countryId: 'islandia',
      name: 'आइसलैंड',
      category: 'सामाजिक-शांतिवादी गणतंत्र',
      description: 'नॉर्डिक संसदीय गणराज्य आइसलैंड स्थिर लोकतंत्र, कल्याणकारी राज्य, खुली बाज़ार अर्थव्यवस्था, बेहद धर्मनिरपेक्ष व प्रगतिशील समाज, गहरे संस्थागत भरोसे और स्थायी सेना के बिना शांतिपूर्ण विदेश नीति को जोड़ता है।',
      flagPath: '/countries/flags/islandia.png',
      historical: false,
      period: '',
      compatibility: 97
    },
    personality: {
      personalityId: 'enrico-berlinguer',
      name: 'एनरिको बर्लिंगुएर',
      role: 'यूरोकम्युनिज़्म के जनक',
      category: 'politico',
      lifespan: '1922–1984',
      description: 'इटली की कम्युनिस्ट पार्टी के नेता के रूप में बर्लिंगुएर ने समाजवाद का लोकतांत्रिक, बहुलवादी रास्ता सुझाया, सोवियत मॉडल से दूरी बनाई और ईसाई लोकतंत्रवादियों से "ऐतिहासिक समझौते" का प्रस्ताव रखा।',
      imagePath: '/personalities/portraits/enrico-berlinguer.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'प्रतिनिधित्व',
        leftPole: 'लोकतंत्र',
        rightPole: 'निरंकुशता',
        leftPercent: 83,
        rightPercent: 17,
        dominantPole: 'लोकतंत्र',
        intensity: 'प्रबल'
      },
      {
        axisId: 'economia',
        label: 'अर्थव्यवस्था',
        leftPole: 'सार्वजनिक',
        rightPole: 'निजी',
        leftPercent: 63,
        rightPercent: 37,
        dominantPole: 'सार्वजनिक',
        intensity: 'झुकाव'
      },
      {
        axisId: 'moral',
        label: 'नैतिकता',
        leftPole: 'प्रगतिशील',
        rightPole: 'परंपरावादी',
        leftPercent: 69,
        rightPercent: 31,
        dominantPole: 'प्रगतिशील',
        intensity: 'झुकाव'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'centrismo',
      name: 'मध्यमार्ग',
      category: 'मध्यमार्ग',
      description: 'वाम और दक्षिण के बीच संतुलन चाहने वाला राजनीतिक रुख़, जो संयम, व्यावहारिकता और सहमति को महत्व देता है और अतियों से बचने व क्रमिक सुधारों के लिए अलग-अलग धाराओं के तत्व जोड़ता है।',
      longDescription: 'वाम और दक्षिण के बीच संतुलन चाहने वाला राजनीतिक रुख़, जो संयम, व्यावहारिकता और सहमति को महत्व देता है और अतियों से बचने व क्रमिक सुधारों के लिए अलग-अलग धाराओं के तत्व जोड़ता है।',
      phrase: 'मुझे वाम और दक्षिण के बीच संयम और व्यावहारिकता चाहिए, जो अतियों से बचने वाले क्रमिक सुधारों में हर धारा का सर्वश्रेष्ठ जोड़े।',
      compatibility: 100
    },
    country: {
      countryId: 'alemanha',
      name: 'जर्मनी',
      category: 'सामाजिक-निर्यातक गणतंत्र',
      description: 'संसदीय संघीय गणराज्य जर्मनी यूरोप की सबसे बड़ी अर्थव्यवस्था है, सामाजिक बाज़ार अर्थव्यवस्था, मज़बूत निर्यात उद्योग और यूरोपीय संघ में केंद्रीय भूमिका के साथ, जहाँ लोकतांत्रिक स्थिरता और भू-राजनीतिक वज़न मिलते हैं।',
      flagPath: '/countries/flags/alemanha.gif',
      historical: false,
      period: '',
      compatibility: 97
    },
    personality: {
      personalityId: 'masaryk',
      name: 'तोमाश गारिग मसारिक',
      role: 'चेकोस्लोवाकिया के संस्थापक',
      category: 'politico',
      lifespan: '1850–1937',
      description: 'चेक राजनेता-दार्शनिक मसारिक चेकोस्लोवाकिया के संस्थापक और पहले राष्ट्रपति थे, जिन्होंने मानवतावादी लोकतंत्र, अल्पसंख्यक अधिकार और राष्ट्रीय राजनीति के आधार के रूप में नैतिक मूल्यों की पैरवी की।',
      imagePath: '/personalities/portraits/masaryk.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'प्रतिनिधित्व',
        leftPole: 'लोकतंत्र',
        rightPole: 'निरंकुशता',
        leftPercent: 76,
        rightPercent: 24,
        dominantPole: 'लोकतंत्र',
        intensity: 'प्रबल'
      },
      {
        axisId: 'economia',
        label: 'अर्थव्यवस्था',
        leftPole: 'सार्वजनिक',
        rightPole: 'निजी',
        leftPercent: 49,
        rightPercent: 51,
        dominantPole: 'निजी',
        intensity: 'संतुलित'
      },
      {
        axisId: 'moral',
        label: 'नैतिकता',
        leftPole: 'प्रगतिशील',
        rightPole: 'परंपरावादी',
        leftPercent: 52,
        rightPercent: 48,
        dominantPole: 'प्रगतिशील',
        intensity: 'संतुलित'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarcossindicalismo',
      name: 'अराजक श्रमिक संघवाद',
      category: 'अराजकतावादी',
      description: 'क्रांतिकारी यूनियनों को प्रत्यक्ष कार्रवाई और आम हड़ताल से पूँजीवाद उखाड़ने का आधार मानने वाली धारा, जो मुक्त, राज्य-विहीन समाज में उत्पादन को ख़ुद मज़दूरों से संगठित करती है।',
      longDescription: 'क्रांतिकारी यूनियनों को प्रत्यक्ष कार्रवाई और आम हड़ताल से पूँजीवाद उखाड़ने का आधार मानने वाली धारा, जो मुक्त, राज्य-विहीन समाज में उत्पादन को ख़ुद मज़दूरों से संगठित करती है।',
      phrase: 'मुझे क्रांतिकारी यूनियनें चाहिए जो प्रत्यक्ष कार्रवाई और आम हड़ताल से पूँजीवाद उखाड़ें और राज्य के बिना उत्पादन मज़दूरों के हाथ में दें।',
      compatibility: 100
    },
    country: {
      countryId: 'aragao-e-catalunha-anarquistas-revolucao-espanhola',
      name: 'अराजकतावादी आरागोन और कातालोनिया',
      category: 'सामूहिकतावादी-स्वप्रबंधित अराजकतावाद',
      description: 'स्पेनी क्रांति के दौरान आरागोन और कातालोनिया के इलाक़ों में ज़मीन और कारख़ानों के सामूहिकीकरण, मज़दूरों के स्वप्रबंधन और केंद्रीय राज्य के बिना सामाजिक संगठन का अराजकतावादी प्रयोग हुआ।',
      flagPath: '/countries/flags/aragao-e-catalunha-anarquistas-revolucao-espanhola.png',
      historical: true,
      period: '1936–1939',
      compatibility: 91
    },
    personality: {
      personalityId: 'elisee-reclus',
      name: 'एलीज़े रक्लू',
      role: 'अराजकतावादी भूगोलवेत्ता',
      category: 'teorico',
      lifespan: '1830–1905',
      description: 'फ़्रांसीसी भूगोलवेत्ता, कम्यूनार्ड और "सार्वभौम भूगोल" के लेखक। अराजक-साम्यवाद, राज्य व संपत्ति के उन्मूलन, शाकाहार, जनों की समानता और प्रकृति से सामंजस्य के पक्षधर।',
      imagePath: '/personalities/portraits/elisee-reclus.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'प्रतिनिधित्व',
        leftPole: 'लोकतंत्र',
        rightPole: 'निरंकुशता',
        leftPercent: 91,
        rightPercent: 9,
        dominantPole: 'लोकतंत्र',
        intensity: 'बहुत प्रबल'
      },
      {
        axisId: 'economia',
        label: 'अर्थव्यवस्था',
        leftPole: 'सार्वजनिक',
        rightPole: 'निजी',
        leftPercent: 86,
        rightPercent: 14,
        dominantPole: 'सार्वजनिक',
        intensity: 'प्रबल'
      },
      {
        axisId: 'moral',
        label: 'नैतिकता',
        leftPole: 'प्रगतिशील',
        rightPole: 'परंपरावादी',
        leftPercent: 88,
        rightPercent: 12,
        dominantPole: 'प्रगतिशील',
        intensity: 'बहुत प्रबल'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'nacionalismo',
      name: 'राष्ट्रवाद',
      category: 'दक्षिणपंथ',
      description: 'राष्ट्र को केंद्रीय मूल्य मानने वाली विचारधारा, जो उसकी संप्रभुता, एकता और पहचान की रक्षा करती और बाहरी प्रभावों व वैश्विकतावाद से आगे जनता और राष्ट्र-राज्य के हित रखती है।',
      longDescription: 'राष्ट्र को केंद्रीय मूल्य मानने वाली विचारधारा, जो उसकी संप्रभुता, एकता और पहचान की रक्षा करती और बाहरी प्रभावों व वैश्विकतावाद से आगे जनता और राष्ट्र-राज्य के हित रखती है।',
      phrase: 'मुझे राष्ट्रीय पहचान में घुला-मिला समाज चाहिए, मज़बूत व्यवस्था और जन-संप्रभुता के नाम पर बाहर से संरक्षित अर्थव्यवस्था के साथ।',
      compatibility: 100
    },
    country: {
      countryId: 'india',
      name: 'भारत',
      category: 'हिंदू-बहुल संघीय गणतंत्र',
      description: 'दुनिया का सबसे बड़ा लोकतंत्र, 1.4 अरब लोगों का संघीय संसदीय गणराज्य, 2014 से नरेंद्र मोदी और BJP का शासन, उभरता हिंदू राष्ट्रवाद, तेज़ी से बढ़ती अर्थव्यवस्था और रणनीतिक स्वायत्तता की विदेश नीति।',
      flagPath: '/countries/flags/india.png',
      historical: false,
      period: '',
      compatibility: 94
    },
    personality: {
      personalityId: 'friedrich-list',
      name: 'फ़्रीडरिख़ लिस्ट',
      role: 'संरक्षणवादी अर्थशास्त्री',
      category: 'economista',
      lifespan: '1789–1846',
      description: 'जर्मन अर्थशास्त्री लिस्ट ने आर्थिक राष्ट्रवाद और शिशु उद्योग की सुरक्षा की पैरवी की: पिछड़े देशों को विकसित होकर अमीर देशों तक पहुँचने के लिए शुल्क और मज़बूत राज्य चाहिए।',
      imagePath: '/personalities/portraits/friedrich-list.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'प्रतिनिधित्व',
        leftPole: 'लोकतंत्र',
        rightPole: 'निरंकुशता',
        leftPercent: 53,
        rightPercent: 47,
        dominantPole: 'लोकतंत्र',
        intensity: 'संतुलित'
      },
      {
        axisId: 'economia',
        label: 'अर्थव्यवस्था',
        leftPole: 'सार्वजनिक',
        rightPole: 'निजी',
        leftPercent: 48,
        rightPercent: 52,
        dominantPole: 'निजी',
        intensity: 'संतुलित'
      },
      {
        axisId: 'moral',
        label: 'नैतिकता',
        leftPole: 'प्रगतिशील',
        rightPole: 'परंपरावादी',
        leftPercent: 29,
        rightPercent: 71,
        dominantPole: 'परंपरावादी',
        intensity: 'झुकाव'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'nacionalismo-hindu',
      name: 'हिंदू राष्ट्रवाद',
      category: 'दक्षिणपंथ',
      description: 'सावरकर और गोलवलकर से आकार पाई हिंदुत्व धारा, जो भारतीय राष्ट्र को हिंदू संस्कृति से परिभाषित करती है और राष्ट्रीय एकता, मज़बूत राज्य, दृढ़ रक्षा, पारंपरिक मूल्य, धर्मांतरण पर सीमाएँ और आर्थिक आत्मनिर्भरता की पक्षधर है।',
      longDescription: 'सावरकर और गोलवलकर से आकार पाई हिंदुत्व धारा, जो भारतीय राष्ट्र को हिंदू संस्कृति से परिभाषित करती है और राष्ट्रीय एकता, मज़बूत राज्य, दृढ़ रक्षा, पारंपरिक मूल्य, धर्मांतरण पर सीमाएँ और आर्थिक आत्मनिर्भरता की पक्षधर है।',
      phrase: 'मुझे हिंदू सभ्यता से एकजुट भारत चाहिए, रक्षा में मज़बूत, व्यवस्था में दृढ़ और अपनी परंपराओं के प्रति निष्ठावान।',
      compatibility: 100
    },
    country: {
      countryId: 'india',
      name: 'भारत',
      category: 'हिंदू-बहुल संघीय गणतंत्र',
      description: 'दुनिया का सबसे बड़ा लोकतंत्र, 1.4 अरब लोगों का संघीय संसदीय गणराज्य, 2014 से नरेंद्र मोदी और BJP का शासन, उभरता हिंदू राष्ट्रवाद, तेज़ी से बढ़ती अर्थव्यवस्था और रणनीतिक स्वायत्तता की विदेश नीति।',
      flagPath: '/countries/flags/india.png',
      historical: false,
      period: '',
      compatibility: 93
    },
    personality: {
      personalityId: 'narendra-modi',
      name: 'नरेंद्र मोदी',
      role: 'भारत के प्रधानमंत्री',
      category: 'politico',
      lifespan: '1950–',
      description: '2014 से प्रधानमंत्री और BJP नेता मोदी हिंदू राष्ट्रवाद, बाज़ार सुधार व डिजिटल ढाँचे को संरक्षणवाद व कल्याण योजनाओं से जोड़ते हैं, सत्ता केंद्रित करते हैं, कश्मीर की स्वायत्तता हटाई और रणनीतिक स्वायत्तता के पक्षधर हैं।',
      imagePath: '/personalities/portraits/narendra-modi.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'प्रतिनिधित्व',
        leftPole: 'लोकतंत्र',
        rightPole: 'निरंकुशता',
        leftPercent: 57,
        rightPercent: 43,
        dominantPole: 'लोकतंत्र',
        intensity: 'संतुलित'
      },
      {
        axisId: 'economia',
        label: 'अर्थव्यवस्था',
        leftPole: 'सार्वजनिक',
        rightPole: 'निजी',
        leftPercent: 38,
        rightPercent: 62,
        dominantPole: 'निजी',
        intensity: 'झुकाव'
      },
      {
        axisId: 'moral',
        label: 'नैतिकता',
        leftPole: 'प्रगतिशील',
        rightPole: 'परंपरावादी',
        leftPercent: 25,
        rightPercent: 75,
        dominantPole: 'परंपरावादी',
        intensity: 'प्रबल'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'minarquismo',
      name: 'न्यूनतम राज्यवाद',
      category: 'स्वतंत्रतावादी',
      description: 'पुलिस, अदालत और रक्षा तक सीमित न्यूनतम राज्य की पैरवी करने वाली स्वतंत्रतावादी शाखा, जो बाक़ी सब बाज़ार और निजी पहल पर छोड़ती है, ताकि आज़ादी दबाए बिना व्यक्तिगत अधिकार बचें।',
      longDescription: 'पुलिस, अदालत और रक्षा तक सीमित न्यूनतम राज्य की पैरवी करने वाली स्वतंत्रतावादी शाखा, जो बाक़ी सब बाज़ार और निजी पहल पर छोड़ती है, ताकि आज़ादी दबाए बिना व्यक्तिगत अधिकार बचें।',
      phrase: 'मुझे पुलिस, अदालत और रक्षा तक सीमित न्यूनतम राज्य चाहिए, बाक़ी सब मुक्त बाज़ार और निजी पहल पर।',
      compatibility: 100
    },
    country: {
      countryId: 'eua-new-hampshire',
      name: 'न्यू हैम्पशायर (अमेरिका)',
      category: 'स्वतंत्रतावादी-कर क्षेत्र',
      description: 'पूर्वोत्तर अमेरिका का छोटा राज्य न्यू हैम्पशायर मज़बूत स्वतंत्रतावादी संस्कृति, कम कराधान, राज्य आयकर न होने और आज़ादी को सबसे ऊपर रखने वाले आदर्श-वाक्य के लिए जाना जाता है।',
      flagPath: '/countries/flags/eua-new-hampshire.png',
      historical: false,
      period: '',
      compatibility: 93
    },
    personality: {
      personalityId: 'robert-nozick',
      name: 'रॉबर्ट नोज़िक',
      role: 'स्वतंत्रतावादी दार्शनिक',
      category: 'filosofo',
      lifespan: '1938–2002',
      description: 'अमेरिकी दार्शनिक नोज़िक ने "अराजकता, राज्य और आदर्शलोक" में स्वतंत्रतावाद व न्यूनतम राज्य की रक्षा की: राज्य-सत्ता का औचित्य सिर्फ़ व्यक्तिगत अधिकारों की सुरक्षा है।',
      imagePath: '/personalities/portraits/robert-nozick.jpg',
      compatibility: 99
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'प्रतिनिधित्व',
        leftPole: 'लोकतंत्र',
        rightPole: 'निरंकुशता',
        leftPercent: 78,
        rightPercent: 22,
        dominantPole: 'लोकतंत्र',
        intensity: 'प्रबल'
      },
      {
        axisId: 'economia',
        label: 'अर्थव्यवस्था',
        leftPole: 'सार्वजनिक',
        rightPole: 'निजी',
        leftPercent: 9,
        rightPercent: 91,
        dominantPole: 'निजी',
        intensity: 'बहुत प्रबल'
      },
      {
        axisId: 'moral',
        label: 'नैतिकता',
        leftPole: 'प्रगतिशील',
        rightPole: 'परंपरावादी',
        leftPercent: 60,
        rightPercent: 40,
        dominantPole: 'प्रगतिशील',
        intensity: 'झुकाव'
      }
    ]
  }
];

const ja: ExampleResult[] = [
  {
    ideology: {
      ideologyId: 'socialismo-marxista',
      name: "マルクス主義",
      category: "急進左派",
      description: "歴史を階級闘争として分析し、生産手段の私有廃止と強い宗教批判を伴うプロレタリア革命による資本主義の克服を予見するマルクス本来の教義。",
      longDescription: "歴史を階級闘争として分析し、生産手段の私有廃止と強い宗教批判を伴うプロレタリア革命による資本主義の克服を予見するマルクス本来の教義。",
      phrase: "生産手段の私有を廃し、民衆の阿片である宗教を乗り越えるプロレタリア革命を望みます。",
      compatibility: 98
    },
    country: {
      countryId: 'segunda-republica-espanhola',
      name: "スペイン第二共和政",
      category: "紛争下の世俗議会制共和国",
      description: "保守の2年間、人民戦線の勝利、内戦が特徴。共和国は世俗主義と議会制民主主義を守り、ソ連と国際旅団の支援でフランコ派ファシズムと戦った。",
      flagPath: '/countries/flags/segunda-republica-espanhola.png',
      historical: true,
      period: '1933–1939',
      compatibility: 89
    },
    personality: {
      personalityId: 'karl-marx',
      name: "カール・マルクス",
      role: "科学的社会主義の父",
      category: 'economista',
      lifespan: '1818–1883',
      description: "史的唯物論と資本主義批判を築き、階級闘争と労働搾取を分析して、社会主義と共産主義の最大の典拠となった。",
      imagePath: '/personalities/portraits/karl-marx.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: "代表制",
        leftPole: "民主主義",
        rightPole: "独裁",
        leftPercent: 50,
        rightPercent: 50,
        dominantPole: "民主主義",
        intensity: "均衡"
      },
      {
        axisId: 'economia',
        label: "経済",
        leftPole: "公有",
        rightPole: "民営",
        leftPercent: 89,
        rightPercent: 11,
        dominantPole: "公有",
        intensity: "非常に強い"
      },
      {
        axisId: 'moral',
        label: "道徳",
        leftPole: "進歩主義",
        rightPole: "伝統主義",
        leftPercent: 72,
        rightPercent: 28,
        dominantPole: "進歩主義",
        intensity: "強い"
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'socialismo-liberal',
      name: "自由社会主義",
      category: "左派",
      description: "平等と社会正義という社会主義の目標を個人の自由と民主主義の擁護に結び、強い社会保護、多元主義、市民権、混合経済を組み合わせる潮流。",
      longDescription: "平等と社会正義という社会主義の目標を個人の自由と民主主義の擁護に結び、強い社会保護、多元主義、市民権、混合経済を組み合わせる潮流。",
      phrase: "民主的多元主義と混合経済をもち、社会主義の平等と完全な個人の自由を結ぶ社会を望みます。",
      compatibility: 98
    },
    country: {
      countryId: 'pais-de-gales',
      name: "ウェールズ（イギリス）",
      category: "労働党と民族派の構成国",
      description: "独自の議会（セネッド）をもつ英国の構成国。ウェールズ語と英語の公用二言語、脱工業の労働と組合の伝統、国民医療、2026年からプライド・カムリの政権。",
      flagPath: '/countries/flags/pais-de-gales.png',
      historical: false,
      period: '',
      compatibility: 98
    },
    personality: {
      personalityId: 'zohran-mamdani',
      name: "ゾーラン・マムダニ",
      role: "ニューヨーク市長",
      category: 'politico',
      lifespan: '1991–',
      description: "ウガンダ生まれの民主社会主義者。家賃凍結、市営食料品店、無料バス、移民保護を掲げつつ、就任後は警察本部長を留任させた。",
      imagePath: '/personalities/portraits/zohran-mamdani.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: "代表制",
        leftPole: "民主主義",
        rightPole: "独裁",
        leftPercent: 86,
        rightPercent: 14,
        dominantPole: "民主主義",
        intensity: "強い"
      },
      {
        axisId: 'economia',
        label: "経済",
        leftPole: "公有",
        rightPole: "民営",
        leftPercent: 82,
        rightPercent: 18,
        dominantPole: "公有",
        intensity: "強い"
      },
      {
        axisId: 'moral',
        label: "道徳",
        leftPole: "進歩主義",
        rightPole: "伝統主義",
        leftPercent: 85,
        rightPercent: 15,
        dominantPole: "進歩主義",
        intensity: "強い"
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'liberalismo-pragmatico',
      name: "実利的自由主義",
      category: "中道",
      description: "民主主義、個人の権利、市場経済を擁護しつつ政策を証拠で検証し、市場の失敗を正すなら規制、安全網、的を絞った介入を受け入れる自由主義。",
      longDescription: "民主主義、個人の権利、市場経済を擁護しつつ政策を証拠で検証し、市場の失敗を正すなら規制、安全網、的を絞った介入を受け入れる自由主義。",
      phrase: "効果が証拠で示されたときだけ規制と安全網を入れる、開かれた市場と自由貿易の自由民主主義を望みます。",
      compatibility: 98
    },
    country: {
      countryId: 'argentina',
      name: "アルゼンチン",
      category: "市場改革の連邦共和国",
      description: "大統領制の連邦共和国。2023年以降ミレイ政権のもと緊縮、規制緩和、民営化を進めつつ公共サービスを保ち、米国・イスラエルに寄りペロン主義と決別。",
      flagPath: '/countries/flags/argentina.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'bill-clinton',
      name: "ビル・クリントン",
      role: "第42代米大統領",
      category: 'politico',
      lifespan: '1946–',
      description: "財政規律と福祉改革を教育・技術投資と結ぶ「第三の道」を進め、NAFTAと中国のWTO加盟で貿易を開き、弾劾を受けた。",
      imagePath: '/personalities/portraits/bill-clinton.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: "代表制",
        leftPole: "民主主義",
        rightPole: "独裁",
        leftPercent: 74,
        rightPercent: 26,
        dominantPole: "民主主義",
        intensity: "強い"
      },
      {
        axisId: 'economia',
        label: "経済",
        leftPole: "公有",
        rightPole: "民営",
        leftPercent: 46,
        rightPercent: 54,
        dominantPole: "民営",
        intensity: "均衡"
      },
      {
        axisId: 'moral',
        label: "道徳",
        leftPole: "進歩主義",
        rightPole: "伝統主義",
        leftPercent: 56,
        rightPercent: 44,
        dominantPole: "進歩主義",
        intensity: "均衡"
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-direita',
      name: "右派ポピュリズム",
      category: "右派",
      description: "政治・文化エリートに対して民衆を動員し、民族主義、移民制限、伝統的価値、公的宗教、強い治安、反体制の経済実利を個人指導者のもとに結ぶ潮流。",
      longDescription: "政治・文化エリートに対して民衆を動員し、民族主義、移民制限、伝統的価値、公的宗教、強い治安、反体制の経済実利を個人指導者のもとに結ぶ潮流。",
      phrase: "管理された国境、伝統的価値、秩序を取り戻す指導者をもち、遠いエリートに対して団結した民衆を望みます。",
      compatibility: 98
    },
    country: {
      countryId: 'imperio-alemao',
      name: "ドイツ帝国",
      category: "立憲軍国主義王政",
      description: "1871〜1918年の帝国。プロイセン主導の連邦制、限定的な立憲君主制、帝国議会の男子普通選挙、皇帝と宰相の強い権限、急速な工業化、軍国主義をもつ新興大国。",
      flagPath: '/countries/flags/imperio-alemao.png',
      historical: true,
      period: '1871–1918',
      compatibility: 94
    },
    personality: {
      personalityId: 'donald-trump',
      name: "ドナルド・トランプ",
      role: "第47代米大統領",
      category: 'politico',
      lifespan: '1946–',
      description: "MAGA運動の国民ポピュリズムを率い、関税保護主義、厳しい移民政策、反体制の言説で右派を塗り替えた起業家・大統領。",
      imagePath: '/personalities/portraits/donald-trump.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: "代表制",
        leftPole: "民主主義",
        rightPole: "独裁",
        leftPercent: 39,
        rightPercent: 61,
        dominantPole: "独裁",
        intensity: "やや傾向"
      },
      {
        axisId: 'economia',
        label: "経済",
        leftPole: "公有",
        rightPole: "民営",
        leftPercent: 25,
        rightPercent: 75,
        dominantPole: "民営",
        intensity: "強い"
      },
      {
        axisId: 'moral',
        label: "道徳",
        leftPole: "進歩主義",
        rightPole: "伝統主義",
        leftPercent: 21,
        rightPercent: 79,
        dominantPole: "伝統主義",
        intensity: "強い"
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'neoliberalismo-autoritario',
      name: "権威主義的新自由主義",
      category: "極右",
      description: "軍事独裁下で急進的な自由市場政策を導入する体制。民営化、貿易開放、シカゴ学派の経済学者を用い、秩序と反共の名で組合、政党、反対派を制限する。",
      longDescription: "軍事独裁下で急進的な自由市場政策を導入する体制。民営化、貿易開放、シカゴ学派の経済学者を用い、秩序と反共の名で組合、政党、反対派を制限する。",
      phrase: "政治秩序と野党への制限を伴う強い政府のもと、開かれた市場、民営化、財政規律を望みます。",
      compatibility: 98
    },
    country: {
      countryId: 'chile-de-pinochet',
      name: "ピノチェト政権のチリ",
      category: "新自由主義軍事独裁",
      description: "1973年のクーデターで生まれた軍事独裁。厳しい政治弾圧と新自由主義的な自由市場改革の先駆的導入を結び、経済と記憶に深い跡を残した。",
      flagPath: '/countries/flags/chile-de-pinochet.png',
      historical: true,
      period: '1973–1990',
      compatibility: 98
    },
    personality: {
      personalityId: 'augusto-pinochet',
      name: "アウグスト・ピノチェト",
      role: "チリの独裁者",
      category: 'politico',
      lifespan: '1915–2006',
      description: "アジェンデを倒し、政治弾圧、権威主義的保守主義、新自由主義改革を結ぶ反共軍事政権を敷いた。",
      imagePath: '/personalities/portraits/augusto-pinochet.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: "代表制",
        leftPole: "民主主義",
        rightPole: "独裁",
        leftPercent: 14,
        rightPercent: 86,
        dominantPole: "独裁",
        intensity: "強い"
      },
      {
        axisId: 'economia',
        label: "経済",
        leftPole: "公有",
        rightPole: "民営",
        leftPercent: 12,
        rightPercent: 88,
        dominantPole: "民営",
        intensity: "非常に強い"
      },
      {
        axisId: 'moral',
        label: "道徳",
        leftPole: "進歩主義",
        rightPole: "伝統主義",
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: "伝統主義",
        intensity: "非常に強い"
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'fascismo',
      name: "ファシズム",
      category: "第三の立場",
      description: "民族の再生を掲げる超国家主義。自由主義とマルクス主義を退け、全体主義国家と単一の指導者を崇め、行動と暴力を再生の手段とし、民族を世俗宗教のように扱う。",
      longDescription: "民族の再生を掲げる超国家主義。自由主義とマルクス主義を退け、全体主義国家と単一の指導者を崇め、行動と暴力を再生の手段とし、民族を世俗宗教のように扱う。",
      phrase: "軍国主義、大衆動員、祖国に仕える協調組合をもつ、強い国家と唯一の指導者のもとの高揚した民族を望みます。",
      compatibility: 98
    },
    country: {
      countryId: 'china-ming',
      name: "明代の中国",
      category: "儒教王朝帝国",
      description: "朱元璋が再興した漢人の帝国。皇帝専制、科挙官僚、万里の長城、戸籍制度、海禁、農業基盤、鄭和の航海。",
      flagPath: '/countries/flags/china-ming.png',
      historical: true,
      period: '1368–1644',
      compatibility: 95
    },
    personality: {
      personalityId: 'mussolini',
      name: "ベニート・ムッソリーニ",
      role: "ファシズムの創始者",
      category: 'politico',
      lifespan: '1883–1945',
      description: "指導者崇拝と協調国家に立つ全体主義独裁としてイタリアを治めた。若い頃は無神論で反教権だったが、信仰より打算から1929年のラテラノ条約で教会と手を結んだ。",
      imagePath: '/personalities/portraits/mussolini.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: "代表制",
        leftPole: "民主主義",
        rightPole: "独裁",
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: "独裁",
        intensity: "非常に強い"
      },
      {
        axisId: 'economia',
        label: "経済",
        leftPole: "公有",
        rightPole: "民営",
        leftPercent: 66,
        rightPercent: 34,
        dominantPole: "公有",
        intensity: "やや傾向"
      },
      {
        axisId: 'moral',
        label: "道徳",
        leftPole: "進歩主義",
        rightPole: "伝統主義",
        leftPercent: 23,
        rightPercent: 77,
        dominantPole: "伝統主義",
        intensity: "強い"
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'minarquismo',
      name: "最小国家主義",
      category: "リバタリアン",
      description: "警察、裁判所、国防に限った最小国家を擁護し、残りを市場と民間に委ねて、自由を抑圧せず個人の権利を守るリバタリアンの一派。",
      longDescription: "警察、裁判所、国防に限った最小国家を擁護し、残りを市場と民間に委ねて、自由を抑圧せず個人の権利を守るリバタリアンの一派。",
      phrase: "警察、裁判所、国防に限った最小国家と、残りを自由市場と民間に委ねることを望みます。",
      compatibility: 98
    },
    country: {
      countryId: 'suica-zug',
      name: "ツーク州（スイス）",
      category: "暗号資産の租税優遇地域",
      description: "スイス最小の州で世界有数の低税地域。低税で持株会社や財団を集め、イーサリアムの「クリプトバレー」をもち、納税にビットコインを受け付ける。",
      flagPath: '/countries/flags/suica-zug.png',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'milton-friedman',
      name: "ミルトン・フリードマン",
      role: "マネタリズムの父",
      category: 'economista',
      lifespan: '1912–2006',
      description: "新自由主義とマネタリズムを率い、自由市場、通貨の安定、小さな国家を自由と繁栄の不可欠な条件として擁護した。",
      imagePath: '/personalities/portraits/milton-friedman.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: "代表制",
        leftPole: "民主主義",
        rightPole: "独裁",
        leftPercent: 68,
        rightPercent: 32,
        dominantPole: "民主主義",
        intensity: "やや傾向"
      },
      {
        axisId: 'economia',
        label: "経済",
        leftPole: "公有",
        rightPole: "民営",
        leftPercent: 11,
        rightPercent: 89,
        dominantPole: "民営",
        intensity: "非常に強い"
      },
      {
        axisId: 'moral',
        label: "道徳",
        leftPole: "進歩主義",
        rightPole: "伝統主義",
        leftPercent: 50,
        rightPercent: 50,
        dominantPole: "進歩主義",
        intensity: "均衡"
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarquismo',
      name: "アナキズム",
      category: "アナキスト",
      description: "国家とあらゆる強制的権威を退け、自発的結社、協力、自主管理による自由な社会組織を唱える思想。自由と平等を中心の価値とする。",
      longDescription: "国家とあらゆる強制的権威を退け、自発的結社、協力、自主管理による自由な社会組織を唱える思想。自由と平等を中心の価値とする。",
      phrase: "自発的結社と相互扶助で組織され、自由と平等があらゆる強制的権威に取って代わる無国家社会を望みます。",
      compatibility: 98
    },
    country: {
      countryId: 'aragao-e-catalunha-anarquistas-revolucao-espanhola',
      name: "アナキストのアラゴンとカタルーニャ",
      category: "集産主義的自主管理アナキズム",
      description: "スペイン革命期のアラゴンとカタルーニャでは、土地と工場の集団化、労働者自主管理、中央国家なき社会組織というアナキズムの実験が行われた。",
      flagPath: '/countries/flags/aragao-e-catalunha-anarquistas-revolucao-espanhola.png',
      historical: true,
      period: '1936–1939',
      compatibility: 98
    },
    personality: {
      personalityId: 'bakunin',
      name: "ミハイル・バクーニン",
      role: "集産主義アナキズムの祖",
      category: 'teorico',
      lifespan: '1814–1876',
      description: "ロシアの革命家。国家と権威主義的マルクス主義に抗し、自発的社会革命と共同体・労働者の自由な連合を唱えた大理論家。",
      imagePath: '/personalities/portraits/bakunin.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: "代表制",
        leftPole: "民主主義",
        rightPole: "独裁",
        leftPercent: 80,
        rightPercent: 20,
        dominantPole: "民主主義",
        intensity: "強い"
      },
      {
        axisId: 'economia',
        label: "経済",
        leftPole: "公有",
        rightPole: "民営",
        leftPercent: 81,
        rightPercent: 19,
        dominantPole: "公有",
        intensity: "強い"
      },
      {
        axisId: 'moral',
        label: "道徳",
        leftPole: "進歩主義",
        rightPole: "伝統主義",
        leftPercent: 81,
        rightPercent: 19,
        dominantPole: "進歩主義",
        intensity: "強い"
      }
    ]
  }
];

export const EXAMPLE_RESULTS: ExampleResult[] = LANG === 'pt' ? pt : LANG === 'es' ? es : LANG === 'de' ? de : LANG === 'it' ? it : LANG === 'ru' ? ru : LANG === 'fr' ? fr : LANG === 'zh' ? zh : LANG === 'hi' ? hi : LANG === 'ja' ? ja : en;
