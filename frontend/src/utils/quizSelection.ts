import type { QuizPayload, Question } from '../types/quiz';

export function selectAndBalanceQuestions(payload: QuizPayload): QuizPayload {
  const { questions: pool } = payload;
  const questionsPerAxis = payload.questionsPerAxis > 0
    ? payload.questionsPerAxis
    : payload.variant === 'extended' ? 4 : 2;

  const byAxis = new Map<string, Question[]>();
  for (const q of pool) {
    const group = byAxis.get(q.axisId) ?? [];
    group.push(q);
    byAxis.set(q.axisId, group);
  }

  const selected: Question[] = [];
  let axisIndex = 0;
  for (const axisQuestions of byAxis.values()) {
    const leftPool = shuffleArray(axisQuestions.filter((q) => q.agreePole === 'LEFT'));
    const rightPool = shuffleArray(axisQuestions.filter((q) => q.agreePole === 'RIGHT'));
    const extraLeft = axisIndex % 2 === 0;
    const leftCount = extraLeft
      ? Math.ceil(questionsPerAxis / 2)
      : Math.floor(questionsPerAxis / 2);
    const rightCount = questionsPerAxis - leftCount;
    selected.push(...leftPool.slice(0, leftCount), ...rightPool.slice(0, rightCount));
    axisIndex++;
  }

  const leftQueue = shuffleArray(selected.filter((q) => q.agreePole === 'LEFT'));
  const rightQueue = shuffleArray(selected.filter((q) => q.agreePole === 'RIGHT'));
  const ordered: Question[] = [];
  let li = 0;
  let ri = 0;
  let pickLeft = Math.random() < 0.5;

  for (let i = 0; i < selected.length; i++) {
    if (pickLeft && li < leftQueue.length) {
      ordered.push(leftQueue[li++]);
    } else if (!pickLeft && ri < rightQueue.length) {
      ordered.push(rightQueue[ri++]);
    } else if (li < leftQueue.length) {
      ordered.push(leftQueue[li++]);
    } else {
      ordered.push(rightQueue[ri++]);
    }
    pickLeft = !pickLeft;
  }

  return { ...payload, questions: ordered };
}

/**
 * Versão extrema: usa TODAS as perguntas do pool (sem subselecionar), apenas
 * reordenando para intercalar afirmações LEFT/RIGHT como no quiz normal.
 */
export function selectAllQuestionsBalanced(payload: QuizPayload): QuizPayload {
  const pool = payload.questions;
  const leftQueue = shuffleArray(pool.filter((q) => q.agreePole === 'LEFT'));
  const rightQueue = shuffleArray(pool.filter((q) => q.agreePole === 'RIGHT'));
  const ordered: Question[] = [];
  let li = 0;
  let ri = 0;
  let pickLeft = Math.random() < 0.5;

  for (let i = 0; i < pool.length; i++) {
    if (pickLeft && li < leftQueue.length) {
      ordered.push(leftQueue[li++]);
    } else if (!pickLeft && ri < rightQueue.length) {
      ordered.push(rightQueue[ri++]);
    } else if (li < leftQueue.length) {
      ordered.push(leftQueue[li++]);
    } else {
      ordered.push(rightQueue[ri++]);
    }
    pickLeft = !pickLeft;
  }

  return {
    ...payload,
    variant: 'extreme',
    questions: ordered,
    questionCount: ordered.length,
    questionsPerAxis: 0
  };
}

/**
 * "Continuar para a versão maior": mantém as perguntas já respondidas, na ordem, e acrescenta no fim só as que faltam
 * (4 por eixo no quiz estendido, equilibrando os polos; o banco inteiro no extremo). Pergunta guardada que saiu do banco
 * cai e é reposta por outra do eixo.
 */
export function extendQuestions(pool: Question[], keptIds: string[], variant: 'extended' | 'extreme'): Question[] {
  const byId = new Map(pool.map((question) => [question.id, question]));
  const kept = keptIds.flatMap((id) => byId.get(id) ?? []);
  const used = new Set(kept.map((question) => question.id));
  const unused = shuffleArray(pool.filter((question) => !used.has(question.id)));
  if (variant === 'extreme') {
    return [...kept, ...interleaveByPole(unused)];
  }
  const added: Question[] = [];
  for (const axisId of new Set(pool.map((question) => question.axisId))) {
    const chosen = kept.filter((question) => question.axisId === axisId);
    const spare = unused.filter((question) => question.axisId === axisId);
    while (chosen.length < 4 && spare.length > 0) {
      const lefts = chosen.filter((question) => question.agreePole === 'LEFT').length;
      const wanted = lefts * 2 > chosen.length ? 'RIGHT' : 'LEFT';
      const at = Math.max(0, spare.findIndex((question) => question.agreePole === wanted));
      const [next] = spare.splice(at, 1);
      chosen.push(next);
      added.push(next);
    }
  }
  return [...kept, ...interleaveByPole(added)];
}

// Reordena para alternar afirmações LEFT/RIGHT enquanto houver de ambos os lados.
export function interleaveByPole(questions: Question[]): Question[] {
  const leftQueue = shuffleArray(questions.filter((q) => q.agreePole === 'LEFT'));
  const rightQueue = shuffleArray(questions.filter((q) => q.agreePole === 'RIGHT'));
  const ordered: Question[] = [];
  let li = 0;
  let ri = 0;
  let pickLeft = Math.random() < 0.5;

  for (let i = 0; i < questions.length; i++) {
    if (pickLeft && li < leftQueue.length) {
      ordered.push(leftQueue[li++]);
    } else if (!pickLeft && ri < rightQueue.length) {
      ordered.push(rightQueue[ri++]);
    } else if (li < leftQueue.length) {
      ordered.push(leftQueue[li++]);
    } else {
      ordered.push(rightQueue[ri++]);
    }
    pickLeft = !pickLeft;
  }

  return ordered;
}

/**
 * Perguntas que podem entrar no lugar de `target`, na ordem de preferência: primeiro as do mesmo eixo e do
 * mesmo polo (o resultado segue equilibrado); só quando acabam, as do mesmo eixo com o polo invertido. Fora
 * do quiz atual e nunca uma que o usuário já trocou. Devolve só o primeiro grupo que tiver alguma.
 */
export function replacementCandidates(
  pool: Question[],
  current: Question[],
  discardedIds: ReadonlySet<string>,
  target: Question
): Question[] {
  const used = new Set(current.map((question) => question.id));
  const available = pool.filter(
    (question) => question.axisId === target.axisId && !used.has(question.id) && !discardedIds.has(question.id)
  );
  const samePole = available.filter((question) => question.agreePole === target.agreePole);
  return samePole.length > 0 ? samePole : available;
}

/** Sorteia a pergunta que entra no lugar de `target` (mesmo polo primeiro), ou null quando não sobrou nenhuma. */
export function pickReplacement(
  pool: Question[],
  current: Question[],
  discardedIds: ReadonlySet<string>,
  target: Question
): Question | null {
  const candidates = replacementCandidates(pool, current, discardedIds, target);
  return candidates.length > 0 ? candidates[Math.floor(Math.random() * candidates.length)] : null;
}

function shuffleArray<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
