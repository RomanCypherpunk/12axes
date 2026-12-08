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
      longDescription: 'Doutrina original de Marx, que analisa a história como luta de classes e prevê a superação do capitalismo pela revolução do proletariado, com abolição da propriedade privada dos meios de produção e forte crítica à religião. A compatibilidade indica proximidade entre suas respostas e esse perfil.',
      phrase: 'Quero a revolução do proletariado, abolindo a propriedade privada dos meios de produção e superando a religião como ópio do povo.',
      compatibility: 99
    },
    country: {
      countryId: 'berlim',
      name: 'Berlim (Alemanha)',
      category: 'Cidade-estado progressista-metropolitana',
      description: 'Capital e cidade-estado, Berlim elegeu em 2026 a Linke como força mais votada pela primeira vez. Destaca-se por política de aluguéis intervencionista (referendo de 2021 pela desapropriação de grandes locadoras), cultura boêmia e imigração diversa.',
      flagPath: '/countries/flags/berlim.png',
      historical: false,
      period: '',
      compatibility: 87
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
        leftPercent: 85,
        rightPercent: 15,
        dominantPole: 'Público',
        intensity: 'Forte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 77,
        rightPercent: 23,
        dominantPole: 'Progressista',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-esquerda',
      name: 'Populismo de Esquerda',
      category: 'Esquerda',
      description: 'Corrente que mobiliza o povo contra elites econômicas, defendendo redistribuição, controle público, soberania nacional, democracia plebiscitária e políticas sociais amplas em linguagem antiestablishment e popular.',
      longDescription: 'Corrente que mobiliza o povo contra elites econômicas, defendendo redistribuição, controle público, soberania nacional, democracia plebiscitária e políticas sociais amplas em linguagem antiestablishment e popular. A compatibilidade indica proximidade entre suas respostas e esse perfil.',
      phrase: 'Quero o povo mobilizado contra as elites econômicas, com plebiscitos populares e o Estado redistribuindo riqueza aos de baixo.',
      compatibility: 98
    },
    country: {
      countryId: 'pais-de-gales',
      name: 'País de Gales (Reino Unido)',
      category: 'Nação constituinte trabalhista-nacionalista',
      description: 'País constituinte do Reino Unido com parlamento próprio (Senedd), Gales combina bilinguismo oficial em língua galesa, tradição trabalhista e sindical nas regiões pós-industriais, saúde pública gratuita e governo nacionalista do Plaid Cymru desde 2026.',
      flagPath: '/countries/flags/pais-de-gales.png',
      historical: false,
      period: '',
      compatibility: 90
    },
    personality: {
      personalityId: 'lula-da-silva',
      name: 'Lula da Silva',
      role: 'Presidente do Brasil',
      category: 'politico',
      lifespan: '1945–',
      description: 'Estadista brasileiro, Lula ascendeu do sindicalismo à presidência do Brasil, liderando a esquerda com programas sociais, políticas de combate à pobreza e um projeto de desenvolvimento com forte presença do Estado.',
      imagePath: '/personalities/portraits/lula-da-silva.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 66,
        rightPercent: 34,
        dominantPole: 'Democracia',
        intensity: 'Inclinado'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: 'Público',
        intensity: 'Muito forte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 75,
        rightPercent: 25,
        dominantPole: 'Progressista',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'terceira-via',
      name: 'Terceira Via',
      category: 'Centro',
      description: 'Renovação da centro-esquerda nos anos 1990, com Blair, Clinton e Giddens, que aceita o mercado globalizado e a disciplina fiscal, troca assistência por ativação para o trabalho, é dura com o crime e apoia intervenções liberais.',
      longDescription: 'Renovação da centro-esquerda nos anos 1990, com Blair, Clinton e Giddens, que aceita o mercado globalizado e a disciplina fiscal, troca assistência por ativação para o trabalho, é dura com o crime e apoia intervenções liberais. A compatibilidade indica proximidade entre suas respostas e esse perfil.',
      phrase: 'Quero um mercado globalizado com um Estado que invista em educação, troque assistência por trabalho e seja duro com o crime e suas causas.',
      compatibility: 98
    },
    country: {
      countryId: 'inglaterra',
      name: 'Inglaterra (Reino Unido)',
      category: 'Nação constituinte liberal-conservadora',
      description: 'Maior país constituinte do Reino Unido, a Inglaterra é governada diretamente por Westminster, sem parlamento próprio, com Igreja Anglicana oficial, serviço de saúde público (NHS), centro financeiro em Londres e maioria pelo Brexit e crescente voto populista.',
      flagPath: '/countries/flags/inglaterra.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'macron',
      name: 'Emmanuel Macron',
      role: 'Presidente da França',
      category: 'politico',
      lifespan: '1977–',
      description: 'Estadista francês, Macron chegou à presidência da França como reformador centrista e liberal, defendendo o mercado, a integração europeia e reformas econômicas, buscando superar a divisão tradicional entre esquerda e direita.',
      imagePath: '/personalities/portraits/macron.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 74,
        rightPercent: 26,
        dominantPole: 'Democracia',
        intensity: 'Forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 53,
        rightPercent: 47,
        dominantPole: 'Público',
        intensity: 'Equilibrado'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 76,
        rightPercent: 24,
        dominantPole: 'Progressista',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-direita',
      name: 'Populismo de Direita',
      category: 'Direita',
      description: 'Corrente que mobiliza o povo contra elites políticas e culturais, combinando nacionalismo, restrição migratória, valores tradicionais, religião pública, segurança forte e pragmatismo econômico antiestablishment em torno de...',
      longDescription: 'Corrente que mobiliza o povo contra elites políticas e culturais, combinando nacionalismo, restrição migratória, valores tradicionais, religião pública, segurança forte e pragmatismo econômico antiestablishment em torno de líderes personalistas. A compatibilidade indica proximidade entre suas respostas e esse perfil.',
      phrase: 'Quero um povo unido contra elites distantes dele, com fronteiras controladas, valores tradicionais e um líder que restabeleça a ordem.',
      compatibility: 99
    },
    country: {
      countryId: 'polonia',
      name: 'Polônia',
      category: 'República nacional-católica',
      description: 'República parlamentarista do Leste Europeu, a Polônia combina democracia, forte identidade católica e nacionalista e economia de mercado em crescimento, com política marcada por tensões entre conservadorismo e liberalismo.',
      flagPath: '/countries/flags/polonia.png',
      historical: false,
      period: '',
      compatibility: 91
    },
    personality: {
      personalityId: 'donald-trump',
      name: 'Donald Trump',
      role: '47º Presidente dos EUA',
      category: 'politico',
      lifespan: '1946–',
      description: 'Empresário e presidente dos Estados Unidos, Trump lidera o populismo nacionalista do movimento MAGA, com protecionismo tarifário, política migratória restritiva e retórica anti-establishment que redefiniu a direita.',
      imagePath: '/personalities/portraits/donald-trump.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 49,
        rightPercent: 51,
        dominantPole: 'Autocracia',
        intensity: 'Equilibrado'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 35,
        rightPercent: 65,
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
      ideologyId: 'neoliberalismo-autoritario',
      name: 'Neoliberalismo Autoritário',
      category: 'Extrema Direita',
      description: 'Regime que implanta o livre mercado radical sob uma ditadura militar, com privatizações, abertura comercial e economistas da Escola de Chicago, restringindo sindicatos, partidos e opositores em nome da ordem e do anticomunismo.',
      longDescription: 'Regime que implanta o livre mercado radical sob uma ditadura militar, com privatizações, abertura comercial e economistas da Escola de Chicago, restringindo sindicatos, partidos e opositores em nome da ordem e do anticomunismo. A compatibilidade indica proximidade entre suas respostas e esse perfil.',
      phrase: 'Quero implantar mercados abertos, privatizações e disciplina fiscal sob um governo forte, com ordem política e restrições à oposição.',
      compatibility: 99
    },
    country: {
      countryId: 'bahrein',
      name: 'Bahrein',
      category: 'Monarquia sunita do Golfo',
      description: 'Monarquia do Golfo Pérsico governada pela dinastia sunita Al Khalifa sobre maioria xiita, o Bahrein combina centro financeiro liberalizado, parlamento de poderes limitados, repressão à oposição desde 2011 e alinhamento com Arábia Saudita e EUA.',
      flagPath: '/countries/flags/bahrein.gif',
      historical: false,
      period: '',
      compatibility: 91
    },
    personality: {
      personalityId: 'augusto-pinochet',
      name: 'Augusto Pinochet',
      role: 'Ditador do Chile',
      category: 'politico',
      lifespan: '1915–2006',
      description: 'General e ditador chileno, Pinochet derrubou Allende e instaurou um regime militar anticomunista, combinando repressão política, conservadorismo autoritário e reformas neoliberais.',
      imagePath: '/personalities/portraits/augusto-pinochet.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 4,
        rightPercent: 96,
        dominantPole: 'Autocracia',
        intensity: 'Muito forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 17,
        rightPercent: 83,
        dominantPole: 'Privado',
        intensity: 'Forte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 10,
        rightPercent: 90,
        dominantPole: 'Tradicionalista',
        intensity: 'Muito forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'fascismo',
      name: 'Fascismo',
      category: 'Terceira Posição',
      description: 'Doutrina ultranacionalista de renascimento nacional que rejeita liberalismo e marxismo, exalta o Estado totalitário e a liderança de um chefe único, vê na ação e na violência um meio de regeneração e trata a nação como religião...',
      longDescription: 'Doutrina ultranacionalista de renascimento nacional que rejeita liberalismo e marxismo, exalta o Estado totalitário e a liderança de um chefe único, vê na ação e na violência um meio de regeneração e trata a nação como religião secular, com variantes além do regime italiano que lhe deu nome. A compatibilidade indica proximidade entre suas respostas e esse perfil.',
      phrase: 'Quero uma nação exaltada sob Estado forte e líder único, com militarismo, mobilização de massas e corporações a serviço da pátria.',
      compatibility: 98
    },
    country: {
      countryId: 'russia',
      name: 'Rússia',
      category: 'Autoritarismo estatal-rentista',
      description: 'República presidencialista euroasiática, a Rússia concentra o poder num regime autoritário e nacionalista, com economia dependente de recursos naturais, forte aparato militar e política externa de confronto com o Ocidente.',
      flagPath: '/countries/flags/russia.gif',
      historical: false,
      period: '',
      compatibility: 93
    },
    personality: {
      personalityId: 'mussolini',
      name: 'Benito Mussolini',
      role: 'Fundador do fascismo',
      category: 'politico',
      lifespan: '1883–1945',
      description: 'Criador do fascismo, Mussolini governou a Itália como ditadura totalitária de culto ao líder e Estado corporativo. Ateu e anticlerical na juventude, fez da Igreja aliada política pelo Pacto de Latrão de 1929, por conveniência mais que por fé.',
      imagePath: '/personalities/portraits/mussolini.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Autocracia',
        intensity: 'Muito forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 80,
        rightPercent: 20,
        dominantPole: 'Público',
        intensity: 'Forte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 10,
        rightPercent: 90,
        dominantPole: 'Tradicionalista',
        intensity: 'Muito forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarcocapitalismo',
      name: 'Anarcocapitalismo',
      category: 'Libertário',
      description: 'Corrente que propõe abolir o Estado e organizar toda a sociedade por contratos e mercados livres, com segurança, justiça e serviços fornecidos por empresas privadas em concorrência, sob propriedade absoluta.',
      longDescription: 'Corrente que propõe abolir o Estado e organizar toda a sociedade por contratos e mercados livres, com segurança, justiça e serviços fornecidos por empresas privadas em concorrência, sob propriedade absoluta. A compatibilidade indica proximidade entre suas respostas e esse perfil.',
      phrase: 'Quero abolir o Estado e organizar tudo por contratos e mercados livres, com segurança e justiça vendidas por empresas privadas.',
      compatibility: 99
    },
    country: {
      countryId: 'eua-new-hampshire',
      name: 'New Hampshire (Estados Unidos)',
      category: 'Região libertária-fiscal',
      description: 'Pequeno estado do nordeste dos Estados Unidos, New Hampshire é conhecido por sua forte cultura libertária, baixa tributação, ausência de imposto de renda estadual e lema que exalta a liberdade acima de tudo.',
      flagPath: '/countries/flags/eua-new-hampshire.png',
      historical: false,
      period: '',
      compatibility: 87
    },
    personality: {
      personalityId: 'rothbard',
      name: 'Murray Rothbard',
      role: 'Pai do anarcocapitalismo',
      category: 'economista',
      lifespan: '1926–1995',
      description: 'Economista norte-americano, Rothbard foi o principal formulador do anarcocapitalismo, defendendo a abolição do Estado, a propriedade privada absoluta e o fornecimento de segurança e justiça pelo livre mercado.',
      imagePath: '/personalities/portraits/rothbard.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 87,
        rightPercent: 13,
        dominantPole: 'Democracia',
        intensity: 'Forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Privado',
        intensity: 'Muito forte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 65,
        rightPercent: 35,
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
      longDescription: 'Filosofia que rejeita o Estado e toda autoridade coercitiva, defendendo a organização livre da sociedade por associações voluntárias, cooperação e autogestão, com liberdade e igualdade como valores centrais. A compatibilidade indica proximidade entre suas respostas e esse perfil.',
      phrase: 'Quero uma sociedade sem Estado, organizada por associações voluntárias e apoio mútuo, onde liberdade e igualdade substituem toda autoridade coercitiva.',
      compatibility: 95
    },
    country: {
      countryId: 'eua-oregon',
      name: 'Oregon (Estados Unidos)',
      category: 'Região ecológica-progressista',
      description: 'Estado da Costa Oeste, o Oregon combina voto por correio, iniciativas populares, ambientalismo e uma das populações menos religiosas do país, com leis liberais sobre drogas e morte assistida e economia de florestas, tecnologia e vinhos.',
      flagPath: '/countries/flags/eua-oregon.png',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'bakunin',
      name: 'Mikhail Bakunin',
      role: 'Pai do anarquismo coletivista',
      category: 'teorico',
      lifespan: '1814–1876',
      description: 'Revolucionário russo, Bakunin foi o grande teórico do anarquismo coletivista, opondo-se ao Estado e ao marxismo autoritário e defendendo a revolução social espontânea e a livre federação de comunidades e trabalhadores.',
      imagePath: '/personalities/portraits/bakunin.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representação',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 67,
        rightPercent: 33,
        dominantPole: 'Democracia',
        intensity: 'Inclinado'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 73,
        rightPercent: 27,
        dominantPole: 'Público',
        intensity: 'Forte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressista',
        rightPole: 'Tradicionalista',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: 'Progressista',
        intensity: 'Muito forte'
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
      longDescription: 'Marx\'s original doctrine, analyzing history as class struggle and predicting capitalism\'s overcoming through proletarian revolution, with abolition of private ownership of the means of production and strong criticism of religion. Compatibility indicates how close your answers are to this profile.',
      phrase: 'I want the proletarian revolution, abolishing private ownership of the means of production and overcoming religion as the opium of the people.',
      compatibility: 99
    },
    country: {
      countryId: 'berlim',
      name: 'Berlin (Germany)',
      category: 'Progressive metropolitan city-state',
      description: 'Germany\'s capital and a city-state, Berlin made Die Linke its strongest party for the first time in 2026. It stands out for interventionist rent policy (a 2021 referendum to expropriate large landlords), bohemian culture and diverse immigration.',
      flagPath: '/countries/flags/berlim.png',
      historical: false,
      period: '',
      compatibility: 87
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
        leftPercent: 51,
        rightPercent: 49,
        dominantPole: 'Democracy',
        intensity: 'Balanced'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 85,
        rightPercent: 15,
        dominantPole: 'Public',
        intensity: 'Strong'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 77,
        rightPercent: 23,
        dominantPole: 'Progressive',
        intensity: 'Strong'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-esquerda',
      name: 'Left-Wing Populism',
      category: 'Left',
      description: 'Current that mobilizes the people against economic elites, defending redistribution, public control, national sovereignty, plebiscitary democracy, and broad social policy in popular anti-establishment language.',
      longDescription: 'Current that mobilizes the people against economic elites, defending redistribution, public control, national sovereignty, plebiscitary democracy, and broad social policy in popular anti-establishment language. Compatibility indicates how close your answers are to this profile.',
      phrase: 'I want the people mobilized against economic elites, with popular plebiscites and the state redistributing wealth to those below.',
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
      compatibility: 90
    },
    personality: {
      personalityId: 'lula-da-silva',
      name: 'Lula da Silva',
      role: 'President of Brazil',
      category: 'politico',
      lifespan: '1945–',
      description: 'A Brazilian statesman, Lula rose from union activism to Brazil\'s presidency, leading the left with social programs, anti-poverty policies, and a development project with a strong state presence.',
      imagePath: '/personalities/portraits/lula-da-silva.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representation',
        leftPole: 'Democracy',
        rightPole: 'Autocracy',
        leftPercent: 66,
        rightPercent: 34,
        dominantPole: 'Democracy',
        intensity: 'Leaning'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: 'Public',
        intensity: 'Very strong'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 75,
        rightPercent: 25,
        dominantPole: 'Progressive',
        intensity: 'Strong'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'terceira-via',
      name: 'Third Way',
      category: 'Center',
      description: '1990s renewal of the center-left under Blair, Clinton and Giddens that accepts globalized markets and fiscal discipline, replaces welfare with work activation, is tough on crime and backs liberal interventions.',
      longDescription: '1990s renewal of the center-left under Blair, Clinton and Giddens that accepts globalized markets and fiscal discipline, replaces welfare with work activation, is tough on crime and backs liberal interventions. Compatibility indicates how close your answers are to this profile.',
      phrase: 'I want a globalized market with a state that invests in education, trades welfare for work, and is tough on crime and its causes.',
      compatibility: 98
    },
    country: {
      countryId: 'inglaterra',
      name: 'England (United Kingdom)',
      category: 'Liberal-conservative constituent country',
      description: 'The largest constituent country of the United Kingdom, England is governed directly by Westminster with no parliament of its own, with an established Church of England, a public health service (NHS), a financial centre in London, a Brexit majority and a growing populist vote.',
      flagPath: '/countries/flags/inglaterra.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'macron',
      name: 'Emmanuel Macron',
      role: 'President of France',
      category: 'politico',
      lifespan: '1977–',
      description: 'A French statesman, Macron reached France\'s presidency as a centrist, liberal reformer, defending markets, European integration, and economic reforms, seeking to overcome the traditional divide between left and right.',
      imagePath: '/personalities/portraits/macron.jpg',
      compatibility: 97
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
        leftPercent: 53,
        rightPercent: 47,
        dominantPole: 'Public',
        intensity: 'Balanced'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 76,
        rightPercent: 24,
        dominantPole: 'Progressive',
        intensity: 'Strong'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-direita',
      name: 'Right-Wing Populism',
      category: 'Right',
      description: 'Current that mobilizes the people against political and cultural elites, combining nationalism, immigration restriction, traditional values, public religion, strong security, and anti-establishment economic pragmatism around...',
      longDescription: 'Current that mobilizes the people against political and cultural elites, combining nationalism, immigration restriction, traditional values, public religion, strong security, and anti-establishment economic pragmatism around personalist leaders. Compatibility indicates how close your answers are to this profile.',
      phrase: 'I want a people united against elites distant from them, with controlled borders, traditional values and a leader who restores order.',
      compatibility: 99
    },
    country: {
      countryId: 'polonia',
      name: 'Poland',
      category: 'National-Catholic republic',
      description: 'A parliamentary republic in Eastern Europe, Poland combines democracy, a strong Catholic and nationalist identity, and a growing market economy, with politics marked by tensions between conservatism and liberalism.',
      flagPath: '/countries/flags/polonia.png',
      historical: false,
      period: '',
      compatibility: 91
    },
    personality: {
      personalityId: 'donald-trump',
      name: 'Donald Trump',
      role: '47th U.S. President',
      category: 'politico',
      lifespan: '1946–',
      description: 'An entrepreneur and US president, Trump leads the nationalist populism of the MAGA movement, with tariff protectionism, restrictive immigration policy, and anti-establishment rhetoric that redefined the right.',
      imagePath: '/personalities/portraits/donald-trump.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representation',
        leftPole: 'Democracy',
        rightPole: 'Autocracy',
        leftPercent: 49,
        rightPercent: 51,
        dominantPole: 'Autocracy',
        intensity: 'Balanced'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 35,
        rightPercent: 65,
        dominantPole: 'Private',
        intensity: 'Leaning'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 8,
        rightPercent: 92,
        dominantPole: 'Traditionalist',
        intensity: 'Very strong'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'neoliberalismo-autoritario',
      name: 'Authoritarian Neoliberalism',
      category: 'Far-Right',
      description: 'Regime that introduces radical free-market policies under a military dictatorship, with privatizations, trade opening and Chicago School economists, restricting unions, parties and opponents in the name of order and anticommunism.',
      longDescription: 'Regime that introduces radical free-market policies under a military dictatorship, with privatizations, trade opening and Chicago School economists, restricting unions, parties and opponents in the name of order and anticommunism. Compatibility indicates how close your answers are to this profile.',
      phrase: 'I want open markets, privatizations and fiscal discipline under a strong government, with political order and restrictions on the opposition.',
      compatibility: 99
    },
    country: {
      countryId: 'bahrein',
      name: 'Bahrain',
      category: 'Sunni Gulf monarchy',
      description: 'A Persian Gulf monarchy ruled by the Sunni Al Khalifa dynasty over a Shia majority, Bahrain combines a liberalized financial hub, a parliament with limited powers, repression of the opposition since 2011, and alignment with Saudi Arabia and the US.',
      flagPath: '/countries/flags/bahrein.gif',
      historical: false,
      period: '',
      compatibility: 91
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
        leftPercent: 4,
        rightPercent: 96,
        dominantPole: 'Autocracy',
        intensity: 'Very strong'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 17,
        rightPercent: 83,
        dominantPole: 'Private',
        intensity: 'Strong'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 10,
        rightPercent: 90,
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
      description: 'Ultranationalist doctrine of national rebirth that rejects liberalism and Marxism, exalts the totalitarian state and the leadership of a single chief, sees action and violence as a means of regeneration, and treats the nation as...',
      longDescription: 'Ultranationalist doctrine of national rebirth that rejects liberalism and Marxism, exalts the totalitarian state and the leadership of a single chief, sees action and violence as a means of regeneration, and treats the nation as a secular religion, with variants beyond the Italian regime that gave it its name. Compatibility indicates how close your answers are to this profile.',
      phrase: 'I want a nation exalted under a strong state and a single leader, with militarism, mass mobilization and corporations serving the fatherland.',
      compatibility: 98
    },
    country: {
      countryId: 'russia',
      name: 'Russia',
      category: 'Statist-rentier authoritarianism',
      description: 'A Eurasian presidential republic, Russia concentrates power in an authoritarian, nationalist regime, with an economy dependent on natural resources, a strong military apparatus, and a foreign policy of confrontation with the West.',
      flagPath: '/countries/flags/russia.gif',
      historical: false,
      period: '',
      compatibility: 93
    },
    personality: {
      personalityId: 'mussolini',
      name: 'Benito Mussolini',
      role: 'Founder of fascism',
      category: 'politico',
      lifespan: '1883–1945',
      description: 'The creator of fascism, Mussolini ruled Italy as a totalitarian dictatorship built on a leader cult and a corporatist state. An atheist and anticlerical in his youth, he made the Church a political ally through the 1929 Lateran Pacts, more from expediency than faith.',
      imagePath: '/personalities/portraits/mussolini.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representation',
        leftPole: 'Democracy',
        rightPole: 'Autocracy',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Autocracy',
        intensity: 'Very strong'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 80,
        rightPercent: 20,
        dominantPole: 'Public',
        intensity: 'Strong'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 10,
        rightPercent: 90,
        dominantPole: 'Traditionalist',
        intensity: 'Very strong'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarcocapitalismo',
      name: 'Anarcho-Capitalism',
      category: 'Libertarian',
      description: 'Current that proposes abolishing the state and organizing all of society through contracts and free markets, with security, justice, and services provided by competing private companies under absolute property rights.',
      longDescription: 'Current that proposes abolishing the state and organizing all of society through contracts and free markets, with security, justice, and services provided by competing private companies under absolute property rights. Compatibility indicates how close your answers are to this profile.',
      phrase: 'I want to abolish the state and organize everything through contracts and free markets, with security and justice sold by private companies.',
      compatibility: 99
    },
    country: {
      countryId: 'eua-new-hampshire',
      name: 'New Hampshire (United States)',
      category: 'Libertarian-fiscal region',
      description: 'A small state in the northeastern United States, New Hampshire is known for its strong libertarian culture, low taxation, absence of a state income tax, and a motto that exalts liberty above all.',
      flagPath: '/countries/flags/eua-new-hampshire.png',
      historical: false,
      period: '',
      compatibility: 87
    },
    personality: {
      personalityId: 'rothbard',
      name: 'Murray Rothbard',
      role: 'Father of anarcho-capitalism',
      category: 'economista',
      lifespan: '1926–1995',
      description: 'An American economist, Rothbard was the main formulator of anarcho-capitalism, defending the abolition of the state, absolute private property, and the provision of security and justice by the free market.',
      imagePath: '/personalities/portraits/rothbard.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representation',
        leftPole: 'Democracy',
        rightPole: 'Autocracy',
        leftPercent: 87,
        rightPercent: 13,
        dominantPole: 'Democracy',
        intensity: 'Strong'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Private',
        intensity: 'Very strong'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 65,
        rightPercent: 35,
        dominantPole: 'Progressive',
        intensity: 'Leaning'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarquismo',
      name: 'Anarchism',
      category: 'Anarchist',
      description: 'Philosophy that rejects the state and all coercive authority, defending the free organization of society through voluntary associations, cooperation, and self-management, with freedom and equality as central values.',
      longDescription: 'Philosophy that rejects the state and all coercive authority, defending the free organization of society through voluntary associations, cooperation, and self-management, with freedom and equality as central values. Compatibility indicates how close your answers are to this profile.',
      phrase: 'I want a stateless society, organized by voluntary associations and mutual aid, where freedom and equality replace all coercive authority.',
      compatibility: 95
    },
    country: {
      countryId: 'eua-oregon',
      name: 'Oregon (United States)',
      category: 'Ecological-progressive region',
      description: 'West Coast state, Oregon combines voting by mail, citizen initiatives, environmentalism and one of the least religious populations in the country, with liberal laws on drugs and assisted dying and an economy of forestry, technology and wine.',
      flagPath: '/countries/flags/eua-oregon.png',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'bakunin',
      name: 'Mikhail Bakunin',
      role: 'Collectivist anarchism founder',
      category: 'teorico',
      lifespan: '1814–1876',
      description: 'A Russian revolutionary, Bakunin was the great theorist of collectivist anarchism, opposing the state and authoritarian Marxism and defending spontaneous social revolution and the free federation of communities and workers.',
      imagePath: '/personalities/portraits/bakunin.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representation',
        leftPole: 'Democracy',
        rightPole: 'Autocracy',
        leftPercent: 67,
        rightPercent: 33,
        dominantPole: 'Democracy',
        intensity: 'Leaning'
      },
      {
        axisId: 'economia',
        label: 'Economy',
        leftPole: 'Public',
        rightPole: 'Private',
        leftPercent: 73,
        rightPercent: 27,
        dominantPole: 'Public',
        intensity: 'Strong'
      },
      {
        axisId: 'moral',
        label: 'Morality',
        leftPole: 'Progressive',
        rightPole: 'Traditionalist',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: 'Progressive',
        intensity: 'Very strong'
      }
    ]
  }
];

