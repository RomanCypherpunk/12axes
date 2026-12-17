import type { CSSProperties } from 'react';
import { useTintedNav } from '../../hooks/useTintedNav';
import { t } from '../../i18n';
import type { QuizResult } from '../../types/quiz';
import { resolveIdeologyColor } from '../../utils/ideologyColors';
import { PhraseSection } from './PhraseSection';
import { nearestCountry } from '../../utils/nearestCountry';

/**
 * Cabeçalho dos resultados: uma faixa de fora a fora na cor do espectro, com a ideologia à esquerda e, à direita, a
 * compatibilidade e a personalidade, o país e o partido mais próximos. O menu "Nesta página" começa abaixo dela.
 */
export function ResultsHero({ result }: { result: QuizResult }) {
  const top = result.topMatch;
  const color = resolveIdeologyColor(top.category, top.ideologyId);
  const country = nearestCountry(result);
  const party = result.topPartyMatches?.[0] ?? result.topPartyMatch;
  const nearest = [
    [t.heroNearestPerson, result.topPersonalityMatch?.name],
    [t.heroNearestCountry, country?.name],
    [t.heroNearestParty, party?.name]
  ].filter(([, name]) => name);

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
          <dl>
            {nearest.map(([label, name]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{name}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </header>
  );
}
