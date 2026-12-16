import { ARCHETYPES, type Archetype } from '../data/archetypes';
import type { AxisResult } from '../types/quiz';

/** Ordem dos eixos nos centros de data/archetypes.ts. */
const AXES = ['estrutura', 'representacao', 'poder', 'imigracao', 'diplomacia', 'intervencao', 'economia', 'controle', 'comercio', 'religiao', 'moral', 'tecnologia'];

/** O arquétipo mais próximo dos 12 percentuais e o segundo ("com traços de"); null se faltar algum eixo. */
export function findArchetypes(results: ReadonlyMap<string, AxisResult>): [Archetype, Archetype] | null {
  const user = AXES.map((id) => results.get(id)?.leftPercent);
  if (user.some((value) => value === undefined)) return null;
  const distance = (a: Archetype) => a.centroid.reduce((sum, value, i) => sum + (value - (user[i] as number)) ** 2, 0);
  const [primary, secondary] = [...ARCHETYPES].sort((a, b) => distance(a) - distance(b));
  return [primary, secondary];
}

/** O arquétipo mais próximo nos 12 eixos (aliado) e o mais distante (adversário). */
export function allyAndRival(archetype: Archetype): [Archetype, Archetype] {
  const distance = (other: Archetype) => other.centroid.reduce((sum, value, i) => sum + (value - archetype.centroid[i]) ** 2, 0);
  const others = ARCHETYPES.filter((other) => other.id !== archetype.id).sort((a, b) => distance(a) - distance(b));
  return [others[0], others[others.length - 1]];
}
