import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { IDEAL_COUNTRIES } from '../data/idealCountries';
import { describeIdealCountryInThird, IDEAL_COUNTRY_LABELS, localizeIdealCountry } from '../data/idealCountryTexts';
import type { Lang } from '../i18n';
import { WIKI_IDEAL_COUNTRIES_TEXT } from './strings';
import { WikiIdealCountriesIndex } from './WikiIdealCountriesIndex';

const LANGS = Object.keys(IDEAL_COUNTRY_LABELS) as Lang[];

describe('WikiIdealCountriesIndex', () => {
  it('um bloco por país ideal, com a arte e o nome', () => {
    const html = renderToStaticMarkup(<WikiIdealCountriesIndex lang="pt" title="País ideal" lead="x" />);
    expect(html.match(/aria-haspopup="dialog"/g)).toHaveLength(IDEAL_COUNTRIES.length);
    for (const country of IDEAL_COUNTRIES) expect(html).toContain(`/ideal-countries/${country.id}.jpg`);
  });

  it('tem texto da página e título aproximado em todos os idiomas', () => {
    for (const lang of LANGS) {
      expect(WIKI_IDEAL_COUNTRIES_TEXT[lang].lead).toContain('{n}');
      expect(IDEAL_COUNTRY_LABELS[lang].approx.length).toBeGreaterThan(3);
    }
  });
});

describe('describeIdealCountryInThird', () => {
  it('troca a segunda pessoa pelo nome do perfil em todos os idiomas', () => {
    for (const lang of LANGS) {
      const country = localizeIdealCountry(IDEAL_COUNTRIES[0], lang);
      const text = describeIdealCountryInThird(country, lang, 'Fulano');
      expect(text, lang).toContain('Fulano');
      expect(text, lang).not.toBe(country.description);
    }
  });
});
