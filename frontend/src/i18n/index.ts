// Dicionário de UI (PT, EN, ES, DE, IT, RU, FR, ZH, HI e JA; o que faltar nos idiomas gerados usa o EN). O idioma é resolvido uma vez por carga de página
// (?lang → localStorage → navigator) e trocar de idioma recarrega a página,
// para que quiz e resultados sejam rebuscados já no idioma novo.
import type { PersonalityCategory, ProfileDimension } from '../types/quiz';

export type Lang = 'pt' | 'en' | 'es' | 'de' | 'it' | 'ru' | 'fr' | 'zh' | 'hi' | 'ja';

/** Prefixo das rotas do idioma: vazio em português, /en, /es, /de, /it, /ru e /fr nos demais. */
export function langPrefix(lang: Lang): string {
  return lang === 'pt' ? '' : `/${lang}`;
}

/** Locale de datas e números (Intl). */
export const INTL_LOCALE: Record<Lang, string> = { pt: 'pt-BR', en: 'en-US', es: 'es', de: 'de-DE', it: 'it-IT', ru: 'ru-RU', fr: 'fr-FR', zh: 'zh-CN', hi: 'hi-IN', ja: 'ja-JP' };

/** Idiomas com rota própria (/en, /es, /de, /it, /ru, /fr); o português fica na raiz. */
export const PREFIXED_LANGS: Lang[] = ['en', 'es', 'de', 'it', 'ru', 'fr', 'zh', 'hi', 'ja'];

const isLang = (value: string | null): value is Lang => value === 'pt' || value === 'en' || value === 'es' || value === 'de' || value === 'it' || value === 'ru' || value === 'fr' || value === 'zh' || value === 'hi' || value === 'ja';

const STORAGE_KEY = '12axes-lang';

// Idioma forçado pelo caminho: /en sempre inglês, /es sempre espanhol, /de sempre alemão, /it sempre italiano, /ru sempre russo, /fr sempre francês, /br sempre português,
// independente do aparelho ou da preferência salva. A comparação segue o catálogo:
// /compare em português e /en/compare, /es/compare, /de/compare, /it/compare, /ru/compare ou /fr/compare nos demais.
const normalizePath = (pathname: string): string => pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';

export function langForcedByPath(pathname: string): Lang | null {
  const path = normalizePath(pathname);
  for (const lang of PREFIXED_LANGS) {
    if (path === `/${lang}` || path === `/${lang}/compare`) return lang;
  }
  if (path === '/br' || path === '/compare') return 'pt';
  return null;
}

/** Caminho equivalente no outro idioma, para o toggle; null quando o idioma não vem do caminho. */
export function langSwitchPath(pathname: string, lang: Lang): string | null {
  const path = normalizePath(pathname);
  if (path === '/compare' || PREFIXED_LANGS.some((code) => path === `/${code}/compare`)) return `${langPrefix(lang)}/compare`;
  if (path === '/br' || PREFIXED_LANGS.some((code) => path === `/${code}`)) return lang === 'pt' ? '/br' : `/${lang}`;
  return null;
}

export function resolveLang(): Lang {
  // Páginas da wiki geradas no build: o idioma vem fixo da página (no Node e na hidratação no navegador).
  const forcedByPage = (globalThis as { __WIKI_LANG?: unknown }).__WIKI_LANG;
  if (typeof forcedByPage === 'string' && isLang(forcedByPage)) {
    return forcedByPage;
  }
  if (typeof window === 'undefined') {
    return 'pt';
  }
  const forced = langForcedByPath(window.location.pathname);
  if (forced) {
    return forced;
  }
  // No link curto de resultado (/r, do QR code) o idioma vai como "l" para o link ficar menor.
  const query = new URLSearchParams(window.location.search);
  const fromUrl = query.get('lang') ?? (normalizePath(window.location.pathname) === '/r' ? query.get('l') : null);
  if (isLang(fromUrl)) {
    window.localStorage.setItem(STORAGE_KEY, fromUrl);
    return fromUrl;
  }
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (isLang(stored)) {
    return stored;
  }
  const browser = navigator.language?.toLowerCase() ?? '';
  if (browser.startsWith('pt')) return 'pt';
  if (browser.startsWith('es')) return 'es';
  if (browser.startsWith('de')) return 'de';
  if (browser.startsWith('it')) return 'it';
  if (browser.startsWith('ru')) return 'ru';
  if (browser.startsWith('zh')) return 'zh';
  if (browser.startsWith('hi')) return 'hi';
  if (browser.startsWith('ja')) return 'ja';
  return browser.startsWith('fr') ? 'fr' : 'en';
}

