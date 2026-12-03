import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { religionAllows, religionVisibility } from '../scripts/profile-match.mjs';
import { profileReligion } from '../scripts/pole-icons.mjs';
import { normalizeReligion } from '../src/wiki/engine/religion.ts';

const readData = (file) =>
  JSON.parse(readFileSync(fileURLToPath(new URL(`../../backend/src/main/resources/data/${file}`, import.meta.url)), 'utf8'));

describe('religionAllows (porte de ReligionFilter.java)', () => {
  it('mostra perfis sem religião para qualquer preferência', () => {
    expect(religionAllows([], 'catholic')).toBe(true);
    expect(religionAllows(undefined, null)).toBe(true);
  });

  it('esconde o perfil ligado só a outra religião selecionável', () => {
    expect(religionAllows(['sunni'], 'catholic')).toBe(false);
    expect(religionAllows(['catholic'], 'catholic')).toBe(true);
    expect(religionAllows(['protestant'], 'catholic')).toBe(false);
    expect(religionAllows(['protestant', 'catholic'], 'catholic')).toBe(true);
  });

  it('hinduísmo é uma religião selecionável: esconde perfis só de outras e aparece para quem o escolheu', () => {
    expect(religionAllows(['hinduism'], 'hinduism')).toBe(true);
    expect(religionAllows(['hinduism'], 'catholic')).toBe(false);
    expect(religionAllows(['sunni'], 'hinduism')).toBe(false);
    expect(religionAllows(['hinduism', 'only'], 'hinduism')).toBe(true);
    expect(religionAllows(['hinduism', 'only'], null)).toBe(false);
    expect(religionAllows(['catholic', 'protestant', 'orthodox', 'sunni', 'shia', 'judaism', 'buddhism', 'hinduism'], 'hinduism')).toBe(true);
  });

  it('mantém perfis só com "other" para qualquer preferência', () => {
    expect(religionAllows(['other'], 'catholic')).toBe(true);
    expect(religionAllows(['other'], null)).toBe(true);
  });

  it('"outra religião" some quem é ligado só a uma religião específica e mantém "other" e os seculares', () => {
    expect(religionAllows(['other'], 'other')).toBe(true);
    expect(religionAllows([], 'other')).toBe(true);
    expect(religionAllows(['other', 'only'], 'other')).toBe(true);
    expect(religionAllows(['catholic'], 'other')).toBe(false);
    // Como no backend (ReligionFilter.allows): quem traz a marca "other" fica, mesmo ligado a outra religião.
    expect(religionAllows(['sunni', 'other'], 'other')).toBe(true);
    expect(religionAllows(['judaism', 'only'], 'other')).toBe(false);
  });

  it('"only" aparece só para quem escolheu uma das religiões listadas', () => {
    expect(religionAllows(['judaism', 'only'], 'judaism')).toBe(true);
    expect(religionAllows(['judaism', 'only'], 'catholic')).toBe(false);
    expect(religionAllows(['judaism', 'only'], null)).toBe(false);
  });
});

it('"other" + "only" (xintoísmo) some para quem escolheu religião e aparece para quem não escolheu', () => {
  expect(religionAllows(['other', 'only'], 'catholic')).toBe(false);
  expect(religionAllows(['other', 'only'], 'buddhism')).toBe(false);
  expect(religionAllows(['other', 'only'], null)).toBe(true);
});

describe('religionVisibility (página do perfil)', () => {
  it('usa a religião do próprio perfil como preferência', () => {
    const visible = religionVisibility({ religions: ['protestant'] });
    expect(visible({ religions: ['buddhism', 'only'] })).toBe(false);
    expect(visible({ religions: ['sunni'] })).toBe(false);
    expect(visible({ religions: ['catholic'] })).toBe(false);
    expect(visible({ religions: ['protestant'] })).toBe(true);
    expect(visible({ religions: [] })).toBe(true);
  });

  it('perfil sem religião selecionável não vê perfis "only"', () => {
    const visible = religionVisibility({ religions: [] });
    expect(visible({ religions: ['judaism', 'only'] })).toBe(false);
    expect(visible({ religions: ['sunni'] })).toBe(true);
  });

  it('perfil só com "other" vê o ranking como quem escolheu "outra religião"', () => {
    const visible = religionVisibility({ religions: ['other'] });
    expect(visible({ religions: ['catholic'] })).toBe(false);
    expect(visible({ religions: ['sunni', 'other'] })).toBe(true);
    expect(visible({ religions: ['other'] })).toBe(true);
    expect(visible({ religions: ['other', 'only'] })).toBe(true);
    expect(visible({ religions: [] })).toBe(true);
  });

  it('com mais de uma religião basta servir a uma delas', () => {
    const visible = religionVisibility({ religions: ['catholic', 'judaism'] });
    expect(visible({ religions: ['judaism', 'only'] })).toBe(true);
    expect(visible({ religions: ['sunni', 'only'] })).toBe(false);
  });

  it('Nick Fuentes não vê a Teocracia Judaica nem o Dalai Lama', () => {
    const fuentes = readData('personalities.json').find((p) => p.id === 'nick-fuentes');
    const visible = religionVisibility(fuentes);
    const ideology = readData('ideologies.json').find((i) => i.id === 'teocracia-judaica');
    const dalaiLama = readData('personalities.json').find((p) => p.id === 'dalai-lama');
    expect(visible(ideology)).toBe(false);
    expect(visible(dalaiLama)).toBe(false);
  });
});

