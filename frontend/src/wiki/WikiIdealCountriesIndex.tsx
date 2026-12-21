import { useState, type CSSProperties } from 'react';
import { IdealCountryCard } from '../components/results/IdealCountrySection';
import { InfoSheet } from '../components/results/InfoSheet';
import { IDEAL_COUNTRIES, type IdealCountry } from '../data/idealCountries';
import { localizeIdealCountry } from '../data/idealCountryTexts';
import type { Lang } from '../i18n';
import '../styles/archetype.css';

const art = (country: IdealCountry) => `/ideal-countries/${country.id}.jpg`;

/** Página /ideal-country: os países ideais em blocos 1:1; clicar abre a descrição de cada um (o mesmo cartão dos resultados). */
export function WikiIdealCountriesIndex({ lang, title, lead }: { lang: Lang; title: string; lead: string }) {
  const [selected, setSelected] = useState<IdealCountry | null>(null);
  const countries = IDEAL_COUNTRIES.map((country) => localizeIdealCountry(country, lang));

  return (
    <main className="ed e-res e-wiki">
      <div className="e-wrap">
        <header className="e-wiki-list-head">
          <h1>{title}</h1>
          <p>{lead}</p>
        </header>

        <ul className="e-arch-grid">
          {countries.map((country) => (
            <li key={country.id} id={country.id} style={{ '--arch': country.color } as CSSProperties}>
              <button type="button" aria-haspopup="dialog" onClick={() => setSelected(country)}>
                <img src={art(country)} alt="" width={640} height={640} loading="lazy" />
                <span>{country.name}</span>
              </button>
            </li>
          ))}
        </ul>

        {selected && (
          <InfoSheet titleId="ideal-country-sheet-title" className="e-arch-modal" style={{ '--arch': selected.color } as CSSProperties} onClose={() => setSelected(null)}>
            <div className="e-arch">
              <IdealCountryCard country={selected} lang={lang} titleId="ideal-country-sheet-title" collapsible={false} />
            </div>
          </InfoSheet>
        )}
      </div>
    </main>
  );
}
