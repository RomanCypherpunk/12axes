// Cópia fiel dos rankings do backend: IdeologyMatcherService, PersonalityMatcherService, CountryMatcherService,
// PartyMatcherService e os três *DimensionMatcherService. Mesma ordem (nota decrescente, depois nome pelo compareTo do
// Java), mesmo percentil (calculado sobre o catálogo inteiro, antes do filtro de religião) e mesmos cortes.

import { AXIS_IDS, compatibility, javaCompare, neutralVector, percentile, percentiles, round1, weightedCompatibility, type Vector } from './score.ts';
import { religionAllows, sharesReligion } from './religion.ts';

export interface CatalogItem {
  id: string;
  name: string;
  religions?: string[];
}

export interface Ranked<T extends CatalogItem> {
  item: T;
  compatibility: number;
  percentile: number;
}

export const POLITICAL_AXES = [
  'estrutura', 'representacao', 'poder', 'diplomacia', 'imigracao',
  'intervencao', 'tecnologia', 'controle', 'comercio', 'religiao', 'economia', 'moral'
];
export const SOCIAL_AXES = ['representacao', 'moral', 'religiao', 'economia', 'controle', 'comercio', 'imigracao', 'poder', 'tecnologia'];
export const ECONOMIC_AXES = ['economia', 'controle', 'comercio'];
/** DimensionMatcherService.economicWeights: os três eixos econômicos somam 0,5 e os outros nove somam 0,5. */
export const ECONOMIC_WEIGHTS: Record<string, number> = Object.fromEntries(
  AXIS_IDS.map((axis) => [axis, ECONOMIC_AXES.includes(axis) ? 0.5 / ECONOMIC_AXES.length : 0.5 / (AXIS_IDS.length - ECONOMIC_AXES.length)])
);
export const POLITICAL_CATEGORIES = ['politico', 'teorico', 'ativista'];
export const SOCIAL_CATEGORIES = ['filosofo', 'religioso', 'intelectual', 'ativista'];
export const ECONOMIC_CATEGORIES = ['politico', 'economista', 'empresario'];
export type Dimension = 'political' | 'social' | 'economic';

export const IDEOLOGY_TOP = 5;
export const PERSONALITY_TOP = 8;
export const COUNTRY_TOP = 3;
export const PARTY_TOP = 3;
export const BOTTOM = 3;

const vectorOf = (vectors: Map<string, Vector>, id: string): Vector => {
  const vector = vectors.get(id);
  return vector && Object.keys(vector).length > 0 ? vector : neutralVector();
};

const byScoreThenName = <T extends CatalogItem>(a: Ranked<T>, b: Ranked<T>): number =>
  b.compatibility - a.compatibility || javaCompare(a.item.name, b.item.name);

/**
 * MatchOrder do backend: a mesma porcentagem inteira empata. O desempate é, nesta ordem: perfil que tem a religião
 * escolhida, área de atuação (só personalidades), nota exata e nome.
 */
const CATEGORY_PRIORITY = ['politico', 'teorico', 'filosofo', 'economista', 'religioso', 'intelectual', 'empresario', 'ativista'];
const priorityOf = (category: string): number => {
  const index = CATEGORY_PRIORITY.indexOf(category);
  return index < 0 ? CATEGORY_PRIORITY.length : index;
};

const shownPercent = (score: number): number => Math.round(round1(score));

export const rankingOrder =
  <T extends CatalogItem>(religion: string | null) =>
  (a: Ranked<T>, b: Ranked<T>): number =>
    shownPercent(b.compatibility) - shownPercent(a.compatibility) ||
    Number(!sharesReligion(a.item.religions, religion)) - Number(!sharesReligion(b.item.religions, religion)) ||
    byScoreThenName(a, b);

// Perfil de uma das regiões dadas ("global" não conta). Na wiki, as do próprio perfil da página.
const sharesRegion = (item: { regions?: string[] }, regions: string[]): boolean =>
  (item.regions ?? []).some((region) => region !== 'global' && regions.includes(region));

/** MatchOrder das personalidades: porcentagem, religião, área de atuação e região. */
export const personalityOrder =
  <T extends CatalogItem & { category?: string; regions?: string[] }>(religion: string | null, regions: string[] = []) =>
  (a: Ranked<T>, b: Ranked<T>): number =>
    shownPercent(b.compatibility) - shownPercent(a.compatibility) ||
    Number(!sharesReligion(a.item.religions, religion)) - Number(!sharesReligion(b.item.religions, religion)) ||
    priorityOf(a.item.category ?? '') - priorityOf(b.item.category ?? '') ||
    Number(!sharesRegion(a.item, regions)) - Number(!sharesRegion(b.item, regions)) ||
    byScoreThenName(a, b);

/**
 * Só na wiki: perfil do mesmo país (ou regime histórico) do perfil da página ganha estes pontos de compatibilidade.
 * 2,5 cobre casos como a Itália Fascista, em que o Fascismo fica 2,3 pontos atrás do Nazismo só pelas respostas.
 */
export const SAME_COUNTRY_BONUS = 2.5;
/** A aproximação nunca leva a 100%: esse número fica para quem é igual de fato. */
const BONUS_CEILING = 99;

