// Entrada do build (Node): monta o HTML das páginas da wiki com os componentes da página de resultados.
// Um módulo por idioma: o dicionário (`t`) é fixado por globalThis.__WIKI_LANG antes de importar este arquivo.
import { renderToString } from 'react-dom/server';
import type { Religion } from '../utils/religion';
import { wikiElement, type WikiProps } from './element';
import { loadCatalogs } from './engine/catalogs.ts';
import { buildProfileResult } from './engine/profileResult.ts';
import { profileReligion } from './engine/religion.ts';
import { ARCHETYPES } from '../data/archetypes';
import { P } from '../components/results/premium/premiumText';
import { findArchetypes } from '../utils/archetype';
import type { AxisResult } from '../types/quiz';

export function renderWiki(props: WikiProps): string {
  return renderToString(wikiElement(props));
}

/** Religião usada no ícone dos valores religiosos: a primeira selecionável do perfil. */
export function iconReligion(religions: string[] | undefined): Religion | null {
  const preference = profileReligion(religions);
  return preference && preference !== 'other' ? (preference.split(',')[0] as Religion) : null;
}

/** O arquétipo de um vetor (id), para o filtro das listas. */
export function archetypeIdOf(vector: Record<string, number> | undefined): string | null {
  if (!vector) return null;
  const found = findArchetypes(new Map(Object.entries(vector).map(([axisId, leftPercent]) => [axisId, { axisId, leftPercent } as AxisResult])));
  return found ? found[0].id : null;
}

/** Os arquétipos como opções do filtro, no idioma da página. */
export function archetypeOptions(locale: keyof (typeof ARCHETYPES)[number]): { id: string; label: string }[] {
  return ARCHETYPES.map((a) => ({ id: a.id, label: (a[locale] as { name: string }).name }));
}

/** Os nomes das eras da linha do tempo, no idioma deste módulo: a lista de países usa as mesmas. */
export const eraNames = () => P.timelineEraNames;

export { WIKI_FILTER_TEXT, WIKI_ARCHETYPES_TEXT, WIKI_IDEAL_COUNTRIES_TEXT, WIKI_VALUES_TEXT } from './strings';
export { buildProfileResult, loadCatalogs };
