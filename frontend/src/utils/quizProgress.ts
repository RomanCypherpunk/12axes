import type { QuizPayload, QuizVariant } from '../types/quiz';
import { isStoredAnswer, type StoredAnswer } from './answers';

// Progresso do quiz guardado no navegador: se a aba recarregar, travar ou
// quebrar no meio, a pessoa continua de onde parou em vez de recomeçar.
const STORAGE_KEY = '12axes-progress';
// v2: o hinduísmo entrou na pergunta de religião (letra E) e "sem religião" passou de E para F.
// Progresso v1 é migrado em parseProgress em vez de descartado.
const VERSION = 2;
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const RELIGION_KEY = 'religiao';
const LEGACY_NO_RELIGION = 'E';
const NO_RELIGION = 'F';

export type ProgressStage = 'quiz' | 'archetype';

export interface SavedProgress {
  v: number;
  variant: QuizVariant;
  /** Ordem das perguntas sorteada nesta tentativa, para reconstruir a mesma sequência. */
  questionIds: string[];
  answers: Record<string, StoredAnswer>;
  archetypeChoices: Record<string, string>;
  stage: ProgressStage;
  /** Continuação de um resultado já concluído para uma versão maior do quiz. */
  continues?: boolean;
  /** Índice da pergunta (stage quiz) ou da pergunta de arquétipo (stage archetype). */
  index: number;
  savedAt: number;
}

const VARIANTS: ReadonlySet<string> = new Set(['short', 'extended', 'extreme']);

function isRecordOfStrings(value: unknown): value is Record<string, string> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every((item) => typeof item === 'string')
  );
}

// Valida o que veio do disco: dado antigo, editado à mão ou de outra versão é descartado.
export function parseProgress(raw: string | null, now = Date.now()): SavedProgress | null {
  if (!raw) {
    return null;
  }
  try {
    const data = JSON.parse(raw) as Partial<SavedProgress> | null;
    if (!data || typeof data !== 'object' || (data.v !== VERSION && data.v !== 1)) {
      return null;
    }
    // A continuação de um resultado não vence, como o próprio resultado guardado.
    const maxAge = data.continues === true ? Infinity : MAX_AGE_MS;
    if (typeof data.savedAt !== 'number' || now - data.savedAt > maxAge || data.savedAt > now + 60_000) {
      return null;
    }
    if (typeof data.variant !== 'string' || !VARIANTS.has(data.variant)) {
      return null;
    }
    if (data.stage !== 'quiz' && data.stage !== 'archetype') {
      return null;
    }
    if (!Array.isArray(data.questionIds) || data.questionIds.length === 0 || !data.questionIds.every((id) => typeof id === 'string')) {
      return null;
    }
    if (!Number.isInteger(data.index) || (data.index as number) < 0) {
      return null;
    }
    if (!isRecordOfStrings(data.answers) || !Object.values(data.answers).every(isStoredAnswer)) {
      return null;
    }
    if (!isRecordOfStrings(data.archetypeChoices)) {
      return null;
    }
    if (data.v === 1) {
      const choices = { ...data.archetypeChoices };
      if (choices[RELIGION_KEY] === LEGACY_NO_RELIGION) {
        choices[RELIGION_KEY] = NO_RELIGION;
      }
      return { ...(data as SavedProgress), v: VERSION, archetypeChoices: choices };
    }
    return data as SavedProgress;
  } catch {
    return null;
  }
}

/** Respostas de um quiz concluído: o que "Editar respostas" precisa para reabrir tudo preenchido. */
export interface SavedAnswers {
  variant: QuizVariant;
  /** Ordem das perguntas deste quiz, para reconstruir a mesma sequência. */
  questionIds: string[];
  answers: Record<string, StoredAnswer>;
  archetypeChoices: Record<string, string>;
}

// Valida o que veio do disco: dado antigo, editado à mão ou de outra versão é descartado.
export function parseSavedAnswers(data: unknown): SavedAnswers | null {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return null;
  }
  const value = data as Partial<SavedAnswers>;
  if (typeof value.variant !== 'string' || !VARIANTS.has(value.variant)) {
    return null;
  }
  if (!Array.isArray(value.questionIds) || value.questionIds.length === 0 || !value.questionIds.every((id) => typeof id === 'string')) {
    return null;
  }
  if (!isRecordOfStrings(value.answers) || !Object.values(value.answers).every(isStoredAnswer)) {
    return null;
  }
  if (!isRecordOfStrings(value.archetypeChoices)) {
    return null;
  }
  return value as SavedAnswers;
}

export function loadProgress(): SavedProgress | null {
  try {
    return parseProgress(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function saveProgress(progress: Omit<SavedProgress, 'v' | 'savedAt'>): void {
  try {
    const payload: SavedProgress = { ...progress, v: VERSION, savedAt: Date.now() };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // localStorage indisponível ou cheio: o quiz segue funcionando, só sem retomada.
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nada a limpar.
  }
}

export function answeredCount(progress: SavedProgress): number {
  return progress.questionIds.filter((id) => progress.answers[id]).length;
}

// Remonta o quiz com as mesmas perguntas, na mesma ordem. Se alguma pergunta não
// existe mais (conteúdo mudou depois de um deploy), não dá para retomar com
// segurança e devolve null.
export function restoreQuiz(payload: QuizPayload, progress: Pick<SavedProgress, 'variant' | 'questionIds'>): QuizPayload | null {
  const byId = new Map(payload.questions.map((question) => [question.id, question]));
  const questions = progress.questionIds.map((id) => byId.get(id));
  if (questions.some((question) => !question)) {
    return null;
  }
  return {
    ...payload,
    variant: progress.variant,
    questions: questions as QuizPayload['questions'],
    questionCount: questions.length
  };
}

/** Quiz reconstruído para editar as respostas, e qual pergunta nova ocupou o lugar de cada removida. */
export interface RestoredForEdit {
  quiz: QuizPayload;
  /** id da pergunta removida -> id da que entrou no lugar dela. */
  replacements: Record<string, string>;
}

/**
 * Como `restoreQuiz`, mas, quando uma pergunta guardada não existe mais (o conteúdo mudou depois de um deploy), coloca no
 * lugar dela, na mesma posição, outra pergunta do mesmo eixo que a pessoa ainda não viu. Devolve null se algum eixo não
 * tiver pergunta de reserva (o id da pergunta começa com o id do eixo).
 */
export function restoreQuizForEdit(payload: QuizPayload, progress: Pick<SavedProgress, 'variant' | 'questionIds'>): RestoredForEdit | null {
  const byId = new Map(payload.questions.map((question) => [question.id, question]));
  const used = new Set(progress.questionIds);
  const replacements: Record<string, string> = {};
  const questions: QuizPayload['questions'] = [];
  for (const id of progress.questionIds) {
    const kept = byId.get(id);
    if (kept) {
      questions.push(kept);
      continue;
    }
    const axisId = id.split('_')[0];
    const spare = payload.questions.find((question) => question.axisId === axisId && !used.has(question.id));
    if (!spare) {
      return null;
    }
    used.add(spare.id);
    replacements[id] = spare.id;
    questions.push(spare);
  }
  return { quiz: { ...payload, variant: progress.variant, questions, questionCount: questions.length }, replacements };
}
