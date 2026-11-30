import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { MAP_REGIONS } from '../src/utils/countryMapData';

// Cada contorno de src/data/map já tem um `id` reservado (o do catálogo ou o que o país terá). Um país novo cadastrado com
// esse id aparece pintado no mapa sem mudar mais nada; estes testes avisam quando o id usado não bate.
const read = (url: string) => JSON.parse(readFileSync(new URL(url, import.meta.url), 'utf8'));

const shapesOf = (region: string): { id: string }[] => read(`../src/data/map/${region}.json`).shapes;
const members: Record<string, string[]> = read('../src/data/map/members.json');
const countries: { id: string; historical: boolean; region?: boolean }[] = read('../../backend/src/main/resources/data/countries.json');

// Não são países: não têm contorno próprio.
const WITHOUT_SHAPE = ['uniao-europeia'];

describe('mapa de compatibilidade e catálogo', () => {
  it('todo país atual do catálogo tem um contorno com o mesmo id (veja os ids em src/data/map)', () => {
    const drawn = new Set(MAP_REGIONS.flatMap((region) => shapesOf(region).map((shape) => shape.id)));
    const missing = countries
      .filter((country) => !country.historical && !country.region && !WITHOUT_SHAPE.includes(country.id))
      .map((country) => country.id)
      .filter((id) => !drawn.has(id));
    expect(missing).toEqual([]);
  });

  it('members.json lista os mesmos ids dos contornos de cada região, na ordem das abas', () => {
    expect(Object.keys(members)).toEqual([...MAP_REGIONS]);
    for (const region of MAP_REGIONS) {
      expect(members[region]).toEqual([...new Set(shapesOf(region).map((shape) => shape.id))].sort());
    }
  });
});
