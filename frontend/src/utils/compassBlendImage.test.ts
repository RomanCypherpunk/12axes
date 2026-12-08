import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { COMPASS_BLEND_IMAGE } from './compassBlendImage';
import { COMPASS_CELLS, compassBlendCells, compassGridPath } from './compassQuadrants';

describe('imagem do degradê da bússola', () => {
  it('tem as mesmas cores de compassBlendCells', async () => {
    const png = Buffer.from(COMPASS_BLEND_IMAGE.split(',')[1], 'base64');
    const { data, info } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const scale = info.width / COMPASS_CELLS;
    for (const { column, row, color } of compassBlendCells()) {
      const at = (Math.floor((row + 0.5) * scale) * info.width + Math.floor((column + 0.5) * scale)) * 3;
      expect(`#${data.subarray(at, at + 3).toString('hex').toUpperCase()}`).toBe(color);
    }
  });

  it('a grade tem todas as linhas de dentro, em meios pixels', () => {
    const path = compassGridPath(392);
    expect(path.match(/V/g)).toHaveLength(COMPASS_CELLS - 1);
    expect(path.match(/H/g)).toHaveLength(COMPASS_CELLS - 1);
    expect(path).toContain('M20.5 0V392');
  });
});
