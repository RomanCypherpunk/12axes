import type { ArchetypeQuestion } from '../types/quiz';
import { RELIGION_STEP_ID, RELIGION_STEP_IDS } from './religion';
import { REGION_STEP_ID } from './region';

// A barra de progresso tem 12 nós (um por eixo). As perguntas de arquétipo não vêm todas no fim: cada tema entra no
// começo de um nó, e os temas ficam espalhados pelos nós com o mesmo espaçamento, para quebrar o ritmo do quiz em vez de
// cansar no fim. A religião continua por último, e a região (quem aparece no resultado) abre o quiz, sem contar no número.
export const SEGMENTS = 12;

export type FlowEntry = { kind: 'question'; index: number } | { kind: 'step'; index: number };

/** Quantas perguntas cada versão anuncia na tela de escolha da versão: é o total que o contador mostra. */
export const ADVERTISED_QUESTIONS: Record<string, number> = { short: 36, extended: 60, extreme: 240 };

/**
 * Continuação de um resultado: quanto "já está feito" na versão maior, no número anunciado. A versão anterior conta
 * inteira (36 de 60, 60 de 240) e as perguntas que faltavam preenchem o resto, até fechar no total.
 */
export function continuedCount(variant: 'extended' | 'extreme', unanswered: number): number {
  const [from, to, pending] = variant === 'extended' ? [ADVERTISED_QUESTIONS.short, ADVERTISED_QUESTIONS.extended, 24] : [ADVERTISED_QUESTIONS.extended, ADVERTISED_QUESTIONS.extreme, 192];
  const answered = Math.max(0, pending - unanswered);
  return from + Math.floor((answered * (to - from)) / pending);
}

/** Em que nó (0 a 11) cada tema começa. O primeiro nó fica só com perguntas comuns e os temas se espalham pelos outros. */
export function themeSegments(themeCount: number): number[] {
  return Array.from({ length: themeCount }, (_, theme) => Math.min(SEGMENTS - 1, Math.floor((theme * SEGMENTS) / themeCount) + 1));
}

/** Índice da primeira pergunta comum de cada nó. */
export function segmentStart(questionCount: number, segment: number): number {
  return Math.floor((segment * questionCount) / SEGMENTS);
}

/** Nó (0 a 11) a que uma pergunta comum pertence. */
function questionSegment(questionCount: number, index: number): number {
  return Math.min(SEGMENTS - 1, Math.floor((index * SEGMENTS) / questionCount));
}

/**
 * A sequência do quiz: as perguntas comuns na ordem e, antes da primeira pergunta de cada nó que recebe um tema, as
 * perguntas daquele tema. `steps` é a lista completa de perguntas de arquétipo (temas na ordem, religião por último) e
 * `themeIds` os temas na mesma ordem; `index` das entradas aponta para `steps`.
 */
export function buildFlow(questionCount: number, steps: ArchetypeQuestion[], themeIds: string[]): FlowEntry[] {
  const segments = themeSegments(themeIds.length);
  const slotOf = (step: ArchetypeQuestion) => {
    if (step.id === REGION_STEP_ID) {
      return 0;
    }
    const theme = step.theme === undefined ? -1 : themeIds.indexOf(step.theme);
    // Religião (e qualquer pergunta fora dos temas) fica depois da última pergunta comum.
    return theme >= 0 && !RELIGION_STEP_IDS.includes(step.id) ? segmentStart(questionCount, segments[theme]) : questionCount;
  };
  const entries: FlowEntry[] = [];
  const pushSteps = (slot: number) =>
    steps.forEach((step, index) => {
      if (slotOf(step) === slot) {
        entries.push({ kind: 'step', index });
      }
    });
  for (let question = 0; question < questionCount; question += 1) {
    pushSteps(question);
    entries.push({ kind: 'question', index: question });
  }
  pushSteps(questionCount);
  return entries;
}

/** Onde a pessoa está na sequência (-1 se a posição não existe mais). */
export function flowPosition(flow: FlowEntry[], current: FlowEntry): number {
  return flow.findIndex((entry) => entry.kind === current.kind && entry.index === current.index);
}

