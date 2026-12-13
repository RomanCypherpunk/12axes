import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { HOME_AXES } from '../../data/homeAxes';
import { LANG, langPrefix, t } from '../../i18n';
import { fetchCompare, fetchCompareCatalog } from '../../services/quizApi';
import type { CompareItem, CompareProfile, CompareProfiles, QuizResult } from '../../types/quiz';
import {
  cleanName,
  MAX_NAME_LENGTH,
  MAX_PEOPLE,
  parsePeopleCompareUrl,
  parseResultLink,
  peopleCompareUrl,
  personInitials,
  type PersonResult
} from '../../utils/peopleCompare';
import { ArrowIcon, Logo, SiteFooter } from '../editorial/primitives';
import { CompareSearchField, ProfileFace, searchItems } from '../results/CompareSection';
import { SharePhoneStage } from '../results/SharePhoneStage';
import { profileColor } from './CompareAxes';
import { CompareNav, CompareResults } from './ComparePage';
import { buildDetail, pairProfiles, usePairResults, usePairShare, type Names } from './PairDetail';
import { colorOf, PROFILE_COLORS } from './profileColors';

const FALLBACK_NAMES: string[] = [t.peopleYou, t.peopleOther];
const fallbackName = (index: number): string => FALLBACK_NAMES[index] ?? `${t.peopleOther} ${index + 1}`;
const LINK = typeof window === 'undefined' ? null : parsePeopleCompareUrl(window.location.search, FALLBACK_NAMES);

// Cada pessoa vira um "perfil" da comparação: o vetor é o dela e o rosto são as iniciais do nome, na cor da sua
// ideologia mais próxima. Ideologia, país e partido mais próximos vêm do mesmo endpoint dos resultados.
function toProfile(id: string, name: string, person: PersonResult, result: QuizResult, catalogItem?: CompareItem): CompareProfile {
  return {
    // Perfil do catálogo: mantém o tipo, o id e a imagem (retrato, bandeira, logo); a cor segue a ideologia mais próxima, como nas pessoas.
    item: catalogItem
      ? { ...catalogItem, name, caption: result.topMatch.name, category: result.topMatch.category }
      : { type: 'ideology', id, name, caption: result.topMatch.name, category: result.topMatch.category, historical: false, initials: personInitials(name) },
    vector: Object.fromEntries(HOME_AXES.map((axis, index) => [axis.id, person.values[index]])),
    nearest: {
      ideology: result.topMatch,
      country: result.topCountryMatch ?? null,
      party: result.topPartyMatch ?? null
    }
  };
}

/** "Adicionar pessoa": nome e link do resultado de mais uma pessoa (até MAX_PEOPLE no total). */
type OnAdd = (name: string, person: PersonResult, item?: CompareItem) => void;