const es: ExampleResult[] = [
  {
    ideology: {
      ideologyId: 'socialismo-marxista',
      name: 'Socialismo marxista',
      category: 'Izquierda radical',
      description: 'Doctrina original de Marx, que analiza la historia como lucha de clases y predice la superación del capitalismo mediante la revolución proletaria, con abolición de la propiedad privada de los medios de producción y fuerte crítica...',
      longDescription: 'Doctrina original de Marx, que analiza la historia como lucha de clases y predice la superación del capitalismo mediante la revolución proletaria, con abolición de la propiedad privada de los medios de producción y fuerte crítica de la religión. La compatibilidad indica cuán cerca están tus respuestas de este perfil.',
      phrase: 'Quiero la revolución proletaria, que abola la propiedad privada de los medios de producción y supere la religión como opio del pueblo.',
      compatibility: 99
    },
    country: {
      countryId: 'berlim',
      name: 'Berlín (Alemania)',
      category: 'Ciudad-estado metropolitana y progresista',
      description: 'Capital de Alemania y ciudad-estado, Berlín eligió en 2026 por primera vez a Die Linke como primera fuerza. Destaca por una política de alquileres intervencionista (referéndum de 2021 para expropiar a grandes arrendadores), cultura bohemia e inmigración diversa.',
      flagPath: '/countries/flags/berlim.png',
      historical: false,
      period: '',
      compatibility: 87
    },
    personality: {
      personalityId: 'karl-marx',
      name: 'Karl Marx',
      role: 'Padre del marxismo',
      category: 'economista',
      lifespan: '1818–1883',
      description: 'Filósofo y economista alemán, Marx creó el materialismo histórico y la crítica del capitalismo, analizando la lucha de clases y la explotación del trabajo, y se convirtió en la mayor referencia del socialismo y el comunismo.',
      imagePath: '/personalities/portraits/karl-marx.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representación',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 51,
        rightPercent: 49,
        dominantPole: 'Democracia',
        intensity: 'Equilibrado'
      },
      {
        axisId: 'economia',
        label: 'Economía',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 85,
        rightPercent: 15,
        dominantPole: 'Público',
        intensity: 'Fuerte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 77,
        rightPercent: 23,
        dominantPole: 'Progresista',
        intensity: 'Fuerte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-esquerda',
      name: 'Populismo de izquierda',
      category: 'Izquierda',
      description: 'Corriente que moviliza al pueblo contra las élites económicas, y defiende la redistribución, el control público, la soberanía nacional, la democracia plebiscitaria y una amplia política social, con un lenguaje popular y...',
      longDescription: 'Corriente que moviliza al pueblo contra las élites económicas, y defiende la redistribución, el control público, la soberanía nacional, la democracia plebiscitaria y una amplia política social, con un lenguaje popular y antisistema. La compatibilidad indica cuán cerca están tus respuestas de este perfil.',
      phrase: 'Quiero al pueblo movilizado contra las élites económicas, con plebiscitos populares y un Estado que redistribuya la riqueza hacia los de abajo.',
      compatibility: 98
    },
    country: {
      countryId: 'pais-de-gales',
      name: 'Gales (Reino Unido)',
      category: 'Nación constituyente laborista y nacionalista',
      description: 'País constituyente del Reino Unido con parlamento propio (Senedd), Gales combina el bilingüismo oficial galés-inglés, una tradición obrera y sindical posindustrial, salud pública universal y un gobierno nacionalista del Plaid Cymru desde 2026.',
      flagPath: '/countries/flags/pais-de-gales.png',
      historical: false,
      period: '',
      compatibility: 90
    },
    personality: {
      personalityId: 'lula-da-silva',
      name: 'Lula da Silva',
      role: 'Presidente de Brasil',
      category: 'politico',
      lifespan: '1945–',
      description: 'Estadista brasileño, Lula pasó del activismo sindical a la presidencia de Brasil, liderando la izquierda con programas sociales, políticas contra la pobreza y un proyecto de desarrollo con fuerte presencia del Estado.',
      imagePath: '/personalities/portraits/lula-da-silva.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representación',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 66,
        rightPercent: 34,
        dominantPole: 'Democracia',
        intensity: 'Inclinado'
      },
      {
        axisId: 'economia',
        label: 'Economía',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: 'Público',
        intensity: 'Muy fuerte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 75,
        rightPercent: 25,
        dominantPole: 'Progresista',
        intensity: 'Fuerte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'terceira-via',
      name: 'Tercera vía',
      category: 'Centro',
      description: 'Renovación de la centroizquierda en los años 90 bajo Blair, Clinton y Giddens, que acepta los mercados globalizados y la disciplina fiscal, cambia la asistencia social por la activación laboral, es dura con el crimen y respalda...',
      longDescription: 'Renovación de la centroizquierda en los años 90 bajo Blair, Clinton y Giddens, que acepta los mercados globalizados y la disciplina fiscal, cambia la asistencia social por la activación laboral, es dura con el crimen y respalda las intervenciones liberales. La compatibilidad indica cuán cerca están tus respuestas de este perfil.',
      phrase: 'Quiero un mercado globalizado con un Estado que invierta en educación, cambie la asistencia por el trabajo y sea duro con el crimen y sus causas.',
      compatibility: 98
    },
    country: {
      countryId: 'inglaterra',
      name: 'Inglaterra (Reino Unido)',
      category: 'País constituyente liberal y conservador',
      description: 'El mayor país constitutivo del Reino Unido, Inglaterra se rige directamente desde Westminster sin parlamento propio, con Iglesia de Inglaterra oficial, servicio público de salud (NHS), centro financiero en Londres, mayoría pro-Brexit y un voto populista en ascenso.',
      flagPath: '/countries/flags/inglaterra.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'macron',
      name: 'Emmanuel Macron',
      role: 'Presidente de Francia',
      category: 'politico',
      lifespan: '1977–',
      description: 'Estadista francés, Macron llegó a la presidencia de Francia como reformista centrista y liberal, defendiendo los mercados, la integración europea y las reformas económicas, y buscando superar la división tradicional entre izquierda y derecha.',
      imagePath: '/personalities/portraits/macron.jpg',
      compatibility: 97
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
        leftPercent: 53,
        rightPercent: 47,
        dominantPole: 'Público',
        intensity: 'Equilibrado'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 76,
        rightPercent: 24,
        dominantPole: 'Progresista',
        intensity: 'Fuerte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-direita',
      name: 'Populismo de derecha',
      category: 'Derecha',
      description: 'Corriente que moviliza al pueblo contra las élites políticas y culturales, y combina nacionalismo, restricción de la inmigración, valores tradicionales, religión pública, seguridad fuerte y pragmatismo económico antisistema en...',
      longDescription: 'Corriente que moviliza al pueblo contra las élites políticas y culturales, y combina nacionalismo, restricción de la inmigración, valores tradicionales, religión pública, seguridad fuerte y pragmatismo económico antisistema en torno a líderes personalistas. La compatibilidad indica cuán cerca están tus respuestas de este perfil.',
      phrase: 'Quiero un pueblo unido contra élites distantes de él, con fronteras controladas, valores tradicionales y un líder que restablezca el orden.',
      compatibility: 99
    },
    country: {
      countryId: 'polonia',
      name: 'Polonia',
      category: 'República nacionalcatólica',
      description: 'República parlamentaria de Europa del Este, Polonia combina democracia, una fuerte identidad católica y nacionalista y una economía de mercado en crecimiento, con una política marcada por tensiones entre conservadurismo y liberalismo.',
      flagPath: '/countries/flags/polonia.png',
      historical: false,
      period: '',
      compatibility: 91
    },
    personality: {
      personalityId: 'donald-trump',
      name: 'Donald Trump',
      role: '47.º presidente de EE.UU.',
      category: 'politico',
      lifespan: '1946–',
      description: 'Empresario y presidente estadounidense, Trump lidera el populismo nacionalista del movimiento MAGA, con proteccionismo arancelario, política migratoria restrictiva y retórica antiestablishment que redefinió la derecha.',
      imagePath: '/personalities/portraits/donald-trump.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representación',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 49,
        rightPercent: 51,
        dominantPole: 'Autocracia',
        intensity: 'Equilibrado'
      },
      {
        axisId: 'economia',
        label: 'Economía',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 35,
        rightPercent: 65,
        dominantPole: 'Privado',
        intensity: 'Inclinado'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 8,
        rightPercent: 92,
        dominantPole: 'Tradicionalista',
        intensity: 'Muy fuerte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'neoliberalismo-autoritario',
      name: 'Neoliberalismo autoritario',
      category: 'Extrema derecha',
      description: 'Régimen que introduce políticas de libre mercado radicales bajo una dictadura militar, con privatizaciones, apertura comercial y economistas de la Escuela de Chicago, y restringe sindicatos, partidos y opositores en nombre del...',
      longDescription: 'Régimen que introduce políticas de libre mercado radicales bajo una dictadura militar, con privatizaciones, apertura comercial y economistas de la Escuela de Chicago, y restringe sindicatos, partidos y opositores en nombre del orden y el anticomunismo. La compatibilidad indica cuán cerca están tus respuestas de este perfil.',
      phrase: 'Quiero mercados abiertos, privatizaciones y disciplina fiscal bajo un gobierno fuerte, con orden político y restricciones a la oposición.',
      compatibility: 99
    },
    country: {
      countryId: 'bahrein',
      name: 'Baréin',
      category: 'Monarquía suní del Golfo',
      description: 'Monarquía del golfo Pérsico gobernada por la dinastía suní Al Jalifa sobre una mayoría chií, Baréin combina un centro financiero liberalizado, un parlamento de poderes limitados, represión de la oposición desde 2011 y alineamiento con Arabia Saudita y EE. UU.',
      flagPath: '/countries/flags/bahrein.gif',
      historical: false,
      period: '',
      compatibility: 91
    },
    personality: {
      personalityId: 'augusto-pinochet',
      name: 'Augusto Pinochet',
      role: 'Dictador de Chile',
      category: 'politico',
      lifespan: '1915–2006',
      description: 'General y dictador chileno, Pinochet derrocó a Allende e instauró un régimen militar anticomunista, combinando represión política, conservadurismo autoritario y reformas neoliberales.',
      imagePath: '/personalities/portraits/augusto-pinochet.jpg',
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
        leftPercent: 17,
        rightPercent: 83,
        dominantPole: 'Privado',
        intensity: 'Fuerte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 10,
        rightPercent: 90,
        dominantPole: 'Tradicionalista',
        intensity: 'Muy fuerte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'fascismo',
      name: 'Fascismo',
      category: 'Tercera posición',
      description: 'Doctrina ultranacionalista de renacimiento nacional que rechaza el liberalismo y el marxismo, exalta el Estado totalitario y un jefe único, ve la acción violenta como regeneración y trata la nación como religión secular, con...',
      longDescription: 'Doctrina ultranacionalista de renacimiento nacional que rechaza el liberalismo y el marxismo, exalta el Estado totalitario y un jefe único, ve la acción violenta como regeneración y trata la nación como religión secular, con variantes más allá del régimen italiano. La compatibilidad indica cuán cerca están tus respuestas de este perfil.',
      phrase: 'Quiero una nación exaltada bajo un Estado fuerte y un líder único, con militarismo, movilización de masas y corporaciones al servicio de la patria.',
      compatibility: 98
    },
    country: {
      countryId: 'russia',
      name: 'Rusia',
      category: 'Autoritarismo estatista y rentista',
      description: 'República presidencialista euroasiática, Rusia concentra el poder en un régimen autoritario y nacionalista, con una economía dependiente de los recursos naturales, un fuerte aparato militar y una política exterior de confrontación con Occidente.',
      flagPath: '/countries/flags/russia.gif',
      historical: false,
      period: '',
      compatibility: 93
    },
    personality: {
      personalityId: 'mussolini',
      name: 'Benito Mussolini',
      role: 'Fundador del fascismo',
      category: 'politico',
      lifespan: '1883–1945',
      description: 'Creador del fascismo, Mussolini gobernó Italia con una dictadura totalitaria basada en el culto al líder y un Estado corporativista. Ateo y anticlerical de joven, hizo de la Iglesia un aliado político en los Pactos de Letrán (1929), por conveniencia más que por fe.',
      imagePath: '/personalities/portraits/mussolini.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representación',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Autocracia',
        intensity: 'Muy fuerte'
      },
      {
        axisId: 'economia',
        label: 'Economía',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 80,
        rightPercent: 20,
        dominantPole: 'Público',
        intensity: 'Fuerte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 10,
        rightPercent: 90,
        dominantPole: 'Tradicionalista',
        intensity: 'Muy fuerte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarcocapitalismo',
      name: 'Anarcocapitalismo',
      category: 'Libertario',
      description: 'Corriente que propone abolir el Estado y organizar toda la sociedad mediante contratos y mercados libres, con seguridad, justicia y servicios prestados por empresas privadas en competencia, bajo derechos de propiedad absolutos.',
      longDescription: 'Corriente que propone abolir el Estado y organizar toda la sociedad mediante contratos y mercados libres, con seguridad, justicia y servicios prestados por empresas privadas en competencia, bajo derechos de propiedad absolutos. La compatibilidad indica cuán cerca están tus respuestas de este perfil.',
      phrase: 'Quiero abolir el Estado y organizar todo mediante contratos y mercados libres, con seguridad y justicia vendidas por empresas privadas.',
      compatibility: 99
    },
    country: {
      countryId: 'eua-new-hampshire',
      name: 'Nuevo Hampshire (Estados Unidos)',
      category: 'Región libertaria y fiscal',
      description: 'Pequeño estado del noreste de Estados Unidos, Nuevo Hampshire es conocido por su fuerte cultura libertaria, los impuestos bajos, la ausencia de impuesto estatal sobre la renta y un lema que exalta la libertad por encima de todo.',
      flagPath: '/countries/flags/eua-new-hampshire.png',
      historical: false,
      period: '',
      compatibility: 87
    },
    personality: {
      personalityId: 'rothbard',
      name: 'Murray Rothbard',
      role: 'Padre del anarcocapitalismo',
      category: 'economista',
      lifespan: '1926–1995',
      description: 'Economista estadounidense, Rothbard fue el principal formulador del anarcocapitalismo, defendiendo la abolición del Estado, la propiedad privada absoluta y la provisión de seguridad y justicia por el libre mercado.',
      imagePath: '/personalities/portraits/rothbard.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representación',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 87,
        rightPercent: 13,
        dominantPole: 'Democracia',
        intensity: 'Fuerte'
      },
      {
        axisId: 'economia',
        label: 'Economía',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Privado',
        intensity: 'Muy fuerte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 65,
        rightPercent: 35,
        dominantPole: 'Progresista',
        intensity: 'Inclinado'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarquismo',
      name: 'Anarquismo',
      category: 'Anarquista',
      description: 'Filosofía que rechaza el Estado y toda autoridad coercitiva, y defiende la organización libre de la sociedad mediante asociaciones voluntarias, cooperación y autogestión, con la libertad y la igualdad como valores centrales.',
      longDescription: 'Filosofía que rechaza el Estado y toda autoridad coercitiva, y defiende la organización libre de la sociedad mediante asociaciones voluntarias, cooperación y autogestión, con la libertad y la igualdad como valores centrales. La compatibilidad indica cuán cerca están tus respuestas de este perfil.',
      phrase: 'Quiero una sociedad sin Estado, organizada por asociaciones voluntarias y ayuda mutua, donde libertad e igualdad sustituyan toda autoridad coercitiva.',
      compatibility: 95
    },
    country: {
      countryId: 'eua-oregon',
      name: 'Oregón (Estados Unidos)',
      category: 'Región ecologista y progresista',
      description: 'Estado de la costa oeste, Oregón combina voto por correo, iniciativas ciudadanas, ecologismo y una de las poblaciones menos religiosas del país, con leyes liberales sobre drogas y muerte asistida y una economía de silvicultura, tecnología y vino.',
      flagPath: '/countries/flags/eua-oregon.png',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'bakunin',
      name: 'Mikhail Bakunin',
      role: 'Anarquista colectivista',
      category: 'teorico',
      lifespan: '1814–1876',
      description: 'Revolucionario ruso, Bakunin fue el gran teórico del anarquismo colectivista, opuesto al Estado y al marxismo autoritario, y defendió la revolución social espontánea y la libre federación de comunidades y trabajadores.',
      imagePath: '/personalities/portraits/bakunin.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Representación',
        leftPole: 'Democracia',
        rightPole: 'Autocracia',
        leftPercent: 67,
        rightPercent: 33,
        dominantPole: 'Democracia',
        intensity: 'Inclinado'
      },
      {
        axisId: 'economia',
        label: 'Economía',
        leftPole: 'Público',
        rightPole: 'Privado',
        leftPercent: 73,
        rightPercent: 27,
        dominantPole: 'Público',
        intensity: 'Fuerte'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progresista',
        rightPole: 'Tradicionalista',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: 'Progresista',
        intensity: 'Muy fuerte'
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
      description: 'Ursprüngliche Lehre von Marx: Geschichte als Klassenkampf analysieren und die Überwindung des Kapitalismus durch die proletarische Revolution vorhersagen, mit Abschaffung des Privateigentums an den Produktionsmitteln und scharfer...',
      longDescription: 'Ursprüngliche Lehre von Marx: Geschichte als Klassenkampf analysieren und die Überwindung des Kapitalismus durch die proletarische Revolution vorhersagen, mit Abschaffung des Privateigentums an den Produktionsmitteln und scharfer Religionskritik. Die Übereinstimmung zeigt, wie nah deine Antworten an diesem Profil liegen.',
      phrase: 'Ich will die proletarische Revolution, die das Privateigentum an den Produktionsmitteln abschafft und die Religion als Opium des Volkes überwindet.',
      compatibility: 99
    },
    country: {
      countryId: 'berlim',
      name: 'Berlin (Deutschland)',
      category: 'Progressiver metropolitaner Stadtstaat',
      description: 'Als Hauptstadt und Stadtstaat machte Berlin 2026 erstmals Die Linke zur stärksten Partei. Bekannt ist es für interventionistische Mietpolitik (Volksentscheid 2021 zur Enteignung großer Vermieter), Bohème-Kultur und vielfältige Zuwanderung.',
      flagPath: '/countries/flags/berlim.png',
      historical: false,
      period: '',
      compatibility: 87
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
        leftPercent: 77,
        rightPercent: 23,
        dominantPole: 'Progressiv',
        intensity: 'Stark'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-esquerda',
      name: 'Linkspopulismus',
      category: 'Linke',
      description: 'Strömung, die das Volk gegen die wirtschaftlichen Eliten mobilisiert und Umverteilung, öffentliche Kontrolle, nationale Souveränität, plebiszitäre Demokratie und eine breite Sozialpolitik in volksnaher, systemkritischer Sprache...',
      longDescription: 'Strömung, die das Volk gegen die wirtschaftlichen Eliten mobilisiert und Umverteilung, öffentliche Kontrolle, nationale Souveränität, plebiszitäre Demokratie und eine breite Sozialpolitik in volksnaher, systemkritischer Sprache verteidigt. Die Übereinstimmung zeigt, wie nah deine Antworten an diesem Profil liegen.',
      phrase: 'Ich will das Volk gegen die wirtschaftlichen Eliten mobilisiert, mit Volksabstimmungen und einem Staat, der den Reichtum nach unten umverteilt.',
      compatibility: 98
    },
    country: {
      countryId: 'pais-de-gales',
      name: 'Wales (Vereinigtes Königreich)',
      category: 'Teilnation mit Arbeiter- und nationalistischer Prägung',
      description: 'Als Teilland des Vereinigten Königreichs mit eigenem Parlament (Senedd) verbindet Wales offizielle walisisch-englische Zweisprachigkeit, eine postindustrielle Arbeiter- und Gewerkschaftstradition, allgemeine öffentliche Gesundheitsversorgung und seit 2026 eine nationalistische Regierung der Plaid Cymru.',
      flagPath: '/countries/flags/pais-de-gales.png',
      historical: false,
      period: '',
      compatibility: 90
    },
    personality: {
      personalityId: 'lula-da-silva',
      name: 'Lula da Silva',
      role: 'Präsident Brasiliens',
      category: 'politico',
      lifespan: '1945–',
      description: 'Der brasilianische Staatsmann Lula stieg vom Gewerkschaftsaktivisten zum Präsidenten Brasiliens auf und führt die Linke mit Sozialprogrammen, Armutsbekämpfung und einem Entwicklungsprojekt mit starker Staatspräsenz.',
      imagePath: '/personalities/portraits/lula-da-silva.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Repräsentation',
        leftPole: 'Demokratie',
        rightPole: 'Autokratie',
        leftPercent: 66,
        rightPercent: 34,
        dominantPole: 'Demokratie',
        intensity: 'Tendenz'
      },
      {
        axisId: 'economia',
        label: 'Wirtschaft',
        leftPole: 'Öffentlich',
        rightPole: 'Privat',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: 'Öffentlich',
        intensity: 'Sehr stark'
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
  },
  {
    ideology: {
      ideologyId: 'terceira-via',
      name: 'Dritter Weg',
      category: 'Mitte',
      description: 'Erneuerung der Mitte-links-Politik in den 1990er Jahren unter Blair, Clinton und Giddens: Sie akzeptiert globalisierte Märkte und Haushaltsdisziplin, ersetzt Sozialleistungen durch Arbeitsaktivierung, ist hart gegenüber...',
      longDescription: 'Erneuerung der Mitte-links-Politik in den 1990er Jahren unter Blair, Clinton und Giddens: Sie akzeptiert globalisierte Märkte und Haushaltsdisziplin, ersetzt Sozialleistungen durch Arbeitsaktivierung, ist hart gegenüber Kriminalität und unterstützt liberale Interventionen. Die Übereinstimmung zeigt, wie nah deine Antworten an diesem Profil liegen.',
      phrase: 'Ich will einen globalisierten Markt mit einem Staat, der in Bildung investiert, Sozialleistungen gegen Arbeit tauscht und hart gegen Kriminalität und ihre Ursachen ist.',
      compatibility: 98
    },
    country: {
      countryId: 'inglaterra',
      name: 'England (Vereinigtes Königreich)',
      category: 'Liberal-konservatives Teilland',
      description: 'Das größte Teilland des Vereinigten Königreichs wird direkt von Westminster regiert, ohne eigenes Parlament, mit Staatskirche Church of England, staatlichem Gesundheitsdienst (NHS), Finanzzentrum London, Brexit-Mehrheit und wachsendem populistischem Votum.',
      flagPath: '/countries/flags/inglaterra.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'macron',
      name: 'Emmanuel Macron',
      role: 'Präsident Frankreichs',
      category: 'politico',
      lifespan: '1977–',
      description: 'Der französische Staatsmann Macron gelangte als zentristischer, liberaler Reformer ins Präsidentenamt, verteidigt Märkte, europäische Integration und Wirtschaftsreformen und will die traditionelle Spaltung zwischen links und rechts überwinden.',
      imagePath: '/personalities/portraits/macron.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Repräsentation',
        leftPole: 'Demokratie',
        rightPole: 'Autokratie',
        leftPercent: 74,
        rightPercent: 26,
        dominantPole: 'Demokratie',
        intensity: 'Stark'
      },
      {
        axisId: 'economia',
        label: 'Wirtschaft',
        leftPole: 'Öffentlich',
        rightPole: 'Privat',
        leftPercent: 53,
        rightPercent: 47,
        dominantPole: 'Öffentlich',
        intensity: 'Ausgeglichen'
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
      ideologyId: 'populismo-de-direita',
      name: 'Rechtspopulismus',
      category: 'Rechte',
      description: 'Strömung, die das Volk gegen politische und kulturelle Eliten mobilisiert und Nationalismus, Einwanderungsbeschränkung, traditionelle Werte, öffentliche Religion, starke Sicherheit und systemkritischen wirtschaftlichen...',
      longDescription: 'Strömung, die das Volk gegen politische und kulturelle Eliten mobilisiert und Nationalismus, Einwanderungsbeschränkung, traditionelle Werte, öffentliche Religion, starke Sicherheit und systemkritischen wirtschaftlichen Pragmatismus um personalistische Führer verbindet. Die Übereinstimmung zeigt, wie nah deine Antworten an diesem Profil liegen.',
      phrase: 'Ich will ein Volk, vereint gegen Eliten, die ihm fern sind, mit kontrollierten Grenzen, traditionellen Werten und einem Führer, der die Ordnung wiederherstellt.',
      compatibility: 99
    },
    country: {
      countryId: 'polonia',
      name: 'Polen',
      category: 'Nationalkatholische Republik',
      description: 'Polen, eine parlamentarische Republik in Osteuropa, verbindet Demokratie, eine starke katholische und nationalistische Identität und eine wachsende Marktwirtschaft, mit einer von Spannungen zwischen Konservatismus und Liberalismus geprägten Politik.',
      flagPath: '/countries/flags/polonia.png',
      historical: false,
      period: '',
      compatibility: 91
    },
    personality: {
      personalityId: 'donald-trump',
      name: 'Donald Trump',
      role: '47. US-Präsident',
      category: 'politico',
      lifespan: '1946–',
      description: 'Der Unternehmer und US-Präsident Trump führt den nationalistischen Populismus der MAGA-Bewegung an, mit Schutzzoll-Protektionismus, restriktiver Einwanderungspolitik und Anti-Establishment-Rhetorik, die die Rechte neu definiert hat.',
      imagePath: '/personalities/portraits/donald-trump.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Repräsentation',
        leftPole: 'Demokratie',
        rightPole: 'Autokratie',
        leftPercent: 49,
        rightPercent: 51,
        dominantPole: 'Autokratie',
        intensity: 'Ausgeglichen'
      },
      {
        axisId: 'economia',
        label: 'Wirtschaft',
        leftPole: 'Öffentlich',
        rightPole: 'Privat',
        leftPercent: 35,
        rightPercent: 65,
        dominantPole: 'Privat',
        intensity: 'Tendenz'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressiv',
        rightPole: 'Traditionalistisch',
        leftPercent: 8,
        rightPercent: 92,
        dominantPole: 'Traditionalistisch',
        intensity: 'Sehr stark'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'neoliberalismo-autoritario',
      name: 'Autoritärer Neoliberalismus',
      category: 'Extreme Rechte',
      description: 'Regime, das unter einer Militärdiktatur radikale Freimarktpolitik einführt, mit Privatisierungen, Handelsöffnung und Ökonomen der Chicagoer Schule, und im Namen von Ordnung und Antikommunismus Gewerkschaften, Parteien und Gegner...',
      longDescription: 'Regime, das unter einer Militärdiktatur radikale Freimarktpolitik einführt, mit Privatisierungen, Handelsöffnung und Ökonomen der Chicagoer Schule, und im Namen von Ordnung und Antikommunismus Gewerkschaften, Parteien und Gegner einschränkt. Die Übereinstimmung zeigt, wie nah deine Antworten an diesem Profil liegen.',
      phrase: 'Ich will offene Märkte, Privatisierungen und Haushaltsdisziplin unter einer starken Regierung, mit politischer Ordnung und Beschränkungen für die Opposition.',
      compatibility: 99
    },
    country: {
      countryId: 'bahrein',
      name: 'Bahrain',
      category: 'Sunnitische Golfmonarchie',
      description: 'Die Golfmonarchie Bahrain wird von der sunnitischen Dynastie Al Chalifa über eine schiitische Mehrheit regiert und verbindet ein liberalisiertes Finanzzentrum, ein Parlament mit begrenzten Befugnissen, Unterdrückung der Opposition seit 2011 und die Anlehnung an Saudi-Arabien und die USA.',
      flagPath: '/countries/flags/bahrein.gif',
      historical: false,
      period: '',
      compatibility: 91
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
        leftPercent: 4,
        rightPercent: 96,
        dominantPole: 'Autokratie',
        intensity: 'Sehr stark'
      },
      {
        axisId: 'economia',
        label: 'Wirtschaft',
        leftPole: 'Öffentlich',
        rightPole: 'Privat',
        leftPercent: 17,
        rightPercent: 83,
        dominantPole: 'Privat',
        intensity: 'Stark'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressiv',
        rightPole: 'Traditionalistisch',
        leftPercent: 10,
        rightPercent: 90,
        dominantPole: 'Traditionalistisch',
        intensity: 'Sehr stark'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'fascismo',
      name: 'Faschismus',
      category: 'Dritte Position',
      description: 'Ultranationalistische Doktrin der nationalen Wiedergeburt, die Liberalismus und Marxismus ablehnt, den totalitären Staat und die Führung eines einzigen Chefs verherrlicht, Aktion und Gewalt als Mittel der Erneuerung sieht und die...',
      longDescription: 'Ultranationalistische Doktrin der nationalen Wiedergeburt, die Liberalismus und Marxismus ablehnt, den totalitären Staat und die Führung eines einzigen Chefs verherrlicht, Aktion und Gewalt als Mittel der Erneuerung sieht und die Nation als säkulare Religion behandelt. Die Übereinstimmung zeigt, wie nah deine Antworten an diesem Profil liegen.',
      phrase: 'Ich will eine Nation, die unter einem starken Staat und einem einzigen Führer erhöht wird, mit Militarismus, Massenmobilisierung und Korporationen im Dienst des Vaterlands.',
      compatibility: 98
    },
    country: {
      countryId: 'russia',
      name: 'Russland',
      category: 'Etatistisch-rentierstaatlicher Autoritarismus',
      description: 'Russland, eine eurasische präsidentielle Republik, bündelt die Macht in einem autoritären, nationalistischen Regime, mit einer von Rohstoffen abhängigen Wirtschaft, einem starken Militärapparat und einer Außenpolitik der Konfrontation mit dem Westen.',
      flagPath: '/countries/flags/russia.gif',
      historical: false,
      period: '',
      compatibility: 93
    },
    personality: {
      personalityId: 'mussolini',
      name: 'Benito Mussolini',
      role: 'Begründer des Faschismus',
      category: 'politico',
      lifespan: '1883–1945',
      description: 'Als Schöpfer des Faschismus regierte Mussolini Italien als totalitäre Diktatur aus Führerkult und korporatistischem Staat. In der Jugend Atheist und Antiklerikaler, machte er die Kirche 1929 mit den Lateranverträgen eher aus Kalkül als aus Glauben zum politischen Verbündeten.',
      imagePath: '/personalities/portraits/mussolini.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Repräsentation',
        leftPole: 'Demokratie',
        rightPole: 'Autokratie',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Autokratie',
        intensity: 'Sehr stark'
      },
      {
        axisId: 'economia',
        label: 'Wirtschaft',
        leftPole: 'Öffentlich',
        rightPole: 'Privat',
        leftPercent: 80,
        rightPercent: 20,
        dominantPole: 'Öffentlich',
        intensity: 'Stark'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressiv',
        rightPole: 'Traditionalistisch',
        leftPercent: 10,
        rightPercent: 90,
        dominantPole: 'Traditionalistisch',
        intensity: 'Sehr stark'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarcocapitalismo',
      name: 'Anarchokapitalismus',
      category: 'Libertär',
      description: 'Strömung, die vorschlägt, den Staat abzuschaffen und die gesamte Gesellschaft über Verträge und freie Märkte zu organisieren, mit Sicherheit, Justiz und Dienstleistungen konkurrierender Privatunternehmen unter absoluten...',
      longDescription: 'Strömung, die vorschlägt, den Staat abzuschaffen und die gesamte Gesellschaft über Verträge und freie Märkte zu organisieren, mit Sicherheit, Justiz und Dienstleistungen konkurrierender Privatunternehmen unter absoluten Eigentumsrechten. Die Übereinstimmung zeigt, wie nah deine Antworten an diesem Profil liegen.',
      phrase: 'Ich will den Staat abschaffen und alles über Verträge und freie Märkte organisieren, mit Sicherheit und Justiz, die private Unternehmen verkaufen.',
      compatibility: 99
    },
    country: {
      countryId: 'eua-new-hampshire',
      name: 'New Hampshire (Vereinigte Staaten)',
      category: 'Libertär-fiskalische Region',
      description: 'New Hampshire, ein kleiner Bundesstaat im Nordosten der Vereinigten Staaten, ist bekannt für seine starke libertäre Kultur, niedrige Steuern, das Fehlen einer staatlichen Einkommensteuer und ein Motto, das die Freiheit über alles stellt.',
      flagPath: '/countries/flags/eua-new-hampshire.png',
      historical: false,
      period: '',
      compatibility: 87
    },
    personality: {
      personalityId: 'rothbard',
      name: 'Murray Rothbard',
      role: 'Vater des Anarchokapitalismus',
      category: 'economista',
      lifespan: '1926–1995',
      description: 'Der amerikanische Ökonom Rothbard war der wichtigste Formulierer des Anarchokapitalismus und verteidigte die Abschaffung des Staates, absolutes Privateigentum und die Bereitstellung von Sicherheit und Recht durch den freien Markt.',
      imagePath: '/personalities/portraits/rothbard.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Repräsentation',
        leftPole: 'Demokratie',
        rightPole: 'Autokratie',
        leftPercent: 87,
        rightPercent: 13,
        dominantPole: 'Demokratie',
        intensity: 'Stark'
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
        leftPercent: 65,
        rightPercent: 35,
        dominantPole: 'Progressiv',
        intensity: 'Tendenz'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarquismo',
      name: 'Anarchismus',
      category: 'Anarchistisch',
      description: 'Philosophie, die den Staat und jede zwingende Autorität ablehnt und die freie Organisation der Gesellschaft durch freiwillige Zusammenschlüsse, Kooperation und Selbstverwaltung verteidigt, mit Freiheit und Gleichheit als...',
      longDescription: 'Philosophie, die den Staat und jede zwingende Autorität ablehnt und die freie Organisation der Gesellschaft durch freiwillige Zusammenschlüsse, Kooperation und Selbstverwaltung verteidigt, mit Freiheit und Gleichheit als zentralen Werten. Die Übereinstimmung zeigt, wie nah deine Antworten an diesem Profil liegen.',
      phrase: 'Ich will eine staatenlose Gesellschaft, organisiert durch freiwillige Zusammenschlüsse und gegenseitige Hilfe, in der Freiheit und Gleichheit jede Zwangsautorität ersetzen.',
      compatibility: 95
    },
    country: {
      countryId: 'eua-oregon',
      name: 'Oregon (Vereinigte Staaten)',
      category: 'Ökologisch-progressive Region',
      description: 'Der Staat an der Westküste verbindet Briefwahl, Bürgerinitiativen, Umweltschutz und eine der am wenigsten religiösen Bevölkerungen des Landes mit liberalen Gesetzen zu Drogen und Sterbehilfe und einer Wirtschaft aus Forstwirtschaft, Technologie und Wein.',
      flagPath: '/countries/flags/eua-oregon.png',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'bakunin',
      name: 'Michail Bakunin',
      role: 'Kollektivanarchismus-Gründer',
      category: 'teorico',
      lifespan: '1814–1876',
      description: 'Der russische Revolutionär Bakunin war der große Theoretiker des kollektivistischen Anarchismus, wandte sich gegen Staat und autoritären Marxismus und verteidigte die spontane soziale Revolution und die freie Föderation von Gemeinschaften und Arbeitern.',
      imagePath: '/personalities/portraits/bakunin.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Repräsentation',
        leftPole: 'Demokratie',
        rightPole: 'Autokratie',
        leftPercent: 67,
        rightPercent: 33,
        dominantPole: 'Demokratie',
        intensity: 'Tendenz'
      },
      {
        axisId: 'economia',
        label: 'Wirtschaft',
        leftPole: 'Öffentlich',
        rightPole: 'Privat',
        leftPercent: 73,
        rightPercent: 27,
        dominantPole: 'Öffentlich',
        intensity: 'Stark'
      },
      {
        axisId: 'moral',
        label: 'Moral',
        leftPole: 'Progressiv',
        rightPole: 'Traditionalistisch',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: 'Progressiv',
        intensity: 'Sehr stark'
      }
    ]
  }
];

