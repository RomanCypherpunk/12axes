import type { CSSProperties, ReactNode } from 'react';
import { ARCHETYPE_LABELS, type Archetype } from '../../data/archetypes';
import { LANG, type Lang } from '../../i18n';
import '../../styles/archetype.css';

export const archetypeNavLabel = () => ARCHETYPE_LABELS[LANG].nav;

const art = (archetype: Archetype) => `/archetypes/${archetype.id}.jpg`;

/** O cartão do arquétipo: arte à esquerda, descrição e o que ele valoriza à direita. Usado nos resultados e no modal de /archetype. */
export function ArchetypeCard({ archetype, lang = LANG, description, titleId, children }: { archetype: Archetype; lang?: Lang; description?: string; titleId?: string; children?: ReactNode }) {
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
        {children}
      </div>
    </div>
  );
}

export function ArchetypeSection({ primary, secondary, footer, title, description }: { primary: Archetype; secondary: Archetype; footer?: ReactNode; title?: string; description?: string }) {
  const labels = ARCHETYPE_LABELS[LANG];

  return (
    <section className="e-arch" id="arquetipo" data-reveal>
      <h2>{title ?? labels.title}</h2>
      <ArchetypeCard archetype={primary} description={description}>
        <p className="e-arch-traits">
          <img src={art(secondary)} alt="" width={26} height={26} loading="lazy" />
          <span>
            {labels.traits}: <strong>{secondary[LANG].name}</strong>
          </span>
        </p>
      </ArchetypeCard>
      {footer}
    </section>
  );
}
