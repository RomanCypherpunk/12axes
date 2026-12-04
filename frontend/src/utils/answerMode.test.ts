import { describe, expect, it } from 'vitest';
import { effectiveAnswerMode, parseAnswerMode } from './answerMode';

describe('formato de resposta (botões ou barra)', () => {
  it('só a escolha "slider" salva vale; qualquer outra coisa volta aos botões', () => {
    expect(parseAnswerMode('slider')).toBe('slider');
    expect(parseAnswerMode('buttons')).toBe('buttons');
    expect(parseAnswerMode(null)).toBe('buttons');
    expect(parseAnswerMode('barra')).toBe('buttons');
  });

  it('a barra só aparece no desktop, mesmo que a escolha salva seja a barra', () => {
    expect(effectiveAnswerMode('slider', true)).toBe('slider');
    expect(effectiveAnswerMode('slider', false)).toBe('buttons');
    expect(effectiveAnswerMode('buttons', true)).toBe('buttons');
  });
});
