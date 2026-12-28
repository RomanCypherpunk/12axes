export type AnswerValue =
  | 'STRONGLY_AGREE'
  | 'AGREE'
  | 'NEUTRAL'
  | 'DISAGREE'
  | 'STRONGLY_DISAGREE';

export type Pole = 'LEFT' | 'RIGHT';

export type QuizVariant = 'short' | 'extended' | 'extreme';

export interface Axis {
  id: string;
  label: string;
  leftPole: string;
  rightPole: string;
  leftColor: string;
  rightColor: string;
}

/** Termo do glossário no texto da pergunta: `start`/`end` são índices (UTF-16) em `text`. */
export interface QuestionTerm {
  start: number;
  end: number;
  term: string;
  definition: string;
}

/** O que significa concordar e discordar; `note` avisa quem pensa fora do enquadramento da pergunta. */
export interface QuestionHelp {
  agree: string;
  disagree: string;
  note?: string | null;
  agreeExample?: string | null;
  disagreeExample?: string | null;
}

export interface Question {
  id: string;
  axisId: string;
  text: string;
  agreePole: Pole;
  weight: number;
  terms?: QuestionTerm[];
  help?: QuestionHelp | null;
}

export interface AnswerOption {
  id: AnswerValue;
  label: string;
  scoreTowardAgreement: number;
}

export interface QuizPayload {
  title: string;
  description: string;
  variant: QuizVariant;
  questionCount: number;
  questionsPerAxis: number;
  axes: Axis[];
  questions: Question[];
  answerOptions: AnswerOption[];
  /** Perguntas de arquétipo exibidas ao fim do quiz (cada alternativa pontua em vários eixos). */
  archetypeQuestions?: ArchetypeQuestion[];
}

/** Ícone preenchido (mesmo formato de data/filledPoleIcons.ts). */
export interface QuestionIcon {
  viewBox: string;
  paths: string[];
  fillRule?: 'evenodd' | 'nonzero';
}

/** Alternativa de arquétipo. Nas árvores, `next` é a pergunta seguinte (sem ele, é a resposta final). */
export interface ArchetypeOption {
  id: string;
  text: string;
  icon?: QuestionIcon;
  wide?: boolean;
  /** Bandeiras ao lado do texto (arquivos de public/countries/flags), como na pergunta de região. */
  flags?: string[];
  /** Selo vermelho acima do texto da alternativa (ex.: "Recomendado"). */
  badge?: string;
  next?: { text: string; options: ArchetypeOption[] };
}

export interface ArchetypeQuestion {
  id: string;
  /** Tema da árvore a que a pergunta pertence (nas perguntas dos níveis seguintes, `id` é o da alternativa escolhida). */
  theme?: string;
  label: string;
  text: string;
  /** O que a pergunta está falando (o "Entenda" do cartão); vale para todas as perguntas do tema. */
  help?: string;
  /** Termos da pergunta principal com definição (sublinhados no texto, como nas perguntas comuns). */
  terms?: QuestionTerm[];
  /** Selo do cabeçalho; sem ele, usa o ícone do tema pelo id. */
  icon?: QuestionIcon;
  /** Com icon, a alternativa mostra o ícone no lugar da letra. */
  /** wide: em layout tiles, a alternativa ocupa a linha inteira, em formato de faixa (ex.: "Sem religião"). */
  options: ArchetypeOption[];
  /** "tiles": alternativas em botões numa grade (3 colunas no desktop, 2 no mobile). Padrão: lista. */
  layout?: 'list' | 'tiles';
}

/** Uma das cinco opções (`answer`) ou, na barra deslizante, a concordância de 0 a 100 (`value`): um dos dois. */
export interface SubmittedAnswer {
  questionId: string;
  answer?: AnswerValue;
  value?: number;
}

export interface AxisResult {
  axisId: string;
  label: string;
  leftPole: string;
  rightPole: string;
  leftPercent: number;
  rightPercent: number;
  dominantPole: string;
  intensity: string;
}

/** Partido, movimento, casa dinástica ou organização, sempre com o país associado. */
export interface PartyMatch {
  partyId: string;
  name: string;
  category: string;
  description: string;
  /** Logo oficial quadrado 1:1 (PNG), em /parties/logos/. */
  logoPath: string;
  logoSourceName?: string;
  logoSourceUrl?: string;
  logoNote?: string;
  countryId: string;
  /** Nome do país associado, no idioma da resposta. */
  countryName: string;
  /** Bandeira do país associado (a mesma do catálogo de países). */
  countryFlagPath: string;
  historical: boolean;
  period: string;
  compatibility: number;
  /** Vetor de 12 eixos (leftPercent) do perfil. */
  vector?: Record<string, number>;
}