describe('dados: hinduísmo', () => {
  it('ideologias neutras (as seis religiões) também listam o hinduísmo', () => {
    const six = ['catholic', 'protestant', 'orthodox', 'judaism', 'sunni', 'buddhism'];
    const neutral = readData('ideologies.json').filter((i) => six.every((r) => i.religions.includes(r)));
    expect(neutral.length).toBeGreaterThan(0);
    for (const ideology of neutral) {
      expect(ideology.religions, ideology.id).toContain('hinduism');
    }
  });

  it('Gandhi é marcado como hinduísta', () => {
    const gandhi = readData('personalities.json').find((p) => p.id === 'mahatma-gandhi');
    expect(gandhi.religions).toEqual(['hinduism']);
  });
});

describe('profileReligion (ícone do polo Religioso na página do perfil)', () => {
  it('usa a única religião selecionável marcada', () => {
    expect(profileReligion(['sunni'])).toBe('sunni');
    expect(profileReligion(['orthodox'])).toBe('orthodox');
    expect(profileReligion(['judaism', 'only'])).toBe('judaism');
    expect(profileReligion(['hinduism'])).toBe('hinduism');
  });

  it('só com "other" usa o ícone de outra religião', () => {
    expect(profileReligion(['other'])).toBe('other');
    expect(profileReligion(['other', 'only'])).toBe('other');
    expect(profileReligion(['buddhism', 'other'])).toBe('buddhism');
  });

  it('mantém a cruz padrão sem religião ou com religiões diferentes', () => {
    expect(profileReligion([])).toBeNull();
    expect(profileReligion(undefined)).toBeNull();
    expect(profileReligion(['catholic', 'sunni'])).toBeNull();
    expect(profileReligion(['catholic', 'protestant'])).toBeNull();
  });
});

describe('islamismo dividido em vertentes (sunita e xiita)', () => {
  it('perfil de uma vertente some para a outra e aparece para a sua e para quem não escolheu', () => {
    expect(religionAllows(['sunni'], 'sunni')).toBe(true);
    expect(religionAllows(['sunni'], 'shia')).toBe(false);
    expect(religionAllows(['shia'], 'sunni')).toBe(false);
    expect(religionAllows(['shia'], null)).toBe(true);
  });

  it('perfil islâmico genérico (as duas vertentes) aparece para qualquer uma', () => {
    expect(religionAllows(['sunni', 'shia'], 'sunni')).toBe(true);
    expect(religionAllows(['sunni', 'shia'], 'shia')).toBe(true);
    expect(religionAllows(['sunni', 'shia'], 'catholic')).toBe(false);
  });

  it('"só muçulmano" (islam) vale as duas vertentes e continua escondendo as outras religiões', () => {
    expect(religionAllows(['sunni'], 'islam')).toBe(true);
    expect(religionAllows(['shia', 'only'], 'islam')).toBe(true);
    expect(religionAllows(['catholic'], 'islam')).toBe(false);
    expect(normalizeReligion('shia, Sunni,islam')).toBe('sunni,shia,islam');
  });

  it('as duas vertentes juntas usam o ícone do islamismo e uma só, o dela', () => {
    expect(profileReligion(['sunni', 'shia'])).toBe('islam');
    expect(profileReligion(['shia'])).toBe('shia');
  });

  it('nenhum perfil do catálogo ainda usa o valor antigo "islam"', () => {
    for (const file of ['personalities.json', 'countries.json', 'parties.json', 'ideologies.json']) {
      const bad = readData(file).filter((item) => (item.religions ?? []).includes('islam'));
      expect(bad.map((item) => item.id)).toEqual([]);
    }
  });
});
