import type { SpectrumScore } from '../services/quizApi';
import { resolveIdeologyColor } from './ideologyColors';

/** A roda dos espectros, a mesma na página e no cartão de compartilhar: o miolo leva o texto, as fatias crescem dele até a borda. */
export const SIZE = 320;
export const INNER = 58;
export const OUTER = 158;
const GAP = 0.04; // meio vão entre fatias, em radianos
const MIN_FILL = 0.14; // a menor fatia continua visível

// As compatibilidades ficam todas altas e próximas: o preenchimento começa na dezena abaixo da menor, para a
// inclinação aparecer. A borda é sempre 100%.
export const floorOf = (scores: number[]): number => Math.max(0, Math.floor((Math.min(...scores) - 10) / 10) * 10);

/** Quanto da fatia (ou da barra) é preenchido, de 0 a 1. */
export const fillFor = (value: number, floor: number): number => MIN_FILL + ((1 - MIN_FILL) * (value - floor)) / Math.max(1, 100 - floor);

// Ordem das fatias, no sentido horário a partir do topo. A lista ao lado vai por porcentagem.
const WHEEL_ORDER = ['ext-direita', 'direita', 'libertario', 'centro', 'anarquismo', 'esquerda', 'esq-radical', 'terceira'];
export const wheelPosition = (item: SpectrumScore) => WHEEL_ORDER.indexOf(resolveIdeologyColor(item.category).key);

export function wedge(index: number, total: number, outer: number): string {
  const step = (Math.PI * 2) / total;
  const from = index * step - Math.PI / 2 + GAP;
  const to = from + step - GAP * 2;
  const at = (angle: number, radius: number) => `${(SIZE / 2 + Math.cos(angle) * radius).toFixed(2)} ${(SIZE / 2 + Math.sin(angle) * radius).toFixed(2)}`;
  return `M ${at(from, INNER)} L ${at(from, outer)} A ${outer} ${outer} 0 0 1 ${at(to, outer)} L ${at(to, INNER)} A ${INNER} ${INNER} 0 0 0 ${at(from, INNER)} Z`;
}
