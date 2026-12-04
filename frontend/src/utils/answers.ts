import type { AnswerValue, SubmittedAnswer } from '../types/quiz';

// Resposta precisa da barra deslizante: concordância de 0 (discordo totalmente) a 100 (concordo totalmente).
// Guardada como texto ("P20") para conviver com as cinco opções: nunca é vazia (o 0 também conta como
// respondido) e passa por todas as validações de "mapa de textos" do progresso salvo.
export type PreciseAnswer = `P${number}`;
export type StoredAnswer = AnswerValue | PreciseAnswer;

const OPTIONS: ReadonlySet<string> = new Set(['STRONGLY_AGREE', 'AGREE', 'NEUTRAL', 'DISAGREE', 'STRONGLY_DISAGREE']);
const PRECISE = /^P(100|[1-9]?\d)$/;

export function isStoredAnswer(value: unknown): value is StoredAnswer {
  return typeof value === 'string' && (OPTIONS.has(value) || PRECISE.test(value));
}

export function preciseAnswer(value: number): PreciseAnswer {
  return `P${Math.round(Math.min(100, Math.max(0, value)))}`;
}

/** O valor de 0 a 100 de uma resposta precisa; nulo para as cinco opções e para ausência de resposta. */
export function preciseValue(answer: string | undefined): number | null {
  return answer !== undefined && PRECISE.test(answer) ? Number(answer.slice(1)) : null;
}

/** A resposta no formato da API: a opção ou o valor, nunca os dois. */
export function toSubmittedAnswer(questionId: string, answer: StoredAnswer): SubmittedAnswer {
  const value = preciseValue(answer);
  return value === null ? { questionId, answer: answer as AnswerValue } : { questionId, value };
}

/** Os sete estágios da barra, do mesmo tamanho: 0 discordo totalmente ... 3 neutro ... 6 concordo totalmente. */
export const SLIDER_STAGES = 7;
export const NEUTRAL_STAGE = 3;

/** Posição da barra como o usuário a lê: o estágio e o percentual de -100 (discordo totalmente) a 100 (concordo totalmente). */
export function sliderLabel(value: number): { stage: number; percent: number } {
  const stage = Math.min(SLIDER_STAGES - 1, Math.max(0, Math.floor((value / 100) * SLIDER_STAGES)));
  // `|| 0` evita o "-0" no centro.
  return { stage, percent: Math.round((value - 50) * 2) || 0 };
}

const OPTION_VALUES: Record<AnswerValue, number> = {
  STRONGLY_DISAGREE: 0,
  DISAGREE: 25,
  NEUTRAL: 50,
  AGREE: 75,
  STRONGLY_AGREE: 100
};

/** Onde a barra fica para uma resposta qualquer: o valor preciso, ou o degrau da opção; nulo sem resposta. */
export function sliderValueOf(answer: StoredAnswer | undefined): number | null {
  if (answer === undefined) {
    return null;
  }
  return preciseValue(answer) ?? OPTION_VALUES[answer as AnswerValue] ?? null;
}