const it: ExampleResult[] = [
  {
    ideology: {
      ideologyId: 'socialismo-marxista',
      name: 'Socialismo marxista',
      category: 'Sinistra radicale',
      description: 'Dottrina originale di Marx, che analizza la storia come lotta di classe e prevede il superamento del capitalismo con la rivoluzione proletaria, con l\'abolizione della proprietà privata dei mezzi di produzione e una forte critica...',
      longDescription: 'Dottrina originale di Marx, che analizza la storia come lotta di classe e prevede il superamento del capitalismo con la rivoluzione proletaria, con l\'abolizione della proprietà privata dei mezzi di produzione e una forte critica della religione. La compatibilità indica quanto le tue risposte sono vicine a questo profilo.',
      phrase: 'Voglio la rivoluzione proletaria, che abolisca la proprietà privata dei mezzi di produzione e superi la religione come oppio dei popoli.',
      compatibility: 99
    },
    country: {
      countryId: 'berlim',
      name: 'Berlino (Germania)',
      category: 'Città-stato metropolitana progressista',
      description: 'Capitale e città-stato, nel 2026 Berlino ha fatto per la prima volta della Linke il suo primo partito. Si distingue per una politica degli affitti interventista (referendum 2021 per espropriare i grandi locatori), cultura bohémien e immigrazione diversificata.',
      flagPath: '/countries/flags/berlim.png',
      historical: false,
      period: '',
      compatibility: 87
    },
    personality: {
      personalityId: 'karl-marx',
      name: 'Karl Marx',
      role: 'Padre del marxismo',
      category: 'economista',
      lifespan: '1818–1883',
      description: 'Filosofo ed economista tedesco, Marx creò il materialismo storico e la critica del capitalismo, analizzando la lotta di classe e lo sfruttamento del lavoro, e divenne il maggior riferimento del socialismo e del comunismo.',
      imagePath: '/personalities/portraits/karl-marx.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 51,
        rightPercent: 49,
        dominantPole: 'Democrazia',
        intensity: 'Equilibrato'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 85,
        rightPercent: 15,
        dominantPole: 'Pubblico',
        intensity: 'Forte'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 77,
        rightPercent: 23,
        dominantPole: 'Progressista',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-esquerda',
      name: 'Populismo di sinistra',
      category: 'Sinistra',
      description: 'Corrente che mobilita il popolo contro le élite economiche, difendendo redistribuzione, controllo pubblico, sovranità nazionale, democrazia plebiscitaria e ampie politiche sociali in un linguaggio popolare antisistema.',
      longDescription: 'Corrente che mobilita il popolo contro le élite economiche, difendendo redistribuzione, controllo pubblico, sovranità nazionale, democrazia plebiscitaria e ampie politiche sociali in un linguaggio popolare antisistema. La compatibilità indica quanto le tue risposte sono vicine a questo profilo.',
      phrase: 'Voglio il popolo mobilitato contro le élite economiche, con plebisciti popolari e lo Stato che ridistribuisce la ricchezza a chi sta in basso.',
      compatibility: 98
    },
    country: {
      countryId: 'pais-de-gales',
      name: 'Galles (Regno Unito)',
      category: 'Nazione costitutiva laburista e nazionalista',
      description: 'Paese costitutivo del Regno Unito con un proprio parlamento (Senedd), il Galles combina il bilinguismo ufficiale gallese-inglese, una tradizione laburista e sindacale postindustriale, la sanità pubblica universale e un governo nazionalista del Plaid Cymru dal 2026.',
      flagPath: '/countries/flags/pais-de-gales.png',
      historical: false,
      period: '',
      compatibility: 90
    },
    personality: {
      personalityId: 'lula-da-silva',
      name: 'Lula da Silva',
      role: 'Presidente del Brasile',
      category: 'politico',
      lifespan: '1945–',
      description: 'Statista brasiliano, Lula è passato dall\'attivismo sindacale alla presidenza del Brasile, guidando la sinistra con programmi sociali, politiche contro la povertà e un progetto di sviluppo con una forte presenza dello Stato.',
      imagePath: '/personalities/portraits/lula-da-silva.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 66,
        rightPercent: 34,
        dominantPole: 'Democrazia',
        intensity: 'Tendente'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: 'Pubblico',
        intensity: 'Molto forte'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 75,
        rightPercent: 25,
        dominantPole: 'Progressista',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'terceira-via',
      name: 'Terza via',
      category: 'Centro',
      description: 'Rinnovamento del centrosinistra degli anni Novanta con Blair, Clinton e Giddens, che accetta mercati globalizzati e disciplina fiscale, sostituisce il welfare con l\'attivazione al lavoro, è duro sul crimine e sostiene interventi...',
      longDescription: 'Rinnovamento del centrosinistra degli anni Novanta con Blair, Clinton e Giddens, che accetta mercati globalizzati e disciplina fiscale, sostituisce il welfare con l\'attivazione al lavoro, è duro sul crimine e sostiene interventi liberali. La compatibilità indica quanto le tue risposte sono vicine a questo profilo.',
      phrase: 'Voglio un mercato globalizzato con uno Stato che investa in istruzione, scambi welfare con lavoro e sia duro sul crimine e sulle sue cause.',
      compatibility: 98
    },
    country: {
      countryId: 'inglaterra',
      name: 'Inghilterra (Regno Unito)',
      category: 'Paese costitutivo liberal-conservatore',
      description: 'Il più grande paese costitutivo del Regno Unito, l\'Inghilterra è governata direttamente da Westminster senza un parlamento proprio, con una Chiesa d\'Inghilterra stabilita, un servizio sanitario pubblico (NHS), un centro finanziario a Londra, una maggioranza pro-Brexit e un crescente voto populista.',
      flagPath: '/countries/flags/inglaterra.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'macron',
      name: 'Emmanuel Macron',
      role: 'Presidente della Francia',
      category: 'politico',
      lifespan: '1977–',
      description: 'Statista francese, Macron è arrivato alla presidenza della Francia come riformatore centrista e liberale, difendendo i mercati, l\'integrazione europea e le riforme economiche e cercando di superare la tradizionale divisione tra sinistra e destra.',
      imagePath: '/personalities/portraits/macron.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 74,
        rightPercent: 26,
        dominantPole: 'Democrazia',
        intensity: 'Forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 53,
        rightPercent: 47,
        dominantPole: 'Pubblico',
        intensity: 'Equilibrato'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 76,
        rightPercent: 24,
        dominantPole: 'Progressista',
        intensity: 'Forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-direita',
      name: 'Populismo di destra',
      category: 'Destra',
      description: 'Corrente che mobilita il popolo contro le élite politiche e culturali, combinando nazionalismo, restrizione dell\'immigrazione, valori tradizionali, religione pubblica, forte sicurezza e pragmatismo economico antisistema attorno a...',
      longDescription: 'Corrente che mobilita il popolo contro le élite politiche e culturali, combinando nazionalismo, restrizione dell\'immigrazione, valori tradizionali, religione pubblica, forte sicurezza e pragmatismo economico antisistema attorno a leader personalisti. La compatibilità indica quanto le tue risposte sono vicine a questo profilo.',
      phrase: 'Voglio un popolo unito contro élite lontane da esso, con frontiere controllate, valori tradizionali e un leader che ripristini l\'ordine.',
      compatibility: 99
    },
    country: {
      countryId: 'polonia',
      name: 'Polonia',
      category: 'Repubblica nazionalcattolica',
      description: 'Repubblica parlamentare dell\'Europa orientale, la Polonia combina democrazia, una forte identità cattolica e nazionalista e un\'economia di mercato in crescita, con una politica segnata dalle tensioni tra conservatorismo e liberalismo.',
      flagPath: '/countries/flags/polonia.png',
      historical: false,
      period: '',
      compatibility: 91
    },
    personality: {
      personalityId: 'donald-trump',
      name: 'Donald Trump',
      role: '47° presidente USA',
      category: 'politico',
      lifespan: '1946–',
      description: 'Imprenditore e presidente degli Stati Uniti, Trump guida il populismo nazionalista del movimento MAGA, con protezionismo tariffario, una politica migratoria restrittiva e una retorica antisistema che ha ridefinito la destra.',
      imagePath: '/personalities/portraits/donald-trump.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 49,
        rightPercent: 51,
        dominantPole: 'Autocrazia',
        intensity: 'Equilibrato'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 35,
        rightPercent: 65,
        dominantPole: 'Privato',
        intensity: 'Tendente'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 8,
        rightPercent: 92,
        dominantPole: 'Tradizionalista',
        intensity: 'Molto forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'neoliberalismo-autoritario',
      name: 'Neoliberismo autoritario',
      category: 'Estrema destra',
      description: 'Regime che introduce politiche radicali di libero mercato sotto una dittatura militare, con privatizzazioni, apertura commerciale ed economisti della Scuola di Chicago, limitando sindacati, partiti e oppositori in nome di ordine...',
      longDescription: 'Regime che introduce politiche radicali di libero mercato sotto una dittatura militare, con privatizzazioni, apertura commerciale ed economisti della Scuola di Chicago, limitando sindacati, partiti e oppositori in nome di ordine e anticomunismo. La compatibilità indica quanto le tue risposte sono vicine a questo profilo.',
      phrase: 'Voglio mercati aperti, privatizzazioni e disciplina fiscale sotto un governo forte, con ordine politico e restrizioni all\'opposizione.',
      compatibility: 99
    },
    country: {
      countryId: 'bahrein',
      name: 'Bahrein',
      category: 'Monarchia sunnita del Golfo',
      description: 'Monarchia del Golfo Persico governata dalla dinastia sunnita Al Khalifa su una maggioranza sciita, il Bahrein combina un polo finanziario liberalizzato, un parlamento con poteri limitati, la repressione dell\'opposizione dal 2011 e l\'allineamento con Arabia Saudita e Stati Uniti.',
      flagPath: '/countries/flags/bahrein.gif',
      historical: false,
      period: '',
      compatibility: 91
    },
    personality: {
      personalityId: 'augusto-pinochet',
      name: 'Augusto Pinochet',
      role: 'Dittatore del Cile',
      category: 'politico',
      lifespan: '1915–2006',
      description: 'Generale e dittatore cileno, Pinochet rovesciò Allende e instaurò un regime militare anticomunista, combinando repressione politica, conservatorismo autoritario e riforme neoliberiste.',
      imagePath: '/personalities/portraits/augusto-pinochet.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 4,
        rightPercent: 96,
        dominantPole: 'Autocrazia',
        intensity: 'Molto forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 17,
        rightPercent: 83,
        dominantPole: 'Privato',
        intensity: 'Forte'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 10,
        rightPercent: 90,
        dominantPole: 'Tradizionalista',
        intensity: 'Molto forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'fascismo',
      name: 'Fascismo',
      category: 'Terza posizione',
      description: 'Dottrina ultranazionalista di rinascita nazionale che rifiuta liberalismo e marxismo, esalta lo Stato totalitario e la guida di un unico capo, vede azione e violenza come mezzi di rigenerazione e tratta la nazione come una...',
      longDescription: 'Dottrina ultranazionalista di rinascita nazionale che rifiuta liberalismo e marxismo, esalta lo Stato totalitario e la guida di un unico capo, vede azione e violenza come mezzi di rigenerazione e tratta la nazione come una religione laica, con varianti oltre il regime italiano che le diede il nome. La compatibilità indica quanto le tue risposte sono vicine a questo profilo.',
      phrase: 'Voglio una nazione esaltata sotto uno Stato forte e un unico capo, con militarismo, mobilitazione di massa e corporazioni al servizio della patria.',
      compatibility: 98
    },
    country: {
      countryId: 'russia',
      name: 'Russia',
      category: 'Autoritarismo statalista e rentier',
      description: 'Repubblica presidenziale eurasiatica, la Russia concentra il potere in un regime autoritario e nazionalista, con un\'economia dipendente dalle risorse naturali, un forte apparato militare e una politica estera di confronto con l\'Occidente.',
      flagPath: '/countries/flags/russia.gif',
      historical: false,
      period: '',
      compatibility: 93
    },
    personality: {
      personalityId: 'mussolini',
      name: 'Benito Mussolini',
      role: 'Fondatore del fascismo',
      category: 'politico',
      lifespan: '1883–1945',
      description: 'Creatore del fascismo, Mussolini governò l\'Italia con una dittatura totalitaria fondata sul culto del capo e sullo Stato corporativo. Ateo e anticlericale in gioventù, fece della Chiesa un alleato politico con i Patti Lateranensi del 1929, più per convenienza che per fede.',
      imagePath: '/personalities/portraits/mussolini.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Autocrazia',
        intensity: 'Molto forte'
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
        leftPercent: 10,
        rightPercent: 90,
        dominantPole: 'Tradizionalista',
        intensity: 'Molto forte'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarcocapitalismo',
      name: 'Anarcocapitalismo',
      category: 'Libertario',
      description: 'Corrente che propone di abolire lo Stato e organizzare tutta la società tramite contratti e libero mercato, con sicurezza, giustizia e servizi forniti da aziende private in concorrenza sotto diritti di proprietà assoluti.',
      longDescription: 'Corrente che propone di abolire lo Stato e organizzare tutta la società tramite contratti e libero mercato, con sicurezza, giustizia e servizi forniti da aziende private in concorrenza sotto diritti di proprietà assoluti. La compatibilità indica quanto le tue risposte sono vicine a questo profilo.',
      phrase: 'Voglio abolire lo Stato e organizzare tutto con contratti e libero mercato, con sicurezza e giustizia vendute da aziende private.',
      compatibility: 99
    },
    country: {
      countryId: 'eua-new-hampshire',
      name: 'New Hampshire (Stati Uniti)',
      category: 'Regione libertaria e fiscale',
      description: 'Piccolo Stato del nord-est degli Stati Uniti, il New Hampshire è noto per la forte cultura libertaria, le tasse basse, l\'assenza di un\'imposta statale sul reddito e un motto che esalta la libertà sopra ogni cosa.',
      flagPath: '/countries/flags/eua-new-hampshire.png',
      historical: false,
      period: '',
      compatibility: 87
    },
    personality: {
      personalityId: 'rothbard',
      name: 'Murray Rothbard',
      role: 'Padre dell\'anarcocapitalismo',
      category: 'economista',
      lifespan: '1926–1995',
      description: 'Economista americano, Rothbard fu il principale formulatore dell\'anarcocapitalismo, difendendo l\'abolizione dello Stato, la proprietà privata assoluta e la fornitura di sicurezza e giustizia da parte del libero mercato.',
      imagePath: '/personalities/portraits/rothbard.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 87,
        rightPercent: 13,
        dominantPole: 'Democrazia',
        intensity: 'Forte'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Privato',
        intensity: 'Molto forte'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 65,
        rightPercent: 35,
        dominantPole: 'Progressista',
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
      longDescription: 'Filosofia che rifiuta lo Stato e ogni autorità coercitiva, difendendo la libera organizzazione della società tramite associazioni volontarie, cooperazione e autogestione, con libertà e uguaglianza come valori centrali. La compatibilità indica quanto le tue risposte sono vicine a questo profilo.',
      phrase: 'Voglio una società senza Stato, organizzata da associazioni volontarie e mutuo soccorso, dove libertà e uguaglianza sostituiscono ogni autorità coercitiva.',
      compatibility: 95
    },
    country: {
      countryId: 'eua-oregon',
      name: 'Oregon (Stati Uniti)',
      category: 'Regione ecologista e progressista',
      description: 'Stato della costa occidentale, l\'Oregon combina voto per posta, iniziative dei cittadini, ambientalismo e una delle popolazioni meno religiose del paese, con leggi liberali su droghe e suicidio assistito e un\'economia di silvicoltura, tecnologia e vino.',
      flagPath: '/countries/flags/eua-oregon.png',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'bakunin',
      name: 'Mikhail Bakunin',
      role: 'Anarchico collettivista',
      category: 'teorico',
      lifespan: '1814–1876',
      description: 'Rivoluzionario russo, Bakunin fu il grande teorico dell\'anarchismo collettivista, opponendosi allo Stato e al marxismo autoritario e difendendo la rivoluzione sociale spontanea e la libera federazione di comunità e lavoratori.',
      imagePath: '/personalities/portraits/bakunin.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Rappresentanza',
        leftPole: 'Democrazia',
        rightPole: 'Autocrazia',
        leftPercent: 67,
        rightPercent: 33,
        dominantPole: 'Democrazia',
        intensity: 'Tendente'
      },
      {
        axisId: 'economia',
        label: 'Economia',
        leftPole: 'Pubblico',
        rightPole: 'Privato',
        leftPercent: 73,
        rightPercent: 27,
        dominantPole: 'Pubblico',
        intensity: 'Forte'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressista',
        rightPole: 'Tradizionalista',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: 'Progressista',
        intensity: 'Molto forte'
      }
    ]
  }
];

