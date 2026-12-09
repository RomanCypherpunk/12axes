import { describe, expect, it } from 'vitest';
import { keepShownChoices, scoredArchetypeChoices, themeSteps, themesSteps } from './archetypeChoices';
import type { ArchetypeQuestion } from '../types/quiz';

const leaf = (id: string) => ({ id, text: id });
// Dois temas: "economia" com 3 níveis (economia → economia-1 → economia-1-1) e "estrutura" com 2.
const themes: ArchetypeQuestion[] = [
  {
    id: 'economia',
    label: 'Economia',
    text: 'Base?',
    options: [
      {
        id: 'economia-1',
        text: 'Privado',
        next: { text: 'Quanto?', options: [{ id: 'economia-1-1', text: 'Pouco', next: { text: 'Como?', options: [leaf('economia-1-1-1'), leaf('economia-1-1-2')] } }, leaf('economia-1-2')] }
      },
      { id: 'economia-2', text: 'Estado', next: { text: 'Como?', options: [leaf('economia-2-1')] } }
    ]
  },
  { id: 'estrutura', label: 'Estrutura', text: 'Onde?', options: [{ id: 'estrutura-1', text: 'Local', next: { text: 'Até onde?', options: [leaf('estrutura-1-1')] } }] }
];

describe('themeSteps', () => {
  it('starts at the first question and follows the chosen alternatives', () => {
    expect(themeSteps(themes[0], {}).map((step) => step.id)).toEqual(['economia']);
    expect(themeSteps(themes[0], { economia: 'economia-1' }).map((step) => step.id)).toEqual(['economia', 'economia-1']);
    expect(themeSteps(themes[0], { economia: 'economia-1', 'economia-1': 'economia-1-1' }).map((step) => step.id)).toEqual([
      'economia',
      'economia-1',
      'economia-1-1'
    ]);
  });

  it('stops at a final answer and keeps the theme on every step', () => {
    const steps = themeSteps(themes[0], { economia: 'economia-1', 'economia-1': 'economia-1-2' });
    expect(steps.map((step) => step.id)).toEqual(['economia', 'economia-1']);
    expect(steps.every((step) => step.theme === 'economia' && step.label === 'Economia')).toBe(true);
    expect(steps[1].text).toBe('Quanto?');
  });
});

describe('themesSteps', () => {
  it('lists the themes in order, each with the questions its path reached', () => {
    expect(themesSteps(themes, { economia: 'economia-2' }).map((step) => step.id)).toEqual(['economia', 'economia-2', 'estrutura']);
  });
});

describe('scoredArchetypeChoices', () => {
  it('drops religion steps and the ids of the old banks', () => {
    expect(
      scoredArchetypeChoices({ poder: 'A', sociedade: 'sociedade-centro-1', economia: 'economia-1', religiao: 'B', denominacao: 'A' })
    ).toEqual({ sociedade: 'sociedade-centro-1', economia: 'economia-1' });
  });

  it('keeps every step of a path, which the server ignores until the final answer', () => {
    expect(scoredArchetypeChoices({ economia: 'economia-1', 'economia-1': 'economia-1-1' })).toEqual({
      economia: 'economia-1',
      'economia-1': 'economia-1-1'
    });
  });
});

describe('keepShownChoices', () => {
  it('keeps religion steps and the choices on the chosen path', () => {
    expect(keepShownChoices({ economia: 'economia-1', 'economia-1': 'economia-1-2', religiao: 'B' }, themes)).toEqual({
      economia: 'economia-1',
      'economia-1': 'economia-1-2',
      religiao: 'B'
    });
  });

  it('drops the choices below one that changed', () => {
    expect(keepShownChoices({ economia: 'economia-2', 'economia-1': 'economia-1-2' }, themes)).toEqual({ economia: 'economia-2' });
  });

  it('drops old letters, old bank ids and themes that no longer exist', () => {
    expect(keepShownChoices({ economia: 'economia-libertario-1', poder: 'poder-anarquismo-1', mundo: 'A', estrutura: 'F' }, themes)).toEqual({});
  });
});
