// Países ideais (docs/superpowers/specs/2026-12-18-pais-ideal-design.md). `centroid` segue a ordem dos eixos de
// utils/archetype.ts; `color` é o tom dominante da arte em public/ideal-countries/<id>.jpg, escuro o bastante para texto branco.
// O texto em português fica aqui; os outros idiomas estão em idealCountryTexts.ts.

export interface IdealCountry {
  id: string;
  /** Matiz dominante da arte, em graus (0-360): base para girar o tom da imagem até a cor do espectro. */
  hue: number;
  color: string;
  centroid: number[];
  name: string;
  description: string;
}

export const IDEAL_COUNTRIES: IdealCountry[] = [
  {
    id: 'corporacao-governamental-cyberpunk',
    hue: 236,
    color: '#231A5C',
    centroid: [36.0, 23.9, 68.8, 60.0, 58.1, 47.6, 30.5, 36.4, 29.9, 64.0, 36.1, 71.4],
    name: "Corporação Governamental Cyberpunk",
    description: "Suas ideias descrevem alguém que almeja uma sociedade que funcione como uma grande corporação tecnocrática: eficiente, guiada por mérito e inovação, em que o Estado gerencia e o mercado decide."
  },
  {
    id: 'cidade-privada-libertaria',
    hue: 36,
    color: '#8A6A12',
    centroid: [79.9, 75.8, 13.3, 26.2, 26.4, 71.3, 19.3, 13.4, 14.1, 74.4, 62.0, 74.1],
    name: "Cidade Privada Libertária",
    description: "Suas ideias descrevem alguém que almeja uma sociedade que funcione como uma cidade de contratos livres: sem impostos pesados nem burocracia, em que cada um decide sobre a própria vida e o mercado resolve quase tudo."
  },
  {
    id: 'confederacao-dos-cantoes-livres',
    hue: 205,
    color: '#2B5F7E',
    centroid: [76.7, 69.6, 30.2, 54.1, 36.0, 63.2, 24.5, 21.6, 24.9, 42.7, 30.6, 57.4],
    name: "Confederação dos Cantões Livres",
    description: "Suas ideias descrevem alguém que almeja uma sociedade que funcione como uma federação de comunidades autônomas: poder perto de quem vive ali, impostos baixos, tradições locais respeitadas e cooperação voluntária entre os cantões."
  },
  {
    id: 'federacao-das-comunas-livres',
    hue: 2,
    color: '#33181A',
    centroid: [83.4, 86.2, 15.3, 14.5, 14.3, 80.8, 78.9, 64.9, 44.2, 89.2, 79.9, 53.5],
    name: "Federação das Comunas Livres",
    description: "Suas ideias descrevem alguém que almeja uma sociedade sem chefes nem patrões, em que a vida é decidida em assembleias, o trabalho é compartilhado e a liberdade de cada um vale tanto quanto a de todos."
  },
  {
    id: 'confederacao-dos-territorios-verdes',
    hue: 77,
    color: '#2E5E1E',
    centroid: [79.1, 85.6, 22.5, 22.9, 15.3, 78.6, 79.3, 66.5, 69.0, 67.8, 68.4, 23.4],
    name: "Confederação dos Territórios Verdes",
    description: "Suas ideias descrevem alguém que almeja uma sociedade que funcione em harmonia com a natureza: comunidades autogovernadas, produção local e sustentável, decisões coletivas e tecnologia usada com cautela, a serviço do território e não do lucro."
  },
  {
    id: 'estado-do-progresso-coletivo',
    hue: 5,
    color: '#880912',
    centroid: [26.0, 38.0, 72.8, 34.6, 50.3, 55.0, 86.0, 85.2, 71.3, 84.1, 55.8, 67.9],
    name: "Estado do Progresso Coletivo",
    description: "Suas ideias descrevem alguém que almeja uma sociedade planejada em favor dos trabalhadores: indústria e terra de propriedade coletiva, o Estado dirigindo a economia e o progresso medido pelo que chega a todos."
  },
  {
    id: 'estado-de-desenvolvimento-nacional',
    hue: 29,
    color: '#9A5F0C',
    centroid: [10.3, 18.4, 86.0, 73.8, 75.2, 30.6, 73.0, 84.0, 75.5, 76.3, 32.2, 68.7],
    name: "Estado de Desenvolvimento Nacional",
    description: "Suas ideias descrevem alguém que almeja uma sociedade conduzida por um Estado forte e unificado: planejamento de longo prazo, grandes obras, ordem e estabilidade, com a nação à frente do indivíduo."
  },
  {
    id: 'frente-da-justica-popular',
    hue: 2,
    color: '#A8403A',
    centroid: [37.5, 83.0, 33.1, 22.3, 25.0, 66.8, 85.9, 81.8, 66.6, 77.4, 75.4, 53.4],
    name: "Frente da Justiça Popular",
    description: "Suas ideias descrevem alguém que almeja uma sociedade que funcione a favor do povo: democracia viva, direitos sociais garantidos, riqueza redistribuída e um Estado que protege os mais pobres contra os mais poderosos."
  },
  {
    id: 'comunidade-do-bem-comum',
    hue: 352,
    color: '#7E3B52',
    centroid: [57.6, 78.1, 44.0, 38.2, 29.6, 65.5, 73.3, 70.5, 65.4, 32.7, 38.6, 37.6],
    name: "Comunidade do Bem Comum",
    description: "Suas ideias descrevem alguém que almeja uma sociedade que funcione como uma comunidade solidária: família, trabalho e fé como pilares, cooperação no lugar da competição e o bem de todos acima do lucro de poucos."
  },
  {
    id: 'republica-do-bem-estar-social',
    hue: 184,
    color: '#17707A',
    centroid: [48.5, 81.7, 40.4, 31.6, 31.3, 54.2, 64.4, 60.8, 37.6, 67.2, 69.6, 54.8],
    name: "República do Bem-Estar Social",
    description: "Suas ideias descrevem alguém que almeja uma sociedade que funcione com saúde, educação e proteção para todos: democracia estável, direitos garantidos, mercado regulado e um Estado que cuida sem sufocar."
  },
  {
    id: 'federacao-da-prosperidade-conservadora',
    hue: 25,
    color: '#8A5A24',
    centroid: [52.1, 67.4, 56.2, 69.8, 62.2, 34.0, 24.3, 25.9, 33.3, 24.1, 18.8, 61.5],
    name: "Federação da Prosperidade Conservadora",
    description: "Suas ideias descrevem alguém que almeja uma sociedade que prospere pelo trabalho, pela propriedade e pela livre iniciativa, mantendo os valores da família, da fé e da tradição como base."
  },
  {
    id: 'uniao-da-patria-soberana',
    hue: 218,
    color: '#1C3A86',
    centroid: [28.5, 63.1, 63.7, 79.7, 65.7, 37.7, 43.9, 54.2, 71.6, 24.0, 16.9, 55.3],
    name: "União da Pátria Soberana",
    description: "Suas ideias descrevem alguém que almeja uma sociedade que valorize a identidade nacional: fronteiras e decisões nas mãos da própria nação, cultura e costumes preservados e a economia a serviço de quem nasceu e vive ali."
  },
  {
    id: 'imperio-da-ordem-divina',
    hue: 30,
    color: '#5C5440',
    centroid: [24.6, 19.3, 79.2, 85.8, 69.7, 38.4, 54.1, 70.2, 82.8, 5.2, 9.2, 28.5],
    name: "Império da Ordem Divina",
    description: "Suas ideias descrevem alguém que almeja uma sociedade ordenada por princípios sagrados: autoridade forte, fé presente na vida pública, hierarquia e costumes tradicionais como fundamento da paz e da moral."
  },
  {
    id: 'liga-dos-reinos-tradicionais',
    hue: 111,
    color: '#0F5132',
    centroid: [68.5, 47.3, 58.3, 71.7, 47.2, 54.7, 40.2, 44.4, 65.7, 14.7, 14.1, 35.0],
    name: "Liga dos Reinos Tradicionais",
    description: "Suas ideias descrevem alguém que almeja uma sociedade de reinos e comunidades tradicionais unidos por lealdades antigas: autonomia local, monarquias e costumes herdados, com o poder dividido em vez de concentrado."
  },
  {
    id: 'imperio-da-tradicao-eterna',
    hue: 342,
    color: '#5A1F6B',
    centroid: [19.7, 17.0, 84.2, 67.9, 84.7, 14.2, 46.3, 67.4, 59.6, 22.6, 16.6, 71.0],
    name: "Império da Tradição Eterna",
    description: "Suas ideias descrevem alguém que almeja uma sociedade de grandeza duradoura: autoridade forte e centralizada, tradição e continuidade como fonte de legitimidade e uma nação com peso e orgulho no mundo."
  },
  {
    id: 'republica-do-equilibrio-civico',
    hue: 218,
    color: '#56606B',
    centroid: [39.4, 75.0, 48.3, 45.8, 36.4, 52.9, 44.9, 44.3, 33.8, 48.3, 43.4, 58.7],
    name: "República do Equilíbrio Cívico",
    description: "Suas ideias descrevem alguém que almeja uma sociedade que funcione pelo equilíbrio: instituições estáveis, democracia, mercado e Estado em medida certa e mudanças feitas aos poucos e por acordo."
  },
  {
    id: 'alianca-da-liberdade-atlantica',
    hue: 215,
    color: '#1D4F91',
    centroid: [34.3, 73.7, 55.2, 60.2, 60.5, 31.0, 35.4, 37.5, 36.2, 55.4, 43.1, 66.9],
    name: "Aliança da Liberdade Atlântica",
    description: "Suas ideias descrevem alguém que almeja uma sociedade aberta e alinhada ao Ocidente: livre mercado, democracia liberal, segurança garantida por alianças e cooperação com as grandes democracias."
  },
  {
    id: 'republica-da-soberania-social',
    hue: 0,
    color: '#6B1E2E',
    centroid: [27.7, 58.1, 63.0, 61.5, 56.7, 43.7, 69.7, 75.2, 70.0, 50.2, 35.0, 56.1],
    name: "República da Soberania Social",
    description: "Suas ideias descrevem alguém que almeja uma sociedade em que o Estado dirige o desenvolvimento em nome do povo: soberania econômica, empresas e recursos estratégicos nas mãos da nação e proteção social como base."
  },
  {
    id: 'reino-da-nacao-paterna',
    hue: 18,
    color: '#9C4A2B',
    centroid: [24.5, 35.9, 73.7, 59.9, 42.3, 56.4, 50.3, 62.1, 48.9, 25.8, 21.2, 55.2],
    name: "Reino da Nação Paterna",
    description: "Suas ideias descrevem alguém que almeja uma sociedade guiada por uma autoridade que cuida do seu povo como um pai: o governante protege, provê e orienta, a tradição dá o rumo e o povo retribui com lealdade."
  }
];
