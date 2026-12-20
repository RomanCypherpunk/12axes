import { useMemo, useState, type CSSProperties } from 'react';
import { InfoSheet } from '../components/results/InfoSheet';
import { DimRow } from '../components/results/parts';
import { ValueCoin } from '../components/results/ValueCoin';
import { t } from '../i18n';
import type { WikiFilterText, WikiListText, WikiText } from './strings';
import { EMPTY_FILTER, matchesFilter, WikiFilter, type WikiFilterAxis, type WikiFilterState } from './WikiFilter';

/** Um valor político da lista: o ícone (moeda) vem do id; a categoria agrupa e filtra. */
export interface WikiValueItem {
  id: string;
  name: string;
  description: string;
  neutral: boolean;
  categoryId: string;
  categoryLabel: string;
  /** Polo do valor em cada eixo ('L', 'R' ou '-' quando o eixo não o define). */
  poles?: string;
}

export interface WikiValuesIndexProps {
  items: WikiValueItem[];
  groups: { id: string; label: string; count: number }[];
  text: WikiText;
  list: WikiListText;
  axes?: WikiFilterAxis[];
  filterText?: WikiFilterText;
}

// Mesmas moedas e caixas da seção "Valores aproximados" dos resultados, no verde escuro do site (nos resultados a cor vem da ideologia de quem fez o teste).
const COIN_COLORS = { '--cat-base': '#102E24', '--cat-pastel': '#DCE6E0' } as CSSProperties;

// Sem acento e em minúsculas, para a busca achar "Nação" digitando "nacao".
const fold = (value: string): string => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Filtro por categoria e busca por nome ou descrição (sem acento, sem caixa). */
export function filterValues(items: WikiValueItem[], group: string | null, query: string, filter: WikiFilterState = EMPTY_FILTER): WikiValueItem[] {
  const needle = fold(query.trim());
  return items.filter((item) => (!group || item.categoryId === group) && matchesFilter(item, filter) && (!needle || fold(`${item.name} ${item.description}`).includes(needle)));
}

export function WikiValuesIndex({ items, groups, text, list, axes, filterText }: WikiValuesIndexProps) {
  const [filter, setFilter] = useState<WikiFilterState>(EMPTY_FILTER);
  const [group, setGroup] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<WikiValueItem | null>(null);

  const filtered = useMemo(() => filterValues(items, group, query, filter), [items, group, query, filter]);
  const sections = groups.map((item) => ({ ...item, values: filtered.filter((value) => value.categoryId === item.id) })).filter((item) => item.values.length > 0);

  return (
    <main className="ed e-res e-wiki">
      <div className="e-wrap">
        <header className="e-wiki-list-head">
          <h1>{list.title}</h1>
          <p>{list.lead(items.length)}</p>
          <div className="e-wiki-tools">
            <div className="e-wiki-searchrow">
              <input className="e-wiki-search" type="search" placeholder={list.search} aria-label={list.search} value={query} onChange={(event) => setQuery(event.target.value)} />
              {axes && filterText && <WikiFilter axes={axes} value={filter} text={filterText} onChange={setFilter} />}
            </div>
            <div className="e-wiki-chips" role="group">
              <button type="button" aria-pressed={group === null} onClick={() => setGroup(null)}>
                {text.all}
                <small>{items.length}</small>
              </button>
              {groups.map((item) => (
                <button key={item.id} type="button" aria-pressed={group === item.id} onClick={() => setGroup(item.id)}>
                  {item.label}
                  <small>{item.count}</small>
                </button>
              ))}
            </div>
          </div>
        </header>

        <section className="e-panel e-wiki-values" style={COIN_COLORS}>
          {sections.length === 0 && <p>{list.empty}</p>}
          {sections.map((section) => (
            <div key={section.id} className="e-wiki-value-group" id={section.id}>
              <h2>{section.label}</h2>
              <ul className="e-dims e-values-grid e-values-2x4">
                {section.values.map((value) => (
                  <DimRow
                    key={value.id}
                    open={{ label: t.valueInfoAria(value.name), onOpen: () => setSelected(value) }}
                    visual={<ValueCoin valueId={value.id} name={value.name} size={56} />}
                    label={value.categoryLabel}
                    name={value.name}
                  >
                    {null}
                  </DimRow>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {selected && (
          <InfoSheet titleId="value-sheet-title" style={COIN_COLORS} onClose={() => setSelected(null)}>
            <div className="e-value-sheet">
              <ValueCoin valueId={selected.id} name={selected.name} size={120} />
              <span className="e-dim">{selected.categoryLabel}</span>
              <h3 id="value-sheet-title">{selected.name}</h3>
              {selected.neutral && <span className="e-tag e-tag-cat">{t.valuesNeutralTag}</span>}
              <p>{selected.description}</p>
            </div>
          </InfoSheet>
        )}
      </div>
    </main>
  );
}
