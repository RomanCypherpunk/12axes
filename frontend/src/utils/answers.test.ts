import { describe, expect, it } from 'vitest';
import { isStoredAnswer, preciseAnswer, preciseValue, sliderLabel, sliderValueOf, toSubmittedAnswer } from './answers';

describe('respostas precisas (barra deslizante)', () => {
  it('guarda o valor de 0 a 100 como texto, que nunca é vazio (0 também conta como respondido)', () => {
    expect(preciseAnswer(0)).toBe('P0');
    expect(preciseAnswer(37)).toBe('P37');
    expect(preciseAnswer(100)).toBe('P100');
    expect(Boolean(preciseAnswer(0))).toBe(true);
  });

  it('arredonda e limita o valor ao intervalo de 0 a 100', () => {
    expect(preciseAnswer(37.6)).toBe('P38');
    expect(preciseAnswer(-5)).toBe('P0');
    expect(preciseAnswer(140)).toBe('P100');
  });

  it('lê o valor de volta, e só de respostas precisas', () => {
    expect(preciseValue('P20')).toBe(20);
    expect(preciseValue('P0')).toBe(0);
    expect(preciseValue('AGREE')).toBeNull();
    expect(preciseValue(undefined)).toBeNull();
  });

  it('valida o que veio do disco', () => {
    for (const ok of ['AGREE', 'NEUTRAL', 'STRONGLY_DISAGREE', 'P0', 'P50', 'P100']) {
      expect(isStoredAnswer(ok)).toBe(true);
    }
    for (const bad of ['P101', 'P-1', 'P5.5', 'P', 'p20', 'MAYBE', '', 20, null, undefined]) {
      expect(isStoredAnswer(bad)).toBe(false);
    }
  });

  it('monta a resposta no formato da API: opção ou valor, nunca os dois', () => {
    expect(toSubmittedAnswer('q1', 'AGREE')).toEqual({ questionId: 'q1', answer: 'AGREE' });
    expect(toSubmittedAnswer('q1', 'P35')).toEqual({ questionId: 'q1', value: 35 });
    expect(toSubmittedAnswer('q1', 'P0')).toEqual({ questionId: 'q1', value: 0 });
  });

  it('divide a barra em sete estágios iguais, do discordo totalmente ao concordo totalmente', () => {
    expect(sliderLabel(0).stage).toBe(0);
    expect(sliderLabel(14).stage).toBe(0);
    expect(sliderLabel(15).stage).toBe(1);
    expect(sliderLabel(30).stage).toBe(2);
    expect(sliderLabel(43).stage).toBe(3);
    expect(sliderLabel(50).stage).toBe(3);
    expect(sliderLabel(57).stage).toBe(3);
    expect(sliderLabel(58).stage).toBe(4);
    expect(sliderLabel(80).stage).toBe(5);
    expect(sliderLabel(86).stage).toBe(6);
    expect(sliderLabel(100).stage).toBe(6);
  });

  it('o percentual vai de -100 (discordo totalmente) a 100 (concordo totalmente), com 0 no neutro', () => {
    expect(sliderLabel(0).percent).toBe(-100);
    expect(sliderLabel(25)).toEqual({ stage: 1, percent: -50 });
    expect(sliderLabel(50)).toEqual({ stage: 3, percent: 0 });
    expect(Object.is(sliderLabel(50).percent, -0)).toBe(false);
    expect(sliderLabel(80)).toEqual({ stage: 5, percent: 60 });
    expect(sliderLabel(96)).toEqual({ stage: 6, percent: 92 });
    expect(sliderLabel(100).percent).toBe(100);
  });

  it('posiciona a barra tanto para respostas precisas quanto para as cinco opções', () => {
    expect(sliderValueOf('P37')).toBe(37);
    expect(sliderValueOf('P0')).toBe(0);
    expect(sliderValueOf('STRONGLY_DISAGREE')).toBe(0);
    expect(sliderValueOf('DISAGREE')).toBe(25);
    expect(sliderValueOf('NEUTRAL')).toBe(50);
    expect(sliderValueOf('AGREE')).toBe(75);
    expect(sliderValueOf('STRONGLY_AGREE')).toBe(100);
    expect(sliderValueOf(undefined)).toBeNull();
  });
});