export const LANG: Lang = resolveLang();

export function setLang(lang: Lang) {
  window.localStorage.setItem(STORAGE_KEY, lang);
  const url = new URL(window.location.href);
  url.searchParams.delete('lang');
  // Em /en, /es, /de, /it, /ru, /fr, /br e na comparação a URL é o que define o idioma, então o toggle troca de rota
  // (na comparação, mantendo os perfis escolhidos na query).
  const switched = langSwitchPath(url.pathname, lang);
  if (switched) url.pathname = switched;
  // Atribuir a mesma URL com #âncora só navega até a âncora, sem recarregar: o idioma não mudaria até um F5.
  if (url.toString() === window.location.href) window.location.reload();
  else window.location.href = url.toString();
}

export interface QuizFormatStrings {
  label: string;
  questionCount: string;
  description: string;
  duration: string;
  action: string;
}

export interface Strings {
  htmlLang: string;
  docTitle: string;
  loadingAnalysis: string;
  loadingQuiz: string;
  loadingResult: string;
  tryAgain: string;
  crashTitle: string;
  crashBody: string;
  crashBodyWithProgress: string;
  crashReload: string;
  resumeTitle: string;
  resumeBody: (answered: number, total: number) => string;
  resumeContinue: string;
  continueTo: (total: number) => string;
  resumeDiscard: string;
  resumeUnavailable: string;
  /** Cabeçalho dos resultados. */
  heroYourResult: string;
  heroMatch: (name: string) => string;
  heroNearestPerson: string;
  heroNearestCurrent: string;
  heroNearestHistorical: string;
  doneTitle: string;
  doneBody: (name: string) => string;
  /** Rótulo da home sobre o cartão de quem já fez o teste. */
  lastResultTitle: string;
  doneView: string;
  doneRetake: string;
  editAnswersButton: string;
  simulateButton: string;
  simulateApply: string;
  simulateRevert: string;
  simulateCancel: string;
  editAnswersTitle: string;
  editAnswersGroupsAria: string;
  editAnswersArchetype: string;
  editAnswersReligion: string;
  editAnswersChanged: (count: number) => string;
  editAnswersCancel: string;
  editAnswersSave: string;
  editAnswersSaving: string;
  editAnswersDiscard: string;
  editAnswersLoading: string;
  editAnswersUnavailable: string;
  skipToContent: string;
  backToStartAria: string;
  mainNavAria: string;
  navHow: string;
  navAxes: string;
  navSpectrum: string;
  navFaq: string;
  navBooks: string;
  navArchetypes: string;
  navIdealCountry: string;
  headerSearchPlaceholder: string;
  headerSearchParty: string;
  navValues: string;
  peopleValuesTitle: string;
  peopleSharedValuesTitle: string;
  peopleNavValues: string;
  peopleNavSharedValues: string;
  navIdeologies: string;
  navPersonalities: string;
  navCountries: string;
  navParties: string;
  navCompare: string;
  navSupport: string;
  langToggleLabel: string;
  langToggleAria: string;
  redoQuiz: string;
  regionLabel: string;
  regionRecommended: string;
  regionShortNames: Record<'latam' | 'europe' | 'asia' | 'global', string>;
  religionNoneShort: string;
  regionQuestion: string;
  regionHelp: string;
  regionNames: Record<'latam' | 'europe' | 'asia' | 'global', string>;
  religionLabel: string;
  religionFilterToggle: string;
  religionQuestion: string;
  religionNone: string;
  religionNames: Record<'christianity' | 'judaism' | 'islam' | 'buddhism' | 'hinduism' | 'other', string>;
  denominationLabel: string;
  denominationQuestion: string;
  denominationNames: Record<'catholic' | 'protestant' | 'orthodox', string>;
  denominationOther: string;
  islamBranchLabel: string;
  islamBranchQuestion: string;
  islamBranchNames: Record<'sunni' | 'shia' | 'islam', string>;
  restartQuiz: string;
  h1Pre: string;
  h1Em: string;
  h1Post: string;
  introLead: string;
  startQuiz: string;
  seeAxes: string;
  heroLabels: string[];
  heroTeaserLabel: string;
  heroTeaserTag: string;
  heroDeckDot: (position: number, total: number) => string;
  heroDeckAlt: (ideology: string) => string;
  formats: { short: QuizFormatStrings; extended: QuizFormatStrings; extreme: QuizFormatStrings };
  axisExplanations: Record<string, string>;
  axisInfoAria: (label: string) => string;
  questionHelpAria: string;
  questionHelpLabel: string;
  themeToDarkAria: string;
  themeToLightAria: string;
  questionHelpTitle: string;
  questionHelpAgree: string;
  questionHelpDisagree: string;
  questionHelpNote: string;
  questionHelpExample: string;
  closeLabel: string;
  personalityInfoAria: (name: string) => string;
  closenessTitle: string;
  closenessYou: string;
  /** O que aproxima e afasta o usuário de uma personalidade, país ou partido (só no relatório pago). */
  insight: {
    closeTitle: (name: string) => string;
    closeNone: (name: string) => string;
    closeAxis: (axis: string, phrase: string, youPct: number, otherPct: number, name: string, gap: number) => string;
    apartTitle: string;
    apartNone: (name: string) => string;
    apartAxis: (axis: string, you: string, other: string, name: string, gap: number) => string;
    /** A maior diferença entre os dois é pequena: não é um afastamento de verdade. */
    apartTiny: (axis: string, name: string, gap: number) => string;
    /** Mesmo lado, intensidades diferentes: só aparece onde a maior diferença não troca de lado. */
    apartSame: (axis: string, phrase: string, youPct: number, otherPct: number, name: string, gap: number) => string;
    balanced: string;
    poles: Record<string, { left: string; right: string }>;
  };
  compareEyebrow: string;
  compareTitle: string;
  compareLead: string;
  compareSearchLabel: string;
  compareSearchPlaceholder: string;
  compareView: string;
  compareFieldCaption: string;
  compareFullView: string;
  compareExamplePlaceholder: string;
  compareAxesTitle: string;
  compareNoResults: string;
  compareLoading: string;
  compareLoadError: string;
  compareTypeLabels: Record<'personality' | 'country' | 'ideology' | 'party', string>;
  compareAxisAdverbs: Partial<Record<string, string>>;
  compareClosestLine: (adverb: string, name: string) => string;
  compareFarthestLine: (adverb: string, name: string) => string;
  compareClosestFallback: (axis: string, name: string) => string;
  compareFarthestFallback: (axis: string, name: string) => string;
  compareIdentical: (name: string) => string;
  compareNearestLine: (axis: string, name: string) => string;
  compareNoFarLine: (name: string) => string;
  compareValues: (pole: string, you: number, them: number, name: string) => string;
  compareOptionAria: (name: string, type: string) => string;
  comparePageDocTitle: string;
  comparePageTitle: string;
  comparePageLead: string;
  comparePageProfilesTitle: string;
  comparePageNeedMore: string;
  comparePageFull: string;
  comparePageRemove: string;
  comparePageRemoveAria: (name: string) => string;
  comparePageUnknown: string;
  comparePageNotFound: string;
  comparePageAxesTitle: string;
  comparePageAxisAria: (axis: string, values: string) => string;
  comparePageCompassAria: (points: string) => string;
  comparePagePointAria: (name: string, right: number, authoritarian: number, traditional: number) => string;
  comparePageLegendAria: string;
  comparePagePairsTitle: string;
  comparePageSignatureTitle: string;
  comparePageIdeologyTitle: string;
  comparePageNavIdeologies: string;
  comparePageNavAxes: string;
  comparePageNavSignature: string;
  comparePageNavCountries: string;
  comparePageNavParties: string;
  comparePageNavCompass: string;
  comparePageNavCompatibility: string;
  comparePageCommonLabel: string;
  comparePageNearestFor: (name: string) => string;
  comparePageCountriesTitle: string;
  comparePagePartiesTitle: string;
  comparePageBalanced: string;
  comparePageUnitPoints: string;
  comparePageUnitPoint: string;
  comparePageDivergeCap: (high: string, low: string, points: number) => string;
  comparePageAgreeCap: (points: number) => string;
  comparePageOpposite: string;
  comparePageOppositeCount: (count: number, total: number) => string;
  comparePageNoOpposite: string;
  comparePageDiverge: string;
  comparePageAgree: string;
  comparePagePairLabel: string;
  peopleTitle: string;
  peopleLead: string;
  peopleNameLabel: string;
  peopleNameCaption: string;
  peopleUrlCaption: string;
  peopleNamePlaceholder: string;
  peopleUrlLabel: string;
  peopleUrlPlaceholder: string;
  peoplePaste: string;
  peoplePasteBlocked: string;
  peoplePasteBlockedTouch: string;
  peoplePasteEmpty: string;
  peopleCompare: string;
  peopleNameRequired: string;
  peopleLinkMissing: (keys: string) => string;
  peopleLinkInvalid: (keys: string) => string;
  peopleYou: string;
  peopleOther: string;
  peopleBoth: string;
  peopleGroup: string;
  compareGroup: string;
  compareBoth: string;
  peopleShare: string;
  shareCompareLabel: string;
  shareCompareFilePrefix: string;
  shareCompareTitle: (percent: number) => string;
  shareCompareMessage: (other: string, percent: number, mine: string, theirs: string, url: string) => string;
  peopleSignatureTitle: string;
  peopleDiverge: string;
  peopleAgree: string;
  peopleAgreeCap: (points: number) => string;
  peopleOppositeCount: (count: number, total: number) => string;
  peopleNoOpposite: string;
  peopleBlocked: string;
  peopleRename: (name: string) => string;
  peopleAddTitle: string;
  peopleAddTabPerson: string;
  peopleAddTabCatalog: string;
  peopleCatalogError: string;
  peopleAdd: string;
  peopleRemove: (name: string) => string;
  peoplePageTitleMany: string;
  peopleNameInputLabel: string;
  peopleOpenLink: string;
  peoplePersonalitiesTitle: string;
  peopleArchetypesTitle: string;
  peoplePairsTitle: string;
  peopleNavPersonalities: string;
  peoplePageDocTitle: string;
  peoplePageTitle: string;
  peoplePagePeopleTitle: string;
  peoplePageBadLink: string;
  peoplePageLoadError: string;
  peoplePageLoading: string;
  homeAxes: Record<string, { label: string; leftPole: string; rightPole: string }>;
  spectrumCatalog: (count: number, names: string) => string;
  spectrumItems: { id: string; label: string; tone: string; description: string }[];
  faqItems: { question: string; answer: string }[];
  howDemo: { statements: string[]; hint: string; next: string; start: string };
  howTitle: string;
  howLead: string;
  steps: { title: string; text: string }[];
  axesGuideTitle: string;
  axesGuideLead: string;
  homeExampleNote: string;
  discoveryTitle: string;
  discoveryLead: string;
  discoveryItems: { icon: string; title: string; text: string }[];
  spectrumTitle: string;
  spectrumLead: string;
  homeArchetypesTitle: (count: number) => string;
  homeArchetypesPrev: string;
  homeArchetypesNext: string;
  homeArchetypesAll: string;
  faqShowAll: (count: number) => string;
  faqShowLess: string;
  faqTitle: string;
  faqLead: string;
  navStart: string;
  navTakeTest: string;
  menuAria: string;
  roseAria: string;
  spectrumBarAria: string;
  versionsTitle: string;
  versionsLead: string;
  variantTitlePre: string;
  variantTitleEm: string;
  backToStart: string;
  depthLabel: string;
  depthAria: (level: number) => string;
  recommended: string;
  formatNotes: string[];
  variantLead: string;
  quizNavAria: string;
  autoAdvance: string;
  answerModeAria: string;
  answerModeButtons: string;
  answerModeSlider: string;
  sliderAria: string;
  sliderDisagree: string;
  sliderAgree: string;
  /** Os sete estágios da barra, de "discordo totalmente" a "concordo totalmente". */
  sliderStages: string[];
  /** "-60%: Discordo", "0%: Neutro", "92%: Concordo totalmente": o percentual (-100 a 100) e o nome do estágio. */
  sliderReading: (percent: number, stage: string) => string;
  swapQuestion: string;
  swapQuestionAria: string;
  back: string;
  next: string;
  calculating: string;
  seeResult: string;
  archetypeSkip: string;
  errMissingAnswer: string;
  errLoadQuiz: string;
  errCalc: string;
  errImage: string;
  errHttp: (status: number) => string;
  resultsH1Pre: string;
  resultsH1Em: string;
  resultsLead: (count: number) => string;
  resultsLeadShared: string;
  resultsSummaryAria: string;
  metaTop: string;
  axesSectionEyebrow: string;
  axesSectionTitle: string;
  proximityEyebrow: string;
  otherMatches: string;
  navOnThisPage: string;
  resultsNavReport: string;
  resultsNavPremiumGroup: string;
  resultsNavCompareGroup: string;
  resultsNavProfileGroup: string;
  resultsNavMatchGroup: string;
  resultsNavPartyGroup: string;
  resultsNavOtherPerson: string;
  resultsNavCompareAnalysis: string;
  resultsNavAxisByAxis: string;
  resultsNavDisagree: string;
  resultsNavGovernment: string;
  resultsNavAreaCountries: string;
  resultsNavTimeline: string;
  resultsNavLiving: string;
  resultsNavAxes: string;
  resultsNavSignature: string;
  resultsNavCountries: string;
  resultsNavConflicts: string;
  resultsNavMap: string;
  mapTitle: string;
  mapRegions: Record<'world' | 'south-america' | 'north-america' | 'europe' | 'asia' | 'middle-east' | 'africa' | 'oceania', string>;
  mapNoProfile: string;
  mapLead: string;
  mapLeadWorld: string;
  mapLegendLess: string;
  mapLegendMore: string;
  resultsNavParties: string;
  resultsNavPersonalities: string;
  resultsNavElections: string;
  resultsNavAreas: string;
  resultsNavBooks: string;
  resultsNavIdeologies: string;
  resultsNavCompass: string;
  resultsNavValues: string;
  resultsNavSpectra: string;
  spectraTitle: string;
  spectraClosest: (ideology: string) => string;
  valuesSectionTitle: string;
  valuesNeutralTag: string;
  valueInfoAria: (name: string) => string;
  compassTitle: string;
  compassAuthoritarian: string;
  compassLibertarian: string;
  compassLeft: string;
  compassRight: string;
  compassProgressive: string;
  compassTraditionalist: string;
  compassQuadrants: Record<'authLeft' | 'authRight' | 'libLeft' | 'libRight', string>;
  compassSpectrumLabels: Record<'esq-radical' | 'esquerda' | 'centro' | 'direita' | 'ext-direita' | 'terceira' | 'libertario' | 'anarquismo', string>;
  compassEconomicLabels: Record<'socialism' | 'left' | 'centerLeft' | 'center' | 'centerRight' | 'right' | 'capitalism', string>;
  compassEconomicMethodLabels: Record<'planned' | 'market', string>;
  compassSpectrumDescriptions: Record<'esq-radical' | 'esquerda' | 'centro' | 'direita' | 'ext-direita' | 'terceira' | 'libertario' | 'anarquismo', string>;
  compassEconomicDescriptions: Record<'socialism' | 'left' | 'centerLeft' | 'center' | 'centerRight' | 'right' | 'capitalism', string>;
  compassSocialLabels: Record<'veryProgressive' | 'progressive' | 'moderate' | 'traditional' | 'veryTraditional', string>;
  compassSocialDescriptions: Record<'veryProgressive' | 'progressive' | 'moderate' | 'traditional' | 'veryTraditional', string>;
  compassInfo: {
    aria: string;
  };
  compassAria: (right: number, authoritarian: number, traditional: number) => string;
  countriesSectionTitle: string;
  countryCurrentTab: string;
  countryHistoricalTab: string;
  countryGroupCurrent: string;
  countryGroupHistorical: string;
  countryGroupRegion: string;
  countriesDistantTitle: string;
  partiesSectionTitle: string;
  partyCurrentTab: string;
  partyHistoricalTab: string;
  partiesDistantTitle: string;
  partyLogoAlt: (name: string) => string;
  partyLogoUnavailable: string;
  personalitiesSectionTitle: string;
  personalityCurrentTab: string;
  personalityHistoricalTab: string;
  personalitiesByAreaTitle: string;
  dimensionsTitle: string;
  dimensionLabels: Record<ProfileDimension, string>;
  areasGeneralTitle: string;
  booksEyebrow: string;
  booksTitle: string;
  booksTopLabel: string;
  booksAuthorLabel: string;
  booksLead: string;
  booksWhy: (pct: number) => string;
  booksYearBc: (year: number) => string;
  booksCta: string;
  areasSectionTitle: string;
  areasTabsAria: string;
  areasGeneralTab: string;
  areasByAreaTab: string;
  exportCsv: string;
  paywallTitle: string;
  paywallLead: string;
  paywallUnlockTitle: string;
  paywallPreviewTitles: string[];
  paywallModalTag: string;
  paywallModalTitle: string;
  paywallModalLead: string;
  paywallPdfTitle: string;
  paywallPdfLead: string;
  paywallOnce: string;
  /** O texto do botão por cima de cada parte desfocada: um por seção do convite. */
  paywallBlockCta: { axes: string; disagree: string; government: string; timeline: string; countries: string };
  paywallTeaser: {
    axisTag: string;
    disagreeWith: (name: string) => string;
    seats: string[];
    eras: string[];
    topCountry: string;
  };
  paywallInstant: string;
  paywallIncludesTitle: string;
  paywallIncludes: { lead: string; text: string }[];
  paywallPayWith: string;
  paywallGuarantee: string;
  paywallPrice: string;
  paywallCta: string;
  paywallChecking: string;
  paywallProblems: { denied: string; unavailable: string; timeout: string };
  paywallRetry: string;
  paywallOpening: string;
  paywallEmailLabel: string;
  paywallEmailPlaceholder: string;
  paywallEmailInvalid: string;
  unlockedTag: string;
  unlockedTitle: string;
  unlockedLead: string;
  unlockedCta: string;
  unlockedCopy: string;
  unlockedCopied: string;
  areasLockedTitle: string;
  areasLockedText: string;
  areasLockedCta: string;
  personalitiesDistantTitle: string;
  ideologyDistantTitle: string;
  phraseNote: (ideology: string) => string;
  aboutIdeology: (ideology: string) => string;
  knowMoreAbout: (name: string) => string;
  viewProfile: string;
  showLess: string;
  matchTopKicker: string;
  dimensionsTitleShort: string;
  signatureTitle: string;
  signatureUnusualLabel: string;
  signatureCommonLabel: string;
  signatureUnusualLead: (pole: string, percent: number) => string;
  signatureUnusualLeadMax: (pole: string) => string;
  signatureUnusualLeadBalanced: (axis: string, pole: string, percent: number) => string;
  signatureUnusualNote: (axis: string) => string;
  signatureCommonLead: (axis: string) => string;
  signatureCommonNote: (pole: string) => string;
  signatureCommonNoteBalanced: (axis: string) => string;
  tensionLabel: string;
  tensionCombo: (firstPole: string, secondPole: string) => string;
  tensionRare: (count: number, total: number) => string;
  tensionUnique: string;
  tensionExamples: (names: string) => string;
  tensionNote: (firstAxis: string, secondAxis: string) => string;
  signatureMedian: string;
  signatureYou: string;
  signatureBigCap: (pole: string) => string;
  signatureAtMedian: string;
  signatureAtCentre: string;
  tensionRareShort: (count: number, total: number) => string;
  tensionSentence: (count: number, firstPole: string, secondPole: string) => string;
  tensionSentenceUnique: (firstPole: string, secondPole: string) => string;
  personalityCategories: Record<PersonalityCategory, string>;
  redoAnalysis: string;
  share: string;
  saveOrShare: string;
  generatingPng: string;
  sharePreviewTitle: string;
  sharePreviewCompareTitle: string;
  sharePreviewAlt: string;
  sharePreviewLoading: string;
  downloadPdf: string;
  downloadPdfFull: string;
  generatingPdf: string;
  report: {
    fileName: string;
    docLabel: string;
    headerLabel: (ideology: string) => string;
    kpiCountry: string;
    kpiPersonality: string;
    kpiAxes: string;
    kpiAnswered: (count: number) => string;
    tocTitle: string;
    generatedOn: (date: string) => string;
    axesIntro: string;
    intensityLegend: string;
    intensityLevels: [string, string, string, string];
    alsoClose: string;
    continued: string;
    areasIntro: string;
    booksIntro: string;
    aboutTitle: string;
    aboutText: string;
    ctaTitle: string;
  };
  shareFilePrefix: string;
  shareCountriesFilePrefix: string;
  shareCountriesTitle: string;
  shareCountriesMessage: (country: string, percent: number) => string;
  shareCountriesCta: string;
  sharePersonalitiesCta: string;
  electionsClosestLabel: string;
  electionsEnded: string;
  electionsPickAria: string;
  shareElectionsHeader: string;
  electionsNotice: string;
  shareElectionsCta: string;
  electionsShareHeadline: (name: string, party: string) => string;
  shareElectionsFilePrefix: string;
  shareElectionsTitle: string;
  shareElectionsMessage: (candidate: string, party: string, percent: number) => string;
  sharePartiesCta: string;
  shareCompassCta: string;
  shareMapCta: string;
  shareMapFilePrefix: string;
  shareMapTitle: string;
  shareMapMessage: (country: string, pct: number) => string;
  shareGovernmentCta: string;
  shareAreasCta: string;
  shareAreasHeader: string;
  shareAreasFilePrefix: string;
  shareAreasTitle: string;
  shareAreasMessage: string;
  shareTimelineCta: string;
  shareLivingCta: string;
  shareIdealGovernment: string;
  shareTimeline: string;
  shareLiving: string;
  shareBestEra: string;
  shareGovernmentFilePrefix: string;
  shareGovernmentTitle: string;
  shareGovernmentMessage: (leader: string) => string;
  shareTimelineFilePrefix: string;
  shareTimelineTitle: string;
  shareTimelineMessage: (era: string) => string;
  shareLivingFilePrefix: string;
  shareLivingTitle: string;
  shareLivingMessage: (country: string, percent: number) => string;
  shareNearbyPersonalities: string;
  shareNearbyParties: string;
  shareValuesCompass: string;
  sharePersonalitiesFilePrefix: string;
  sharePersonalitiesTitle: string;
  sharePersonalitiesMessage: (name: string, percent: number) => string;
  sharePartiesFilePrefix: string;
  sharePartiesTitle: string;
  sharePartiesMessage: (name: string, percent: number) => string;
  shareCompassFilePrefix: string;
  shareCompassTitle: string;
  shareCompassMessage: (ideology: string) => string;
  shareMessage: (
    ideology: string,
    ideologyPct: number,
    country: string,
    countryPct: number,
    personality: string,
    personalityPct: number
  ) => string;
  progress: (current: number, total: number) => string;
  progressDone: (percent: number) => string;
  archetypeHeader: string;
  archetypeStep: (current: number, total: number) => string;
  progressAria: (percent: number) => string;
  answersAria: string;
  countryKicker: string;
  flagLabel: string;
  flagHistoricLabel: string;
  flagAlt: (label: string, name: string) => string;
  flagUnavailable: string;
  flagUnavailableAria: (name: string) => string;
  personalityKicker: string;
  portraitAlt: (name: string) => string;
  portraitUnavailableAria: (name: string) => string;
  compatibilityAria: (pct: string) => string;
  matchWord: string;
  compatibilityLevels: { veryHigh: string; high: string; medium: string; low: string; veryLow: string };
  shareTitle: string;
  shareTopMatch: string;
  shareCountry: string;
  sharePersonality: string;
  shareResultLabel: string;
  shareMostCompatible: string;
  shareYourAxes: string;
  shareOtherPersonalities: string;
  shareNearbyCountries: string;
  shareCountryCurrent: string;
  shareCountryHistorical: string;
  shareCountryRegion: string;
  shareElectionsParty: string;
  shareSpectraCta: string;
  shareSpectraClosest: string;
  shareSpectraFilePrefix: string;
  shareSpectraTitle: string;
  shareSpectraMessage: (spectrum: string, pct: number) => string;
  shareFooterCta: string;
  shareFooterUrl: string;
  supportTitle: string;
  ossTitle: string;
  ossLead: string;
  ossCards: { title: string; text: string }[];
  ossBarText: string;
  ossGithubCta: string;
  footerRights: string;
  footerProject: string;
  footerExplore: string;
  footerAbout: string;
  footerContribute: string;
  footerLicense: string;
  footerReport: string;
  feedbackTitle: string;
  feedbackReport: string;
  feedbackSuggest: string;
  footerFullReport: string;
  footerTerms: string;
  footerPrivacy: string;
  footerRefund: string;
  supportTitleEm: string;
  supportLead: string;
  supportPrivacyNote: string;
  supportCopy: string;
  supportCopied: string;
  supportCopyAria: (label: string) => string;
  supportCoins: {
    id: string;
    name: string;
    network: string;
    address: string;
  }[];
}

// Só o dicionário do idioma da página é baixado (trocar de idioma recarrega a página, então o outro vem nessa hora).
// O await no topo do módulo garante que `t` já exista para quem o importa, inclusive no escopo de módulo.
async function loadStrings(): Promise<Strings> {
  if (LANG === 'pt') return (await import('./pt')).pt;
  const { en } = await import('./en');
  if (LANG === 'en') return en;
  // Chave nova ainda sem tradução no idioma aparece em inglês: nada quebra.
  const partialLoaders = {
    es: () => import('./es').then((module) => module.es),
    de: () => import('./de').then((module) => module.de),
    it: () => import('./it').then((module) => module.it),
    ru: () => import('./ru').then((module) => module.ru),
    fr: () => import('./fr').then((module) => module.fr),
    zh: () => import('./zh').then((module) => module.zh),
    hi: () => import('./hi').then((module) => module.hi),
    ja: () => import('./ja').then((module) => module.ja)
  };
  const [partial, { mergeStrings }] = await Promise.all([partialLoaders[LANG](), import('./mergeStrings')]);
  return mergeStrings<Strings>(en, partial);
}

export const t: Strings = await loadStrings();
