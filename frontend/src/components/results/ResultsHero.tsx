import { useEffect, useRef, type CSSProperties } from 'react';
import { t } from '../../i18n';
import type { QuizResult } from '../../types/quiz';
import { resolveIdeologyColor } from '../../utils/ideologyColors';
import { PhraseSection } from './PhraseSection';

/**
 * Cabeçalho dos resultados: uma faixa de fora a fora na cor do espectro, com a ideologia à esquerda e, à direita, a
 * compatibilidade e a personalidade, o país e o partido mais próximos. O menu "Nesta página" começa abaixo dela.
 */
export function ResultsHero({ result }: { result: QuizResult }) {
  const top = result.topMatch;
  const color = resolveIdeologyColor(top.category, top.ideologyId);
  // O mesmo país da aba "Atuais" da seção de países: sem regimes do passado nem subregiões.
  const country = result.countryGroups?.find((group) => group.group === 'current')?.top ?? result.topCountryMatch;
  const party = result.topPartyMatches?.[0] ?? result.topPartyMatch;
  const nearest = [
    [t.heroNearestPerson, result.topPersonalityMatch?.name],
    [t.heroNearestCountry, country?.name],
    [t.heroNearestParty, party?.name]
  ].filter(([, name]) => name);

  // A barra do topo (fora deste componente) veste a cor da faixa enquanto a faixa está atrás dela; ao rolar, volta ao normal.
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>('.e-nav');
    if (!nav) return undefined;
    nav.style.setProperty('--hero', color.base);
    const update = () => nav.classList.toggle('is-tinted', (hero.current?.getBoundingClientRect().bottom ?? 0) > nav.offsetHeight);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      nav.classList.remove('is-tinted');
      nav.style.removeProperty('--hero');
    };
  }, [color.base]);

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
