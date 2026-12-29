import { describe, expect, it } from 'vitest';
import { normalizeEra, yearText } from './year-text.mjs';

describe('yearText', () => {
  it('traduz as marcas de era e mantém o português', () => {
    expect(yearText('63 a.C.–14 d.C.', 'en')).toBe('63 BC–14 AD');
    expect(yearText('384–322 a.C.', 'zh')).toBe('公元前384–322');
    expect(yearText('384–322 a.C.', 'pt')).toBe('384–322 a.C.');
  });

  it('o resultado volta a ser legível como a.C./d.C.', () => {
    for (const lang of ['en', 'es', 'de', 'it', 'ru', 'fr', 'zh', 'hi', 'ja']) {
      expect(normalizeEra(yearText('63 a.C.–14 d.C.', lang))).toMatch(/a\.C\..*d\.C\./);
    }
  });
});