export interface IdeologyMatch {
  ideologyId: string;
  name: string;
  category: string;
  description: string;
  longDescription: string;
  phrase: string;
  compatibility: number;
}

export interface CountryMatch {
  countryId: string;
  name: string;
  category: string;
  description: string;
  flagPath: string;
  flagKind?: string;
  flagSourceName?: string;
  flagSourceUrl?: string;
  flagNote?: string;
  historical: boolean;
  period: string;
  compatibility: number;
  /** Vetor de 12 eixos (leftPercent) do país. */
  vector?: Record<string, number>;
}

/** Valor político do usuário em uma categoria (econômicos, ...), derivado dos eixos. */
export interface PoliticalValue {
  categoryId: string;
  categoryLabel: string;
  valueId: string;
  name: string;
  description: string;
  /** Verdadeiro quando o valor é o neutro da categoria (usuário perto do centro nos eixos dela). */
  neutral: boolean;
}

export type PersonalityCategory =
  | 'politico'
  | 'religioso'
  | 'economista'
  | 'filosofo'
  | 'teorico'
  | 'empresario'
  | 'intelectual'
  | 'ativista';

export interface PersonalityMatch {
  personalityId: string;
  name: string;
  role: string;
  category: PersonalityCategory;
  lifespan: string;
  description: string;
  imagePath: string;
  imageSourceName?: string;
  imageSourceUrl?: string;
  imageNote?: string;
  compatibility: number;
  /** Vetor de 12 eixos (leftPercent) da personalidade. */
  vector?: Record<string, number>;
  /** Espectro da pessoa (categoria da ideologia mais próxima do vetor dela): a cor dela no governo ideal. */
  spectrum?: string | null;
}

export interface BookRecommendation {
  personalityId: string;
  personalityName: string;
  imagePath: string;
  title: string;
  /** Ano da primeira publicação; negativo = a.C. */
  year?: number;
  url: string;
  compatibility: number;
}

export interface AxisOutlier {
  axisId: string;
  label: string;
  userPercent: number;
  catalogMedian: number;
  distanceFromMedian: number;
  dominantPole: string | null;
  balanced: boolean;
  abovePole: string;
  abovePercent: number;
}

export interface AxisTension {
  firstAxisLabel: string;
  firstPole: string;
  secondAxisLabel: string;
  secondPole: string;
  matchingIdeologies: number;
  catalogSize: number;
  examples: string[];
  /** Todas as ideologias com a mesma combinacao; ausente em resultados de um backend antigo. */
  matches?: string[];
}

export type ProfileDimension = 'political' | 'social' | 'economic';

export interface ConflictSide {
  id: string;
  compatibility: number;
}

export interface ConflictResult {
  id: string;
  left: ConflictSide;
  right: ConflictSide;
}

export interface DimensionMatch {
  dimension: ProfileDimension;
  match: PersonalityMatch;
}

export interface CountryDimensionMatch {
  dimension: ProfileDimension;
  match: CountryMatch;
}

export interface PartyDimensionMatch {
  dimension: ProfileDimension;
  match: PartyMatch;
}

export interface CountryGroup {
  group: 'current' | 'historical' | 'region';
  top: CountryMatch;
  dimensions: CountryDimensionMatch[];
}

