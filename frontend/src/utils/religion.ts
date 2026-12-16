// Mesmos ids de ReligionFilter.SELECTABLE no backend. O cristianismo é dividido em três
// denominações e o islamismo em duas vertentes: o usuário escolhe a religião e, em seguida, a sua vertente.
export const CHRISTIAN_DENOMINATIONS = ['catholic', 'protestant', 'orthodox'] as const;
export type ChristianDenomination = (typeof CHRISTIAN_DENOMINATIONS)[number];

export const ISLAMIC_BRANCHES = ['sunni', 'shia'] as const;
export type IslamicBranch = (typeof ISLAMIC_BRANCHES)[number];

// "Só muçulmano" (sem vertente, ou ibadita, amadiya...) é uma preferência do usuário, não uma vertente de perfil: o backend a
// expande nas duas vertentes. Também é o valor dos links antigos, de antes da divisão em vertentes.
export const ISLAM_GENERIC = 'islam';

// "Só cristão": o mesmo para o cristianismo, expandido pelo backend nas três denominações. Também é o valor dos links antigos.
export const CHRISTIANITY_GENERIC = 'christianity';

// Ids das perguntas de religião do quiz (App.tsx) e das duas de vertente. Ficam junto das respostas de arquétipo no progresso
// salvo, mas não são perguntas de arquétipo: o servidor recusa (400) o pedido se elas forem junto.
export const RELIGION_STEP_ID = 'religiao';
export const DENOMINATION_STEP_ID = 'denominacao';
export const ISLAM_BRANCH_STEP_ID = 'vertente-islamica';
export const RELIGION_STEP_IDS: readonly string[] = [RELIGION_STEP_ID, DENOMINATION_STEP_ID, ISLAM_BRANCH_STEP_ID];

// "other" (outra religião) é uma preferência do usuário, não uma religião de perfil: o backend
// oculta quem é ligado a uma religião específica e mantém só os com "other" e os seculares.
export const OTHER_RELIGION = 'other';

export const RELIGIONS = [...CHRISTIAN_DENOMINATIONS, ...ISLAMIC_BRANCHES, 'judaism', 'buddhism', 'hinduism', OTHER_RELIGION, ISLAM_GENERIC, CHRISTIANITY_GENERIC] as const;
export type Religion = (typeof RELIGIONS)[number];

// Alternativas da primeira pergunta de religião (antes da escolha da denominação cristã), na
// ordem em que aparecem; "Outra religião" e "Sem religião" vêm depois (ver religionQuestion em App.tsx).
export const RELIGION_CHOICES = ['christianity', 'judaism', 'islam', 'buddhism', 'hinduism'] as const;
export type ReligionChoice = (typeof RELIGION_CHOICES)[number];

export function parseReligion(raw: string | null | undefined): Religion | null {
  const value = raw?.trim().toLowerCase();
  return (RELIGIONS as readonly string[]).includes(value ?? '') ? (value as Religion) : null;
}

/** Religiões do perfil de catálogo (sem o marcador "only"), na ordem de RELIGIONS e sem repetição. */
export function profileReligions(religions: readonly string[] | null | undefined): Religion[] {
  const values = (religions ?? []).map((value) => value.trim().toLowerCase());
  return RELIGIONS.filter((religion) => values.includes(religion));
}

/** Lista de religiões num parâmetro de link ("catholic,protestant"): só as válidas, sem repetição. */
export function parseReligionList(raw: string | null | undefined): Religion[] {
  const seen: Religion[] = [];
  for (const part of (raw ?? '').split(',')) {
    const religion = parseReligion(part);
    if (religion && !seen.includes(religion)) seen.push(religion);
  }
  return RELIGIONS.filter((religion) => seen.includes(religion));
}