function AddPersonForm({ onAdd }: { onAdd: OnAdd }) {
  const [name, setName] = useState('');
  const [link, setLink] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const parsed = parseResultLink(link);
    if (!parsed.ok) {
      const { problem } = parsed;
      setError(problem.kind === 'empty' ? t.peopleUrlPlaceholder : problem.kind === 'missing' ? t.peopleLinkMissing(problem.keys.join(', ')) : t.peopleLinkInvalid(problem.keys.join(', ')));
      return;
    }
    if (!name.trim()) {
      setError(t.peopleNameRequired);
      return;
    }
    setError(null);
    onAdd(cleanName(name, t.peopleOther), { values: parsed.values, religion: parsed.religion });
    setName('');
    setLink('');
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="e-cmpp-add-row">
        <input
          type="text"
          aria-label={t.peopleNameLabel}
          placeholder={t.peopleNamePlaceholder}
          maxLength={MAX_NAME_LENGTH}
          autoComplete="off"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <input
          type="text"
          aria-label={t.peopleUrlLabel}
          placeholder={t.peopleUrlPlaceholder}
          autoComplete="off"
          value={link}
          onChange={(event) => setLink(event.target.value)}
        />
        <button className="e-btn e-btn-primary e-btn-sm" type="submit">
          {t.peopleAdd}
        </button>
      </div>
      {error && (
        <p className="inline-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

/**
 * "Adicionar perfil do catálogo": busca uma personalidade, ideologia, partido ou país e o põe na comparação como mais
 * uma entrada (o vetor do perfil vira os valores dela, e o nome é o do perfil).
 */
function AddCatalogForm({ viewer, onAdd }: { viewer: number[]; onAdd: OnAdd }) {
  const [catalog, setCatalog] = useState<CompareItem[] | null>(null);
  const [query, setQuery] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const requested = useRef(false);

  const loadCatalog = () => {
    if (requested.current) return;
    requested.current = true;
    fetchCompareCatalog()
      .then(setCatalog)
      .catch(() => {
        requested.current = false;
        setError(true);
      });
  };

  const choose = (item: CompareItem) => {
    setBusy(true);
    setError(false);
    fetchCompare(item.type, item.id, viewer)
      .then((detail) => {
        const values = HOME_AXES.map((axis) => detail.vector[axis.id]);
        if (values.some((value) => typeof value !== 'number')) throw new Error('vector');
        onAdd(cleanName(item.name, t.peopleOther), { values, religion: null }, item);
        setQuery('');
      })
      .catch(() => setError(true))
      .finally(() => setBusy(false));
  };

  const options = catalog && query.trim() ? searchItems(catalog, query) : [];
  return (
    <div aria-busy={busy}>
      <CompareSearchField
        listId="cmpp-catalog-options"
        query={query}
        options={busy ? [] : options}
        showEmpty={Boolean(catalog) && query.trim().length > 0 && options.length === 0}
        onFocus={loadCatalog}
        onQueryChange={(value) => {
          loadCatalog();
          setQuery(value);
        }}
        onChoose={choose}
      />
      {error && (
        <p className="inline-error" role="alert">
          {t.peopleCatalogError}
        </p>
      )}
    </div>
  );
}

/** Mais uma pessoa pelo link do resultado, ou um perfil do catálogo (até MAX_PEOPLE no total). */
function AddPerson({ onAdd, viewer }: { onAdd: OnAdd; viewer: number[] }) {
  const [mode, setMode] = useState<'person' | 'catalog'>('person');
  return (
    <div className="e-cmpp-add">
      <h3>{t.peopleAddTitle}</h3>
      <div className="e-cmpp-add-tabs" role="group" aria-label={t.peopleAddTitle}>
        <button type="button" aria-pressed={mode === 'person'} onClick={() => setMode('person')}>
          {t.peopleAddTabPerson}
        </button>
        <button type="button" aria-pressed={mode === 'catalog'} onClick={() => setMode('catalog')}>
          {t.peopleAddTabCatalog}
        </button>
      </div>
      {mode === 'person' ? <AddPersonForm onAdd={onAdd} /> : <AddCatalogForm viewer={viewer} onAdd={onAdd} />}
    </div>
  );
}

function PencilIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="m5 16l-1 4l4-1L19.586 7.414a2 2 0 0 0 0-2.828l-.172-.172a2 2 0 0 0-2.828 0zM15 6l3 3m-5 11h8"
      />
    </svg>
  );
}

/**
 * /compare/people: duas pessoas, cada uma pelo link do seu resultado, lado a lado nos 12 eixos.
 * Os vetores vão na própria URL; os vizinhos de cada um vêm de /api/results/by-axes, o mesmo dos resultados.
 */
export function ComparePeoplePage() {
  const axes = useMemo(() => HOME_AXES.map((axis) => ({ ...axis, ...(t.homeAxes[axis.id] ?? {}) })), []);
  const [names, setNames] = useState<Names>(LINK?.names ?? FALLBACK_NAMES);
  const [people, setPeople] = useState<PersonResult[] | null>(LINK?.people ?? null);
  // Por entrada, "tipo:id" quando é um perfil do catálogo (senão null, uma pessoa); `items` guarda o perfil (imagem, nome) pelo mesmo "tipo:id".
  const [refs, setRefs] = useState<(string | null)[]>(LINK?.refs ?? []);
  const [items, setItems] = useState<Record<string, CompareItem>>({});
  const [editing, setEditing] = useState<number | null>(null);
  const [draft, setDraft] = useState('');
  const nameInput = useRef<HTMLInputElement>(null);
  const { loaded, failed } = usePairResults(people);
  const status = loaded ? 'ready' : failed || !LINK ? 'error' : 'loading';
  useScrollReveal(true, [loaded]);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.peoplePageDocTitle;
  }, []);

  // Link com perfis do catálogo: busca o catálogo uma vez para pôr de volta o retrato, a bandeira ou o logo.
  useEffect(() => {
    if (!LINK?.refs?.some(Boolean)) return;
    fetchCompareCatalog()
      .then((catalog) => setItems((current) => ({ ...Object.fromEntries(catalog.filter((item) => LINK.refs?.includes(`${item.type}:${item.id}`)).map((item) => [`${item.type}:${item.id}`, item])), ...current })))
      .catch(() => undefined);
  }, []);

  /** O perfil do catálogo da entrada i; sem o catálogo carregado ainda, só o tipo e o id (a face vira bolinha). */
  const catalogItemAt = (index: number): CompareItem | undefined => {
    const ref = refs[index];
    if (!ref) return undefined;
    const colon = ref.indexOf(':');
    return items[ref] ?? { type: ref.slice(0, colon) as CompareItem['type'], id: ref.slice(colon + 1), name: names[index], caption: '', category: '', historical: false };
  };

  useEffect(() => {
    if (editing !== null) nameInput.current?.select();
  }, [editing]);

  // O nome é só rótulo: trocar não busca nada de novo, os perfis são remontados com o nome novo.
  const profiles = useMemo<CompareProfiles | null>(() => {
    if (!people || !loaded) return null;
    return pairProfiles(
      people.map((person, index) => toProfile(String.fromCharCode(97 + index), names[index], person, loaded.results[index], catalogItemAt(index))),
      people,
      loaded.common
    );
  }, [loaded, names, people, refs, items]);

  const { actions: shareActions, stage } = usePairShare(loaded, profiles, names, people, axes);

  const startEdit = (index: number) => {
    setDraft(names[index]);
    setEditing(index);
  };
  // Nome vazio volta ao padrão ("Você" / "Outra pessoa"). O link da barra de endereço acompanha o nome.
  const commitEdit = (event?: FormEvent) => {
    event?.preventDefault();
    if (editing === null || !people) return;
    const next: Names = [...names];
    next[editing] = cleanName(draft, fallbackName(editing));
    setNames(next);
    setEditing(null);
    window.history.replaceState(null, '', peopleCompareUrl({ names: next, people, refs }));
  };

  // Mais uma pessoa entra no fim (ou sai, da terceira em diante); o link da barra de endereço acompanha.
  const addPerson = (name: string, person: PersonResult, item?: CompareItem) => {
    if (!people || people.length >= MAX_PEOPLE) return;
    const nextNames = [...names, name];
    const nextPeople = [...people, person];
    const nextRefs = [...people.map((_, index) => refs[index] ?? null), item ? `${item.type}:${item.id}` : null];
    if (item) setItems((current) => ({ ...current, [`${item.type}:${item.id}`]: item }));
    setNames(nextNames);
    setPeople(nextPeople);
    setRefs(nextRefs);
    window.history.replaceState(null, '', peopleCompareUrl({ names: nextNames, people: nextPeople, refs: nextRefs }));
  };
  const removePerson = (index: number) => {
    if (!people || people.length <= 2) return;
    const nextNames = names.filter((_, i) => i !== index);
    const nextPeople = people.filter((_, i) => i !== index);
    const nextRefs = people.map((_, i) => refs[i] ?? null).filter((_, i) => i !== index);
    setEditing(null);
    setNames(nextNames);
    setPeople(nextPeople);
    setRefs(nextRefs);
    window.history.replaceState(null, '', peopleCompareUrl({ names: nextNames, people: nextPeople, refs: nextRefs }));
  };

  const home = langPrefix(LANG) || '/';
  // A comparação lado a lado de países, personalidades, partidos e valores é da dupla; com três ou mais pessoas
  // valem as seções do catálogo, como em /compare.
  const isPair = people?.length === 2;
  const detail = loaded && profiles && people && isPair ? buildDetail(loaded, profiles, names, people) : null;

  return (
    <div className="app-shell" data-screen="compare">
      <a className="skip-link" href="#conteudo-principal">
        {t.skipToContent}
      </a>
      <header className="ed e-nav e-cmpp-nav">
        <div className="e-wrap">
          <Logo href={home} />
          <a className="e-btn e-btn-primary e-btn-sm" href={home}>
            {t.navTakeTest} <ArrowIcon />
          </a>
        </div>
      </header>

      <main className="ed e-res e-cmpp" id="conteudo-principal" tabIndex={-1}>
        <div className="e-wrap e-res-grid">
          <div className="e-res-main">
            <header className="e-res-head">
              <h1>{isPair ? t.peoplePageTitle : t.peoplePageTitleMany}</h1>
              {profiles && shareActions('e-actions e-ppl-share')}
            </header>

            {!LINK && (
              <p className="inline-error" role="alert">
                {t.peoplePageBadLink}
              </p>
            )}
            {LINK && status === 'error' && (
              <p className="inline-error" role="alert">
                {t.peoplePageLoadError}
              </p>
            )}

            {LINK && (
              <section className="e-panel" id="cmp-perfis">
                <h2>{t.peoplePagePeopleTitle}</h2>
                <ul className="e-cp-cards">
                  {names.map((name, index) => {
                    const profile = profiles?.profiles[index];
                    const slot = index;
                    return (
                      <li className="e-cp-card" key={index} style={profileColor(profile ? colorOf(profile, index) : PROFILE_COLORS[index])}>
                        <span className="e-cmpp-ring e-cp-face">
                          {profile ? <ProfileFace item={profile.item} className="e-avatar" /> : <span className="e-avatar e-cmp-dot" aria-hidden="true" />}
                        </span>
                        <div className="e-cp-text">
                          <span className="e-cp-type">{refs[index] ? t.compareTypeLabels[catalogItemAt(index)!.type] : t.peopleAddTabPerson}</span>
                          {editing === slot ? (
                            <form className="e-ppl-rename" onSubmit={commitEdit}>
                              <input
                                ref={nameInput}
                                className="e-ppl-rename-input"
                                aria-label={t.peopleNameInputLabel}
                                value={draft}
                                maxLength={MAX_NAME_LENGTH}
                                autoComplete="off"
                                autoFocus
                                onChange={(event) => setDraft(event.target.value)}
                                onBlur={() => commitEdit()}
                                onKeyDown={(event) => {
                                  if (event.key === 'Escape') setEditing(null);
                                }}
                              />
                            </form>
                          ) : (
                            <span className="e-ppl-nameline">
                              <strong>{name}</strong>
                              <button className="e-ppl-edit" type="button" aria-label={t.peopleRename(name)} title={t.peopleRename(name)} onClick={() => startEdit(slot)}>
                                <PencilIcon />
                              </button>
                            </span>
                          )}
                        </div>
                        {names.length > 2 && index >= 1 && (
                          <button className="e-cmpp-remove" type="button" aria-label={t.peopleRemove(name)} title={t.peopleRemove(name)} onClick={() => removePerson(index)}>
                            ×
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
                {people && people.length < MAX_PEOPLE && <AddPerson onAdd={addPerson} viewer={people[0].values} />}
                {status === 'loading' && (
                  <p className="e-cmp-empty" role="status">
                    {t.peoplePageLoading}
                  </p>
                )}
              </section>
            )}

            {profiles && (
              <div className="e-cmpp-results">
                <CompareResults profiles={profiles} axes={axes} nearby={detail?.nearby} pairsTitle={t.peoplePairsTitle} people />
              </div>
            )}

            {profiles && stage && <SharePhoneStage id="cmp-cartao" title={t.sharePreviewCompareTitle} {...stage} />}

            {profiles && shareActions('e-actions')}
          </div>

          <aside className="e-side" aria-label={t.navOnThisPage}>
            <CompareNav data={profiles} middle={detail?.nav} />
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
