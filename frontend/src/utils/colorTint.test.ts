import { describe, expect, it } from 'vitest';
import { hueAndSaturation, tintFilter, tintMatrix } from './colorTint';

describe('tintFilter', () => {
  it('reads hue and saturation', () => {
    expect(hueAndSaturation('#FF0000')).toEqual({ hue: 0, saturation: 1 });
    expect(Math.round(hueAndSaturation('#00FF00').hue)).toBe(120);
    expect(hueAndSaturation('#2B2B2B').saturation).toBe(0);
  });

  it('rotates the hue from the image to the target', () => {
    expect(tintFilter(0, '#00FF00')).toBe('hue-rotate(120deg)');
    expect(tintFilter(240, '#FF0000')).toBe('hue-rotate(120deg)');
  });

  it('drops the colour for near-grey targets', () => {
    expect(tintFilter(236, '#4B5058')).toBe('grayscale(0.9)');
    expect(tintFilter(236, '#2B2B2B')).toBe('grayscale(0.9)');
  });
});

describe('tintMatrix', () => {
  it('is the identity when the hue does not move', () => {
    const m = tintMatrix(120, '#00FF00');
    [1, 0, 0, 0, 1, 0, 0, 0, 1].forEach((value, i) => expect(m[i]).toBeCloseTo(value, 5));
  });

  it('keeps white white (each row sums to 1)', () => {
    for (const target of ['#830214', '#4B5058']) {
      const m = tintMatrix(236, target);
      [0, 3, 6].forEach((row) => expect(m[row] + m[row + 1] + m[row + 2]).toBeCloseTo(1, 2));
    }
  });
});