/** Diz se o item é do mesmo país do perfil da página. */
export type SameCountry = (item: CatalogItem) => boolean;

const boosted = (score: number, item: CatalogItem, same?: SameCountry): number =>
  same?.(item) && score < BONUS_CEILING ? Math.min(BONUS_CEILING, round1(score + SAME_COUNTRY_BONUS)) : score;

/** Na mesma porcentagem exibida, quem é do mesmo país vem antes de qualquer outro desempate. */
const sameCountryFirst = <T extends CatalogItem>(order: (a: Ranked<T>, b: Ranked<T>) => number, same?: SameCountry) =>
  !same
    ? order
    : (a: Ranked<T>, b: Ranked<T>): number =>
        shownPercent(b.compatibility) - shownPercent(a.compatibility) || Number(!same(a.item)) - Number(!same(b.item)) || order(a, b);

/** Ranking completo de um catálogo, como computeRanking de cada *MatcherService. */
export function rankCatalog<T extends CatalogItem>(
  user: Vector, items: T[], vectors: Map<string, Vector>, religion: string | null,
  order: (a: Ranked<T>, b: Ranked<T>) => number = rankingOrder<T>(religion), same?: SameCountry
): Ranked<T>[] {
  const scores = items.map((item) => compatibility(user, vectorOf(vectors, item.id)));
  const ranks = percentiles(scores);
  return items
    .map((item, index) => ({ item, compatibility: boosted(scores[index], item, same), percentile: ranks[index] }))
    .filter((ranked) => religionAllows(ranked.item.religions, religion))
    .sort(sameCountryFirst(order, same));
}

/** Os três mais distantes, do menos ao mais distante (findBottomMatches). */
export function bottomOf<T extends CatalogItem>(ranking: Ranked<T>[]): Ranked<T>[] {
  return ranking.slice(Math.max(0, ranking.length - BOTTOM)).sort((a, b) => a.compatibility - b.compatibility);
}

interface DimensionSpec {
  dimension: Dimension;
  axes?: string[];
  /** Pesos por eixo (no lugar de `axes`). */
  weights?: Record<string, number>;
  categories?: string[];
}

const PERSONALITY_DIMENSIONS: DimensionSpec[] = [
  { dimension: 'political', categories: POLITICAL_CATEGORIES },
  { dimension: 'social', categories: SOCIAL_CATEGORIES },
  { dimension: 'economic', categories: ECONOMIC_CATEGORIES }
];
const AXIS_DIMENSIONS: DimensionSpec[] = [
  { dimension: 'political', axes: POLITICAL_AXES },
  { dimension: 'social', axes: SOCIAL_AXES },
  { dimension: 'economic', weights: ECONOMIC_WEIGHTS }
];

function dimensionMatches<T extends CatalogItem & { category?: string }>(
  user: Vector,
  items: T[],
  vectors: Map<string, Vector>,
  religion: string | null,
  excludeIds: string[],
  specs: DimensionSpec[],
  regions: string[] = [],
  same?: SameCountry
): { dimension: Dimension; ranked: Ranked<T> }[] {
  const excluded = new Set(excludeIds);
  const out: { dimension: Dimension; ranked: Ranked<T> }[] = [];
  for (const spec of specs) {
    const pool = items
      .filter((item) => !excluded.has(item.id))
      .filter((item) => !spec.categories || spec.categories.includes(item.category ?? ''))
      .filter((item) => religionAllows(item.religions, religion));
    if (pool.length === 0) continue;
    const scored = pool
      .map((item) => ({ item, compatibility: boosted(spec.weights ? weightedCompatibility(user, vectorOf(vectors, item.id), spec.weights) : compatibility(user, vectorOf(vectors, item.id), spec.axes), item, same), percentile: 0 }))
      // Só as dimensões de personalidade filtram por área de atuação.
      .sort(sameCountryFirst(spec.categories ? personalityOrder(religion, regions) : rankingOrder(religion), same));
    const all = scored.map((entry) => entry.compatibility);
    const best = scored[0];
    out.push({ dimension: spec.dimension, ranked: { item: best.item, compatibility: round1(best.compatibility), percentile: percentile(best.compatibility, all) } });
    excluded.add(best.item.id);
  }
  return out;
}

/** DimensionMatcherService.findAll: personalidades por área, nos 12 eixos. */
export function personalityDimensions<T extends CatalogItem & { category?: string; regions?: string[] }>(
  user: Vector, items: T[], vectors: Map<string, Vector>, religion: string | null, excludeIds: string[], regions: string[] = [], same?: SameCountry
) {
  return dimensionMatches(user, items, vectors, religion, excludeIds, PERSONALITY_DIMENSIONS, regions, same);
}

/** CountryDimensionMatcherService / PartyDimensionMatcherService.findAll: por grupo de eixos. */
export function axisDimensions<T extends CatalogItem>(
  user: Vector, items: T[], vectors: Map<string, Vector>, religion: string | null, excludeIds: string[], same?: SameCountry
) {
  return dimensionMatches(user, items, vectors, religion, excludeIds, AXIS_DIMENSIONS, [], same);
}
