// Regiões do mapa de compatibilidade, usadas pela seção dos resultados e pelo cartão de compartilhamento.

// 'world' é a visão principal e a que a seção abre.
export const MAP_REGIONS = ['world', 'south-america', 'north-america', 'europe', 'asia', 'middle-east', 'africa', 'oceania'] as const;
export type MapRegion = (typeof MAP_REGIONS)[number];

export interface MapShape {
  id: string | null;
  name: string;
  /** Só nos territórios sem perfil: código ISO, para o nome sair no idioma da página. */
  code?: string;
  d: string;
}

export interface MapData {
  viewBox: string;
  /** O viewBox já é o recorte certo (mapa-múndi): quem desenha não recalcula. */
  cropped?: boolean;
  shapes: MapShape[];
}

// Cada região é um arquivo próprio, baixado só quando é usada.
const LOADERS: Record<MapRegion, () => Promise<{ default: unknown }>> = {
  world: () => import('../data/map/world.json'),
  'south-america': () => import('../data/map/south-america.json'),
  'north-america': () => import('../data/map/north-america.json'),
  europe: () => import('../data/map/europe.json'),
  asia: () => import('../data/map/asia.json'),
  'middle-east': () => import('../data/map/middle-east.json'),
  africa: () => import('../data/map/africa.json'),
  oceania: () => import('../data/map/oceania.json')
};

export async function loadMap(region: MapRegion): Promise<MapData> {
  return (await LOADERS[region]()).default as MapData;
}

/** Os países da região com perfil, do mais ao menos compatível. Um país com mais de um contorno entra uma vez só. */
export function rankRegion<T extends { compatibility: number }>(map: MapData, scores: Map<string, T>): T[] {
  return [...new Set(map.shapes.map((shape) => shape.id))]
    .map((id) => (id ? scores.get(id) : undefined))
    .filter((score): score is T => Boolean(score))
    .sort((a, b) => b.compatibility - a.compatibility);
}

/** Uma região pronta para o PDF: os contornos, as notas de todos os países e os da região em ordem. */
export interface MapRegionData<T> {
  region: MapRegion;
  map: MapData;
  scores: Map<string, T>;
  ranked: T[];
}

export async function loadAllRegions<T extends { countryId: string; compatibility: number }>(list: T[]): Promise<MapRegionData<T>[]> {
  const scores = new Map(list.map((country) => [country.countryId, country]));
  const maps = await Promise.all(MAP_REGIONS.map(loadMap));
  return MAP_REGIONS.map((region, index) => ({ region, map: maps[index], scores, ranked: rankRegion(maps[index], scores) })).filter(
    (item) => item.ranked.length > 0
  );
}

/**
 * Quem disputa o top de uma região: os países com contorno nela e as subregiões (Texas, Catalunha...), que não têm contorno
 * e entram pelo país a que pertencem (no Mundo, todas). Do mais ao menos compatível.
 */
export function topCandidates<T extends { countryId: string; compatibility: number; region: boolean; parentId: string | null }>(
  map: MapData,
  scores: Map<string, T>
): T[] {
  const drawn = new Set(map.shapes.map((shape) => shape.id));
  return [...scores.values()]
    .filter((score) => (score.region ? map.cropped || (score.parentId !== null && drawn.has(score.parentId)) : drawn.has(score.countryId)))
    .sort((a, b) => b.compatibility - a.compatibility);
}

/**
 * Os 5 do ranking de uma região. A religião escolhida (`inTop`) só vale no Mundo: dentro de um continente ela poderia
 * deixar quase nenhum país (o Oriente Médio para um católico, por exemplo). `candidates` vem de topCandidates.
 */
export function topFive<T extends { inTop: boolean }>(world: boolean, candidates: T[]): T[] {
  return (world ? candidates.filter((country) => country.inTop) : candidates).slice(0, 5);
}

/** "Massachusetts (Estados Unidos)" vira { main: "Massachusetts", sub: "Estados Unidos" }, para sair em duas linhas. */
export function splitName(country: { name: string; region: boolean }): { main: string; sub: string | null } {
  const match = country.region ? /^(.*?)\s*\(([^()]+)\)$/.exec(country.name) : null;
  return match ? { main: match[1], sub: match[2] } : { main: country.name, sub: null };
}
