import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { pickReplacement, replacementCandidates, selectAllQuestionsBalanced, selectAndBalanceQuestions, extendQuestions } from './utils/quizSelection';
import { HOME_AXES } from './data/homeAxes';
import type { ExampleResult } from './data/exampleResult';
import { LANG, t } from './i18n';
import { fetchQuiz, fetchSharedResult, submitResults } from './services/quizApi';
import { ADVERTISED_QUESTIONS, SEGMENTS, buildFlow, flowPosition, flowProgress, continuedCount, type FlowEntry } from './utils/quizFlow';
import { keepShownChoices, scoredArchetypeChoices, themesSteps } from './utils/archetypeChoices';
import type { ArchetypeQuestion, QuestionIcon, QuizPayload, QuizResult, QuizVariant } from './types/quiz';
import { preciseValue, toSubmittedAnswer, type StoredAnswer } from './utils/answers';
import { useAnswerMode } from './utils/answerMode';
import { AnswerModeToggle } from './components/AnswerModeToggle';
import { HomeScreen } from './components/editorial/HomeScreen';
import { VariantScreen } from './components/editorial/VariantScreen';
import { ArrowIcon, Logo, SiteFooter } from './components/editorial/primitives';
import { CatalogLinks, MenuButton, NavLinks } from './components/editorial/SiteNav';
import { HeaderSearch } from './components/editorial/HeaderSearch';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useQuizTheme } from './hooks/useQuizTheme';
import { QuizThemeToggle } from './components/QuizThemeToggle';
import { loadLastResult, saveLastResult, type LastResult } from './utils/lastResult';
import { parseShortResult, SHORT_RESULT_PATH } from './utils/shortLinks';
import { track } from './utils/analytics';
import type { AnswerSet } from './utils/editAnswers';
import { CHRISTIAN_DENOMINATIONS, CHRISTIANITY_GENERIC, DENOMINATION_STEP_ID, ISLAM_BRANCH_STEP_ID, ISLAM_GENERIC, ISLAMIC_BRANCHES, parseReligion, RELIGION_STEP_ID, RELIGION_STEP_IDS, type Religion } from './utils/religion';
import { PEOPLE_COMPARE_PATH, RESULT_URL_KEYS } from './utils/peopleCompare';
import {
  answeredCount as savedAnsweredCount,
  clearProgress,
  loadProgress,
  restoreQuiz,
  restoreQuizForEdit,
  saveProgress,
  type SavedAnswers,
  type SavedProgress
} from './utils/quizProgress';
import { InfoSheet } from './components/results/InfoSheet';
import { RELIGION_ICONS, RELIGION_QUESTION_ICON } from './data/religionIcons';
import { getRegion, REGION_FLAGS, REGION_OPTION_IDS, REGION_STEP_ID, REGIONS, regionFromChoices, regionParam, setRegion, type Region } from './utils/region';
import { ReligionFilterContext } from './components/results/ReligionFilterToggle';
import { isReligionFilterOn, setReligionFilterOn } from './utils/religionFilter';
import { PrefsBar, type RegionPref, type ReligionPref } from './components/editorial/PrefsBar';

type Screen = 'home' | 'variant' | 'quiz' | 'archetype' | 'results';

// A tela de resultados (com todas as seções) só carrega quando há um resultado para mostrar: quem só abre a home
// não baixa esse código.
const ResultsScreen = lazy(() =>
  import('./components/editorial/ResultsScreen').then((module) => ({ default: module.ResultsScreen }))
);

// A edição das respostas só carrega quando alguém clica em "Editar respostas".
const EditAnswersSheet = lazy(() =>
  import('./components/results/EditAnswersSheet').then((module) => ({ default: module.EditAnswersSheet }))
);

const ProgressHeader = lazy(() =>
  import('./components/ProgressHeader').then((module) => ({ default: module.ProgressHeader }))
);
import { ArchetypeCard } from './components/ArchetypeCard';

const QuestionCard = lazy(() =>
  import('./components/QuestionCard').then((module) => ({ default: module.QuestionCard }))
);

// Mantém compatibilidade com a rota direta antiga.
const FULL_MODE =
  typeof window !== 'undefined' &&
  window.location.pathname.replace(/\/+$/, '').endsWith('/240questions');

const INITIAL_VARIANT: QuizVariant = FULL_MODE ? 'extreme' : 'short';

