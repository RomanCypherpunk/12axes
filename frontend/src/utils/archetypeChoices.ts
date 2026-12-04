import type { ArchetypeQuestion } from '../types/quiz';
import { RELIGION_STEP_IDS } from './religion';

// As alternativas de arquétipo têm ids como "poder-anarquismo-1", sempre começando pelo id da pergunta. As letras do banco
// antigo (A–F), guardadas em progresso ou resultados de antes da troca, não existem mais e o servidor as recusa (400).
function isCurrentChoice(questionId: string, optionId: string): boolean {
  return optionId.startsWith(`${questionId}-`);
}

/** O que vai para o servidor como arquétipo: sem as perguntas de religião e sem as escolhas do banco antigo. */
export function scoredArchetypeChoices(choices: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(choices).filter(([questionId, optionId]) => !RELIGION_STEP_IDS.includes(questionId) && isCurrentChoice(questionId, optionId))
  );
}

/**
 * As escolhas que ainda valem para as alternativas exibidas: as alternativas dependem das respostas, então mudar as
 * respostas pode tirar da tela a que tinha sido escolhida (a pergunta volta a ficar sem resposta). Religião fica.
 */
export function keepShownChoices(choices: Record<string, string>, shown: ArchetypeQuestion[]): Record<string, string> {
  const shownIds = new Map(shown.map((question) => [question.id, new Set(question.options.map((option) => option.id))]));
  return Object.fromEntries(
    Object.entries(choices).filter(([questionId, optionId]) => RELIGION_STEP_IDS.includes(questionId) || shownIds.get(questionId)?.has(optionId))
  );
}
