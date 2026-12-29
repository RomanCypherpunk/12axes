import { useState, type CSSProperties } from 'react';
import { LANG, t } from '../../i18n';
import catalog from '../../data/spectrumCatalog.json';
import { localCatStyle } from '../../utils/ideologyColors';

type Catalog = Record<string, { count: number; examples: Record<string, string[]> }>;

// A lib do TypeScript do projeto ainda não declara o Intl.ListFormat.
const { ListFormat } = Intl as unknown as { ListFormat: new (lang: string, options: { type: 'conjunction' }) => { format: (items: string[]) => string } };

/** Os espectros em uma peça só: a faixa escolhida se abre. O texto de todas fica no HTML. */
export function SpectrumPicker() {
  const [open, setOpen] = useState('center');
  const list = new ListFormat(LANG, { type: 'conjunction' });

  return (
    <ul className="e-picker">
      {t.spectrumItems.map((item) => {
        const data = (catalog as Catalog)[item.id];
        const isOpen = open === item.id;
        return (
          <li key={item.id} className={isOpen ? 'is-on' : undefined} style={localCatStyle(item.id) as CSSProperties}>
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={`espectro-${item.id}`} onClick={() => setOpen(item.id)}>
                {item.label}
              </button>
            </h3>
            <div id={`espectro-${item.id}`}>
              <p>{item.description}</p>
              {data && <p>{t.spectrumCatalog(data.count, list.format(data.examples[LANG] ?? data.examples.en))}</p>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
