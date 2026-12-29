import { useCallback, useLayoutEffect, useRef } from 'react';
import { ARCHETYPES } from '../../data/archetypes';
import { LANG, langPrefix, t } from '../../i18n';
import { assetUrl, retryLocalAsset } from '../../utils/assetUrl';

// Carrossel dos arquétipos (arte 4:5, nome fora dela): as setas passam uma tela; no toque, arrasta.
export function ArchetypeStrip() {
  const page = `${langPrefix(LANG)}/archetype`;
  const track = useRef<HTMLUListElement>(null);
  const timer = useRef(0);

  // Rolagem sem fim: a lista vai três vezes e a posição fica sempre na cópia do meio. Quando sai dela,
  // salta uma lista inteira: o que aparece é igual, então o salto não se vê.
  const recenter = useCallback(() => {
    const el = track.current;
    const first = el?.children[0] as HTMLElement | undefined;
    const middle = el?.children[ARCHETYPES.length] as HTMLElement | undefined;
    if (!el || !first || !middle) {
      return;
    }
    const size = middle.offsetLeft - first.offsetLeft;
    if (el.scrollLeft < size - 1) {
      el.scrollTo({ left: el.scrollLeft + size, behavior: 'instant' });
    } else if (el.scrollLeft >= 2 * size - 1) {
      el.scrollTo({ left: el.scrollLeft - size, behavior: 'instant' });
    }
  }, []);

  useLayoutEffect(() => {
    recenter();
    window.addEventListener('resize', recenter);
    return () => {
      window.removeEventListener('resize', recenter);
      window.clearTimeout(timer.current);
    };
  }, [recenter]);

  // Só salta com a rolagem parada, para não interromper o arraste nem a animação.
  const onScroll = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(recenter, 120);
  };

  const move = (direction: 1 | -1) => {
    recenter();
    const el = track.current;
    el?.scrollBy({ left: direction * el.clientWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  const arrow = (direction: 1 | -1) => (
    <button
      className={direction < 0 ? 'e-arch-arrow is-prev' : 'e-arch-arrow is-next'}
      type="button"
      aria-label={direction < 0 ? t.homeArchetypesPrev : t.homeArchetypesNext}
      onClick={() => move(direction)}
    >
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={direction < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
      </svg>
    </button>
  );

  return (
    <section className="e-sec e-arch-strip" id="arquetipos">
      <div className="e-wrap">
        <div className="e-arch-strip-head">
          <h2>{t.homeArchetypesTitle(ARCHETYPES.length)}</h2>
          <a href={page}>{t.homeArchetypesAll}</a>
        </div>
        <div className="e-arch-carousel">
          {arrow(-1)}
          <ul ref={track} onScroll={onScroll}>
            {[0, 1, 2].flatMap((copy) =>
              ARCHETYPES.map((archetype) => {
                const text = archetype[LANG];
                // Só a cópia do meio existe para o teclado e o leitor de tela.
                const clone = copy !== 1;
                return (
                  <li key={`${copy}-${archetype.id}`} aria-hidden={clone || undefined}>
                    <a href={`${page}#${archetype.id}`} tabIndex={clone ? -1 : undefined}>
                      <img src={assetUrl(`/archetypes/${archetype.id}.jpg`)} onError={retryLocalAsset} alt="" width={640} height={640} loading="lazy" decoding="async" />
                      <h3>{text.name}</h3>
                      <p>{[text.political[0], text.social[0], text.economic[0]].join(' · ')}</p>
                    </a>
                  </li>
                );
              }),
            )}
          </ul>
          {arrow(1)}
        </div>
      </div>
    </section>
  );
}
