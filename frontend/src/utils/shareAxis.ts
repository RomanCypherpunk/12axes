import type { AxisResult } from '../types/quiz';

type ShareAxis = Pick<AxisResult, 'leftPole' | 'rightPole' | 'leftPercent' | 'rightPercent' | 'dominantPole'>;

/**
 * O que o card de compartilhamento mostra num eixo: o polo vencedor com a porcentagem real. Equilibrado segue a
 * regra da seção de eixos (menos de 7,5 pontos do centro), decidida pelo número, porque o rótulo de intensidade
 * muda com o idioma; o card pinta essa linha de branco.
 */
export function shareAxisLeaning(axis: ShareAxis): { balanced: boolean; side: 'left' | 'right'; label: string; percent: number } {
  const balanced = Math.abs(axis.rightPercent - 50) < 7.5;
  return axis.dominantPole === axis.rightPole
    ? { balanced, side: 'right', label: axis.rightPole, percent: axis.rightPercent }
    : { balanced, side: 'left', label: axis.leftPole, percent: axis.leftPercent };
}
