import { describe, expect, it } from 'vitest';
import { shareAxisLeaning } from './shareAxis';

const axis = (leftPercent: number) => ({
  leftPole: 'Militarismo',
  rightPole: 'Pacifismo',
  leftPercent,
  rightPercent: 100 - leftPercent,
  dominantPole: leftPercent >= 50 ? 'Militarismo' : 'Pacifismo'
});

describe('eixo no card de compartilhamento', () => {
  it('perto do centro é equilibrado, mas mantém o polo vencedor e a porcentagem real', () => {
    expect(shareAxisLeaning(axis(57))).toEqual({ balanced: true, side: 'left', label: 'Militarismo', percent: 57 });
    expect(shareAxisLeaning(axis(45))).toEqual({ balanced: true, side: 'right', label: 'Pacifismo', percent: 55 });
    expect(shareAxisLeaning(axis(50))).toEqual({ balanced: true, side: 'left', label: 'Militarismo', percent: 50 });
  });

  it('a partir de 7,5 pontos do centro pende para o polo', () => {
    expect(shareAxisLeaning(axis(57.5)).balanced).toBe(false);
    expect(shareAxisLeaning(axis(42.5)).balanced).toBe(false);
  });
});
