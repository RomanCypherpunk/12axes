import { ARCHETYPES, type Archetype } from '../data/archetypes';
import type { AxisResult } from '../types/quiz';
import { compatibility } from '../wiki/engine/score';

/** Ordem dos eixos nos centros de data/archetypes.ts. */
export const AXES = ['estrutura', 'representacao', 'poder', 'imigracao', 'diplomacia', 'intervencao', 'economia', 'controle', 'comercio', 'religiao', 'moral', 'tecnologia'];

/** O arquétipo do centro político: decidido por distância, porque a compatibilidade favorece quem tem posições marcadas. */
const CENTRIST = 'conciliador';

/**
 * O arquétipo mais compatível com os 12 percentuais (mesma fórmula das ideologias) e o segundo ("com traços de"); null se
 * faltar algum eixo. Exceção: quando o Conciliador é o mais próximo em distância, ele vem em primeiro.
 */
export function findArchetypes(results: ReadonlyMap<string, AxisResult>): [Archetype, Archetype] | null {
  const values = AXES.map((id) => results.get(id)?.leftPercent);
  if (values.some((value) => value === undefined)) return null;
  const user = values as number[];
  const toVector = (percents: number[]) => Object.fromEntries(AXES.map((id, i) => [id, percents[i]]));
  const vector = toVector(user);
  const score = new Map(ARCHETYPES.map((a) => [a.id, compatibility(vector, toVector(a.centroid))]));
  const distance = (a: Archetype) => a.centroid.reduce((sum, value, i) => sum + (value - user[i]) ** 2, 0);
  const nearest = [...ARCHETYPES].sort((a, b) => distance(a) - distance(b))[0];
  const ranked = [...ARCHETYPES].sort((a, b) => score.get(b.id)! - score.get(a.id)! || distance(a) - distance(b));
  const [primary, secondary] = nearest.id === CENTRIST ? [nearest, ...ranked.filter((a) => a !== nearest)] : ranked;
  return [primary, secondary];
}

/** O arquétipo mais próximo nos 12 eixos (aliado) e o mais distante (adversário). */
export function allyAndRival(archetype: Archetype): [Archetype, Archetype] {
  const distance = (other: Archetype) => other.centroid.reduce((sum, value, i) => sum + (value - archetype.centroid[i]) ** 2, 0);
  const others = ARCHETYPES.filter((other) => other.id !== archetype.id).sort((a, b) => distance(a) - distance(b));
  return [others[0], others[others.length - 1]];
}
