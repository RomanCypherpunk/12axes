// Liga e desliga o filtro de religião sem mexer na religião escolhida (que continua no cabeçalho e no link). Ligado por padrão.
// Como a região (utils/region.ts), fica num módulo: todas as chamadas da API passam por aqui.
const KEY = '12axes.religionFilter';

function stored(): boolean {
  try {
    return window.localStorage.getItem(KEY) !== 'off';
  } catch {
    return true;
  }
}

let on = stored();

export function isReligionFilterOn(): boolean {
  return on;
}

export function setReligionFilterOn(value: boolean): void {
  on = value;
  try {
    window.localStorage.setItem(KEY, value ? 'on' : 'off');
  } catch {
    // Sem armazenamento (modo privado): a escolha vale só nesta visita.
  }
}

/** A religião que vai para o servidor: nenhuma quando o filtro está desligado. */
export function activeReligion<T extends string>(religion: T | null): T | null {
  return on ? religion : null;
}
