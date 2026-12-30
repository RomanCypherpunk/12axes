import { useMemo, useState, type CSSProperties } from 'react';
import { SafeImg } from '../components/editorial/primitives';
import { splitName } from '../utils/countryMapData';
import { personalityInitials } from '../utils/personalityImage';
import type { WikiFilterText, WikiListText, WikiText } from './strings';
import { DEFAULT_PREFS, matchesPrefs, WikiPrefs, type WikiPrefsState } from './WikiPrefs';
import { countFilters, EMPTY_FILTER, matchesFilter, WikiFilter, type WikiFilterAxis, type WikiFilterSection, type WikiFilterState } from './WikiFilter';

/** Um item da lista: na página, é o nome com o link, dentro do grupo dele. */
export interface WikiListItem {
  id: string;
  name: string;
  /** Cargo, tipo de regime, país do partido... (vai na busca também). */
  subtitle: string;
  /** A linha embaixo do nome nos países: o período, nos históricos (o `subtitle` inteiro continua valendo na busca). */
  caption?: string;
  /** O país: coluna nos partidos, linha nas personalidades; nos países, o atual (só na busca). */
  country?: string;
  countryFlag?: string;
  group: string;
  groupLabel: string;
  href: string;
  /** Foto, bandeira ou logo (já com o caminho final). Sem imagem, o item é o cartão colorido da ideologia. */
  image?: string;
  imageShape?: 'round' | 'flag' | 'logo';
  /** Categoria e id da ideologia, para a cor do cartão. */
  category?: string;
  /** Polo em cada eixo ('L', 'R' ou '-'), na ordem dos eixos do filtro. */
  poles?: string;
  /** O que o item tem em cada seção extra do filtro (religião, época). */
  tags?: Record<string, string[]>;
  /** Regiões do quiz do item (vazio = universal, aparece em todas); sem o campo, a lista não tem regiões (países). */
  regions?: string[];
}

export interface WikiCatalogIndexProps {
  items: WikiListItem[];
  groups: { id: string; label: string; count: number }[];
  /** Cor das bolinhas dos filtros (espectros, nas ideologias). */
  groupColors?: Record<string, string>;
  text: WikiText;
  list: WikiListText;
  /** Sem eixos (ou sem textos) o botão de filtro não aparece. */
  axes?: WikiFilterAxis[];
  sections?: WikiFilterSection[];
  filterText?: WikiFilterText;
}

// Sem acento e em minúsculas, para a busca achar "Lênin" digitando "lenin".
const fold = (value: string): string => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Filtro por grupo e busca por nome ou subtítulo (sem acento, sem caixa). */
export function filterItems(items: WikiListItem[], group: string | null, query: string, filter: WikiFilterState = EMPTY_FILTER, prefs: WikiPrefsState = DEFAULT_PREFS): WikiListItem[] {
  const needle = fold(query.trim());
  return items.filter((item) => (!group || item.group === group) && matchesFilter(item, filter) && matchesPrefs(item, prefs) && (!needle || fold(`${item.name} ${item.subtitle} ${item.country ?? ''}`).includes(needle)));
}

/** Os itens já filtrados, separados pelos grupos da lista (na ordem dela); grupo vazio não aparece. */
function byGroup(items: WikiListItem[], groups: WikiCatalogIndexProps['groups']) {
  if (groups.length === 0) return items.length > 0 ? [{ id: '', label: '', items }] : [];
  return groups.map((group) => ({ id: group.id, label: group.label, items: items.filter((item) => item.group === group.id) })).filter((group) => group.items.length > 0);
}