export interface QuizResult {
  axes: AxisResult[];
  topMatch: IdeologyMatch;
  matches: IdeologyMatch[];
  bottomIdeologyMatch: IdeologyMatch;
  topCountryMatch: CountryMatch;
  topCountryMatches: CountryMatch[];
  topHistoricalCountryMatch: CountryMatch;
  countryDimensionMatches: CountryDimensionMatch[];
  /** As abas da seção de países; o motor da wiki não as calcula. */
  countryGroups?: CountryGroup[];
  /** Os países do card de compartilhamento, sem regiões; o motor da wiki não os calcula. */
  cardCountryMatches?: CountryMatch[];
  bottomCountryMatches: CountryMatch[];
  topPersonalityMatch: PersonalityMatch;
  contrastPersonalityMatch?: PersonalityMatch | null;
  personalityMatches: PersonalityMatch[];
  dimensionMatches: DimensionMatch[];
  bottomPersonalityMatches: PersonalityMatch[];
  mostUnusualAxis: AxisOutlier;
  mostCommonAxis: AxisOutlier;
  // null quando o perfil nao contraria padrao nenhum (centristas e moderados).
  axisTension: AxisTension | null;
  /** Até 3 livros das personalidades mais compatíveis, com link de afiliado pronto. */
  bookRecommendations?: BookRecommendation[];
  /** Partido atual mais compatível. */
  topPartyMatch?: PartyMatch;
  /** Os 3 partidos/organizações mais compatíveis (atuais e históricos); vazio com o catálogo vazio. */
  topPartyMatches?: PartyMatch[];
  /** Partido histórico mais compatível. */
  topHistoricalPartyMatch?: PartyMatch;
  /** Dimensões (política, social, econômica) dos partidos compatíveis. */
  partyDimensionMatches?: PartyDimensionMatch[];
  /** Os 3 mais distantes, do menos ao mais distante. */
  bottomPartyMatches?: PartyMatch[];
  /** Um valor político nomeado por categoria, derivado só dos eixos. */
  politicalValues?: PoliticalValue[];
  /** Compatibilidade com os dois lados de cada conflito geopolítico. */
  conflicts?: ConflictResult[];
  /** Eleições ativas para o idioma, com os candidatos do mais ao menos compatível; vazio quando não há nenhuma. */
  elections?: ElectionResult[];
}

/** Um candidato de uma eleição: a personalidade (com a compatibilidade) e o partido pelo qual concorre. */
export interface ElectionCandidateMatch {
  candidate: PersonalityMatch;
  party: PartyMatch | null;
}

export interface ElectionResult {
  id: string;
  countryId: string;
  /** Data da eleição (yyyy-MM-dd), só exibição. */
  date: string;
  /** Nome já no idioma do pedido. */
  name: string;
  candidates: ElectionCandidateMatch[];
}


export type CompareType = 'personality' | 'country' | 'ideology' | 'party';

/** Perfil pesquisável na seção de comparação (já filtrado pela religião do usuário). */
export interface CompareItem {
  type: CompareType;
  id: string;
  name: string;
  caption: string;
  /** Retrato (personalidade), bandeira (país) ou logo quadrado (partido/organização); ausente nas ideologias. */
  imagePath?: string | null;
  category: string;
  historical: boolean;
  /** Só na comparação entre pessoas: iniciais do nome, no lugar da bolinha colorida da ideologia. */
  initials?: string;
}

export interface CompareDetail {
  item: CompareItem;
  description: string;
  compatibility: number;
  /** Vetor de 12 eixos (leftPercent) do perfil comparado. */
  vector: Record<string, number>;
  /** Religiões do perfil no catálogo (vazia quando não há vínculo). */
  religions?: string[];
  /** Espectro do perfil (categoria da ideologia mais próxima do vetor dele). */
  spectrum?: string;
}

/** Um perfil da página /compare: dados do catálogo e vetor de 12 eixos (leftPercent). */
export interface CompareProfile {
  item: CompareItem;
  vector: Record<string, number>;
  nearest: CompareNearest;
  /** Categoria da ideologia mais próxima, quando quem monta o perfil não tem `nearest.ideology` (folha de comparação do resultado). */
  spectrum?: string;
}

/** Ideologia, país e partido mais próximos de um perfil da comparação (o próprio perfil fica de fora). */
export interface CompareNearest {
  ideology: IdeologyMatch | null;
  country: CountryMatch | null;
  party: PartyMatch | null;
}

/** Compatibilidade entre dois perfis da comparação (índices em CompareProfiles.profiles). */
export interface ComparePair {
  first: number;
  second: number;
  compatibility: number;
}

export interface CompareProfiles {
  profiles: CompareProfile[];
  pairs: ComparePair[];
  /** Ideologia mais próxima da média dos perfis. */
  commonIdeology: IdeologyMatch | null;
}

// Relatório Completo (pago): só chega do endpoint protegido, nunca da API livre.

/** Quanto uma resposta puxou um eixo, em pontos de leftPercent (positivo = polo esquerdo). */
export interface AnswerImpact {
  questionId: string;
  question: string;
  answer: AnswerValue;
  impact: number;
}

export interface AxisAnalysis {
  axisId: string;
  label: string;
  userLeftPercent: number;
  side: 'left' | 'right' | 'balanced';
  /** equilibrado, inclinado, forte ou muito_forte */
  level: 'equilibrado' | 'inclinado' | 'forte' | 'muito_forte';
  /** Texto fixo daquela inclinação; nulo enquanto não houver texto. */
  text: string | null;
  /** Por que quem tem essa tendência costuma ser elogiado e criticado; nulo no equilibrado. */
  pros: string | null;
  cons: string | null;
  impacts: AnswerImpact[];
  ideologyLeftPercent: number | null;
  personalityLeftPercent: number | null;
  countryLeftPercent: number | null;
}