/**
 * O contador do quiz ("x de N") só conta as perguntas comuns e a primeira pergunta de cada tema (e a de religião): as
 * perguntas seguintes de um mesmo tema não avançam o número.
 */
export function isCounted(entry: FlowEntry, steps: ArchetypeQuestion[]): boolean {
  if (entry.kind === 'question') {
    return true;
  }
  const step = steps[entry.index];
  return step.id === step.theme || step.id === RELIGION_STEP_ID;
}

export interface FlowProgress {
  /** Posição mostrada ("x" de "x de 36"). */
  current: number;
  total: number;
  /** Fração já concluída (0 a 1) antes da tela atual: o preenchimento dos 12 nós da barra. */
  before: number;
}

/**
 * Progresso nos 12 nós. Cada nó tem as suas perguntas comuns, mais o tema que começa nele (e, no último, a religião);
 * terminar um nó fecha 1/12 da barra, então o número mostrado, que fecha no total anunciado pela versão (36, 60 ou 240),
 * cai sempre num múltiplo exato dos nós ao fim de cada um. Perguntas seguintes de um tema ficam paradas.
 */
export function flowProgress(
  flow: FlowEntry[],
  steps: ArchetypeQuestion[],
  themeIds: string[],
  questionCount: number,
  position: number,
  advertised?: number
): FlowProgress {
  const themeSeg = themeSegments(themeIds.length);
  const segmentOf = (entry: FlowEntry): number => {
    if (entry.kind === 'question') {
      return questionSegment(questionCount, entry.index);
    }
    const step = steps[entry.index];
    if (step.id === REGION_STEP_ID) {
      return 0;
    }
    const theme = step.theme === undefined ? -1 : themeIds.indexOf(step.theme);
    return theme >= 0 && !RELIGION_STEP_IDS.includes(step.id) ? themeSeg[theme] : SEGMENTS - 1;
  };
  // Versão em que as perguntas comuns já somam o total anunciado (240): as de arquétipo não entram na conta, senão o
  // contador não teria número para mostrar (ficava em "0 de 240").
  const stepsUncounted = advertised !== undefined && questionCount >= advertised;
  const perSegment = new Array<number>(SEGMENTS).fill(0);
  const placed: ({ segment: number; rank: number } | null)[] = flow.map((entry) => {
    if (!isCounted(entry, steps) || (entry.kind === 'step' && stepsUncounted)) {
      return null;
    }
    const segment = segmentOf(entry);
    perSegment[segment] += 1;
    return { segment, rank: perSegment[segment] };
  });
  // Número mostrado de cada tela contada: acompanha a fração do nó, mas sempre sobe de 1 em 1 (ou mais) e fecha no total.
  const counted = perSegment.reduce((sum, count) => sum + count, 0);
  const total = advertised ?? counted;
  const shown: number[] = [];
  let seen = 0;
  placed.forEach((spot) => {
    if (spot === null) {
      return;
    }
    const size = Math.max(1, perSegment[spot.segment]);
    const target = Math.floor((((spot.segment + (spot.rank - 1) / size) / SEGMENTS) * total) + 1e-9) + 1;
    const previous = shown.length > 0 ? shown[shown.length - 1] : 0;
    seen += 1;
    const room = Math.max(previous, total - (counted - seen));
    shown.push(advertised ? Math.min(Math.max(previous + 1, target), room) : seen);
  });
  // Uma pergunta seguinte de um tema fica onde a primeira do tema estava.
  let at = position;
  while (at > 0 && placed[at] === null) {
    at -= 1;
  }
  const here = placed[at] ?? { segment: 0, rank: 1 };
  const size = Math.max(1, perSegment[here.segment]);
  const before = (here.segment + (here.rank - 1) / size) / SEGMENTS;
  const current = shown[Math.max(0, placed.slice(0, at + 1).filter(Boolean).length - 1)] ?? 1;
  return { current, total, before };
}
