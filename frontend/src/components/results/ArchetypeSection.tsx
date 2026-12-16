import type { CSSProperties, ReactNode } from 'react';
import { ARCHETYPE_LABELS, type Archetype } from '../../data/archetypes';
import { LANG } from '../../i18n';
import '../../styles/archetype.css';

export const archetypeNavLabel = () => ARCHETYPE_LABELS[LANG].nav;

const art = (archetype: Archetype) => `/archetypes/${archetype.id}.jpg`;

export function ArchetypeSection({ primary, secondary, footer, title, description }: { primary: Archetype; secondary: Archetype; footer?: ReactNode; title?: string; description?: string }) {
  const labels = ARCHETYPE_LABELS[LANG];
  const text = primary[LANG];
  const groups = [
    [labels.political, text.political],
    [labels.social, text.social],
    [labels.economic, text.economic]
  ] as const;

  return (
    <section className="e-arch" id="arquetipo" data-reveal>
      <h2>{title ?? labels.title}</h2>
      <div className="e-arch-card" style={{ '--arch': primary.color } as CSSProperties}>
        <div className="e-arch-art">
          <img src={art(primary)} alt="" width={900} height={900} loading="lazy" />
          <h3>{text.name}</h3>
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
          <p className="e-arch-traits">
            <img src={art(secondary)} alt="" width={26} height={26} loading="lazy" />
            <span>
              {labels.traits}: <strong>{secondary[LANG].name}</strong>
            </span>
          </p>
        </div>
      </div>
      {footer}
    </section>
  );
}
