import { useState, type CSSProperties } from 'react';
import { InfoSheet } from '../components/results/InfoSheet';
import { ARCHETYPE_LABELS, ARCHETYPES, type Archetype } from '../data/archetypes';
import type { Lang } from '../i18n';
import '../styles/archetype.css';

const art = (archetype: Archetype) => `/archetypes/${archetype.id}.jpg`;

/** Página /archetype: os arquétipos em blocos 1:1; clicar abre a descrição e o que cada um valoriza. */
export function WikiArchetypesIndex({ lang, title, lead }: { lang: Lang; title: string; lead: string }) {
  const [selected, setSelected] = useState<Archetype | null>(null);
  const labels = ARCHETYPE_LABELS[lang];
  const text = selected?.[lang];

  return (
    <main className="ed e-res e-wiki">
      <div className="e-wrap">
        <header className="e-wiki-list-head">
          <h1>{title}</h1>
          <p>{lead}</p>
        </header>

        <ul className="e-arch-grid">
          {ARCHETYPES.map((archetype) => (
            <li key={archetype.id} id={archetype.id} style={{ '--arch': archetype.color } as CSSProperties}>
              <button type="button" aria-haspopup="dialog" onClick={() => setSelected(archetype)}>
                <img src={art(archetype)} alt="" width={640} height={640} loading="lazy" />
                <span>{archetype[lang].name}</span>
              </button>
            </li>
          ))}
        </ul>

        {selected && text && (
          <InfoSheet titleId="archetype-sheet-title" style={{ '--arch': selected.color } as CSSProperties} onClose={() => setSelected(null)}>
            <div className="e-arch-sheet">
              <img src={art(selected)} alt="" width={640} height={640} />
              <h3 id="archetype-sheet-title">{text.name}</h3>
              <p>{text.description}</p>
              {([[labels.political, text.political], [labels.social, text.social], [labels.economic, text.economic]] as const).map(([label, tags]) => (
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
          </InfoSheet>
        )}
      </div>
    </main>
  );
}
