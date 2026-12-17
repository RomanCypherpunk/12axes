import { useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ARCHETYPE_LABELS, type Archetype } from '../../data/archetypes';
import { LANG, t, type Lang } from '../../i18n';
import '../../styles/archetype.css';

export const archetypeNavLabel = () => ARCHETYPE_LABELS[LANG].nav;

const art = (archetype: Archetype) => `/archetypes/${archetype.id}.jpg`;

/** O cartão do arquétipo: arte à esquerda, descrição e o que ele valoriza à direita. Usado nos resultados e no modal de /archetype.
 * Com `collapsible`, em tela estreita a descrição e as etiquetas ficam atrás de um "+". */
export function ArchetypeCard({ archetype, lang = LANG, description, titleId, collapsible, children }: { archetype: Archetype; lang?: Lang; description?: string; titleId?: string; collapsible?: boolean; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const moreId = useId();
  const labels = ARCHETYPE_LABELS[lang];
  const text = archetype[lang];
  const groups = [
    [labels.political, text.political],
    [labels.social, text.social],
    [labels.economic, text.economic]
  ] as const;

  return (
    <div className="e-arch-card" style={{ '--arch': archetype.color } as CSSProperties}>
      <div className="e-arch-art">
        <img src={art(archetype)} alt="" width={900} height={900} loading="lazy" />
        <h3 id={titleId}>{text.name}</h3>
      </div>
      <div className="e-arch-body">
        {collapsible && (
          <button type="button" className="e-arch-toggle" aria-expanded={open} aria-controls={moreId} onClick={() => setOpen(!open)}>
            {t.knowMoreAbout(text.name)}
          </button>
        )}
        <div id={moreId} className={collapsible && !open ? 'e-arch-more is-closed' : 'e-arch-more'}>
          <p className="e-arch-desc">{description ?? text.description}</p>
          <p className="e-arch-eyebrow">{labels.values}</p>
          {groups.map(([label, tags]) => (
            <div key={label}>
              <h4>{label}</h4>
              <ul>
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
          </div>
        ))}
        </div>
        {children}
      </div>
    </div>
  );
}

/** O cartão do arquétipo principal; o "Com traços de" vira o cartão para o segundo (e volta). */
export function ArchetypeSection({ primary, secondary, footer, title, description, secondaryDescription }: { primary: Archetype; secondary: Archetype; footer?: ReactNode; title?: string; description?: string; secondaryDescription?: string }) {
  const labels = ARCHETYPE_LABELS[LANG];
  const [swapped, setSwapped] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const flipping = useRef(false);
  const shown = swapped ? secondary : primary;
  const other = swapped ? primary : secondary;

  // Meia volta, troca o conteúdo com o cartão de perfil e completa a volta. Sem animação disponível, só troca.
  const flip = async () => {
    if (flipping.current) return;
    const node = stage.current;
    if (!node?.animate || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setSwapped((value) => !value);
      return;
    }
    flipping.current = true;
    const next = new Image();
    next.src = art(other);
    const out = node.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(90deg)' }], { duration: 220, easing: 'ease-in', fill: 'forwards' });
    await Promise.all([out.finished, next.decode?.().catch(() => undefined)]);
    setSwapped((value) => !value);
    node.animate([{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0)' }], { duration: 260, easing: 'ease-out' });
    out.cancel();
    flipping.current = false;
  };

  return (
    <section className="e-arch" id="arquetipo" data-reveal>
      <h2>{title ?? labels.title}</h2>
      <div className="e-arch-flip">
        <div ref={stage}>
          <ArchetypeCard archetype={shown} description={swapped ? secondaryDescription : description} collapsible>
            <button type="button" className="e-arch-traits" onClick={flip}>
              <img src={art(other)} alt="" width={26} height={26} loading="lazy" />
              <span>
                {swapped ? labels.back : labels.traits}: <strong>{other[LANG].name}</strong>
              </span>
              <span className="e-arch-swap" aria-hidden="true">⇄</span>
            </button>
          </ArchetypeCard>
        </div>
      </div>
      {footer}
    </section>
  );
}
