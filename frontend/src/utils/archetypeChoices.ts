import type { ArchetypeQuestion } from '../types/quiz';
import { RELIGION_STEP_IDS } from './religion';
import { REGION_STEP_ID } from './region';

// Cada tema do arquétipo é uma árvore de até 3 níveis. As escolhas ficam por pergunta: a do 1º nível usa o id do tema
// ("economia" → "economia-1"), a do 2º usa o id da alternativa escolhida antes ("economia-1" → "economia-1-2") e assim
// por diante. Só a última escolha pontua no servidor; as anteriores só dizem por onde a pessoa passou.
const MAX_STEPS_PER_THEME = 3;

// Os ids das alternativas sempre começam pelo id da pergunta ("economia-1-2"). As letras do banco antigo (A–F) e os ids
// do banco de 24 alternativas, guardados em progresso ou resultados de antes da troca, não existem mais e o servidor os
// recusa (400).
function isCurrentChoice(questionId: string, optionId: string): boolean {
  return optionId.startsWith(`${questionId}-`);
}

/** O que vai para o servidor como arquétipo: sem as perguntas de religião e sem as escolhas dos bancos antigos. */
export function scoredArchetypeChoices(choices: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(choices).filter(([questionId, optionId]) => !RELIGION_STEP_IDS.includes(questionId) && questionId !== REGION_STEP_ID && isCurrentChoice(questionId, optionId))
  );
}

/** As perguntas de um tema, seguindo o que já foi escolhido: a primeira e, a cada alternativa com próxima pergunta, a seguinte. */
export function themeSteps(theme: ArchetypeQuestion, choices: Record<string, string>): ArchetypeQuestion[] {
  const steps: ArchetypeQuestion[] = [{ ...theme, theme: theme.id }];
  let current = steps[0];
  for (let depth = 1; depth < MAX_STEPS_PER_THEME; depth += 1) {
    const picked = current.options.find((option) => option.id === choices[current.id]);
    if (!picked?.next) {
      break;
    }
    current = { id: picked.id, theme: theme.id, label: theme.label, text: picked.next.text, help: theme.help, options: picked.next.options };
    steps.push(current);
  }
  return steps;
}

/** Todas as perguntas dos temas, na ordem, cada uma só se o caminho escolhido chegou até ela. */
export function themesSteps(themes: ArchetypeQuestion[], choices: Record<string, string>): ArchetypeQuestion[] {
  return themes.flatMap((theme) => themeSteps(theme, choices));
}

/**
 * As escolhas que ainda valem para as árvores: só as que estão no caminho de cada tema. Mudar uma escolha de cima
 * descarta as de baixo, que respondiam a outra pergunta; ids de bancos antigos também caem. Religião fica.
 */
export function keepShownChoices(choices: Record<string, string>, themes: ArchetypeQuestion[]): Record<string, string> {
  const kept: Record<string, string> = {};
  for (const [id, value] of Object.entries(choices)) {
    if (RELIGION_STEP_IDS.includes(id) || id === REGION_STEP_ID) {
      kept[id] = value;
    }
  }
  for (const step of themesSteps(themes, choices)) {
    const value = choices[step.id];
    if (value !== undefined && step.options.some((option) => option.id === value)) {
      kept[step.id] = value;
    }
  }
  return kept;
}
