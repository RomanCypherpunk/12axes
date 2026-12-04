import { describe, expect, it } from 'vitest';
import { parseAnswerMode } from './answerMode';

describe('formato de resposta (botões ou barra)', () => {
  it('a barra é o padrão; só a escolha "buttons" salva leva aos botões', () => {
    expect(parseAnswerMode(null)).toBe('slider');
    expect(parseAnswerMode('slider')).toBe('slider');
    expect(parseAnswerMode('barra')).toBe('slider');
    expect(parseAnswerMode('buttons')).toBe('buttons');
  });

});
