import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { HOME_AXES } from '../../data/homeAxes';
import { t } from '../../i18n';
import { fetchSharedResult } from '../../services/quizApi';
import type { CompareProfile, CompareProfiles, IdeologyMatch, QuizResult } from '../../types/quiz';
import { midpoint, pairCompatibility, religionPreference, type PersonResult } from '../../utils/peopleCompare';
import { PARTIES_ENABLED } from '../../utils/partyLogos';
import { ShareImageIcon } from '../editorial/primitives';
import { stageColors, useSharePreview } from '../results/SharePhoneStage';
import { resolveIdeologyColor } from '../../utils/ideologyColors';
import type { CompareShareData } from '../../utils/compareShareCard';
import type { NavSection } from './ComparePage';
import { CountriesPair, PartiesPair, PersonalitiesPair, type NearbyPeople } from './ComparePeopleNearby';
import { CompareArchetypes } from './CompareArchetypes';
import { CompareSharedValues, ComparePeopleValues } from './ComparePeopleValues';
import { findArchetypes } from '../../utils/archetype';

export type Names = string[];

export interface Loaded {
  results: QuizResult[];
  common: IdeologyMatch;
}

/** Resultado de cada pessoa (e da média de todas) no mesmo endpoint dos resultados; null enquanto carrega ou se falhar. */
export function usePairResults(people: PersonResult[] | null): { loaded: Loaded | null; failed: boolean } {
  const [state, setState] = useState<{ key: string; loaded: Loaded } | null>(null);
  const [failed, setFailed] = useState(false);
  const key = people ? JSON.stringify(people) : '';

  useEffect(() => {
    if (!people) return;
    let cancelled = false;
    setFailed(false);
    Promise.all([
      ...people.map((person) => fetchSharedResult(person.values, religionPreference(person))),
      fetchSharedResult(midpoint(...people.map((person) => person.values)), null)
    ])
      .then((all) => {
        const common = all[all.length - 1];
        if (!cancelled) setState({ key, loaded: { results: all.slice(0, -1), common: common.topMatch } });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [key]);

  return { loaded: state?.key === key ? state.loaded : null, failed };
}

/** Um par para cada combinação de duas pessoas (com cinco, dez pares). */
export function pairProfiles(profiles: CompareProfile[], people: PersonResult[], common: IdeologyMatch | null): CompareProfiles {
  const pairs = profiles.flatMap((_, first) =>
    profiles.slice(first + 1).map((__, offset) => ({
      first,
      second: first + 1 + offset,
      compatibility: pairCompatibility(people[first].values, people[first + 1 + offset].values)
    }))
  );
  return { profiles, pairs, commonIdeology: common };
}

/** Cartão de compartilhamento da dupla: dados, prévia no celular e o botão que baixa a imagem. */
export function usePairShare(loaded: Loaded | null, profiles: CompareProfiles | null, names: Names, people: PersonResult[] | null, axes: typeof HOME_AXES) {
  const [isSharing, setIsSharing] = useState(false);
  const [shareError, setShareError] = useState<string | null>(null);

  const shareData = useMemo<CompareShareData | null>(() => {
    // O cartão de compartilhamento é só da dupla: com três ou mais pessoas ele não existe.
    if (!people || people.length !== 2 || !loaded || !profiles) return null;
    return {
      names: [names[0], names[1]],
      results: [loaded.results[0], loaded.results[1]],
      values: [people[0].values, people[1].values],
      axes,
      religions: [people[0].religion, people[1].religion],
      compatibility: profiles.pairs[0].compatibility
    };
  }, [loaded, profiles, names, people, axes]);

  const preview = useSharePreview(async () => {
    if (!shareData) throw new Error('sem dados');
    const { createCompareSharePng } = await import('../../utils/compareShareCard');
    return createCompareSharePng(shareData);
  }, [shareData]);

  const share = async () => {
    if (!shareData) return;
    setIsSharing(true);
    setShareError(null);
    try {
      const { exportCompareShare } = await import('../../utils/compareShareCard');
      await exportCompareShare(shareData);
    } catch (err) {
      setShareError(err instanceof Error ? err.message : t.errImage);
    } finally {
      setIsSharing(false);
    }
  };

  const actions = (className: string): ReactNode =>
    !shareData ? null : (
    <>
      <div className={className}>
        <button className="e-btn e-btn-primary" type="button" onClick={share} disabled={isSharing}>
          {isSharing ? t.generatingPng : t.peopleShare} <ShareImageIcon />
        </button>
      </div>
      {shareError && (
        <p className="inline-error" role="alert">
          {shareError}
        </p>
      )}
    </>
  );

  const stage =
    loaded && shareData && preview.status !== 'error'
      ? {
          colors: stageColors(resolveIdeologyColor(loaded.results[0].topMatch.category, loaded.results[0].topMatch.ideologyId), resolveIdeologyColor(loaded.results[1].topMatch.category, loaded.results[1].topMatch.ideologyId)),
          src: preview.src,
          sectionRef: preview.ref,
          isSharing,
          onShare: share
        }
      : null;

  return { actions, stage };
}

// Países, personalidades e partidos lado a lado (as duas pessoas ao mesmo tempo), depois os arquétipos: o de cada um.
export function buildDetail(
  { results, common }: Loaded,
  { profiles }: CompareProfiles,
  names: Names,
  people: PersonResult[]
): { nearby: ReactNode; nav: NavSection[] } {
  const nearbyPeople: NearbyPeople = { profiles: [profiles[0], profiles[1]], results: [results[0], results[1]] };
  const showParties = PARTIES_ENABLED && results.some((result) => (result.topPartyMatches?.length ?? 0) > 0);
  const archetypes = [results[0].axes, results[1].axes].flatMap((axes, index) => {
    const found = findArchetypes(new Map(axes.map((axis) => [axis.axisId, axis])));
    return found ? [{ owner: names[index] ?? '', archetype: found[0] }] : [];
  });
  const hasArchetypes = archetypes.length === 2;

  const hasValues = results.some((result) => (result.politicalValues?.length ?? 0) > 0);
  const first = results[0].politicalValues ?? [];
  const second = results[1].politicalValues ?? [];
  const shared = first.filter((value) => second.some((other) => other.categoryId === value.categoryId && other.valueId === value.valueId));
  const sharedReligion = people[0].religion === people[1].religion ? people[0].religion : null;
  const nearby = (
    <>
      <CountriesPair id="cmp-paises" title={t.comparePageCountriesTitle} people={nearbyPeople} />
      <PersonalitiesPair id="cmp-personalidades" title={t.peoplePersonalitiesTitle} people={nearbyPeople} />
      {showParties && <PartiesPair id="cmp-partidos" title={t.comparePagePartiesTitle} people={nearbyPeople} />}
      <ComparePeopleValues
        id="cmp-valores"
        title={t.peopleValuesTitle}
        people={[
          { name: names[0], result: results[0], religion: people[0].religion },
          { name: names[1], result: results[1], religion: people[1].religion }
        ]}
      />
      <CompareSharedValues id="cmp-valores-comuns" title={t.peopleSharedValuesTitle} values={shared} category={common.category} religion={sharedReligion} />
      {hasArchetypes && <CompareArchetypes id="cmp-arquetipos" title={t.peopleArchetypesTitle} entries={archetypes} />}
    </>
  );

  const nav: NavSection[] = [
    { id: 'cmp-paises', label: () => t.comparePageNavCountries },
    { id: 'cmp-personalidades', label: () => t.peopleNavPersonalities },
    ...(showParties ? [{ id: 'cmp-partidos', label: () => t.comparePageNavParties }] : []),
    ...(hasValues ? [{ id: 'cmp-valores', label: () => t.peopleNavValues }] : []),
    ...(shared.length > 0 ? [{ id: 'cmp-valores-comuns', label: () => t.peopleNavSharedValues }] : []),
    ...(hasArchetypes ? [{ id: 'cmp-arquetipos', label: () => t.peopleArchetypesTitle }] : [])
  ];
  return { nearby, nav };
}
