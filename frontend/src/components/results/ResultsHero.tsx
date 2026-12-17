import type { CSSProperties } from 'react';
import { useTintedNav } from '../../hooks/useTintedNav';
import { t } from '../../i18n';
import type { QuizResult } from '../../types/quiz';
import { resolveIdeologyColor } from '../../utils/ideologyColors';
import { PhraseSection } from './PhraseSection';
import { nearestCountry } from '../../utils/nearestCountry';
import { resolveCountryFlagSrc } from '../../utils/countryFlags';
import { personalityInitials, resolvePersonalityImageSrc } from '../../utils/personalityImage';
import { SafeImg } from '../editorial/primitives';

/**
 * Cabeçalho dos resultados: uma faixa de fora a fora na cor do espectro, com a ideologia à esquerda e, à direita, a
 * compatibilidade, a personalidade e o país mais próximos. O menu "Nesta página" começa abaixo dela.
 */
export function ResultsHero({ result }: { result: QuizResult }) {
  const top = result.topMatch;
  const color = resolveIdeologyColor(top.category, top.ideologyId);
  const country = nearestCountry(result);
  const person = result.topPersonalityMatch;

  const hero = useTintedNav('.e-nav', color.base);

  return (
    <header ref={hero} className="e-rhero" style={{ '--hero': color.base } as CSSProperties}>
      <div className="e-wrap">
        <div className="e-rhero-main">
          <p className="e-rhero-eyebrow">
            {t.heroYourResult} <span className="e-rhero-tag">{top.category}</span>
          </p>
          <h1>{top.name}</h1>
          <PhraseSection match={top} />
        </div>
        <div className="e-rhero-side">
          <p className="e-rhero-score">
            <strong>{Math.round(top.compatibility)}%</strong>
            <span>{t.heroMatch(top.name)}</span>
          </p>
          {/* Cada um leva à seção dele, mais abaixo na página. */}
          <ul>
            {person && (
              <li>
                <a href="#personalidades">
                  <SafeImg className="e-rhero-face" src={resolvePersonalityImageSrc(person.imagePath)} alt="" fallback={personalityInitials(person.name)} />
                  <span>
                    <em>{t.heroNearestPerson}</em>
                    <strong>{person.name}</strong>
                  </span>
                </a>
              </li>
            )}
            {country && (
              <li>
                <a href="#paises">
                  <SafeImg className="e-rhero-flag" src={resolveCountryFlagSrc(country.flagPath)} alt="" fallback="" />
                  <span>
                    <em>{t.heroNearestCountry}</em>
                    <strong>{country.name}</strong>
                  </span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </header>
  );
}