// /compare, /en/compare, /es/compare, /de/compare, /it/compare, /ru/compare e /fr/compare (comparação entre perfis do catálogo) são uma página à parte, carregada sob
// demanda: o catálogo inteiro só é baixado por quem abre essa rota.
const COMPARE_MODE =
  typeof window !== 'undefined' &&
  ['/compare', '/en/compare', '/es/compare', '/de/compare', '/it/compare', '/ru/compare', '/fr/compare', '/zh/compare', '/hi/compare', '/ja/compare'].includes(window.location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/');

// /compare/people: duas pessoas pelo link do resultado de cada uma (vetores na própria URL).
const COMPARE_PEOPLE_MODE =
  typeof window !== 'undefined' &&
  (window.location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/') === PEOPLE_COMPARE_PATH;

const ComparePeoplePage = lazy(() =>
  import('./components/compare/ComparePeoplePage').then((module) => ({ default: module.ComparePeoplePage }))
);

const ComparePage = lazy(() =>
  import('./components/compare/ComparePage').then((module) => ({ default: module.ComparePage }))
);

// URL de resultado compartilhável: /results?est=65&rep=32.5&... (uma chave por
// eixo, valor = % do polo esquerdo, na mesma ordem de axes.json).
const AXIS_URL_KEYS = RESULT_URL_KEYS;

function parseSharedResultUrl(): number[] | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const path = window.location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  if (path === SHORT_RESULT_PATH) {
    // Link curto do QR code do cartão: /r?v=70-80-20-… (ver utils/shortLinks.ts).
    return parseShortResult(window.location.search)?.values ?? null;
  }
  if (path !== '/results') {
    return null;
  }
  const params = new URLSearchParams(window.location.search);
  const rawValues = AXIS_URL_KEYS.map((key) => params.get(key));
  if (rawValues.some((raw) => raw === null || raw.trim() === '')) {
    return null;
  }
  const values = rawValues.map((raw) => Number(raw));
  if (values.some((value) => !Number.isFinite(value) || value < 0 || value > 100)) {
    return null;
  }
  return values;
}

const SHARED_RESULT_VALUES = parseSharedResultUrl();
// Link sem religion (ou com valor desconhecido) = ranking geral, sem filtro.
const SHARED_RELIGION: Religion | null =
  SHARED_RESULT_VALUES && typeof window !== 'undefined'
    ? parseReligion(new URLSearchParams(window.location.search).get('religion') ?? new URLSearchParams(window.location.search).get('r'))
    : null;

/** Os 12 eixos de um resultado numa chave: diz se o resultado na tela ainda é o simulado. */
const axesKey = (result: QuizResult) => result.axes.map((axis) => Math.round(axis.leftPercent)).join(',');

function sharedResultUrl(result: QuizResult, religion: Religion | null = null): string {
  const query = result.axes
    .map((axis, index) => `${AXIS_URL_KEYS[index] ?? `x${index}`}=${axis.leftPercent}`)
    .join('&');
  // O idioma vai na URL: um reload ou a volta do pagamento não dependem do que está salvo no navegador.
  return `/results?${query}${religion ? `&religion=${religion}` : ''}${regionParam()}${LANG === 'pt' ? '' : `&lang=${LANG}`}`;
}

// Últimas perguntas do bloco de arquétipos: religião e, só para quem escolhe cristianismo, a vertente
// (católica, protestante ou ortodoxa) ou, para quem escolhe islamismo, a vertente islâmica (sunita, xiita ou só muçulmano).
// Nenhuma delas vai para o backend como arquétipo; viram o parâmetro religion do resultado. As letras são fixas para não invalidar progresso salvo: "sem
// religião" já foi E (antes do hinduísmo; utils/quizProgress.ts migra esse valor) e ficou F, e
// "outra religião" entrou depois como G, mas aparece antes de "sem religião" na tela.
const RELIGION_OPTIONS = [
  { choice: 'christianity', id: 'A' },
  { choice: 'judaism', id: 'B' },
  { choice: 'islam', id: 'C' },
  { choice: 'buddhism', id: 'D' },
  { choice: 'hinduism', id: 'E' },
  { choice: 'other', id: 'G' },
  { choice: 'none', id: 'F' }
] as const;
const DENOMINATION_OPTION_IDS = ['A', 'B', 'C', 'D'];
// A quarta opção é o cristianismo sem vertente definida.
const DENOMINATION_CHOICES = [...CHRISTIAN_DENOMINATIONS, CHRISTIANITY_GENERIC] as const;
// "Só muçulmano" (sem vertente, ibadita, amadiya...) vai como "islam": o backend o expande nas duas vertentes.
const ISLAM_BRANCH_CHOICES = [...ISLAMIC_BRANCHES, ISLAM_GENERIC] as const;

function religionQuestion(): ArchetypeQuestion {
  return {
    id: RELIGION_STEP_ID,
    label: t.religionLabel,
    text: t.religionQuestion,
    icon: RELIGION_QUESTION_ICON,
    layout: 'tiles',
    options: RELIGION_OPTIONS.map(({ choice, id }) => ({
      id,
      text: choice === 'none' ? t.religionNone : t.religionNames[choice],
      icon: RELIGION_ICONS[choice],
      // "Sem religião" fica numa faixa própria, separada das religiões da grade.
      wide: choice === 'none'
    }))
  };
}

// Globo (Material Icons "public", Apache 2.0): selo da pergunta de região.
const REGION_QUESTION_ICON: QuestionIcon = {
  viewBox: '0 0 24 24',
  fillRule: 'nonzero',
  paths: [
    'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2m-1 17.93c-3.95-.49-7-3.85-7-7.93c0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41c0 2.08-.8 3.97-2.1 5.39'
  ]
};

// Primeira tela do quiz: de qual região são as personalidades e os partidos do resultado. Não vai como arquétipo.
function regionQuestion(): ArchetypeQuestion {
  return {
    id: REGION_STEP_ID,
    label: t.regionLabel,
    text: t.regionQuestion,
    help: t.regionHelp,
    icon: REGION_QUESTION_ICON,
    layout: 'tiles',
    options: REGIONS.map((region) => ({
      id: REGION_OPTION_IDS[region],
      text: t.regionNames[region],
      flags: REGION_FLAGS[region],
      badge: region === 'global' ? t.regionRecommended : undefined
    }))
  };
}

function denominationQuestion(): ArchetypeQuestion {
  return {
    id: DENOMINATION_STEP_ID,
    label: t.denominationLabel,
    text: t.denominationQuestion,
    icon: RELIGION_QUESTION_ICON,
    layout: 'tiles',
    options: DENOMINATION_CHOICES.map((id, index) => ({
      id: DENOMINATION_OPTION_IDS[index],
      text: id === CHRISTIANITY_GENERIC ? t.denominationOther : t.denominationNames[id],
      icon: RELIGION_ICONS[id]
    }))
  };
}

function islamBranchQuestion(): ArchetypeQuestion {
  return {
    id: ISLAM_BRANCH_STEP_ID,
    label: t.islamBranchLabel,
    text: t.islamBranchQuestion,
    icon: RELIGION_QUESTION_ICON,
    layout: 'tiles',
    options: ISLAM_BRANCH_CHOICES.map((choice, index) => ({
      id: DENOMINATION_OPTION_IDS[index],
      text: t.islamBranchNames[choice],
      icon: RELIGION_ICONS[choice]
    }))
  };
}

// Escolheu cristianismo na pergunta de religião? Então vem a pergunta da vertente.
function chosenChristianity(choices: Record<string, string>): boolean {
  return choices[RELIGION_STEP_ID] === RELIGION_OPTIONS.find((option) => option.choice === 'christianity')?.id;
}

// Escolheu islamismo? Então vem a pergunta da vertente islâmica.
function chosenIslam(choices: Record<string, string>): boolean {
  return choices[RELIGION_STEP_ID] === RELIGION_OPTIONS.find((option) => option.choice === 'islam')?.id;
}

// Cada pergunta de vertente só vale com a sua religião: mudar a religião descarta a vertente que sobrou.
function withoutStaleBranches(choices: Record<string, string>): Record<string, string> {
  const { [DENOMINATION_STEP_ID]: denomination, [ISLAM_BRANCH_STEP_ID]: islamBranch, ...rest } = choices;
  return {
    ...rest,
    ...(chosenChristianity(choices) && denomination !== undefined ? { [DENOMINATION_STEP_ID]: denomination } : {}),
    ...(chosenIslam(choices) && islamBranch !== undefined ? { [ISLAM_BRANCH_STEP_ID]: islamBranch } : {})
  };
}

function buildArchetypeSteps(
  archetypes: ArchetypeQuestion[] | undefined,
  choices: Record<string, string>
): ArchetypeQuestion[] {
  return [
    regionQuestion(),
    ...themesSteps(archetypes ?? [], choices),
    religionQuestion(),
    ...(chosenChristianity(choices) ? [denominationQuestion()] : []),
    ...(chosenIslam(choices) ? [islamBranchQuestion()] : [])
  ];
}

function withoutChoice(choices: Record<string, string>, id: string): Record<string, string> {
  const { [id]: _removed, ...rest } = choices;
  return rest;
}

// Religião usada no filtro do resultado: a vertente cristã ou islâmica escolhida ou a outra religião.
function resolveReligion(choices: Record<string, string>): Religion | null {
  if (chosenChristianity(choices)) {
    return DENOMINATION_CHOICES[DENOMINATION_OPTION_IDS.indexOf(choices[DENOMINATION_STEP_ID] ?? '')] ?? null;
  }
  if (chosenIslam(choices)) {
    // Pulou a vertente (ou é um resultado salvo antes dela): vale "outro" (as duas vertentes), não "sem filtro".
    return ISLAM_BRANCH_CHOICES[DENOMINATION_OPTION_IDS.indexOf(choices[ISLAM_BRANCH_STEP_ID] ?? '')] ?? ISLAM_GENERIC;
  }
  const choice = RELIGION_OPTIONS.find((option) => option.id === choices[RELIGION_STEP_ID])?.choice;
  return choice && choice !== 'christianity' && choice !== 'none' ? choice : null;
}

// Respostas de religião (e vertente) que correspondem a uma religião escolhida no cabeçalho.
function religionChoices(value: Religion | 'none'): Record<string, string> {
  const idOf = (choice: (typeof RELIGION_OPTIONS)[number]['choice']) => RELIGION_OPTIONS.find((option) => option.choice === choice)!.id;
  const christian = (DENOMINATION_CHOICES as readonly string[]).indexOf(value);
  if (christian >= 0) {
    return { [RELIGION_STEP_ID]: idOf('christianity'), [DENOMINATION_STEP_ID]: DENOMINATION_OPTION_IDS[christian] };
  }
  const branch = (ISLAM_BRANCH_CHOICES as readonly string[]).indexOf(value);
  if (branch >= 0) {
    return { [RELIGION_STEP_ID]: idOf('islam'), [ISLAM_BRANCH_STEP_ID]: DENOMINATION_OPTION_IDS[branch] };
  }
  return { [RELIGION_STEP_ID]: idOf(value as 'judaism' | 'buddhism' | 'hinduism' | 'other' | 'none') };
}

// As respostas com a religião e/ou a região trocadas pelo cabeçalho; o resto fica como estava.
function withPrefChoices(choices: Record<string, string>, change: { region?: Region; religion?: Religion | 'none' }): Record<string, string> {
  let next = { ...choices };
  if (change.region) {
    next[REGION_STEP_ID] = REGION_OPTION_IDS[change.region];
  }
  if (change.religion) {
    for (const id of RELIGION_STEP_IDS) delete next[id];
    next = { ...next, ...religionChoices(change.religion) };
  }
  return next;
}

function LoadingPanel({ message }: { message: string }) {
  return (
    <div className="loading-panel">
      <div className="loading-mark" aria-hidden="true">
        <div className="loading-spinner" />
      </div>
      <div>
        <h1>12 Axes</h1>
        <p>{message}</p>
      </div>
    </div>
  );
}

// Esqueleto com a forma real do que vai chegar (enunciado + cinco respostas),
// em vez de um spinner que nao diz nada sobre o conteudo.
function QuizSkeleton({ message }: { message: string }) {
  return (
    <div className="skeleton-stack" role="status" aria-live="polite">
      <span className="sr-only">{message}</span>
      <div className="skeleton-bar" data-w="45" aria-hidden="true" />
      <div className="skeleton-bar" data-w="70" aria-hidden="true" />
      <div className="skeleton-bar" data-tall="true" aria-hidden="true" />
      <div className="skeleton-bar" data-tall="true" aria-hidden="true" />
      <div className="skeleton-bar" data-tall="true" aria-hidden="true" />
    </div>
  );
}

/** A pergunta nova herda a resposta da removida que ela substituiu, sem a pessoa ver diferença. */
function remapAnswers(answers: Record<string, StoredAnswer>, replacements: Record<string, string>): Record<string, StoredAnswer> {
  const next = { ...answers };
  for (const [oldId, newId] of Object.entries(replacements)) {
    if (answers[oldId]) {
      next[newId] = answers[oldId];
    }
    delete next[oldId];
  }
  return next;
}

function buildQuizForVariant(payload: QuizPayload, variant: QuizVariant): QuizPayload {
  return variant === 'extreme' ? selectAllQuestionsBalanced(payload) : selectAndBalanceQuestions(payload);
}

// Sorteia um índice aleatório dentro de EXAMPLE_RESULTS.
function randomExampleIndex(length: number): number {
  return Math.floor(Math.random() * length);
}

function MainApp() {
  const [quiz, setQuiz] = useState<QuizPayload | null>(null);
  const [answers, setAnswers] = useState<Record<string, StoredAnswer>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [screen, setScreen] = useState<Screen>('home');
  const [selectedVariant, setSelectedVariant] = useState<QuizVariant>(INITIAL_VARIANT);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [simulation, setSimulation] = useState<{ result: QuizResult; url: string; religion: Religion | null; simulatedKey: string } | null>(null);
  const [isLoading, setIsLoading] = useState(FULL_MODE || SHARED_RESULT_VALUES !== null);
  const [isSharedView, setIsSharedView] = useState(false);
  const [religion, setReligion] = useState<Religion | null>(SHARED_RELIGION);
  const [religionFilterOn, setReligionFilterState] = useState(isReligionFilterOn);
  const [isTogglingFilter, setIsTogglingFilter] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAdvancing, setIsAdvancing] = useState(false);
  // Toggle do desktop; no mobile fica escondido e sempre ligado.
  const [autoAdvance, setAutoAdvance] = useState(true);
  // Formato de resposta: cinco botões ou barra contínua (a barra só existe no desktop).
  const { isDesktop } = useAnswerMode();
  // Perguntas que o usuário trocou por outras: não voltam a ser sorteadas neste quiz.
  const [swappedIds, setSwappedIds] = useState<ReadonlySet<string>>(() => new Set());
  // 'forward' | 'back': define de que lado a proxima pergunta entra.
  const [navDirection, setNavDirection] = useState<'forward' | 'back'>('forward');
  const [isSharing, setIsSharing] = useState(false);
  const [isHomeSeoReady, setIsHomeSeoReady] = useState(false);
  const [currentExample, setCurrentExample] = useState<ExampleResult | null>(null);
  const [allExamples, setAllExamples] = useState<ExampleResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [archetypeIndex, setArchetypeIndex] = useState(0);
  const [archetypeChoices, setArchetypeChoices] = useState<Record<string, string>>({});
  const regionStartTrackedRef = useRef(false);
  const quizTheme = useQuizTheme(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Quiz deixado pela metade em outra visita (ou antes de um erro/recarga).
  const [savedProgress, setSavedProgress] = useState<SavedProgress | null>(() =>
    SHARED_RESULT_VALUES ? null : loadProgress()
  );
  // Último resultado concluído neste navegador: a home avisa que o teste já foi feito e, ao ver esse mesmo
  // resultado (inclusive por recarga ou pelo link), "Editar respostas" usa as respostas guardadas.
  const [lastResult, setLastResult] = useState<LastResult | null>(() => loadLastResult());
  // Edição das respostas do quiz já feito: o quiz reconstruído (null enquanto carrega) e o estado do salvamento.
  const [editOpen, setEditOpen] = useState(false);
  const [editQuiz, setEditQuiz] = useState<QuizPayload | null>(null);
  const [editLoadError, setEditLoadError] = useState(false);
  const [editReplacements, setEditReplacements] = useState<Record<string, string>>({});
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);
  // Quiz em andamento é a continuação de um resultado: o avanço pula o que já foi respondido.
  const [continuing, setContinuing] = useState(false);
  const advanceTimerRef = useRef<number | null>(null);
  const isAdvancingRef = useRef(false);
  // Pool completo (240 perguntas) recebido do backend, guardado para poder
  // sortear as 24 questões extras da extensão sem repetir as já respondidas.
  const poolRef = useRef<QuizPayload | null>(null);

  // Perguntas de arquétipo do backend + a de religião, no mesmo bloco e na mesma barra.
  const archetypeSteps = useMemo(
    () => buildArchetypeSteps(quiz?.archetypeQuestions, archetypeChoices),
    [quiz, archetypeChoices]
  );
  // A sequência do quiz: as perguntas de arquétipo entram espalhadas entre as perguntas comuns, com a mesma contagem.
  const archetypeThemeIds = useMemo(() => (quiz?.archetypeQuestions ?? []).map((theme) => theme.id), [quiz]);
  const flow = useMemo(
    () => buildFlow(quiz?.questions.length ?? 0, archetypeSteps, archetypeThemeIds),
    [quiz, archetypeSteps, archetypeThemeIds]
  );
  const here: FlowEntry = screen === 'archetype' ? { kind: 'step', index: archetypeIndex } : { kind: 'question', index: currentIndex };
  const flowIndex = flowPosition(flow, here);
  // O contador mostra o número que a versão anuncia (36, 60 ou 240), e os 12 nós da barra fecham a cada 1/12 dele: cada
  // tema começa um nó, junto das perguntas comuns dele. As perguntas seguintes de um tema não avançam o número.
  const flowCounter = useMemo(
    () => flowProgress(flow, archetypeSteps, archetypeThemeIds, quiz?.questions.length ?? 0, flowIndex, ADVERTISED_QUESTIONS[quiz?.variant ?? selectedVariant]),
    [flow, archetypeSteps, archetypeThemeIds, quiz, flowIndex, selectedVariant]
  );
  // Na continuação o contador segue o mesmo número do botão do resultado (36/60, 60/240), não a posição na sequência.
  const counter = useMemo(() => {
    if (!continuing || !quiz || (quiz.variant !== 'extended' && quiz.variant !== 'extreme')) {
      return flowCounter;
    }
    const total = ADVERTISED_QUESTIONS[quiz.variant];
    const done = continuedCount(quiz.variant, quiz.questions.filter((question) => !answers[question.id]).length);
    return { current: Math.min(total, done + 1), total, before: done / total };
  }, [continuing, quiz, answers, flowCounter]);

  useEffect(() => {
    if (SHARED_RESULT_VALUES) {
      fetchSharedResult(SHARED_RESULT_VALUES, SHARED_RELIGION)
        .then((sharedResult) => {
          setResult(sharedResult);
          setIsSharedView(true);
          setScreen('results');
        })
        .catch((err: Error) => setError(err.message))
        .finally(() => setIsLoading(false));
      return;
    }

    if (!FULL_MODE) {
      return;
    }

    fetchQuiz(INITIAL_VARIANT)
      .then((payload) => {
        poolRef.current = payload;
        // Quem recarrega /240questions no meio do quiz continua de onde parou.
        const saved = loadProgress();
        const restored = saved && saved.variant === INITIAL_VARIANT ? restoreQuiz(payload, saved) : null;
        if (saved && restored) {
          applyProgress(restored, saved);
          return;
        }
        if (saved) {
          clearProgress();
          setSavedProgress(null);
        }
        setQuiz(buildQuizForVariant(payload, INITIAL_VARIANT));
        setScreen('archetype');
      })
      .catch((err: Error) => setError(err.message && err.message !== 'Failed to fetch' ? err.message : t.errLoadQuiz))
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  // Carrega os exemplos sob demanda (import dinâmico) em vez de embuti-los no
  // bundle inicial — cada visitante só usa 1 dos 16 exemplos por sessão, então
  // não faz sentido baixar o texto de todos de cara. Sorteia um índice fixo
  // pelo resto da sessão assim que o módulo resolve.
  useEffect(() => {
    let cancelled = false;
    import('./data/exampleResult').then(({ EXAMPLE_RESULTS }) => {
      if (cancelled) {
        return;
      }
      const index = randomExampleIndex(EXAMPLE_RESULTS.length);
      setCurrentExample(EXAMPLE_RESULTS[index] ?? null);
      setAllExamples(EXAMPLE_RESULTS);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (screen !== 'home') {
      setIsHomeSeoReady(false);
      return;
    }

    setIsHomeSeoReady(false);
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    if (idleWindow.requestIdleCallback) {
      const idleId = idleWindow.requestIdleCallback(() => setIsHomeSeoReady(true), { timeout: 1600 });
      return () => idleWindow.cancelIdleCallback?.(idleId);
    }

    const timeoutId = window.setTimeout(() => setIsHomeSeoReady(true), 900);
    return () => window.clearTimeout(timeoutId);
  }, [screen]);

  // Home: blocos abaixo da dobra entram ao rolar (conteudo editorial longo).
  useScrollReveal(screen === 'home', [screen, isHomeSeoReady, currentExample]);

  // Resultados: cada secao entra ao alcancar a viewport. A pagina e longa e a
  // leitura e sequencial, entao o conteudo se revela conforme o usuario desce.
  useScrollReveal(screen === 'results' && Boolean(result), [screen, result]);


  const currentQuestion = quiz?.questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  // "Trocar" só existe nas versões curtas (36 e 60): a de 240 já usa todas as perguntas. Troca primeiro dentro
  // do eixo e polo e, quando acabam, dentro do eixo com o polo invertido; o botão apaga quando acaba tudo do eixo.
  const canSwapQuestions = Boolean(quiz && quiz.variant !== 'extreme' && poolRef.current);
  const swapsLeft =
    quiz && currentQuestion && canSwapQuestions && poolRef.current
      ? replacementCandidates(poolRef.current.questions, quiz.questions, swappedIds, currentQuestion).length
      : 0;

  // Guarda o andamento a cada resposta: se a página recarregar ou quebrar, dá para continuar.
  useEffect(() => {
    if (!quiz || (screen !== 'quiz' && screen !== 'archetype')) {
      return;
    }
    if (Object.keys(answers).length === 0 && Object.keys(archetypeChoices).length === 0) {
      return;
    }
    saveProgress({
      variant: quiz.variant ?? selectedVariant,
      questionIds: quiz.questions.map((question) => question.id),
      answers,
      archetypeChoices,
      stage: screen === 'archetype' ? 'archetype' : 'quiz',
      continues: continuing || undefined,
      index: screen === 'archetype' ? archetypeIndex : currentIndex
    });
  }, [quiz, screen, answers, archetypeChoices, currentIndex, archetypeIndex, selectedVariant, continuing]);

  const resultByAxis = useMemo(() => {
    if (!result) {
      return new Map<string, QuizResult['axes'][number]>();
    }
    return new Map(result.axes.map((axis) => [axis.axisId, axis]));
  }, [result]);
  const homeAxes = useMemo(
    () => quiz?.axes ?? HOME_AXES.map((axis) => ({ ...axis, ...(t.homeAxes[axis.id] ?? {}) })),
    [quiz]
  );
  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, []);

  // Na tela de resultado a aba leva o nome da ideologia da pessoa ("Aceleracionismo de Direita | 12 Axes").
  const resultTitle = screen === 'results' && result?.topMatch?.name ? `${result.topMatch.name} | 12 Axes` : null;
  useEffect(() => {
    document.title = resultTitle ?? t.docTitle;
  }, [resultTitle]);

  // Cada tela é uma página própria: sem isso a tela nova abre na altura em que
  // o usuário estava rolando a anterior.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  function goHome() {
    setIsMenuOpen(false);
    setScreen('home');
  }

  function resetSharedUrl() {
    const sharedPath = window.location.pathname.replace(/\.html$/, '').replace(/\/+$/, '');
    if (sharedPath === '/results' || sharedPath === SHORT_RESULT_PATH) {
      window.history.replaceState(null, '', '/');
    }
    setIsSharedView(false);
  }

  function openVariantChooser() {
    clearPendingAdvance();
    resetSharedUrl();
    setAnswers({});
    setResult(null);
    setError(null);
    setCurrentIndex(0);
    setArchetypeIndex(0);
    setArchetypeChoices({});
    setScreen('variant');
  }

  async function startQuiz(variant: QuizVariant = selectedVariant) {
    clearPendingAdvance();
    resetSharedUrl();
    clearProgress();
    regionStartTrackedRef.current = false;
    setContinuing(false);
    setSavedProgress(null);
    setSwappedIds(new Set());
    setSelectedVariant(variant);
    setAnswers({});
    setResult(null);
    setError(null);
    setCurrentIndex(0);
    setArchetypeIndex(0);
    setArchetypeChoices({});
    setIsLoading(true);

    try {
      const nextQuiz = await fetchQuiz(variant);
      poolRef.current = nextQuiz;
      setQuiz(buildQuizForVariant(nextQuiz, variant));
      // O quiz abre na pergunta de região (o primeiro passo da sequência).
      setScreen('archetype');
      track('quiz_start', { variant });
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      setError(msg && msg !== 'Failed to fetch' ? msg : t.errLoadQuiz);
    } finally {
      setIsLoading(false);
    }
  }

  // Põe na tela um quiz guardado: mesmas perguntas, respostas e posição.
  function applyProgress(restored: QuizPayload, saved: SavedProgress) {
    const lastQuestion = Math.max(0, restored.questions.length - 1);
    const restoredChoices = keepShownChoices(saved.archetypeChoices, restored.archetypeQuestions ?? []);
    const archetypeCount = buildArchetypeSteps(restored.archetypeQuestions, restoredChoices).length;
    setSelectedVariant(saved.variant);
    setContinuing(saved.continues === true);
    // Retomar um teste que já passou da pergunta de região não conta outro início.
    regionStartTrackedRef.current = saved.stage !== 'archetype' || saved.index > 0;
    setSwappedIds(new Set());
    setQuiz(restored);
    setAnswers(saved.answers);
    setArchetypeChoices(restoredChoices);
    setResult(null);
    setError(null);
    if (saved.stage === 'archetype') {
      setCurrentIndex(lastQuestion);
      setArchetypeIndex(Math.min(saved.index, archetypeCount - 1));
      setScreen('archetype');
    } else {
      setCurrentIndex(Math.min(saved.index, lastQuestion));
      setArchetypeIndex(0);
      setScreen('quiz');
    }
  }

  async function resumeProgress() {
    if (!savedProgress) {
      return;
    }
    clearPendingAdvance();
    setError(null);
    setIsLoading(true);
    try {
      const payload = await fetchQuiz(savedProgress.variant);
      let restored = restoreQuiz(payload, savedProgress);
      // A continuação não vence: se uma pergunta saiu do banco, outra entra no lugar em vez de perder tudo.
      if (!restored && savedProgress.continues && savedProgress.variant !== 'short') {
        const questions = extendQuestions(payload.questions, savedProgress.questionIds, savedProgress.variant);
        restored = { ...payload, variant: savedProgress.variant, questions, questionCount: questions.length };
      }
      if (!restored) {
        // As perguntas mudaram depois de um deploy: não dá para continuar com segurança.
        clearProgress();
        setSavedProgress(null);
        setError(t.resumeUnavailable);
        return;
      }
      poolRef.current = payload;
      resetSharedUrl();
      applyProgress(restored, savedProgress);
      setSavedProgress(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      setError(msg && msg !== 'Failed to fetch' ? msg : t.errLoadQuiz);
    } finally {
      setIsLoading(false);
    }
  }

  // A próxima entrada da sequência. Na continuação, é a próxima ainda sem resposta.
  function nextEntry(entries: FlowEntry[], from: number, steps: ArchetypeQuestion[], nextAnswers: Record<string, StoredAnswer>, choices: Record<string, string>): FlowEntry | undefined {
    if (!continuing) {
      return entries[from + 1];
    }
    return entries.slice(from + 1).find((entry) =>
      entry.kind === 'question' ? !nextAnswers[quiz!.questions[entry.index].id] : choices[steps[entry.index].id] === undefined
    );
  }

  // "Continuar para 60/240": retoma a continuação guardada ou monta uma nova a partir das respostas deste resultado.
  async function continueQuiz() {
    const saved = editableAnswers;
    const pending = loadProgress();
    const inProgress = pending?.continues ? pending : null;
    if (!saved || saved.variant === 'extreme') {
      return;
    }
    const variant = inProgress?.variant ?? (saved.variant === 'short' ? 'extended' : 'extreme');
    clearPendingAdvance();
    setError(null);
    setIsLoading(true);
    try {
      const payload = await fetchQuiz(variant);
      const choices = inProgress?.archetypeChoices ?? saved.archetypeChoices;
      const given = inProgress?.answers ?? saved.answers;
      const questions = extendQuestions(payload.questions, inProgress?.questionIds ?? saved.questionIds, variant as 'extended' | 'extreme');
      const first = questions.findIndex((question) => !given[question.id]);
      poolRef.current = payload;
      resetSharedUrl();
      applyProgress(
        { ...payload, variant, questions, questionCount: questions.length },
        { v: 2, savedAt: Date.now(), continues: true, variant, questionIds: questions.map((question) => question.id), answers: given, archetypeChoices: choices, stage: 'quiz', index: Math.max(0, first) }
      );
      track('quiz_continue', { variant });
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      setError(msg && msg !== 'Failed to fetch' ? msg : t.errLoadQuiz);
    } finally {
      setIsLoading(false);
    }
  }

  function discardProgress() {
    clearProgress();
    setSavedProgress(null);
  }

  function clearPendingAdvance() {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    isAdvancingRef.current = false;
    setIsAdvancing(false);
  }

  // Vai para uma entrada da sequência: uma pergunta comum ou uma pergunta de arquétipo.
  function goToEntry(entry: FlowEntry) {
    if (entry.kind === 'question') {
      setScreen('quiz');
      setCurrentIndex(entry.index);
      return;
    }
    setScreen('archetype');
    setArchetypeIndex(entry.index);
  }

  function goToPreviousQuestion() {
    clearPendingAdvance();
    setNavDirection('back');
    const previous = flow[flowIndex - 1];
    if (previous) {
      goToEntry(previous);
    }
  }

  function goToNextQuestion() {
    if (!currentQuestion || !answers[currentQuestion.id] || isAdvancingRef.current) {
      return;
    }
    clearPendingAdvance();
    setNavDirection('forward');
    const next = nextEntry(flow, flowIndex, archetypeSteps, answers, archetypeChoices);
    if (next) {
      goToEntry(next);
    } else if (continuing) {
      void submitQuiz();
    }
  }

  // Troca a pergunta atual por outra do mesmo eixo e polo; a trocada sai do quiz e a resposta dela se perde.
  function swapQuestion() {
    if (!quiz || !currentQuestion || !poolRef.current || isSubmitting || isAdvancingRef.current) {
      return;
    }
    const replacement = pickReplacement(poolRef.current.questions, quiz.questions, swappedIds, currentQuestion);
    if (!replacement) {
      return;
    }
    clearPendingAdvance();
    const removedId = currentQuestion.id;
    setSwappedIds((ids) => new Set(ids).add(removedId));
    setAnswers((current) => {
      const { [removedId]: _removed, ...rest } = current;
      return rest;
    });
    setQuiz({ ...quiz, questions: quiz.questions.map((question, index) => (index === currentIndex ? replacement : question)) });
  }

  // `committed`: a pessoa terminou de escolher na barra (soltou). Enquanto arrasta, a barra só guarda o valor.
  function selectAnswer(answer: StoredAnswer, committed = false) {
    if (!currentQuestion || !quiz || isSubmitting || isAdvancingRef.current) {
      return;
    }
    const questionIndex = currentIndex;
    const nextAnswers = { ...answers, [currentQuestion.id]: answer };
    setAnswers(nextAnswers);
    setError(null);

    // A barra dispara várias mudanças enquanto arrasta: avança só quando a pessoa solta (ou aperta Enter).
    // No celular o interruptor não existe e o avanço ao responder é sempre o padrão.
    if ((!autoAdvance && isDesktop) || (preciseValue(answer) !== null && !committed)) {
      return;
    }

    const next = nextEntry(flow, flowIndex, archetypeSteps, nextAnswers, archetypeChoices);
    if (!next) {
      if (continuing) {
        void submitQuiz(nextAnswers);
      }
      return;
    }

    isAdvancingRef.current = true;
    setNavDirection('forward');
    setIsAdvancing(true);
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
    }
    advanceTimerRef.current = window.setTimeout(() => {
      if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      goToEntry(next);
      isAdvancingRef.current = false;
      setIsAdvancing(false);
      advanceTimerRef.current = null;
    }, 200);
  }

  // Escolher uma alternativa já avança; depois da última, calcula o resultado.
  function chooseArchetype(optionId: string) {
    const question = archetypeSteps[archetypeIndex];
    if (!quiz || !question || isSubmitting || isAdvancingRef.current) {
      return;
    }
    // Mudar uma escolha de cima descarta as de baixo (que respondiam a outra pergunta).
    const nextChoices = keepShownChoices({ ...archetypeChoices, [question.id]: optionId }, quiz.archetypeQuestions ?? []);
    setArchetypeChoices(nextChoices);
    // Com o avanço automático desligado (só no desktop), a escolha fica guardada e a pessoa avança com o botão.
    if (!autoAdvance && isDesktop) {
      return;
    }
    advanceArchetype(nextChoices, true);
  }

  // Botão "Avançar" das perguntas de arquétipo: só vale com a pergunta respondida.
  function goToNextArchetype() {
    const question = archetypeSteps[archetypeIndex];
    if (!question || archetypeChoices[question.id] === undefined || isSubmitting || isAdvancingRef.current) {
      return;
    }
    clearPendingAdvance();
    advanceArchetype(archetypeChoices, false);
  }

  function skipArchetype() {
    const question = archetypeSteps[archetypeIndex];
    if (!question || isSubmitting || isAdvancingRef.current) {
      return;
    }
    const nextChoices = keepShownChoices(withoutChoice(archetypeChoices, question.id), quiz?.archetypeQuestions ?? []);
    setArchetypeChoices(nextChoices);
    advanceArchetype(nextChoices, false);
  }

  function advanceArchetype(choices: Record<string, string>, withPause: boolean) {
    if (!quiz) {
      return;
    }
    // A região só é conhecida ao sair da primeira pergunta: o início por região é contado aqui, uma vez por teste.
    if (archetypeSteps[archetypeIndex]?.id === REGION_STEP_ID && !regionStartTrackedRef.current) {
      regionStartTrackedRef.current = true;
      track(`quiz_start_${regionFromChoices(choices) ?? 'global'}`, { variant: quiz.variant ?? selectedVariant });
    }
    // As perguntas seguintes dependem das escolhas (o nível seguinte de um tema, a vertente cristã), então a
    // sequência é refeita com as novas escolhas. Depois da última entrada, calcula o resultado.
    const nextSteps = buildArchetypeSteps(quiz.archetypeQuestions, choices);
    const nextFlow = buildFlow(quiz.questions.length, nextSteps, archetypeThemeIds);
    const next = nextEntry(nextFlow, flowPosition(nextFlow, { kind: 'step', index: archetypeIndex }), nextSteps, answers, choices);
    if (!next) {
      void submitQuiz(answers, choices);
      return;
    }
    setNavDirection('forward');
    if (!withPause) {
      goToEntry(next);
      return;
    }
    isAdvancingRef.current = true;
    setIsAdvancing(true);
    advanceTimerRef.current = window.setTimeout(() => {
      if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      goToEntry(next);
      isAdvancingRef.current = false;
      setIsAdvancing(false);
      advanceTimerRef.current = null;
    }, 200);
  }

  function goBackFromArchetype() {
    clearPendingAdvance();
    setNavDirection('back');
    const previous = flow[flowIndex - 1];
    if (previous) {
      goToEntry(previous);
    }
  }

  // Mostra um resultado recém-calculado (fim do quiz ou edição das respostas) e guarda, só neste navegador,
  // o link, o nome e as respostas, para a home avisar que o teste foi feito e a edição reabrir tudo preenchido.
  function showFinishedResult(nextResult: QuizResult, chosenReligion: Religion | null, saved: SavedAnswers) {
    setResult(nextResult);
    // Sem quiz em memória (página recarregada ou aberta pelo link), a tela de resultados só existe como visão
    // compartilhada: desligar isso aqui a faria sumir.
    setIsSharedView(quiz === null);
    setReligion(chosenReligion);
    // URL compartilhável: quem abrir este link vê o mesmo resultado.
    const resultUrl = sharedResultUrl(nextResult, chosenReligion);
    window.history.replaceState(null, '', resultUrl);
    saveLastResult({ url: resultUrl, name: nextResult.topMatch.name, answers: saved });
    setLastResult(loadLastResult());
  }

  // O botão "Editar respostas" só existe para quem fez o teste neste navegador e está vendo o próprio resultado.
  const editableAnswers =
    result && lastResult?.answers && sharedResultUrl(result, religion).replace(/&lang=\w+$/, '') === lastResult.url.replace(/&lang=\w+$/, '') ? lastResult.answers : null;

  // Região e religião mostradas no cabeçalho do quiz (null = ainda não respondida) e do resultado.
  const answeredRegion = archetypeChoices[REGION_STEP_ID];
  const headerRegion: RegionPref =
    screen === 'results' ? (getRegion() ?? 'global') : answeredRegion === undefined ? null : (REGIONS.find((value) => REGION_OPTION_IDS[value] === answeredRegion) ?? null);
  const headerReligion: ReligionPref =
    screen === 'results'
      ? (religion ?? 'none')
      : archetypeChoices[RELIGION_STEP_ID] === undefined
        ? null
        : (resolveReligion(archetypeChoices) ?? 'none');

  // No quiz, trocar a região ou a religião no cabeçalho muda a resposta daquela pergunta.
  function changeQuizPrefs(change: { region?: Region; religion?: Religion | 'none' }) {
    setArchetypeChoices((choices) => withPrefChoices(choices, change));
  }

  // No resultado, recalcula com a nova região e/ou religião (os mesmos 12 valores), atualiza o link e guarda a mudança
  // nas respostas salvas para a edição não desfazê-la.
  async function changeResultPrefs(change: { region?: Region; religion?: Religion | 'none' }) {
    if (!result) {
      return;
    }
    const nextRegion = change.region !== undefined ? (change.region === 'global' ? null : change.region) : getRegion();
    const nextReligion = change.religion !== undefined ? (change.religion === 'none' ? null : change.religion) : religion;
    const saved = editableAnswers;
    setRegion(nextRegion);
    try {
      const next = await fetchSharedResult(result.axes.map((axis) => axis.leftPercent), nextReligion);
      setResult(next);
      setReligion(nextReligion);
      const url = sharedResultUrl(next, nextReligion);
      window.history.replaceState(null, '', url);
      if (saved) {
        saveLastResult({
          url,
          name: next.topMatch.name,
          answers: { ...saved, archetypeChoices: withPrefChoices(saved.archetypeChoices, { region: change.region, religion: change.religion }) }
        });
        setLastResult(loadLastResult());
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errCalc);
    }
  }

  // Liga ou desliga o filtro de religião no resultado todo: recalcula os rankings sem mudar a religião escolhida.
  async function toggleReligionFilter() {
    if (!result) {
      return;
    }
    const nextOn = !religionFilterOn;
    setIsTogglingFilter(true);
    setReligionFilterOn(nextOn);
    try {
      setResult(await fetchSharedResult(result.axes.map((axis) => axis.leftPercent), religion));
      setReligionFilterState(nextOn);
    } catch (err) {
      setReligionFilterOn(!nextOn);
      setError(err instanceof Error ? err.message : t.errCalc);
    } finally {
      setIsTogglingFilter(false);
    }
  }

  // Simulação livre: carrega os resultados de uma combinação de eixos escolhida na mão (mesmos 12 valores do link /r?v=).
  async function simulateAxes(leftPercents: Record<string, number>) {
    if (!result) {
      return;
    }
    try {
      const next = await fetchSharedResult(result.axes.map((axis) => leftPercents[axis.axisId] ?? axis.leftPercent), religion);
      // Guarda o resultado real só na primeira simulação: as seguintes partem de um já simulado.
      const original = simulation && axesKey(result) === simulation.simulatedKey ? simulation : { result, url: window.location.href, religion };
      setSimulation({ result: original.result, url: original.url, religion: original.religion, simulatedKey: axesKey(next) });
      setResult(next);
      window.history.replaceState(null, '', sharedResultUrl(next, religion));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errCalc);
    }
  }

  // Volta ao resultado de antes das simulações. Se a religião mudou nesse meio tempo, os mesmos eixos são recalculados com ela.
  async function revertSimulation() {
    if (!simulation) {
      return;
    }
    try {
      const sameReligion = simulation.religion === religion;
      const original = sameReligion
        ? simulation.result
        : await fetchSharedResult(simulation.result.axes.map((axis) => axis.leftPercent), religion);
      setResult(original);
      setSimulation(null);
      window.history.replaceState(null, '', sameReligion ? simulation.url : sharedResultUrl(original, religion));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errCalc);
    }
  }

  // O botão do cabeçalho: com o que já conta como feito na versão maior.
  function continueProps() {
    if (!editableAnswers || editableAnswers.variant === 'extreme') {
      return null;
    }
    const pending = loadProgress();
    const inProgress = pending?.continues ? pending : null;
    const variant = inProgress?.variant ?? (editableAnswers.variant === 'short' ? 'extended' : 'extreme');
    const unanswered = inProgress ? inProgress.questionIds.length - savedAnsweredCount(inProgress) : Infinity;
    const done = continuedCount(variant as 'extended' | 'extreme', unanswered);
    return { total: ADVERTISED_QUESTIONS[variant], done, busy: isLoading, onContinue: () => void continueQuiz() };
  }

  async function openEditAnswers() {
    if (!editableAnswers) {
      return;
    }
    setEditOpen(true);
    setEditError(null);
    setEditLoadError(false);
    if (editQuiz) {
      return;
    }
    try {
      const payload = poolRef.current ?? (await fetchQuiz(editableAnswers.variant));
      poolRef.current = payload;
      // Se o conteúdo mudou depois de um deploy, as perguntas removidas dão lugar a outras do mesmo eixo, sem resposta.
      const restored = restoreQuizForEdit(payload, editableAnswers);
      if (!restored) {
        setEditLoadError(true);
        return;
      }
      setEditReplacements(restored.replacements);
      setEditQuiz(restored.quiz);
    } catch {
      setEditLoadError(true);
    }
  }

  function closeEditAnswers() {
    setEditOpen(false);
    setEditQuiz(null);
    setEditReplacements({});
    setEditLoadError(false);
    setEditError(null);
  }

  async function saveEditedAnswers(edited: AnswerSet) {
    if (!editQuiz || !editableAnswers || isSavingEdit) {
      return;
    }
    setIsSavingEdit(true);
    setEditError(null);
    try {
      const payload = editQuiz.questions.map((question) => toSubmittedAnswer(question.id, edited.answers[question.id]));
      const choices = keepShownChoices(edited.archetypeChoices, editQuiz.archetypeQuestions ?? []);
      const chosenReligion = resolveReligion(choices);
      setRegion(regionFromChoices(edited.archetypeChoices));
      const nextResult = await submitResults(editableAnswers.variant, payload, scoredArchetypeChoices(choices), chosenReligion);
      // Uma continuação pela metade partia das respostas antigas.
      if (loadProgress()?.continues) clearProgress();
      showFinishedResult(nextResult, chosenReligion, {
        variant: editableAnswers.variant,
        questionIds: editQuiz.questions.map((question) => question.id),
        answers: edited.answers,
        archetypeChoices: choices
      });
      closeEditAnswers();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setEditError(err instanceof Error ? err.message : t.errCalc);
    } finally {
      setIsSavingEdit(false);
    }
  }

  async function submitQuiz(answerMap = answers, archetype = archetypeChoices) {
    if (!quiz || isSubmitting) {
      return;
    }
    const firstMissingIndex = quiz.questions.findIndex((question) => !answerMap[question.id]);
    if (firstMissingIndex !== -1) {
      setScreen('quiz');
      setCurrentIndex(firstMissingIndex);
      setError(t.errMissingAnswer);
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      const payload = quiz.questions.map((question) => toSubmittedAnswer(question.id, answerMap[question.id]));
      const chosenReligion = resolveReligion(archetype);
      setRegion(regionFromChoices(archetype));
      const nextResult = await submitResults(
        quiz.variant ?? selectedVariant,
        payload,
        scoredArchetypeChoices(archetype),
        chosenReligion
      );
      clearProgress();
      setContinuing(false);
      showFinishedResult(nextResult, chosenReligion, {
        variant: quiz.variant ?? selectedVariant,
        questionIds: quiz.questions.map((question) => question.id),
        answers: answerMap,
        archetypeChoices: withoutStaleBranches(archetype)
      });
      setScreen('results');
      track('quiz_complete', { variant: quiz.variant ?? selectedVariant });
      track(`quiz_complete_${regionFromChoices(archetype) ?? 'global'}`, { variant: quiz.variant ?? selectedVariant });
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errCalc);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function downloadResultsPng() {
    if (!result || isSharing) {
      return;
    }
    setIsSharing(true);
    setError(null);
    try {
      // O módulo do cartão (e o html-to-image) só carrega neste clique.
      const { createSharePng, exportQuizFor } = await import('./utils/shareImage');
      const dataUrl = await createSharePng(result, exportQuizFor(quiz, homeAxes, selectedVariant), religion);

      downloadDataUrl(
        dataUrl,
        `${t.shareFilePrefix}-${new Date().toISOString().slice(0, 10)}.png`
      );
      // Libera o botão antes da folha de compartilhamento: se ela ficar aberta ou
      // nunca resolver, o botão não pode ficar preso em "gerando".
      setIsSharing(false);
      await tryNativeShare(dataUrl, result);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errImage);
    } finally {
      setIsSharing(false);
    }
  }

  if (isLoading) {
    return (
      <main className="app-shell center-shell">
        <LoadingPanel message={t.loadingAnalysis} />
      </main>
    );
  }

  if (error && !quiz && !result && (FULL_MODE || SHARED_RESULT_VALUES !== null)) {
    return (
      <main className="app-shell center-shell">
        <div className="error-panel">
          <h1>12 Axes</h1>
          <p>{error}</p>
          <button className="secondary-button" type="button" onClick={() => window.location.reload()}>
            {t.tryAgain}
          </button>
        </div>
      </main>
    );
  }

  if (!quiz && screen === 'quiz') {
    return null;
  }
  if (!quiz && !result && screen === 'results') {
    return null;
  }

  return (
    <div className="app-shell" data-screen={screen === 'archetype' ? 'quiz' : screen}>
      <a className="skip-link" href="#conteudo-principal">
        {t.skipToContent}
      </a>
      <header className="ed e-nav">
        <div className="e-wrap">
          <Logo onClick={goHome} />
          {screen === 'home' && (
            <>
              <div className="e-nav-right e-nav-results">
              <HeaderSearch />
              <div className="e-nav-actions">
                <div className="e-pref-group">
                  <PrefsBar languageOnly region={null} religion={null} onRegion={() => {}} onReligion={() => {}} />
                  <QuizThemeToggle theme={quizTheme.theme} onToggle={quizTheme.toggle} />
                </div>
              </div>
              <NavLinks open={isMenuOpen} onClose={() => setIsMenuOpen(false)}>
                <a href="#como-funciona">{t.navHow}</a>
                <a href="#guia-eixos">{t.navAxes}</a>
                <CatalogLinks showCompare={false} />
              </NavLinks>
              <button className="e-btn e-btn-primary e-btn-sm" type="button" onClick={openVariantChooser}>
                {t.navStart} <ArrowIcon />
              </button>
              <MenuButton open={isMenuOpen} onToggle={() => setIsMenuOpen((open) => !open)} />
              </div>
            </>
          )}
          {screen === 'variant' && (
            <button className="e-back" type="button" onClick={goHome}>
              <ArrowIcon />
              {t.backToStart}
            </button>
          )}
          {(screen === 'quiz' || screen === 'archetype') && (
            <div className="e-nav-actions">
              <div className="e-pref-group">
                <PrefsBar languageOnly region={headerRegion} religion={headerReligion} onRegion={(region) => changeQuizPrefs({ region })} onReligion={(value) => changeQuizPrefs({ religion: value })} />
                <QuizThemeToggle theme={quizTheme.theme} onToggle={quizTheme.toggle} />
              </div>
              <button className="e-btn e-btn-primary e-btn-sm" type="button" onClick={() => void startQuiz(selectedVariant)}>
                {t.restartQuiz} <ArrowIcon />
              </button>
            </div>
          )}
          {screen === 'results' && (
            <div className="e-nav-right e-nav-results">
              <HeaderSearch />
              <div className="e-nav-actions">
                <div className="e-pref-group">
                  <PrefsBar region={headerRegion} religion={headerReligion} onRegion={(region) => void changeResultPrefs({ region })} onReligion={(value) => void changeResultPrefs({ religion: value })} />
                  <QuizThemeToggle theme={quizTheme.theme} onToggle={quizTheme.toggle} />
                </div>
                <button className="e-btn e-btn-primary e-btn-sm" type="button" onClick={() => void startQuiz(selectedVariant)}>
                  {t.redoQuiz} <ArrowIcon />
                </button>
              </div>
              <NavLinks open={isMenuOpen} onClose={() => setIsMenuOpen(false)}>
                <CatalogLinks />
              </NavLinks>
              <MenuButton open={isMenuOpen} onToggle={() => setIsMenuOpen((open) => !open)} />
            </div>
          )}
        </div>
      </header>
      <span id="conteudo-principal" className="skip-target" tabIndex={-1} />

      {screen === 'home' && (savedProgress || error) && (
        <div className="ed e-resume" role="status" aria-live="polite">
          <div className="e-wrap">
            <div className="e-resume-card e-dark">
              {savedProgress && (
                <>
                  <div className="e-resume-body">
                    <h3>{t.resumeTitle}</h3>
                    <p className="e-resume-text">
                      {t.resumeBody(savedAnsweredCount(savedProgress), savedProgress.questionIds.length)}
                    </p>
                    <div className="e-resume-bar" aria-hidden="true">
                      <span
                        style={{
                          width: `${Math.max(2, Math.round((savedAnsweredCount(savedProgress) / savedProgress.questionIds.length) * 100))}%`
                        }}
                      />
                    </div>
                  </div>
                  <div className="e-resume-actions">
                    <button className="e-btn e-btn-light" type="button" onClick={() => void resumeProgress()}>
                      {t.resumeContinue} <ArrowIcon />
                    </button>
                    <button className="e-btn e-btn-ghost" type="button" onClick={discardProgress}>
                      {t.resumeDiscard}
                    </button>
                  </div>
                </>
              )}
              {error && <p className="e-resume-error" role="alert">{error}</p>}
            </div>
          </div>
        </div>
      )}

      {screen === 'home' && (
        <HomeScreen
          example={currentExample}
          examples={allExamples}
          axes={homeAxes}
          lastResult={lastResult}
          showBelowFold={isHomeSeoReady}
          onOpenChooser={openVariantChooser}
          onStart={(variant) => void startQuiz(variant)}
        />
      )}

      {screen === 'variant' && <VariantScreen error={error} onStart={(variant) => void startQuiz(variant)} />}

      {/* Quiz e perguntas de arquétipo dividem o mesmo layout: o cabeçalho e a
          barra não remontam na passagem, só o card troca (sem a animação de
          entrada da tela). */}
      {quiz && ((screen === 'quiz' && currentQuestion) || (screen === 'archetype' && archetypeSteps[archetypeIndex])) && (
        <Suspense
          fallback={(
            <section className="quiz-layout">
              <QuizSkeleton message={t.loadingQuiz} />
            </section>
          )}
        >
        <section className="quiz-layout">
          <ProgressHeader
            current={counter.current}
            total={counter.total}
            before={counter.before}
            segments={SEGMENTS}
            inArchetype={screen === 'archetype'}
          />

          {screen === 'quiz' && currentQuestion ? (
            <>
              <div
                className="question-stage"
                data-direction={navDirection}
                data-leaving={isAdvancing ? 'true' : undefined}
              >
              <QuestionCard
                modeToggle
                key={currentQuestion.id}
                question={currentQuestion}
                axisLabel={quiz.axes.find((axis) => axis.id === currentQuestion.axisId)?.label}
                axis={quiz.axes.find((axis) => axis.id === currentQuestion.axisId)}
                number={counter.current}
                options={quiz.answerOptions}
                selected={answers[currentQuestion.id]}
                disabled={isAdvancing || isSubmitting}
                onSelect={(answer) => selectAnswer(answer)}
                onCommit={(answer) => selectAnswer(answer, true)}
              />
              </div>

              <nav className="quiz-actions" aria-label={t.quizNavAria}>
                <div className="quiz-actions-group">
                <button
                  className="secondary-button"
                  type="button"
                  onClick={goToPreviousQuestion}
                  disabled={flowIndex <= 0 || isAdvancing}
                >
                  <svg className="btn-arrow" viewBox="0 0 24 24" aria-hidden="true" style={{ transform: 'rotate(180deg)' }}>
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                  {t.back}
                </button>
                <AnswerModeToggle />
                <button
                  className="auto-advance-toggle"
                  type="button"
                  role="switch"
                  aria-checked={autoAdvance}
                  onClick={() => setAutoAdvance((value) => !value)}
                >
                  <span className="auto-advance-switch" aria-hidden="true" />
                  {t.autoAdvance}
                </button>
                </div>
                <div className="quiz-actions-group">
                {canSwapQuestions && (
                  <button
                    className="secondary-button swap-button"
                    type="button"
                    onClick={swapQuestion}
                    disabled={swapsLeft === 0 || isAdvancing || isSubmitting}
                    aria-label={t.swapQuestionAria}
                    title={t.swapQuestionAria}
                  >
                    <svg className="swap-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path
                        fill="currentColor"
                        d="M14.293 2.293a1 1 0 0 1 1.414 0l4 4a1 1 0 0 1 0 1.414l-4 4a1 1 0 0 1-1.414-1.414L16.586 8H5a1 1 0 0 1 0-2h11.586l-2.293-2.293a1 1 0 0 1 0-1.414m-4.586 10a1 1 0 0 1 0 1.414L7.414 16H19a1 1 0 1 1 0 2H7.414l2.293 2.293a1 1 0 0 1-1.414 1.414l-4-4a1 1 0 0 1 0-1.414l4-4a1 1 0 0 1 1.414 0"
                      />
                    </svg>
                    {t.swapQuestion}
                  </button>
                )}
              <button
                  className="primary-button"
                  type="button"
                  onClick={goToNextQuestion}
                  disabled={!answers[currentQuestion.id] || isAdvancing}
                >
                  {t.next}
                  <svg className="btn-arrow" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </button>
                </div>
              </nav>
            </>
          ) : archetypeSteps[archetypeIndex] ? (
            <>
              <div className="question-stage" data-direction={navDirection} data-leaving={isAdvancing ? 'true' : undefined}>
                {/* Depois da última escolha o resultado está sendo calculado: troca o cartão
                    congelado por um carregamento explícito. */}
                {isSubmitting ? <QuizSkeleton message={t.loadingAnalysis} /> : <ArchetypeCard
                  key={archetypeSteps[archetypeIndex].id}
                  question={archetypeSteps[archetypeIndex]}
                  axes={quiz.axes}
                  index={archetypeIndex}
                  number={counter.current}
                  selected={archetypeChoices[archetypeSteps[archetypeIndex].id]}
                  disabled={isAdvancing || isSubmitting}
                  onSelect={chooseArchetype}
                />}
              </div>
              <nav className="quiz-actions" aria-label={t.quizNavAria}>
                <div className="quiz-actions-group">
                  <button className="secondary-button" type="button" onClick={goBackFromArchetype} disabled={isAdvancing || isSubmitting}>
                    <svg className="btn-arrow" viewBox="0 0 24 24" aria-hidden="true" style={{ transform: 'rotate(180deg)' }}>
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                    {t.back}
                  </button>
                  <button
                    className="auto-advance-toggle"
                    type="button"
                    role="switch"
                    aria-checked={autoAdvance}
                    onClick={() => setAutoAdvance((value) => !value)}
                  >
                    <span className="auto-advance-switch" aria-hidden="true" />
                    {t.autoAdvance}
                  </button>
                </div>
                <div className="quiz-actions-group">
                  {/* Só a religião pode ser pulada; nas demais perguntas o botão é o "Avançar" das perguntas comuns. */}
                  {RELIGION_STEP_IDS.includes(archetypeSteps[archetypeIndex].id) && archetypeChoices[archetypeSteps[archetypeIndex].id] === undefined ? (
                    <button className="secondary-button archetype-skip" type="button" onClick={skipArchetype} disabled={isAdvancing || isSubmitting}>
                      {isSubmitting ? t.calculating : t.archetypeSkip}
                      <svg className="btn-arrow" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m13 6 6 6-6 6" />
                      </svg>
                    </button>
                  ) : (
                    <button
                      className="primary-button"
                      type="button"
                      onClick={goToNextArchetype}
                      disabled={archetypeChoices[archetypeSteps[archetypeIndex].id] === undefined || isAdvancing || isSubmitting}
                    >
                      {isSubmitting ? t.calculating : t.next}
                      <svg className="btn-arrow" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m13 6 6 6-6 6" />
                      </svg>
                    </button>
                  )}
                </div>
              </nav>
            </>
          ) : null}
          {error && <p className="inline-error" role="alert">{error}</p>}
        </section>
        </Suspense>
      )}

      {screen === 'results' && result && (quiz || isSharedView) && (
        <Suspense fallback={<QuizSkeleton message={t.loadingAnalysis} />}>
          <ReligionFilterContext.Provider value={religion ? { on: religionFilterOn, busy: isTogglingFilter, onToggle: () => void toggleReligionFilter() } : null}>
            <ResultsScreen
              key={`${religion ?? 'none'}|${religionFilterOn}|${getRegion() ?? 'global'}`}
              result={result}
              quiz={quiz}
              axes={homeAxes}
              axisResults={resultByAxis}
              isSharing={isSharing}
              error={error}
              onShare={() => void downloadResultsPng()}
              religion={religion}
              onEditAnswers={editableAnswers ? () => void openEditAnswers() : undefined}
              onSimulate={simulateAxes}
              onRevertSimulation={simulation && result && axesKey(result) === simulation.simulatedKey ? () => void revertSimulation() : undefined}
              premiumAnswers={editableAnswers}
              continueQuiz={continueProps()}
            />
          </ReligionFilterContext.Provider>
        </Suspense>
      )}

      {editOpen && screen === 'results' && (
        <Suspense fallback={null}>
          {editQuiz && editableAnswers ? (
            <EditAnswersSheet
              quiz={editQuiz}
              axes={homeAxes}
              axisResults={resultByAxis}
              religion={religion}
              initial={{ answers: remapAnswers(editableAnswers.answers, editReplacements), archetypeChoices: keepShownChoices(editableAnswers.archetypeChoices, editQuiz.archetypeQuestions ?? []) }}
              buildSteps={(choices) => buildArchetypeSteps(editQuiz.archetypeQuestions, choices)}
              normalizeChoices={(choices) => keepShownChoices(withoutStaleBranches(choices), editQuiz.archetypeQuestions ?? [])}
              isSaving={isSavingEdit}
              error={editError}
              onSave={(edited) => void saveEditedAnswers(edited)}
              onClose={closeEditAnswers}
            />
          ) : (
            <InfoSheet titleId="e-edit-title" className="e-edit-sheet" onClose={closeEditAnswers}>
              <h3 id="e-edit-title">{t.editAnswersTitle}</h3>
              <p className="e-edit-lead" role="status">
                {editLoadError ? t.editAnswersUnavailable : t.editAnswersLoading}
              </p>
            </InfoSheet>
          )}
        </Suspense>
      )}

      {(screen === 'home' || screen === 'variant' || screen === 'results') && <SiteFooter />}
    </div>
  );
}

