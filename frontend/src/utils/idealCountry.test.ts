import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { IDEAL_COUNTRIES } from '../data/idealCountries';
import type { AxisResult } from '../types/quiz';
import { AXES } from './archetype';
import { findIdealCountry, findOppositeIdealCountry } from './idealCountry';

const results = (values: readonly number[]) =>
  new Map(AXES.map((axisId, i) => [axisId, { axisId, leftPercent: values[i] } as AxisResult]));

describe('findIdealCountry', () => {
  it('has 19 countries, each with art, a colour and a Portuguese text', () => {
    expect(IDEAL_COUNTRIES).toHaveLength(19);
    expect(new Set(IDEAL_COUNTRIES.map((c) => c.id)).size).toBe(19);
    for (const c of IDEAL_COUNTRIES) {
      expect(existsSync(`public/ideal-countries/${c.id}.jpg`), c.id).toBe(true);
      expect(c.centroid, c.id).toHaveLength(12);
      expect(c.color).toMatch(/^#[0-9A-F]{6}$/);
      expect(c.hue).toBeGreaterThanOrEqual(0);
      expect(c.hue).toBeLessThan(360);
      expect(c.name).toBeTruthy();
      expect(c.description.startsWith('Suas ideias descrevem alguém que almeja uma sociedade ')).toBe(true);
    }
  });

  it('returns each country for its own centre', () => {
    for (const c of IDEAL_COUNTRIES) expect(findIdealCountry(results(c.centroid))!.id).toBe(c.id);
  });

  it('keeps the centrist country when it is the nearest by distance', () => {
    const centrist = IDEAL_COUNTRIES.find((c) => c.id === 'republica-do-equilibrio-civico')!;
    expect(findIdealCountry(results(centrist.centroid.map((v) => v + 2)))!.id).toBe(centrist.id);
  });

  it('returns null when an axis is missing', () => {
    const partial = results(IDEAL_COUNTRIES[0].centroid);
    partial.delete('moral');
    expect(findIdealCountry(partial)).toBeNull();
  });
});

describe('findOppositeIdealCountry', () => {
  it('is never the country itself and is stable for the same input', () => {
    for (const c of IDEAL_COUNTRIES) {
      const opposite = findOppositeIdealCountry(results(c.centroid))!;
      expect(opposite.id).not.toBe(c.id);
      expect(findOppositeIdealCountry(results(c.centroid))!.id).toBe(opposite.id);
    }
  });

  it('is the least compatible one: a libertarian city is opposed by a state-controlled or authoritarian country, never by a market one', () => {
    const libertarian = IDEAL_COUNTRIES.find((c) => c.id === 'cidade-privada-libertaria')!;
    expect(['estado-do-progresso-coletivo', 'estado-de-desenvolvimento-nacional', 'imperio-da-ordem-divina', 'imperio-da-tradicao-eterna']).toContain(findOppositeIdealCountry(results(libertarian.centroid))!.id);
  });

  it('returns null when an axis is missing', () => {
    const partial = results(IDEAL_COUNTRIES[0].centroid);
    partial.delete('moral');
    expect(findOppositeIdealCountry(partial)).toBeNull();
  });
});
