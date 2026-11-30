/** Tons do mapa, do menos ao mais compatível. */
export const MAP_LEVELS = 5;

function rgb(hex: string): number[] {
  const value = hex.replace('#', '');
  return [0, 2, 4].map((offset) => parseInt(value.slice(offset, offset + 2), 16));
}

/** Os 5 tons entre o pastel e a cor cheia do espectro. O primeiro é um pouco mais forte que o pastel para não sumir no fundo. */
export function mapShades(base: string, bg: string): string[] {
  const from = rgb(bg);
  const to = rgb(base);
  return [0.08, 0.28, 0.48, 0.7, 1].map(
    (amount) => `rgb(${from.map((value, index) => Math.round(value + (to[index] - value) * amount)).join(',')})`
  );
}

/**
 * Tom de um país, relativo aos extremos da região: o menos compatível dela fica no primeiro e o mais compatível no último.
 * Numa escala fixa de 0 a 100 quase todos os países de uma região cairiam no mesmo tom.
 */
export function mapLevel(compatibility: number, min: number, max: number): number {
  if (max <= min) return MAP_LEVELS - 1;
  const position = (compatibility - min) / (max - min);
  return Math.max(0, Math.min(MAP_LEVELS - 1, Math.floor(position * MAP_LEVELS)));
}
