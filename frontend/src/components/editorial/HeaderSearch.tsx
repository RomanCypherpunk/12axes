import { useEffect, useMemo, useRef, useState } from 'react';
import { LANG, langPrefix, t } from '../../i18n';
import { fetchCompareCatalog } from '../../services/quizApi';
import type { CompareItem, CompareType } from '../../types/quiz';
import { searchItems } from '../../utils/compareSearch';

const PATHS: Record<CompareType, string> = { ideology: 'ideologies', personality: 'personalities', country: 'countries', party: 'parties' };
const MAX_RESULTS = 8;

/** A página do perfil na wiki (mesmo caminho dos links das listas). */
const hrefOf = (item: CompareItem) => `${langPrefix(LANG)}/${PATHS[item.type]}/${item.id}`;

/** Busca de perfis do cabeçalho dos resultados: acha ideologias, personalidades, países e partidos de uma vez, como a busca da
 * wiki, e abre a página do perfil em outra aba (para não perder o resultado). O catálogo só é baixado no primeiro foco. */
export function HeaderSearch() {
  const [query, setQuery] = useState('');
  const [catalog, setCatalog] = useState<CompareItem[] | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const loading = useRef(false);
  const box = useRef<HTMLFormElement>(null);

  const options = useMemo(() => (catalog ? searchItems(catalog, query, MAX_RESULTS) : []), [catalog, query]);
  const showEmpty = open && Boolean(catalog) && query.trim().length > 0 && options.length === 0;
  const showList = open && options.length > 0;

  const load = () => {
    if (catalog || loading.current) return;
    loading.current = true;
    fetchCompareCatalog()
      .then(setCatalog)
      .catch(() => {
        loading.current = false;
      });
  };

  useEffect(() => {
    const close = (event: Event) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  const go = (item: CompareItem) => {
    setOpen(false);
    window.open(hrefOf(item), '_blank', 'noopener');
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && showList) {
      event.preventDefault();
      setActive((index) => (index + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const pick = options[active >= 0 ? active : 0];
      if (pick && showList) go(pick);
    } else if (event.key === 'Escape') {
      if (open) setOpen(false);
      else event.currentTarget.blur();
    }
  };

  return (
    <form ref={box} className="e-hs" role="search" autoComplete="off" onSubmit={(event) => event.preventDefault()}>
      <svg className="e-hs-icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        className="e-hs-input"
        type="text"
        inputMode="search"
        enterKeyHint="search"
        spellCheck={false}
        placeholder={t.headerSearchPlaceholder}
        aria-label={t.headerSearchPlaceholder}
        aria-autocomplete="list"
        aria-expanded={showList}
        value={query}
        onFocus={() => {
          load();
          setOpen(true);
        }}
        onChange={(event) => {
          load();
          setQuery(event.target.value);
          setActive(-1);
          setOpen(true);
        }}
        onKeyDown={onKeyDown}
      />
      {(showList || showEmpty) && (
        <ul className="e-hs-results" role="listbox">
          {options.map((item, index) => (
            <li key={`${item.type}-${item.id}`} role="option" aria-selected={index === active} className={index === active ? 'is-active' : undefined}>
              <a href={hrefOf(item)} target="_blank" rel="noopener" onClick={() => setOpen(false)}>
                <span className={`e-hs-kind e-hs-kind-${item.type}`}>{t.compareTypeLabels[item.type]}</span>
                <span className="e-hs-name">{item.name}</span>
                {item.caption && <span className="e-hs-sub">{item.caption}</span>}
              </a>
            </li>
          ))}
          {showEmpty && <li className="e-hs-none">{t.compareNoResults}</li>}
        </ul>
      )}
    </form>
  );
}