export default function App() {
  if (COMPARE_PEOPLE_MODE) {
    return (
      <Suspense fallback={null}>
        <ComparePeoplePage />
      </Suspense>
    );
  }
  if (COMPARE_MODE) {
    return (
      <Suspense fallback={null}>
        <ComparePage />
      </Suspense>
    );
  }
  return <MainApp />;
}

// Abre a folha de compartilhamento nativa (iPhone/Android) com a imagem do
// resultado e um texto pronto. Em navegadores sem Web Share API (ou se o
// usuário cancelar), fica só o download que já aconteceu antes.
async function tryNativeShare(dataUrl: string, result: QuizResult) {
  if (typeof navigator.share !== 'function') {
    return;
  }
  try {
    const message = t.shareMessage(
      result.topMatch.name,
      Math.round(result.topMatch.compatibility),
      result.topCountryMatch.name,
      Math.round(result.topCountryMatch.compatibility),
      result.topPersonalityMatch.name,
      Math.round(result.topPersonalityMatch.compatibility)
    );

    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], `${t.shareFilePrefix}.png`, { type: 'image/png' });
    const textShare: ShareData = { title: t.shareTitle, text: message };
    const fileShare: ShareData = { ...textShare, files: [file] };

    if (navigator.canShare?.({ files: [file] }) === false) {
      await navigator.share(textShare);
      return;
    }

    try {
      await navigator.share(fileShare);
    } catch (err) {
      if (isShareAbort(err)) {
        return;
      }
      await navigator.share(textShare);
    }
  } catch {
    // Cancelado pelo usuário ou sem permissão — o download já garantiu a imagem.
  }
}

function isShareAbort(err: unknown): boolean {
  return err instanceof DOMException && err.name === 'AbortError';
}

function downloadDataUrl(dataUrl: string, fileName: string) {
  const anchor = document.createElement('a');
  anchor.href = dataUrl;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}
