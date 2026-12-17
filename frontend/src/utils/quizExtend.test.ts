import { describe, expect, it } from 'vitest';
import type { Question } from '../types/quiz';
import { continuedCount } from './quizFlow';
import { extendQuestions } from './quizSelection';

const pool = ['a', 'b'].flatMap((axisId) =>
  Array.from({ length: 10 }, (_, i) => ({ id: `${axisId}_${i}`, axisId, agreePole: i % 2 ? 'RIGHT' : 'LEFT', text: '', weight: 1 }) as Question)
);

describe('extendQuestions', () => {
  it('keeps the answered ones first and fills each axis to four, two per pole', () => {
    const kept = ['a_0', 'a_1', 'b_2', 'b_3'];
    const next = extendQuestions(pool, kept, 'extended');
    expect(next.slice(0, 4).map((q) => q.id)).toEqual(kept);
    expect(next).toHaveLength(8);
    expect(new Set(next.map((q) => q.id)).size).toBe(8);
    for (const axisId of ['a', 'b']) {
      expect(next.filter((q) => q.axisId === axisId && q.agreePole === 'LEFT')).toHaveLength(2);
    }
  });

  it('replaces a question that left the pool and takes the whole pool for the extreme version', () => {
    expect(extendQuestions(pool, ['a_0', 'removed'], 'extended')).toHaveLength(8);
    const all = extendQuestions(pool, ['b_5'], 'extreme');
    expect(all[0].id).toBe('b_5');
    expect(all).toHaveLength(pool.length);
  });
});

describe('continuedCount', () => {
  it('starts at the previous advertised total and closes at the next one', () => {
    expect(continuedCount('extended', 24)).toBe(36);
    expect(continuedCount('extended', 0)).toBe(60);
    expect(continuedCount('extreme', 192)).toBe(60);
    expect(continuedCount('extreme', 0)).toBe(240);
    expect(continuedCount('extreme', Infinity)).toBe(60);
  });
});
