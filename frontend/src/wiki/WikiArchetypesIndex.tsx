import { useState, type CSSProperties } from 'react';
import { ArchetypeCard } from '../components/results/ArchetypeSection';
import { InfoSheet } from '../components/results/InfoSheet';
import { ARCHETYPES, type Archetype } from '../data/archetypes';
import type { Lang } from '../i18n';
import '../styles/archetype.css';

const art = (archetype: Archetype) => `/archetypes/${archetype.id}.jpg`;

/** Página /archetype: os arquétipos em blocos 1:1; clicar abre a descrição e o que cada um valoriza. */
export function WikiArchetypesIndex({ lang, title, lead }: { lang: Lang; title: string; lead: string }) {
  const [selected, setSelected] = useState<Archetype | null>(null);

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

        {selected && (
          <InfoSheet titleId="archetype-sheet-title" className="e-arch-modal" style={{ '--arch': selected.color } as CSSProperties} onClose={() => setSelected(null)}>
            <div className="e-arch">
              <ArchetypeCard archetype={selected} lang={lang} titleId="archetype-sheet-title" />
            </div>
          </InfoSheet>
        )}
      </div>
    </main>
  );
}
