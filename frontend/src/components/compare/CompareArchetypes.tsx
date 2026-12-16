import type { CSSProperties } from 'react';
import type { Archetype } from '../../data/archetypes';
import { LANG } from '../../i18n';
import '../../styles/archetype.css';

/** O arquétipo de cada um dos dois comparados, um cartão para cada. */
export function CompareArchetypes({ entries, id, title }: { entries: { owner: string; archetype: Archetype }[]; id: string; title: string }) {
  return (
    <section className="e-panel" id={id} data-reveal>
      <h2>{title}</h2>
      <ul className="e-arch-trio">
        {entries.map(({ owner, archetype }, index) => (
          <li key={index} style={{ '--arch': archetype.color } as CSSProperties}>
            <img src={`/archetypes/${archetype.id}.jpg`} alt="" width={640} height={640} loading="lazy" />
            <div>
              <span>{owner}</span>
              <h3>{archetype[LANG].name}</h3>
              <p>{archetype[LANG].description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