/** Lista de um catálogo no jeito de uma enciclopédia: grupos ao lado e, em cada um, os nomes em colunas. */
export function WikiCatalogIndex({ items, groups, groupColors, text, list, axes, sections, filterText }: WikiCatalogIndexProps) {
  const [filter, setFilter] = useState<WikiFilterState>(EMPTY_FILTER);
  const [prefs, setPrefs] = useState<WikiPrefsState>(DEFAULT_PREFS);
  const [group, setGroup] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => filterItems(items, group, query, filter, prefs), [items, group, query, filter, prefs]);
  const shown = useMemo(() => byGroup(filtered, groups), [filtered, groups]);
  // "Limpar filtros" zera tudo de uma vez: busca, grupo, eixos, região e religião.
  const dirty = query !== '' || group !== null || countFilters(filter) > 0 || prefs.region !== DEFAULT_PREFS.region || prefs.religion !== DEFAULT_PREFS.religion;
  const clearAll = () => {
    setQuery('');
    setGroup(null);
    setFilter(EMPTY_FILTER);
    setPrefs(DEFAULT_PREFS);
  };
  const tint = (id: string) => ({ '--group': groupColors?.[id] ?? 'var(--floresta)' }) as CSSProperties;

  return (
    <main className={groupColors ? 'ed e-res e-wiki e-wiki-index has-group-colors' : 'ed e-res e-wiki e-wiki-index'}>
      <header className="e-wiki-band">
        <div className="e-wrap">
          <div className="e-wiki-band-text">
            <h1>{list.title}</h1>
            <p>{list.lead(items.length)}</p>
          </div>
          <div className="e-wiki-searchrow">
            <input className="e-wiki-search" type="search" placeholder={list.search} aria-label={list.search} value={query} onChange={(event) => setQuery(event.target.value)} />
            {axes && filterText && <WikiFilter axes={axes} sections={sections} value={filter} text={filterText} onChange={setFilter} />}
            {filterText && <WikiPrefs value={prefs} text={filterText} showRegion={items.some((item) => item.regions !== undefined)} onChange={setPrefs} />}
          </div>
        </div>
      </header>

      <div className="e-wrap e-wiki-columns">
        <nav className="e-wiki-groups" aria-label={list.panel}>
          <button type="button" aria-pressed={group === null} onClick={() => setGroup(null)}>
            {text.all}
            <small>{items.length}</small>
          </button>
          {groups.map((item) => (
            <button key={item.id} type="button" aria-pressed={group === item.id} onClick={() => setGroup(item.id)} style={tint(item.id)}>
              <i aria-hidden="true" />
              {item.label}
              <small>{item.count}</small>
            </button>
          ))}
        </nav>

        <div className="e-wiki-list">
          {(dirty || filtered.length < items.length) && (
            <p className="e-wiki-count">
              {text.showing(filtered.length, items.length)}
              {dirty && filterText && (
                <button type="button" className="e-wiki-clear" onClick={clearAll}>
                  {filterText.clear}
                </button>
              )}
            </p>
          )}
          {shown.length === 0 && <p>{list.empty}</p>}
          {shown.map((section) => (
            <section key={section.id} style={tint(section.id)}>
              {section.label && (
                <h2>
                  {section.label} <small>{section.items.length}</small>
                </h2>
              )}
              {section.items[0].imageShape === 'flag' ? (
                // Países: a bandeira ao lado do nome e, embaixo dele, o período (históricos) ou o país (subregiões).
                <ul className="e-wiki-flags">
                  {section.items.map((item) => {
                    // Subregiões como nos resultados: o nome e, embaixo, o país ("Flórida" / "Estados Unidos").
                    const { main, sub } = splitName({ name: item.name, region: item.group === 'region' });
                    const caption = sub ?? item.caption;
                    return (
                      <li key={item.id}>
                        <a href={item.href}>
                          <SafeImg className="e-wiki-flag-img" src={item.image ?? ''} alt="" fallback="" />
                          <span>
                            <strong>{main}</strong>
                            {caption && <em>{caption}</em>}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : section.items[0].imageShape === 'logo' ? (
                // Partidos: uma linha por partido, com o logo, o nome (a sigla ao lado), o país e o período.
                <ul className="e-wiki-rows">
                  {section.items.map((item) => {
                    const [, name, acronym] = /^(.*?)\s*\(([^()]+)\)$/.exec(item.name) ?? [null, item.name, ''];
                    return (
                      <li key={item.id}>
                        <a href={item.href}>
                          <SafeImg className="e-wiki-row-logo" src={item.image ?? ''} alt="" fallback={personalityInitials(item.name)} />
                          <strong>
                            {name}
                            {acronym && <small> {acronym}</small>}
                          </strong>
                          <span className="e-wiki-row-country">
                            <SafeImg className="e-wiki-row-flag" src={item.countryFlag ?? ''} alt="" fallback="" />
                            {item.country}
                          </span>
                          <span>{item.caption}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : section.items[0].imageShape === 'round' ? (
                // Personalidades: a foto quadrada ao lado da área, do nome e do cargo.
                <ul className="e-wiki-people">
                  {section.items.map((item) => (
                    <li key={item.id}>
                      <a href={item.href}>
                        <SafeImg className="e-wiki-person-img" src={item.image ?? ''} alt="" fallback={personalityInitials(item.name)} />
                        <span>
                          <span className="e-wiki-person-area">{item.groupLabel}</span>
                          <strong>{item.name}</strong>
                          {item.subtitle && <em>{item.subtitle}</em>}
                          {item.country && (
                            <span className="e-wiki-person-country">
                              <SafeImg className="e-wiki-row-flag" src={item.countryFlag ?? ''} alt="" fallback="" />
                              {item.country}
                            </span>
                          )}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul>
                  {section.items.map((item) => (
                    <li key={item.id}>
                      <a href={item.href} title={item.subtitle || undefined}>
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
