import type { CountryGroup } from '../../types/quiz';

/** Aviso para a seção de países trocar de aba (quem chama é o cabeçalho dos resultados, que leva até ela). */
export const COUNTRY_TAB_EVENT = '12axes:country-tab';

export function showCountryTab(group: CountryGroup['group']): void {
  window.dispatchEvent(new CustomEvent(COUNTRY_TAB_EVENT, { detail: group }));
}
