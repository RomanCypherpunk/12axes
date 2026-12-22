import type { PartyMatch, PremiumReport, ProfileDimension, ProfileOptions, QuizResult, TimelineEntry, TimelineEra } from '../types/quiz';

/** Trocas do relatório completo (por dimensão e linha do tempo): posição trocada -> id do perfil escolhido. */
export type ProfileSwaps = Record<string, string>;

export const SWAP_LIMIT = 3;
const STORAGE_KEY = '12axes-profile-swaps';

export const personalityKey = (dimension: ProfileDimension) => `personality:${dimension}`;
export const partyKey = (dimension: ProfileDimension) => `party:${dimension}`;
export const countryKey = (group: string, dimension: ProfileDimension) => `country:${group}:${dimension}`;
export const eraKey = (era: TimelineEra['key'], slot: number) => `era:${era}:${slot}`;

function readAll(): Record<string, ProfileSwaps> {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}') as Record<string, ProfileSwaps>;
  } catch {
    return {};
  }
}

export function loadProfileSwaps(vectorKey: string): ProfileSwaps {
  return readAll()[vectorKey] ?? {};
}

export function saveProfileSwaps(vectorKey: string, swaps: ProfileSwaps): void {
  try {
    const all = readAll();
    if (Object.keys(swaps).length) all[vectorKey] = swaps;
    else delete all[vectorKey];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Sem armazenamento (navegação privada): a troca vale só para esta visita.
  }
}

/** As opções de uma posição: os primeiros do ranking que não aparecem na seção (o ocupante atual entre eles). */
export function swapChoices<T>(ranked: T[], shown: Iterable<string>, idOf: (item: T) => string): T[] {
  const taken = new Set(shown);
  return ranked.filter((item) => !taken.has(idOf(item))).slice(0, SWAP_LIMIT);
}

function swapDimensions<M, D extends { dimension: ProfileDimension; match: M }>(
  dimensions: D[],
  options: Record<string, M[]> | undefined,
  idOf: (match: M) => string,
  keyOf: (dimension: ProfileDimension) => string,
  swaps: ProfileSwaps,
  heroes: string[]
): D[] {
  return dimensions.map((item) => {
    const chosen = options?.[item.dimension]?.find((match) => idOf(match) === swaps[keyOf(item.dimension)]);
    return chosen && !heroes.includes(idOf(chosen)) ? { ...item, match: chosen } : item;
  });
}

const present = (ids: (string | undefined)[]) => ids.filter((id): id is string => Boolean(id));

/** O resultado com as trocas "por dimensão": vale para a página, o PDF e os cartões. O original não é alterado. */
export function applyDimensionSwaps(result: QuizResult, options: ProfileOptions, swaps: ProfileSwaps): QuizResult {
  const countryGroups = result.countryGroups?.map((group) => ({
    ...group,
    dimensions: swapDimensions(group.dimensions, options.countries[group.group], (m) => m.countryId, (d) => countryKey(group.group, d), swaps, [group.top.countryId])
  }));
  const current = result.countryGroups?.find((group) => group.group === 'current');
  return {
    ...result,
    dimensionMatches: swapDimensions(
      result.dimensionMatches,
      options.personalities,
      (m) => m.personalityId,
      personalityKey,
      swaps,
      present([result.topPersonalityMatch?.personalityId, result.contrastPersonalityMatch?.personalityId])
    ),
    partyDimensionMatches: result.partyDimensionMatches && swapDimensions<PartyMatch, NonNullable<QuizResult['partyDimensionMatches']>[number]>(
      result.partyDimensionMatches,
      options.parties,
      (m) => m.partyId,
      partyKey,
      swaps,
      present([result.topPartyMatch?.partyId, result.topHistoricalPartyMatch?.partyId])
    ),
    countryGroups,
    // A lista geral (usada no PDF) acompanha a aba de países atuais quando mostra o mesmo país.
    countryDimensionMatches: result.countryDimensionMatches.map((item) => {
      const index = current?.dimensions.findIndex((d) => d.dimension === item.dimension && d.match.countryId === item.match.countryId) ?? -1;
      const swapped = index >= 0 ? countryGroups?.find((group) => group.group === 'current')?.dimensions[index] : undefined;
      return swapped ?? item;
    })
  };
}

export function entryId(entry: TimelineEntry): string {
  return `${entry.type}:${entry.personality?.personalityId ?? entry.country?.countryId ?? entry.party?.partyId ?? ''}`;
}

/** As opções de um destaque da era: a sugestão original e as 3 seguintes, sem o que já está na lista. */
export function eraChoices(original: TimelineEra, shown: TimelineEntry[], slot: number): TimelineEntry[] {
  const taken = new Set(shown.map(entryId));
  return [original.highlights[slot], ...(original.alternatives ?? [])].filter((entry) => !taken.has(entryId(entry))).slice(0, SWAP_LIMIT);
}

export function applyTimelineSwaps(report: PremiumReport, swaps: ProfileSwaps): PremiumReport {
  return {
    ...report,
    timeline: report.timeline.map((era) => ({
      ...era,
      highlights: era.highlights.map(
        (entry, slot) => era.alternatives?.find((item) => entryId(item) === swaps[eraKey(era.key, slot)]) ?? entry
      )
    }))
  };
}
