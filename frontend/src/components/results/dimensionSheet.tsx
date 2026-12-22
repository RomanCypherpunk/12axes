import { t } from '../../i18n';
import type { CountryMatch, PartyMatch, PersonalityMatch, ProfileDimension, ProfileOptions, QuizResult } from '../../types/quiz';
import { resolveCountryFlagSrc } from '../../utils/countryFlags';
import { countryKey, partyKey, personalityKey, swapChoices } from '../../utils/profileSwaps';
import { SafeImg } from '../editorial/primitives';
import { flagAlt } from './CountriesSection';
import { Logo } from './PartiesSection';
import { Portrait } from './PersonalitiesSection';
import type { SwapChoice } from './ProfileSwapSheet';

export interface DimensionTarget {
  kind: 'personality' | 'party' | 'country';
  /** Aba da seção de países. */
  group: string;
  dimension: ProfileDimension;
}

const personalityChoice = (match: PersonalityMatch): SwapChoice => ({
  id: match.personalityId,
  visual: <Portrait match={match} className="e-gov-swap-face" />,
  name: match.name,
  caption: [match.role, match.lifespan].filter(Boolean).join(' · '),
  compatibility: match.compatibility
});

const partyChoice = (match: PartyMatch): SwapChoice => ({
  id: match.partyId,
  visual: <Logo match={match} className="e-gov-swap-face e-swap-logo" />,
  name: match.name,
  caption: [match.category, match.countryName].filter(Boolean).join(' · '),
  compatibility: match.compatibility
});

const countryChoice = (match: CountryMatch): SwapChoice => ({
  id: match.countryId,
  visual: <SafeImg className="e-gov-swap-face" src={resolveCountryFlagSrc(match.flagPath)} alt={flagAlt(match)} fallback="" />,
  name: match.name,
  caption: match.historical && match.period ? match.period : match.category,
  compatibility: match.compatibility
});

/** Junta a posição clicada: quem está nela, as opções (sem quem já aparece na seção) e a sugestão original. */
function sheetFor<M>(
  key: string,
  dimension: ProfileDimension,
  shown: { dimension: ProfileDimension; match: M }[],
  original: { dimension: ProfileDimension; match: M }[],
  ranked: M[] | undefined,
  heroes: (M | null | undefined)[],
  choice: (match: M) => SwapChoice
) {
  const current = shown.find((item) => item.dimension === dimension);
  const suggested = original.find((item) => item.dimension === dimension);
  if (!current || !suggested || !ranked) return null;
  const taken = [...heroes.filter((m): m is M => Boolean(m)), ...shown.map((item) => item.match)].map((m) => choice(m).id);
  return {
    key,
    label: t.dimensionLabels[dimension],
    current: choice(current.match),
    options: swapChoices(ranked.map(choice), taken, (item) => item.id),
    originalId: choice(suggested.match).id
  };
}

export function dimensionSheet({ kind, group, dimension }: DimensionTarget, shown: QuizResult, original: QuizResult, options: ProfileOptions) {
  if (kind === 'personality') {
    return sheetFor(
      personalityKey(dimension),
      dimension,
      shown.dimensionMatches,
      original.dimensionMatches,
      options.personalities[dimension],
      [original.topPersonalityMatch, original.contrastPersonalityMatch],
      personalityChoice
    );
  }
  if (kind === 'party') {
    return sheetFor(
      partyKey(dimension),
      dimension,
      shown.partyDimensionMatches ?? [],
      original.partyDimensionMatches ?? [],
      options.parties[dimension],
      [original.topPartyMatch, original.topHistoricalPartyMatch],
      partyChoice
    );
  }
  const before = original.countryGroups?.find((item) => item.group === group);
  return sheetFor(
    countryKey(group, dimension),
    dimension,
    shown.countryGroups?.find((item) => item.group === group)?.dimensions ?? [],
    before?.dimensions ?? [],
    options.countries[group]?.[dimension],
    [before?.top],
    countryChoice
  );
}
