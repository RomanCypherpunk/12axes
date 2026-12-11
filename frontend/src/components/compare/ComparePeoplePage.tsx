import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { HOME_AXES } from '../../data/homeAxes';
import { LANG, langPrefix, t } from '../../i18n';
import type { CompareProfile, CompareProfiles, QuizResult } from '../../types/quiz';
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
import { ProfileFace } from '../results/CompareSection';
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
function toProfile(id: string, name: string, person: PersonResult, result: QuizResult): CompareProfile {
  return {
    item: {
      type: 'ideology',
      id,
      name,
      caption: result.topMatch.name,
      category: result.topMatch.category,
      historical: false,
      initials: personInitials(name)
    },
    vector: Object.fromEntries(HOME_AXES.map((axis, index) => [axis.id, person.values[index]])),
    nearest: {
      ideology: result.topMatch,
      country: result.topCountryMatch ?? null,
      party: result.topPartyMatch ?? null
    }
  };
}

/** "Adicionar pessoa": nome e link do resultado de mais uma pessoa (até MAX_PEOPLE no total). */
function AddPerson({ onAdd }: { onAdd: (name: string, person: PersonResult) => void }) {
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
    <form className="e-cmpp-add" onSubmit={submit} noValidate>
      <h3>{t.peopleAddTitle}</h3>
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

  useEffect(() => {
    if (editing !== null) nameInput.current?.select();
  }, [editing]);

  // O nome é só rótulo: trocar não busca nada de novo, os perfis são remontados com o nome novo.
  const profiles = useMemo<CompareProfiles | null>(() => {
    if (!people || !loaded) return null;
    return pairProfiles(
      people.map((person, index) => toProfile(String.fromCharCode(97 + index), names[index], person, loaded.results[index])),
      people,
      loaded.common
    );
  }, [loaded, names, people]);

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
    window.history.replaceState(null, '', peopleCompareUrl({ names: next, people }));
  };

  // Mais uma pessoa entra no fim (ou sai, da terceira em diante); o link da barra de endereço acompanha.
  const addPerson = (name: string, person: PersonResult) => {
    if (!people || people.length >= MAX_PEOPLE) return;
    const nextNames = [...names, name];
    const nextPeople = [...people, person];
    setNames(nextNames);
    setPeople(nextPeople);
    window.history.replaceState(null, '', peopleCompareUrl({ names: nextNames, people: nextPeople }));
  };
  const removePerson = (index: number) => {
    if (!people || people.length <= 2) return;
    const nextNames = names.filter((_, i) => i !== index);
    const nextPeople = people.filter((_, i) => i !== index);
    setEditing(null);
    setNames(nextNames);
    setPeople(nextPeople);
    window.history.replaceState(null, '', peopleCompareUrl({ names: nextNames, people: nextPeople }));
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
                {people && people.length < MAX_PEOPLE && <AddPerson onAdd={addPerson} />}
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
