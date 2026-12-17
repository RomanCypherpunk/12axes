// Quiz por região: a primeira tela do quiz pergunta quais personalidades, partidos e países a pessoa quer ver no resultado.
// Mesmos ids de ReligionFilter.REGIONS no backend; "global" mostra tudo (não vai para o servidor). No mapa, o filtro vale só na aba Mundo.
export const REGION_STEP_ID = 'regiao';

// Ordem na tela (duas colunas): Mundo | América do Norte e Europa / América Latina | Ásia.
export const REGIONS = ['global', 'europe', 'latam', 'asia'] as const;
export type Region = (typeof REGIONS)[number];

/** Letras fixas das alternativas (ficam no progresso salvo). */
export const REGION_OPTION_IDS: Record<Region, string> = { latam: 'A', europe: 'B', asia: 'C', global: 'D' };

/** Bandeiras redondas de cada alternativa (circle-flags, MIT: https://github.com/HatScripts/circle-flags; arquivos de public/region-flags). */
export const REGION_FLAGS: Record<Region, string[]> = {
  latam: ['br', 'ar', 'mx', 'co'],
  europe: ['us', 'ca', 'eu', 'ru'],
  asia: ['in', 'cn', 'jp', 'au'],
  global: ['us', 'eu', 'cn', 'br']
};

/** Região em uma letra no link curto do QR code (/r?v=…&g=l). */
export const REGION_CODES: Record<Exclude<Region, 'global'>, string> = { latam: 'l', europe: 'e', asia: 'a' };

/** Região de uma URL: "region=latam" no link completo ou "g=l" no link curto. */
export function regionFromSearch(search: string): Region | null {
  const params = new URLSearchParams(search);
  const code = params.get('g')?.trim().toLowerCase();
  const byCode = (Object.keys(REGION_CODES) as (keyof typeof REGION_CODES)[]).find((region) => REGION_CODES[region] === code);
  return byCode ?? parseRegion(params.get('region'));
}

export function parseRegion(raw: string | null | undefined): Region | null {
  const value = raw?.trim().toLowerCase();
  return (REGIONS as readonly string[]).includes(value ?? '') && value !== 'global' ? (value as Region) : null;
}

/** Região escolhida nas respostas do quiz (null = Global, sem filtro). */
export function regionFromChoices(choices: Record<string, string>): Region | null {
  const id = choices[REGION_STEP_ID];
  const region = REGIONS.find((value) => REGION_OPTION_IDS[value] === id);
  return region && region !== 'global' ? region : null;
}

// A região do resultado na tela: as chamadas da API a acrescentam sem precisar passá-la por todos os componentes.
let current: Region | null =
  typeof window !== 'undefined' ? regionFromSearch(window.location.search) : null;

export function getRegion(): Region | null {
  return current;
}

export function setRegion(region: Region | null): void {
  current = region;
}

/** "&region=latam" para as URLs da API e do link compartilhado, ou "" no modo Global. */
export function regionParam(region: Region | null = current): string {
  return region ? `&region=${region}` : '';
}