const ru: ExampleResult[] = [
  {
    ideology: {
      ideologyId: 'socialismo-marxista',
      name: 'Марксистский социализм',
      category: 'Радикальные левые',
      description: 'Исходная доктрина Маркса, анализирующая историю как классовую борьбу и предсказывающая преодоление капитализма пролетарской революцией, с упразднением частной собственности на средства производства и резкой критикой религии.',
      longDescription: 'Исходная доктрина Маркса, анализирующая историю как классовую борьбу и предсказывающая преодоление капитализма пролетарской революцией, с упразднением частной собственности на средства производства и резкой критикой религии. Совместимость показывает, насколько ваши ответы близки к этому профилю.',
      phrase: 'Я хочу пролетарскую революцию, упраздняющую частную собственность на средства производства и преодолевающую религию как опиум народа.',
      compatibility: 99
    },
    country: {
      countryId: 'berlim',
      name: 'Берлин (Германия)',
      category: 'Прогрессивный столичный город-земля',
      description: 'Столица Германии и город-земля, Берлин в 2026 году впервые сделал сильнейшей партией Левую (Die Linke). Известен интервенционистской арендной политикой (референдум 2021 года об экспроприации крупных арендодателей), богемной культурой и разнообразной иммиграцией.',
      flagPath: '/countries/flags/berlim.png',
      historical: false,
      period: '',
      compatibility: 87
    },
    personality: {
      personalityId: 'karl-marx',
      name: 'Карл Маркс',
      role: 'Отец научного социализма',
      category: 'economista',
      lifespan: '1818–1883',
      description: 'Немецкий философ и экономист, Маркс создал исторический материализм и критику капитализма, проанализировав классовую борьбу и эксплуатацию труда, и стал величайшим ориентиром социализма и коммунизма.',
      imagePath: '/personalities/portraits/karl-marx.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 51,
        rightPercent: 49,
        dominantPole: 'Демократия',
        intensity: 'Сбалансированно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 85,
        rightPercent: 15,
        dominantPole: 'Государство',
        intensity: 'Сильно'
      },
      {
        axisId: 'moral',
        label: 'Мораль',
        leftPole: 'Прогрессизм',
        rightPole: 'Традиционализм',
        leftPercent: 77,
        rightPercent: 23,
        dominantPole: 'Прогрессизм',
        intensity: 'Сильно'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-esquerda',
      name: 'Левый популизм',
      category: 'Левые',
      description: 'Течение, мобилизующее народ против экономических элит и отстаивающее перераспределение, общественный контроль, национальный суверенитет, плебисцитарную демократию и широкую социальную политику языком народного антиистеблишмента.',
      longDescription: 'Течение, мобилизующее народ против экономических элит и отстаивающее перераспределение, общественный контроль, национальный суверенитет, плебисцитарную демократию и широкую социальную политику языком народного антиистеблишмента. Совместимость показывает, насколько ваши ответы близки к этому профилю.',
      phrase: 'Я хочу народ, мобилизованный против экономических элит, с народными плебисцитами и государством, перераспределяющим богатство тем, кто внизу.',
      compatibility: 98
    },
    country: {
      countryId: 'pais-de-gales',
      name: 'Уэльс (Великобритания)',
      category: 'Лейбористская и националистическая составная нация',
      description: 'Составная страна Великобритании с собственным парламентом (Сенедд), Уэльс сочетает официальное валлийско-английское двуязычие, постиндустриальную традицию лейборизма и профсоюзов, всеобщее государственное здравоохранение и националистическое правительство «Плейд Кимру» с 2026 года.',
      flagPath: '/countries/flags/pais-de-gales.png',
      historical: false,
      period: '',
      compatibility: 90
    },
    personality: {
      personalityId: 'lula-da-silva',
      name: 'Лула да Силва',
      role: 'Президент Бразилии',
      category: 'politico',
      lifespan: '1945–',
      description: 'Бразильский государственный деятель, Лула поднялся от профсоюзной активности до президентства Бразилии, возглавив левых с социальными программами, политикой против бедности и проектом развития с сильным присутствием государства.',
      imagePath: '/personalities/portraits/lula-da-silva.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 66,
        rightPercent: 34,
        dominantPole: 'Демократия',
        intensity: 'Умеренно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: 'Государство',
        intensity: 'Очень сильно'
      },
      {
        axisId: 'moral',
        label: 'Мораль',
        leftPole: 'Прогрессизм',
        rightPole: 'Традиционализм',
        leftPercent: 75,
        rightPercent: 25,
        dominantPole: 'Прогрессизм',
        intensity: 'Сильно'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'terceira-via',
      name: 'Третий путь',
      category: 'Центр',
      description: 'Обновление левоцентризма 1990-х годов при Блэре, Клинтоне и Гидденсе, принимающее глобализированные рынки и бюджетную дисциплину, заменяющее пособия активацией занятости, жесткое к преступности и поддерживающее либеральные...',
      longDescription: 'Обновление левоцентризма 1990-х годов при Блэре, Клинтоне и Гидденсе, принимающее глобализированные рынки и бюджетную дисциплину, заменяющее пособия активацией занятости, жесткое к преступности и поддерживающее либеральные интервенции. Совместимость показывает, насколько ваши ответы близки к этому профилю.',
      phrase: 'Я хочу глобализированный рынок с государством, инвестирующим в образование, меняющим пособия на работу и жестким к преступности и ее причинам.',
      compatibility: 98
    },
    country: {
      countryId: 'inglaterra',
      name: 'Англия (Великобритания)',
      category: 'Либерально-консервативная составная страна',
      description: 'Крупнейшая составная страна Великобритании, Англия управляется непосредственно Вестминстером без собственного парламента, с государственной Англиканской церковью, государственной службой здравоохранения (NHS), финансовым центром в Лондоне, большинством за Брексит и растущим популистским голосованием.',
      flagPath: '/countries/flags/inglaterra.png',
      historical: false,
      period: '',
      compatibility: 96
    },
    personality: {
      personalityId: 'macron',
      name: 'Эмманюэль Макрон',
      role: 'Президент Франции',
      category: 'politico',
      lifespan: '1977–',
      description: 'Французский государственный деятель, Макрон пришел к президентству Франции как центристский, либеральный реформатор, отстаивая рынки, европейскую интеграцию и экономические реформы и стремясь преодолеть традиционное деление на левых и правых.',
      imagePath: '/personalities/portraits/macron.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 74,
        rightPercent: 26,
        dominantPole: 'Демократия',
        intensity: 'Сильно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 53,
        rightPercent: 47,
        dominantPole: 'Государство',
        intensity: 'Сбалансированно'
      },
      {
        axisId: 'moral',
        label: 'Мораль',
        leftPole: 'Прогрессизм',
        rightPole: 'Традиционализм',
        leftPercent: 76,
        rightPercent: 24,
        dominantPole: 'Прогрессизм',
        intensity: 'Сильно'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-direita',
      name: 'Правый популизм',
      category: 'Правые',
      description: 'Течение, мобилизующее народ против политических и культурных элит и сочетающее национализм, ограничение иммиграции, традиционные ценности, публичную религию, сильную безопасность и антиистеблишментский экономический прагматизм...',
      longDescription: 'Течение, мобилизующее народ против политических и культурных элит и сочетающее национализм, ограничение иммиграции, традиционные ценности, публичную религию, сильную безопасность и антиистеблишментский экономический прагматизм вокруг персоналистских лидеров. Совместимость показывает, насколько ваши ответы близки к этому профилю.',
      phrase: 'Я хочу народ, объединенный против далеких от него элит, с контролируемыми границами, традиционными ценностями и лидером, восстанавливающим порядок.',
      compatibility: 99
    },
    country: {
      countryId: 'polonia',
      name: 'Польша',
      category: 'Национально-католическая республика',
      description: 'Парламентская республика в Восточной Европе, Польша сочетает демократию, сильную католическую и националистическую идентичность и растущую рыночную экономику, с политикой, отмеченной напряжением между консерватизмом и либерализмом.',
      flagPath: '/countries/flags/polonia.png',
      historical: false,
      period: '',
      compatibility: 91
    },
    personality: {
      personalityId: 'donald-trump',
      name: 'Дональд Трамп',
      role: '47-й президент США',
      category: 'politico',
      lifespan: '1946–',
      description: 'Предприниматель и президент США, Трамп возглавляет националистический популизм движения MAGA, с тарифным протекционизмом, ограничительной иммиграционной политикой и антиистеблишментской риторикой, переопределившей правых.',
      imagePath: '/personalities/portraits/donald-trump.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 49,
        rightPercent: 51,
        dominantPole: 'Автократия',
        intensity: 'Сбалансированно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 35,
        rightPercent: 65,
        dominantPole: 'Частное',
        intensity: 'Умеренно'
      },
      {
        axisId: 'moral',
        label: 'Мораль',
        leftPole: 'Прогрессизм',
        rightPole: 'Традиционализм',
        leftPercent: 8,
        rightPercent: 92,
        dominantPole: 'Традиционализм',
        intensity: 'Очень сильно'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'neoliberalismo-autoritario',
      name: 'Авторитарный неолиберализм',
      category: 'Крайне правые',
      description: 'Режим, вводящий радикальную политику свободного рынка при военной диктатуре, с приватизацией, открытием торговли и экономистами Чикагской школы, ограничивая профсоюзы, партии и оппонентов во имя порядка и антикоммунизма.',
      longDescription: 'Режим, вводящий радикальную политику свободного рынка при военной диктатуре, с приватизацией, открытием торговли и экономистами Чикагской школы, ограничивая профсоюзы, партии и оппонентов во имя порядка и антикоммунизма. Совместимость показывает, насколько ваши ответы близки к этому профилю.',
      phrase: 'Я хочу открытые рынки, приватизацию и бюджетную дисциплину при сильном правительстве, с политическим порядком и ограничениями для оппозиции.',
      compatibility: 99
    },
    country: {
      countryId: 'bahrein',
      name: 'Бахрейн',
      category: 'Суннитская монархия Персидского залива',
      description: 'Монархия Персидского залива, которой правит суннитская династия Аль Халифа над шиитским большинством, Бахрейн сочетает либерализованный финансовый центр, парламент с ограниченными полномочиями, репрессии против оппозиции с 2011 года и ориентацию на Саудовскую Аравию и США.',
      flagPath: '/countries/flags/bahrein.gif',
      historical: false,
      period: '',
      compatibility: 91
    },
    personality: {
      personalityId: 'augusto-pinochet',
      name: 'Аугусто Пиночет',
      role: 'Диктатор Чили',
      category: 'politico',
      lifespan: '1915–2006',
      description: 'Чилийский генерал и диктатор, Пиночет свергнул Альенде и установил антикоммунистический военный режим, соединив политические репрессии, авторитарный консерватизм и неолиберальные реформы.',
      imagePath: '/personalities/portraits/augusto-pinochet.jpg',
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
        leftPercent: 17,
        rightPercent: 83,
        dominantPole: 'Частное',
        intensity: 'Сильно'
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
      ideologyId: 'fascismo',
      name: 'Фашизм',
      category: 'Третья позиция',
      description: 'Ультранационалистическая доктрина национального возрождения, отвергающая либерализм и марксизм, превозносящая тоталитарное государство и руководство единого вождя, видящая в действии и насилии средство обновления и относящаяся к...',
      longDescription: 'Ультранационалистическая доктрина национального возрождения, отвергающая либерализм и марксизм, превозносящая тоталитарное государство и руководство единого вождя, видящая в действии и насилии средство обновления и относящаяся к нации как к светской религии; имеет варианты за пределами итальянского режима, давшего ей имя. Совместимость показывает, насколько ваши ответы близки к этому профилю.',
      phrase: 'Я хочу возвеличенную нацию под сильным государством и единым вождем, с милитаризмом, массовой мобилизацией и корпорациями, служащими отечеству.',
      compatibility: 98
    },
    country: {
      countryId: 'russia',
      name: 'Россия',
      category: 'Этатистско-рентный авторитаризм',
      description: 'Евразийская президентская республика, Россия сосредоточивает власть в авторитарном, националистическом режиме, с экономикой, зависимой от природных ресурсов, сильным военным аппаратом и внешней политикой противостояния Западу.',
      flagPath: '/countries/flags/russia.gif',
      historical: false,
      period: '',
      compatibility: 93
    },
    personality: {
      personalityId: 'mussolini',
      name: 'Бенито Муссолини',
      role: 'Основатель фашизма',
      category: 'politico',
      lifespan: '1883–1945',
      description: 'Создатель фашизма, Муссолини правил Италией как тоталитарной диктатурой, построенной на культе вождя и корпоративном государстве. В молодости атеист и антиклерикал, он сделал Церковь политическим союзником Латеранскими соглашениями 1929 года, скорее из расчета, чем из веры.',
      imagePath: '/personalities/portraits/mussolini.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Автократия',
        intensity: 'Очень сильно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 80,
        rightPercent: 20,
        dominantPole: 'Государство',
        intensity: 'Сильно'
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
      ideologyId: 'anarcocapitalismo',
      name: 'Анархо-капитализм',
      category: 'Либертарианцы',
      description: 'Течение, предлагающее упразднить государство и организовать все общество через договоры и свободные рынки, где безопасность, правосудие и услуги предоставляют конкурирующие частные компании при абсолютных правах собственности.',
      longDescription: 'Течение, предлагающее упразднить государство и организовать все общество через договоры и свободные рынки, где безопасность, правосудие и услуги предоставляют конкурирующие частные компании при абсолютных правах собственности. Совместимость показывает, насколько ваши ответы близки к этому профилю.',
      phrase: 'Я хочу упразднить государство и организовать все через договоры и свободные рынки, где безопасность и правосудие продают частные компании.',
      compatibility: 99
    },
    country: {
      countryId: 'eua-new-hampshire',
      name: 'Нью-Гэмпшир (Соединенные Штаты)',
      category: 'Либертарианско-фискальный регион',
      description: 'Небольшой штат на северо-востоке Соединенных Штатов, Нью-Гэмпшир известен сильной либертарианской культурой, низкими налогами, отсутствием подоходного налога штата и девизом, превозносящим свободу превыше всего.',
      flagPath: '/countries/flags/eua-new-hampshire.png',
      historical: false,
      period: '',
      compatibility: 87
    },
    personality: {
      personalityId: 'rothbard',
      name: 'Мюррей Ротбард',
      role: 'Отец анархо-капитализма',
      category: 'economista',
      lifespan: '1926–1995',
      description: 'Американский экономист, Ротбард был главным формулировщиком анархо-капитализма, отстаивая упразднение государства, абсолютную частную собственность и предоставление безопасности и правосудия свободным рынком.',
      imagePath: '/personalities/portraits/rothbard.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 87,
        rightPercent: 13,
        dominantPole: 'Демократия',
        intensity: 'Сильно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Частное',
        intensity: 'Очень сильно'
      },
      {
        axisId: 'moral',
        label: 'Мораль',
        leftPole: 'Прогрессизм',
        rightPole: 'Традиционализм',
        leftPercent: 65,
        rightPercent: 35,
        dominantPole: 'Прогрессизм',
        intensity: 'Умеренно'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarquismo',
      name: 'Анархизм',
      category: 'Анархисты',
      description: 'Философия, отвергающая государство и всякую принудительную власть и отстаивающая свободную организацию общества через добровольные ассоциации, сотрудничество и самоуправление, со свободой и равенством как центральными ценностями.',
      longDescription: 'Философия, отвергающая государство и всякую принудительную власть и отстаивающая свободную организацию общества через добровольные ассоциации, сотрудничество и самоуправление, со свободой и равенством как центральными ценностями. Совместимость показывает, насколько ваши ответы близки к этому профилю.',
      phrase: 'Я хочу безгосударственное общество, организованное добровольными ассоциациями и взаимопомощью, где свобода и равенство заменяют всякую принудительную власть.',
      compatibility: 95
    },
    country: {
      countryId: 'eua-oregon',
      name: 'Орегон (Соединенные Штаты)',
      category: 'Эколого-прогрессивный регион',
      description: 'Штат Западного побережья, Орегон сочетает голосование по почте, гражданские инициативы, экологизм и одно из наименее религиозных населений страны, с либеральными законами о наркотиках и помощи в уходе из жизни и экономикой лесного хозяйства, технологий и вина.',
      flagPath: '/countries/flags/eua-oregon.png',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'bakunin',
      name: 'Михаил Бакунин',
      role: 'Теоретик анархизма',
      category: 'teorico',
      lifespan: '1814–1876',
      description: 'Российский революционер, Бакунин был великим теоретиком коллективистского анархизма, выступавшим против государства и авторитарного марксизма и отстаивавшим стихийную социальную революцию и свободную федерацию общин и трудящихся.',
      imagePath: '/personalities/portraits/bakunin.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Представительство',
        leftPole: 'Демократия',
        rightPole: 'Автократия',
        leftPercent: 67,
        rightPercent: 33,
        dominantPole: 'Демократия',
        intensity: 'Умеренно'
      },
      {
        axisId: 'economia',
        label: 'Экономика',
        leftPole: 'Государство',
        rightPole: 'Частное',
        leftPercent: 73,
        rightPercent: 27,
        dominantPole: 'Государство',
        intensity: 'Сильно'
      },
      {
        axisId: 'moral',
        label: 'Мораль',
        leftPole: 'Прогрессизм',
        rightPole: 'Традиционализм',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: 'Прогрессизм',
        intensity: 'Очень сильно'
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
      description: 'Doctrine originelle de Marx, analysant l’histoire comme lutte des classes et prédisant le dépassement du capitalisme par la révolution prolétarienne, avec l’abolition de la propriété privée des moyens de production et une forte...',
      longDescription: 'Doctrine originelle de Marx, analysant l’histoire comme lutte des classes et prédisant le dépassement du capitalisme par la révolution prolétarienne, avec l’abolition de la propriété privée des moyens de production et une forte critique de la religion. La compatibilité indique à quel point vos réponses se rapprochent de ce profil.',
      phrase: 'Je veux la révolution prolétarienne, abolissant la propriété privée des moyens de production et dépassant la religion comme opium du peuple.',
      compatibility: 99
    },
    country: {
      countryId: 'berlim',
      name: 'Berlin (Allemagne)',
      category: 'Ville-État métropolitaine progressiste',
      description: 'Capitale et ville-État, Berlin a fait en 2026 de Die Linke son premier parti pour la première fois. Elle se distingue par une politique de loyers interventionniste (référendum de 2021 sur l’expropriation des grands bailleurs), une culture bohème et une immigration diverse.',
      flagPath: '/countries/flags/berlim.png',
      historical: false,
      period: '',
      compatibility: 87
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
        leftPercent: 51,
        rightPercent: 49,
        dominantPole: 'Démocratie',
        intensity: 'Équilibré'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 85,
        rightPercent: 15,
        dominantPole: 'Public',
        intensity: 'Fort'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 77,
        rightPercent: 23,
        dominantPole: 'Progressiste',
        intensity: 'Fort'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-esquerda',
      name: 'Populisme de gauche',
      category: 'Gauche',
      description: 'Courant qui mobilise le peuple contre les élites économiques, défendant la redistribution, le contrôle public, la souveraineté nationale, la démocratie plébiscitaire et une large politique sociale dans un langage populaire...',
      longDescription: 'Courant qui mobilise le peuple contre les élites économiques, défendant la redistribution, le contrôle public, la souveraineté nationale, la démocratie plébiscitaire et une large politique sociale dans un langage populaire antisystème. La compatibilité indique à quel point vos réponses se rapprochent de ce profil.',
      phrase: 'Je veux le peuple mobilisé contre les élites économiques, avec des plébiscites populaires et l’État redistribuant la richesse à ceux d’en bas.',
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
      compatibility: 90
    },
    personality: {
      personalityId: 'lula-da-silva',
      name: 'Lula da Silva',
      role: 'Président du Brésil',
      category: 'politico',
      lifespan: '1945–',
      description: 'Homme d’État brésilien, Lula est passé du militantisme syndical à la présidence du Brésil, dirigeant la gauche avec des programmes sociaux, des politiques de lutte contre la pauvreté et un projet de développement à forte présence de l’État.',
      imagePath: '/personalities/portraits/lula-da-silva.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 66,
        rightPercent: 34,
        dominantPole: 'Démocratie',
        intensity: 'Tendance'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: 'Public',
        intensity: 'Très fort'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 75,
        rightPercent: 25,
        dominantPole: 'Progressiste',
        intensity: 'Fort'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'terceira-via',
      name: 'Troisième voie',
      category: 'Centre',
      description: 'Renouveau du centre gauche des années 1990 sous Blair, Clinton et Giddens, qui accepte les marchés mondialisés et la discipline budgétaire, remplace l’aide sociale par l’activation par le travail, est ferme contre le crime et...',
      longDescription: 'Renouveau du centre gauche des années 1990 sous Blair, Clinton et Giddens, qui accepte les marchés mondialisés et la discipline budgétaire, remplace l’aide sociale par l’activation par le travail, est ferme contre le crime et soutient des interventions libérales. La compatibilité indique à quel point vos réponses se rapprochent de ce profil.',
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
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 74,
        rightPercent: 26,
        dominantPole: 'Démocratie',
        intensity: 'Fort'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 53,
        rightPercent: 47,
        dominantPole: 'Public',
        intensity: 'Équilibré'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 76,
        rightPercent: 24,
        dominantPole: 'Progressiste',
        intensity: 'Fort'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-direita',
      name: 'Populisme de droite',
      category: 'Droite',
      description: 'Courant qui mobilise le peuple contre les élites politiques et culturelles, combinant nationalisme, restriction de l’immigration, valeurs traditionnelles, religion publique, forte sécurité et pragmatisme économique antisystème...',
      longDescription: 'Courant qui mobilise le peuple contre les élites politiques et culturelles, combinant nationalisme, restriction de l’immigration, valeurs traditionnelles, religion publique, forte sécurité et pragmatisme économique antisystème autour de leaders personnalisés. La compatibilité indique à quel point vos réponses se rapprochent de ce profil.',
      phrase: 'Je veux un peuple uni contre des élites éloignées de lui, avec des frontières contrôlées, des valeurs traditionnelles et un chef qui rétablit l’ordre.',
      compatibility: 99
    },
    country: {
      countryId: 'polonia',
      name: 'Pologne',
      category: 'République nationale-catholique',
      description: 'République parlementaire d’Europe de l’Est, la Pologne combine démocratie, forte identité catholique et nationaliste et économie de marché en croissance, avec une politique marquée par les tensions entre conservatisme et libéralisme.',
      flagPath: '/countries/flags/polonia.png',
      historical: false,
      period: '',
      compatibility: 91
    },
    personality: {
      personalityId: 'donald-trump',
      name: 'Donald Trump',
      role: '47e président américain',
      category: 'politico',
      lifespan: '1946–',
      description: 'Entrepreneur et président des États-Unis, Trump dirige le populisme nationaliste du mouvement MAGA, avec un protectionnisme douanier, une politique d’immigration restrictive et une rhétorique antisystème qui a redéfini la droite.',
      imagePath: '/personalities/portraits/donald-trump.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 49,
        rightPercent: 51,
        dominantPole: 'Autocratie',
        intensity: 'Équilibré'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 35,
        rightPercent: 65,
        dominantPole: 'Privé',
        intensity: 'Tendance'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 8,
        rightPercent: 92,
        dominantPole: 'Traditionaliste',
        intensity: 'Très fort'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'neoliberalismo-autoritario',
      name: 'Néolibéralisme autoritaire',
      category: 'Extrême droite',
      description: 'Régime qui introduit des politiques de libre marché radicales sous une dictature militaire, avec privatisations, ouverture commerciale et économistes de l’école de Chicago, restreignant syndicats, partis et opposants au nom de...',
      longDescription: 'Régime qui introduit des politiques de libre marché radicales sous une dictature militaire, avec privatisations, ouverture commerciale et économistes de l’école de Chicago, restreignant syndicats, partis et opposants au nom de l’ordre et de l’anticommunisme. La compatibilité indique à quel point vos réponses se rapprochent de ce profil.',
      phrase: 'Je veux des marchés ouverts, des privatisations et de la discipline budgétaire sous un gouvernement fort, avec l’ordre politique et des restrictions à l’opposition.',
      compatibility: 99
    },
    country: {
      countryId: 'bahrein',
      name: 'Bahreïn',
      category: 'Monarchie sunnite du Golfe',
      description: 'Monarchie du golfe Persique dirigée par la dynastie sunnite des Al Khalifa sur une majorité chiite, Bahreïn combine un centre financier libéralisé, un parlement aux pouvoirs limités, la répression de l’opposition depuis 2011 et l’alignement sur l’Arabie saoudite et les États-Unis.',
      flagPath: '/countries/flags/bahrein.gif',
      historical: false,
      period: '',
      compatibility: 91
    },
    personality: {
      personalityId: 'augusto-pinochet',
      name: 'Augusto Pinochet',
      role: 'Dictateur du Chili',
      category: 'politico',
      lifespan: '1915–2006',
      description: 'Général et dictateur chilien, Pinochet renversa Allende et établit un régime militaire anticommuniste, combinant répression politique, conservatisme autoritaire et réformes néolibérales.',
      imagePath: '/personalities/portraits/augusto-pinochet.jpg',
      compatibility: 98
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 4,
        rightPercent: 96,
        dominantPole: 'Autocratie',
        intensity: 'Très fort'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 17,
        rightPercent: 83,
        dominantPole: 'Privé',
        intensity: 'Fort'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 10,
        rightPercent: 90,
        dominantPole: 'Traditionaliste',
        intensity: 'Très fort'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'fascismo',
      name: 'Fascisme',
      category: 'Troisième position',
      description: 'Doctrine ultranationaliste de renaissance nationale qui rejette le libéralisme et le marxisme, exalte l’État totalitaire et le commandement d’un chef unique, voit dans l’action et la violence un moyen de régénération et traite la...',
      longDescription: 'Doctrine ultranationaliste de renaissance nationale qui rejette le libéralisme et le marxisme, exalte l’État totalitaire et le commandement d’un chef unique, voit dans l’action et la violence un moyen de régénération et traite la nation comme une religion laïque, avec des variantes au-delà du régime italien qui lui a donné son nom. La compatibilité indique à quel point vos réponses se rapprochent de ce profil.',
      phrase: 'Je veux une nation exaltée sous un État fort et un chef unique, avec militarisme, mobilisation des masses et corporations au service de la patrie.',
      compatibility: 98
    },
    country: {
      countryId: 'russia',
      name: 'Russie',
      category: 'Autoritarisme étatiste et rentier',
      description: 'République présidentielle eurasienne, la Russie concentre le pouvoir dans un régime autoritaire et nationaliste, avec une économie dépendante des ressources naturelles, un puissant appareil militaire et une politique étrangère de confrontation avec l’Occident.',
      flagPath: '/countries/flags/russia.gif',
      historical: false,
      period: '',
      compatibility: 93
    },
    personality: {
      personalityId: 'mussolini',
      name: 'Benito Mussolini',
      role: 'Fondateur du fascisme',
      category: 'politico',
      lifespan: '1883–1945',
      description: 'Créateur du fascisme, Mussolini gouverna l’Italie comme une dictature totalitaire fondée sur un culte du chef et un État corporatiste. Athée et anticlérical dans sa jeunesse, il fit de l’Église un allié politique par les accords du Latran de 1929, plus par opportunisme que par foi.',
      imagePath: '/personalities/portraits/mussolini.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Autocratie',
        intensity: 'Très fort'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 80,
        rightPercent: 20,
        dominantPole: 'Public',
        intensity: 'Fort'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 10,
        rightPercent: 90,
        dominantPole: 'Traditionaliste',
        intensity: 'Très fort'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarcocapitalismo',
      name: 'Anarcho-capitalisme',
      category: 'Libertarien',
      description: 'Courant qui propose d’abolir l’État et d’organiser toute la société par des contrats et des marchés libres, la sécurité, la justice et les services étant fournis par des entreprises privées en concurrence sous des droits de...',
      longDescription: 'Courant qui propose d’abolir l’État et d’organiser toute la société par des contrats et des marchés libres, la sécurité, la justice et les services étant fournis par des entreprises privées en concurrence sous des droits de propriété absolus. La compatibilité indique à quel point vos réponses se rapprochent de ce profil.',
      phrase: 'Je veux abolir l’État et tout organiser par des contrats et des marchés libres, la sécurité et la justice étant vendues par des entreprises privées.',
      compatibility: 99
    },
    country: {
      countryId: 'eua-new-hampshire',
      name: 'New Hampshire (États-Unis)',
      category: 'Région libertarienne à fiscalité allégée',
      description: 'Petit État du nord-est des États-Unis, le New Hampshire est connu pour sa forte culture libertarienne, sa faible fiscalité, l’absence d’impôt sur le revenu au niveau de l’État et une devise qui exalte la liberté avant tout.',
      flagPath: '/countries/flags/eua-new-hampshire.png',
      historical: false,
      period: '',
      compatibility: 87
    },
    personality: {
      personalityId: 'rothbard',
      name: 'Murray Rothbard',
      role: 'Père de l’anarcho-capitalisme',
      category: 'economista',
      lifespan: '1926–1995',
      description: 'Économiste américain, Rothbard fut le principal formulateur de l’anarcho-capitalisme, défendant l’abolition de l’État, la propriété privée absolue et la fourniture de la sécurité et de la justice par le libre marché.',
      imagePath: '/personalities/portraits/rothbard.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 87,
        rightPercent: 13,
        dominantPole: 'Démocratie',
        intensity: 'Fort'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: 'Privé',
        intensity: 'Très fort'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 65,
        rightPercent: 35,
        dominantPole: 'Progressiste',
        intensity: 'Tendance'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarquismo',
      name: 'Anarchisme',
      category: 'Anarchiste',
      description: 'Philosophie qui rejette l’État et toute autorité coercitive, défendant l’organisation libre de la société par des associations volontaires, la coopération et l’autogestion, avec la liberté et l’égalité comme valeurs centrales.',
      longDescription: 'Philosophie qui rejette l’État et toute autorité coercitive, défendant l’organisation libre de la société par des associations volontaires, la coopération et l’autogestion, avec la liberté et l’égalité comme valeurs centrales. La compatibilité indique à quel point vos réponses se rapprochent de ce profil.',
      phrase: 'Je veux une société sans État, organisée par des associations volontaires et l’entraide, où la liberté et l’égalité remplacent toute autorité coercitive.',
      compatibility: 95
    },
    country: {
      countryId: 'eua-oregon',
      name: 'Oregon (États-Unis)',
      category: 'Région écologiste et progressiste',
      description: 'État de la côte ouest, l’Oregon combine vote par correspondance, initiatives citoyennes, écologisme et l’une des populations les moins religieuses du pays, avec des lois libérales sur les drogues et l’aide à mourir et une économie de la sylviculture, de la technologie et du vin.',
      flagPath: '/countries/flags/eua-oregon.png',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'bakunin',
      name: 'Mikhaïl Bakounine',
      role: 'Anarchiste collectiviste',
      category: 'teorico',
      lifespan: '1814–1876',
      description: 'Révolutionnaire russe, Bakounine fut le grand théoricien de l’anarchisme collectiviste, s’opposant à l’État et au marxisme autoritaire et défendant la révolution sociale spontanée et la libre fédération des communautés et des travailleurs.',
      imagePath: '/personalities/portraits/bakunin.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: 'Représentation',
        leftPole: 'Démocratie',
        rightPole: 'Autocratie',
        leftPercent: 67,
        rightPercent: 33,
        dominantPole: 'Démocratie',
        intensity: 'Tendance'
      },
      {
        axisId: 'economia',
        label: 'Économie',
        leftPole: 'Public',
        rightPole: 'Privé',
        leftPercent: 73,
        rightPercent: 27,
        dominantPole: 'Public',
        intensity: 'Fort'
      },
      {
        axisId: 'moral',
        label: 'Morale',
        leftPole: 'Progressiste',
        rightPole: 'Traditionaliste',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: 'Progressiste',
        intensity: 'Très fort'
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
      longDescription: '马克思的原初学说，把历史分析为阶级斗争，预言资本主义将被无产阶级革命超越，废除生产资料私有制，并强烈批判宗教。匹配度表示你的回答与这一画像有多接近。',
      phrase: '我希望无产阶级革命废除生产资料私有制，超越作为人民鸦片的宗教。',
      compatibility: 99
    },
    country: {
      countryId: 'berlim',
      name: '柏林（德国）',
      category: '进步派都会城邦',
      description: '德国首都和城市州，柏林2026年首次使左翼党成为第一大党。以干预式房租政策（2021年征收大房东房产公投）、波希米亚文化和多元移民著称。',
      flagPath: '/countries/flags/berlim.png',
      historical: false,
      period: '',
      compatibility: 87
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
        leftPercent: 51,
        rightPercent: 49,
        dominantPole: '民主',
        intensity: '均衡'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 85,
        rightPercent: 15,
        dominantPole: '公有',
        intensity: '明显'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 77,
        rightPercent: 23,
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
      longDescription: '动员人民反对经济精英的流派，以反建制的大众话语主张再分配、公共控制、国家主权、公投式民主和广泛社会政策。匹配度表示你的回答与这一画像有多接近。',
      phrase: '我希望动员人民反对经济精英，通过全民公决，由国家把财富再分配给底层。',
      compatibility: 98
    },
    country: {
      countryId: 'pais-de-gales',
      name: '威尔士（英国）',
      category: '劳工与民族主义构成国',
      description: '拥有自己议会（Senedd）的英国构成国，威尔士实行威尔士语和英语双语，有后工业时代的劳工和工会传统、全民公费医疗，2026年起由民族主义的威尔士党执政。',
      flagPath: '/countries/flags/pais-de-gales.png',
      historical: false,
      period: '',
      compatibility: 90
    },
    personality: {
      personalityId: 'lula-da-silva',
      name: '卢拉',
      role: '巴西总统',
      category: 'politico',
      lifespan: '1945–',
      description: '巴西政治家卢拉从工会活动走到总统之位，以社会项目、扶贫政策和强国家的发展方案引领左翼。',
      imagePath: '/personalities/portraits/lula-da-silva.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 66,
        rightPercent: 34,
        dominantPole: '民主',
        intensity: '偏向'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: '公有',
        intensity: '非常明显'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 75,
        rightPercent: 25,
        dominantPole: '进步主义',
        intensity: '明显'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'terceira-via',
      name: '第三条道路',
      category: '中间派',
      description: '1990年代布莱尔、克林顿和吉登斯推动的中左翼革新，接受全球化市场和财政纪律，以促进就业取代福利，对犯罪强硬并支持自由派干预。',
      longDescription: '1990年代布莱尔、克林顿和吉登斯推动的中左翼革新，接受全球化市场和财政纪律，以促进就业取代福利，对犯罪强硬并支持自由派干预。匹配度表示你的回答与这一画像有多接近。',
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
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 74,
        rightPercent: 26,
        dominantPole: '民主',
        intensity: '明显'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 53,
        rightPercent: 47,
        dominantPole: '公有',
        intensity: '均衡'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 76,
        rightPercent: 24,
        dominantPole: '进步主义',
        intensity: '明显'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'populismo-de-direita',
      name: '右翼民粹主义',
      category: '右翼',
      description: '动员人民反对政治和文化精英的流派，以个人化领袖为中心，结合民族主义、限制移民、传统价值、公共宗教、强力安全和反建制的经济实用主义。',
      longDescription: '动员人民反对政治和文化精英的流派，以个人化领袖为中心，结合民族主义、限制移民、传统价值、公共宗教、强力安全和反建制的经济实用主义。匹配度表示你的回答与这一画像有多接近。',
      phrase: '我希望人民团结起来反对脱离群众的精英，边境受控、价值传统，由领袖恢复秩序。',
      compatibility: 99
    },
    country: {
      countryId: 'polonia',
      name: '波兰',
      category: '民族天主教共和国',
      description: '东欧议会制共和国，波兰兼有民主、强烈的天主教和民族认同以及增长中的市场经济，政治以保守与自由之间的张力为特征。',
      flagPath: '/countries/flags/polonia.png',
      historical: false,
      period: '',
      compatibility: 91
    },
    personality: {
      personalityId: 'donald-trump',
      name: '唐纳德·特朗普',
      role: '美国第47任总统',
      category: 'politico',
      lifespan: '1946–',
      description: '企业家、美国总统特朗普领导MAGA运动的民族民粹主义，以关税保护、限制移民和反建制话语重新定义右翼。',
      imagePath: '/personalities/portraits/donald-trump.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 49,
        rightPercent: 51,
        dominantPole: '专制',
        intensity: '均衡'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 35,
        rightPercent: 65,
        dominantPole: '私有',
        intensity: '偏向'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 8,
        rightPercent: 92,
        dominantPole: '传统主义',
        intensity: '非常明显'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'neoliberalismo-autoritario',
      name: '威权新自由主义',
      category: '极右翼',
      description: '在军事独裁下推行激进自由市场政策的政体，实行私有化、贸易开放、任用芝加哥学派经济学家，以秩序和反共之名限制工会、政党和反对者。',
      longDescription: '在军事独裁下推行激进自由市场政策的政体，实行私有化、贸易开放、任用芝加哥学派经济学家，以秩序和反共之名限制工会、政党和反对者。匹配度表示你的回答与这一画像有多接近。',
      phrase: '我希望在强力政府下开放市场、私有化、严守财政纪律，维持政治秩序并限制反对派。',
      compatibility: 99
    },
    country: {
      countryId: 'bahrein',
      name: '巴林',
      category: '逊尼派海湾君主国',
      description: '波斯湾君主国，由逊尼派哈利法家族统治什叶派多数，巴林兼有自由化的金融中心、权力有限的议会、2011年以来对反对派的镇压以及与沙特和美国的结盟。',
      flagPath: '/countries/flags/bahrein.gif',
      historical: false,
      period: '',
      compatibility: 91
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
        leftPercent: 4,
        rightPercent: 96,
        dominantPole: '专制',
        intensity: '非常明显'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 17,
        rightPercent: 83,
        dominantPole: '私有',
        intensity: '明显'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 10,
        rightPercent: 90,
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
      longDescription: '鼓吹民族复兴的极端民族主义学说，拒斥自由主义和马克思主义，颂扬极权国家和唯一领袖，视行动和暴力为再生手段，把民族当作世俗宗教；除得名于意大利政权的版本外还有多种变体。匹配度表示你的回答与这一画像有多接近。',
      phrase: '我希望民族在强力国家和唯一领袖之下得到颂扬，实行军国主义、群众动员，以法团服务祖国。',
      compatibility: 98
    },
    country: {
      countryId: 'russia',
      name: '俄罗斯',
      category: '国家食利威权',
      description: '欧亚总统制共和国，俄罗斯权力集中于威权民族主义政权，经济依赖自然资源，军事力量强大，对西方采取对抗外交。',
      flagPath: '/countries/flags/russia.gif',
      historical: false,
      period: '',
      compatibility: 93
    },
    personality: {
      personalityId: 'mussolini',
      name: '贝尼托·墨索里尼',
      role: '法西斯主义创始人',
      category: 'politico',
      lifespan: '1883–1945',
      description: '法西斯主义创始人，墨索里尼以领袖崇拜和法团国家实行极权独裁。青年时无神论反教权，后因1929年《拉特兰条约》与教会结盟，出于权宜多于信仰。',
      imagePath: '/personalities/portraits/mussolini.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: '专制',
        intensity: '非常明显'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 80,
        rightPercent: 20,
        dominantPole: '公有',
        intensity: '明显'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 10,
        rightPercent: 90,
        dominantPole: '传统主义',
        intensity: '非常明显'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarcocapitalismo',
      name: '无政府资本主义',
      category: '自由意志主义',
      description: '主张废除国家、全社会通过契约和自由市场组织起来的流派，安全、司法和服务由相互竞争的私营公司在绝对产权下提供。',
      longDescription: '主张废除国家、全社会通过契约和自由市场组织起来的流派，安全、司法和服务由相互竞争的私营公司在绝对产权下提供。匹配度表示你的回答与这一画像有多接近。',
      phrase: '我希望废除国家，一切靠契约和自由市场组织，安全与司法由私营公司出售。',
      compatibility: 99
    },
    country: {
      countryId: 'eua-new-hampshire',
      name: '新罕布什尔州（美国）',
      category: '自由意志财税地区',
      description: '美国东北部小州，新罕布什尔以浓厚的自由意志主义文化、低税、不征州所得税和把自由置于一切之上的州训闻名。',
      flagPath: '/countries/flags/eua-new-hampshire.png',
      historical: false,
      period: '',
      compatibility: 87
    },
    personality: {
      personalityId: 'rothbard',
      name: '默里·罗斯巴德',
      role: '无政府资本主义之父',
      category: 'economista',
      lifespan: '1926–1995',
      description: '美国经济学家罗斯巴德是无政府资本主义的主要阐述者，主张废除国家、绝对私有产权，由自由市场提供安全和司法。',
      imagePath: '/personalities/portraits/rothbard.jpg',
      compatibility: 97
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 87,
        rightPercent: 13,
        dominantPole: '民主',
        intensity: '明显'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 2,
        rightPercent: 98,
        dominantPole: '私有',
        intensity: '非常明显'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 65,
        rightPercent: 35,
        dominantPole: '进步主义',
        intensity: '偏向'
      }
    ]
  },
  {
    ideology: {
      ideologyId: 'anarquismo',
      name: '无政府主义',
      category: '无政府主义',
      description: '拒绝国家和一切强制权威的哲学，主张通过自愿结社、合作和自我管理自由组织社会，以自由和平等为核心价值。',
      longDescription: '拒绝国家和一切强制权威的哲学，主张通过自愿结社、合作和自我管理自由组织社会，以自由和平等为核心价值。匹配度表示你的回答与这一画像有多接近。',
      phrase: '我希望建立无国家社会，以自愿结社和互助组织起来，让自由和平等取代一切强制权威。',
      compatibility: 95
    },
    country: {
      countryId: 'eua-oregon',
      name: '俄勒冈州（美国）',
      category: '生态进步地区',
      description: '西海岸州，俄勒冈实行邮寄投票和公民倡议，环保意识强、宗教色彩在全美最淡之列，毒品和协助死亡法律宽松，经济靠林业、科技和葡萄酒。',
      flagPath: '/countries/flags/eua-oregon.png',
      historical: false,
      period: '',
      compatibility: 95
    },
    personality: {
      personalityId: 'bakunin',
      name: '米哈伊尔·巴枯宁',
      role: '集体无政府主义创始人',
      category: 'teorico',
      lifespan: '1814–1876',
      description: '俄国革命家巴枯宁是集体无政府主义大理论家，反对国家和威权马克思主义，主张自发社会革命和社区与劳动者的自由联合。',
      imagePath: '/personalities/portraits/bakunin.jpg',
      compatibility: 96
    },
    axes: [
      {
        axisId: 'representacao',
        label: '代议方式',
        leftPole: '民主',
        rightPole: '专制',
        leftPercent: 67,
        rightPercent: 33,
        dominantPole: '民主',
        intensity: '偏向'
      },
      {
        axisId: 'economia',
        label: '经济',
        leftPole: '公有',
        rightPole: '私有',
        leftPercent: 73,
        rightPercent: 27,
        dominantPole: '公有',
        intensity: '明显'
      },
      {
        axisId: 'moral',
        label: '道德',
        leftPole: '进步主义',
        rightPole: '传统主义',
        leftPercent: 93,
        rightPercent: 7,
        dominantPole: '进步主义',
        intensity: '非常明显'
      }
    ]
  }
];


export const EXAMPLE_RESULTS: ExampleResult[] = LANG === 'pt' ? pt : LANG === 'es' ? es : LANG === 'de' ? de : LANG === 'it' ? it : LANG === 'ru' ? ru : LANG === 'fr' ? fr : LANG === 'zh' ? zh : en;
