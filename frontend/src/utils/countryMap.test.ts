import { describe, expect, it } from 'vitest';
import { MAP_LEVELS, mapLevel, mapShades } from './countryMap';

describe('mapa de compatibilidade', () => {
  it('tem um tom por nível, terminando na cor cheia do espectro', () => {
    const shades = mapShades('#4B2A63', '#E2D5EC');
    expect(shades).toHaveLength(MAP_LEVELS);
    expect(shades[MAP_LEVELS - 1]).toBe('rgb(75,42,99)');
  });

  it('distribui os países entre o menor e o maior da região', () => {
    expect(mapLevel(40, 40, 90)).toBe(0);
    expect(mapLevel(65, 40, 90)).toBe(2);
    expect(mapLevel(90, 40, 90)).toBe(MAP_LEVELS - 1);
    expect(mapLevel(50, 50, 50)).toBe(MAP_LEVELS - 1);
  });
});
