import { describe, expect, it } from 'vitest';
import { parseAnswerMode } from './answerMode';

describe('formato de resposta (botões ou barra)', () => {
  it('os botões são o padrão; só a escolha "slider" salva leva à barra', () => {
    expect(parseAnswerMode(null)).toBe('buttons');
    expect(parseAnswerMode('buttons')).toBe('buttons');
    expect(parseAnswerMode('barra')).toBe('buttons');
    expect(parseAnswerMode('slider')).toBe('slider');
  });

});