export interface AxisDivergence {
  axisId: string;
  label: string;
  userLeftPercent: number;
  profileLeftPercent: number;
  /** Usuário menos perfil: positivo = o usuário está mais para o polo esquerdo. */
  difference: number;
}

export interface Disagreement {
  kind: 'ideology' | 'personality' | 'country';
  profileId: string;
  profileName: string;
  /** Categoria (espectro político) da ideologia mais próxima deste perfil: a cor dele na tela. */
  ideologyCategory: string;
  axes: AxisDivergence[];
}

/** O comecinho do relatório pago, para o convite da compra: só o que o convite mostra; o resto fica atrás do token. */
export interface ReportPreview {
  /** O eixo mais forte, só com o início do texto e sem as respostas. */
  analysis: AxisAnalysis;
  /** Ideologia, personalidade e país mais compatíveis (só nome e cor; `axes` vem vazio). */
  profiles: Disagreement[];
  /** Só o líder e o vice-líder do governo ideal. */
  government: GovernmentSeat[];
  /** Só a primeira era (Antiguidade), com os perfis da lista (`entries` vazio e `compatibility` 0). */
  timeline: TimelineEra[];
}

export interface GovernmentSeat {
  seatKey: 'lider' | 'vice' | 'economia' | 'educacao' | 'estrategia' | 'filosofia' | 'social' | 'industria' | 'cultura';
  category: string;
  holder: PersonalityMatch;
  /** As figuras mais compatíveis da categoria (a titular inclusive), para o usuário trocar quem ocupa o cargo; vazia na prévia. */
  candidates: PersonalityMatch[];
}

export interface RankingRow {
  id: string;
  name: string;
  category: string;
  historical: boolean;
  compatibility: number;
}

export interface PremiumRanking {
  ideologies: RankingRow[];
  personalities: RankingRow[];
  countries: RankingRow[];
  parties: RankingRow[];
}

/** Um perfil da linha do tempo: personalidade, país ou partido (os outros campos são nulos). */
export interface TimelineEntry {
  type: 'personality' | 'country' | 'party';
  personality: PersonalityMatch | null;
  country: CountryMatch | null;
  party: PartyMatch | null;
}

/** Uma era da linha do tempo, com os perfis da lista e do cartão da época mais compatível. */
export interface TimelineEra {
  key: 'antiguidade' | 'medieval' | 'moderna' | 'xix' | 'xx' | 'xxi';
  /** Ano em que a era começa (nulo na Antiguidade). */
  fromYear: number | null;
  /** Ano em que a era termina, exclusivo (nulo na era aberta, o século XXI). */
  toYear: number | null;
  /** Média da compatibilidade dos 10 perfis mais compatíveis da era (personalidades, países e partidos). */
  compatibility: number;
  /** Os 4 perfis mais compatíveis (até 3 personalidades, 3 países e 1 partido): cartão da época mais compatível. */
  entries: TimelineEntry[];
  /** Os 3 seguintes mais compatíveis da era, para trocar um destaque. */
  alternatives?: TimelineEntry[];
  /** Os 2 perfis da lista da linha do tempo (até 2 personalidades, 1 país e 1 partido). */
  highlights: TimelineEntry[];
}

/** O país atual mais próximo do usuário em uma área do relatório pago; a compatibilidade é a da área. */
export interface AreaCountryMatch {
  /** politico, externa, territorial, economico, sociedade ou tecnologia. */
  area: string;
  country: CountryMatch;
}

export interface PremiumReport {
  axisAnalysis: AxisAnalysis[];
  topCountries: CountryMatch[];
  personalitiesByArea: PersonalityMatch[];
  disagreements: Disagreement[];
  idealGovernment: GovernmentSeat[];
  timeline: TimelineEra[];
  ranking: PremiumRanking;
  /** O país atual mais próximo em cada área; ausente em relatórios antigos. */
  countriesByArea?: AreaCountryMatch[];
  /** Os 10 partidos mais compatíveis; ausente em relatórios antigos. */
  topParties?: PartyMatch[];
  /** Alternativas para trocar os perfis "por dimensão". */
  options?: ProfileOptions;
}

export interface ProfileOptions {
  personalities: Record<string, PersonalityMatch[]>;
  /** A primeira chave é a aba da seção de países (current, historical, region). */
  countries: Record<string, Record<string, CountryMatch[]>>;
  parties: Record<string, PartyMatch[]>;
}
