import { IDEAL_COUNTRIES, type IdealCountry } from '../data/idealCountries';
import type { AxisResult } from '../types/quiz';
import { compatibility } from '../wiki/engine/score';
import { AXES } from './archetype';

/** O país do centro político: decidido por distância, porque a compatibilidade favorece quem tem posições marcadas. */
const CENTRIST = 'republica-do-equilibrio-civico';

/**
 * O país ideal mais compatível com os 12 percentuais (mesma fórmula do arquétipo); null se faltar algum eixo.
 * Exceção: quando o país centrista é o mais próximo em distância, ele vence.
 */
export function findIdealCountry(results: ReadonlyMap<string, AxisResult>): IdealCountry | null {
  const values = AXES.map((id) => results.get(id)?.leftPercent);
  if (values.some((value) => value === undefined)) return null;
  const user = values as number[];
  const toVector = (percents: number[]) => Object.fromEntries(AXES.map((id, i) => [id, percents[i]]));
  const vector = toVector(user);
  const distance = (country: IdealCountry) => country.centroid.reduce((sum, value, i) => sum + (value - user[i]) ** 2, 0);
  const nearest = [...IDEAL_COUNTRIES].sort((a, b) => distance(a) - distance(b))[0];
  if (nearest.id === CENTRIST) return nearest;
  const score = new Map(IDEAL_COUNTRIES.map((country) => [country.id, compatibility(vector, toVector(country.centroid))]));
  return [...IDEAL_COUNTRIES].sort((a, b) => score.get(b.id)! - score.get(a.id)! || distance(a) - distance(b))[0];
}

/** O país ideal menos compatível com os 12 percentuais (o oposto); null se faltar algum eixo. */
export function findOppositeIdealCountry(results: ReadonlyMap<string, AxisResult>): IdealCountry | null {
  const values = AXES.map((id) => results.get(id)?.leftPercent);
  if (values.some((value) => value === undefined)) return null;
  const user = values as number[];
  const toVector = (percents: number[]) => Object.fromEntries(AXES.map((id, i) => [id, percents[i]]));
  const vector = toVector(user);
  const distance = (country: IdealCountry) => country.centroid.reduce((sum, value, i) => sum + (value - user[i]) ** 2, 0);
  const score = new Map(IDEAL_COUNTRIES.map((country) => [country.id, compatibility(vector, toVector(country.centroid))]));
  return [...IDEAL_COUNTRIES].sort((a, b) => score.get(a.id)! - score.get(b.id)! || distance(b) - distance(a))[0];
}
