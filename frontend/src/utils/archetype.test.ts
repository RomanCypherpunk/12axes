import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ARCHETYPES, describeInThird } from '../data/archetypes';
import type { AxisResult } from '../types/quiz';
import { allyAndRival, findArchetypes } from './archetype';

const ORDER = ['estrutura', 'representacao', 'poder', 'imigracao', 'diplomacia', 'intervencao', 'economia', 'controle', 'comercio', 'religiao', 'moral', 'tecnologia'];
const results = (values: readonly number[]) =>
  new Map(ORDER.map((axisId, i) => [axisId, { axisId, leftPercent: values[i] } as AxisResult]));

describe('findArchetypes', () => {
  it('has 17 archetypes, each with art and every language', () => {
    expect(ARCHETYPES).toHaveLength(17);
    for (const a of ARCHETYPES) {
      expect(existsSync(`public/archetypes/${a.id}.jpg`), a.id).toBe(true);
      expect(a.centroid).toHaveLength(12);
      for (const text of (['pt', 'en', 'es', 'de', 'fr', 'it', 'ru', 'zh', 'hi', 'ja'] as const).map((lang) => a[lang])) {
        expect(text.name && text.description).toBeTruthy();
        expect([text.political, text.social, text.economic].map((tags) => tags.length)).toEqual([3, 3, 3]);
      }
    }
  });

  it('returns each archetype for its own centre, with a different second one', () => {
    for (const a of ARCHETYPES) {
      const [primary, secondary] = findArchetypes(results(a.centroid))!;
      expect(primary.id).toBe(a.id);
      expect(secondary.id).not.toBe(a.id);
    }
  });

  it('ranks by compatibility, not only by distance', () => {
    // Guardião da Tradição é o mais próximo em distância; Monarca das Máquinas, o mais compatível.
    const [primary, secondary] = findArchetypes(results([70.6, 22.3, 65.7, 85.1, 82, 29.6, 19.4, 24.6, 44.7, 37.4, 17.7, 70.6]))!;
    expect([primary.id, secondary.id]).toEqual(['monarca-das-maquinas', 'guardiao-da-tradicao']);
  });

  it('keeps the Conciliador when it is the nearest by distance', () => {
    expect(findArchetypes(results(Array(12).fill(50)))![0].id).toBe('conciliador');
  });

  it('returns null when an axis is missing', () => {
    const partial = results(ARCHETYPES[0].centroid);
    partial.delete('moral');
    expect(findArchetypes(partial)).toBeNull();
  });
});

describe('allyAndRival', () => {
  it('returns the closest and the farthest other archetype', () => {
    const byId = (id: string) => ARCHETYPES.find((a) => a.id === id)!;
    const [ally, rival] = allyAndRival(byId('capitao-da-liberdade'));
    expect([ally.id, rival.id]).toEqual(['cavaleiro-do-mercado', 'comissario-vermelho']);
    for (const a of ARCHETYPES) {
      const [friend, foe] = allyAndRival(a);
      expect(new Set([a.id, friend.id, foe.id]).size, a.id).toBe(3);
    }
  });
});

describe('describeInThird', () => {
  it('troca o "você" pelo nome em todos os idiomas, sem sobrar segunda pessoa', () => {
    const you = { pt: /Você/, en: /\b[Yy]ou\b/, es: /Crees|Prefieres|Desconfías/, de: /\bDu\b/, fr: /\bTu\b/, it: /Credi |Preferisci|Diffidi/, ru: /(^|\s)Вы\s/, zh: /你/, hi: /आप/, ja: /あなた/ } as const;
    for (const a of ARCHETYPES) {
      for (const lang of Object.keys(you) as (keyof typeof you)[]) {
        const text = describeInThird(a, lang, 'Keynes');
        expect(text.startsWith('Keynes'), `${lang} ${a.id}`).toBe(true);
        expect(text, `${lang} ${a.id}`).not.toMatch(you[lang]);
      }
    }
  });
});
