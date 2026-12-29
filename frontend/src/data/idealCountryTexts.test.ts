import { describe, expect, it } from 'vitest';
import { IDEAL_COUNTRIES } from './idealCountries';
import { IDEAL_COUNTRY_LABELS, translatedIdealCountry } from './idealCountryTexts';
import type { Lang } from '../i18n';

const OTHERS: Lang[] = ['en', 'es', 'de', 'it', 'ru', 'fr', 'zh', 'hi', 'ja'];

describe('textos dos países ideais', () => {
  it('cada idioma traduz os 19 países, com nome e descrição próprios', () => {
    for (const lang of OTHERS) {
      const names = new Set<string>();
      IDEAL_COUNTRIES.forEach((country, index) => {
        const text = translatedIdealCountry(lang, index);
        expect(text, `${lang} #${index}`).toBeDefined();
        expect(text!.name.length).toBeGreaterThan(3);
        expect(text!.description.length).toBeGreaterThan(lang === 'zh' || lang === 'ja' ? 30 : 60);
        expect(text!.name).not.toBe(country.name);
        names.add(text!.name);
      });
      expect(names.size, lang).toBe(IDEAL_COUNTRIES.length);
    }
  });

  it('o português vem dos dados e todo idioma tem título e menu', () => {
    expect(translatedIdealCountry('pt', 0)).toBeUndefined();
    for (const label of Object.values(IDEAL_COUNTRY_LABELS)) expect(label.title && label.nav).toBeTruthy();
    expect(Object.keys(IDEAL_COUNTRY_LABELS)).toHaveLength(10);
  });
});
