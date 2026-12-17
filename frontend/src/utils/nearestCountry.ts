import type { CountryMatch, QuizResult } from '../types/quiz';

/** O país do cabeçalho: o mais compatível entre os de hoje e os regimes do passado. Subregiões (Texas, Catalunha...) não entram. */
export function nearestCountry(result: QuizResult): CountryMatch {
  const countries = (result.countryGroups ?? []).filter((group) => group.group !== 'region').map((group) => group.top);
  return countries.sort((a, b) => b.compatibility - a.compatibility)[0] ?? result.topCountryMatch;
}
