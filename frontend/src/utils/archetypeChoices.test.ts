import { describe, expect, it } from 'vitest';
import { keepShownChoices, scoredArchetypeChoices } from './archetypeChoices';

const shown = [
  { id: 'poder', label: '', text: '', options: [{ id: 'poder-anarquismo-1', text: '' }, { id: 'poder-esquerda-2', text: '' }] },
  { id: 'economia', label: '', text: '', options: [{ id: 'economia-anarquismo-3', text: '' }] }
];

describe('scoredArchetypeChoices', () => {
  it('drops religion steps and the letters of the old bank', () => {
    expect(scoredArchetypeChoices({ poder: 'A', economia: 'economia-anarquismo-3', religiao: 'B', denominacao: 'A' })).toEqual({
      economia: 'economia-anarquismo-3'
    });
  });
});

describe('keepShownChoices', () => {
  it('keeps religion steps and the choices that are still on screen', () => {
    expect(keepShownChoices({ poder: 'poder-anarquismo-1', religiao: 'B' }, shown)).toEqual({ poder: 'poder-anarquismo-1', religiao: 'B' });
  });

  it('drops a choice whose option is no longer shown', () => {
    expect(keepShownChoices({ poder: 'poder-direita-1', economia: 'economia-anarquismo-3' }, shown)).toEqual({
      economia: 'economia-anarquismo-3'
    });
  });

  it('drops old letters and questions that are not shown', () => {
    expect(keepShownChoices({ poder: 'A', mundo: 'mundo-anarquismo-1' }, shown)).toEqual({});
  });
});
