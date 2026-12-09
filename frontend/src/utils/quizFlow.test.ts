import { describe, expect, it } from 'vitest';
import { ADVERTISED_QUESTIONS, SEGMENTS, buildFlow, flowPosition, flowProgress, segmentStart, themeSegments } from './quizFlow';
import type { ArchetypeQuestion } from '../types/quiz';

const step = (id: string, theme?: string): ArchetypeQuestion => ({ id, theme, label: '', text: '', options: [] });
const nineThemes = ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't9'];
const nineRoots = nineThemes.map((id) => step(id, id));
const nineSteps = [...nineRoots, step('religiao')];

describe('themeSegments', () => {
  it('starts the nine themes at nine of the twelve nodes, skipping the first and spreading evenly', () => {
    expect(themeSegments(9)).toEqual([1, 2, 3, 5, 6, 7, 9, 10, 11]);
  });

  it('never leaves the twelve nodes', () => {
    expect(themeSegments(20).every((segment) => segment >= 1 && segment <= SEGMENTS - 1)).toBe(true);
    expect(themeSegments(0)).toEqual([]);
  });
});

describe('segmentStart', () => {
  it('splits the common questions into twelve equal nodes', () => {
    expect([0, 1, 11].map((segment) => segmentStart(24, segment))).toEqual([0, 2, 22]);
    expect(segmentStart(48, 3)).toBe(12);
    expect(segmentStart(240, 6)).toBe(120);
  });
});

describe('buildFlow', () => {
  it('puts each theme right before the first question of its node and the religion step at the end', () => {
    const flow = buildFlow(24, nineSteps, nineThemes);
    const at = (id: number) => flow.findIndex((entry) => entry.kind === 'step' && entry.index === id);
    // Node 1 começa na pergunta 2 (índice 2): o tema 0 vem logo antes dela.
    const second = flow.findIndex((entry) => entry.kind === 'question' && entry.index === 2);
    expect(at(0)).toBe(second - 1);
    // O quiz abre com perguntas comuns, não com um tema.
    expect(flow[0]).toEqual({ kind: 'question', index: 0 });
    expect(flow.at(-1)).toEqual({ kind: 'step', index: 9 });
  });

  it('keeps every common question in order', () => {
    const questions = buildFlow(24, nineSteps, nineThemes).filter((entry) => entry.kind === 'question');
    expect(questions.map((entry) => entry.index)).toEqual(Array.from({ length: 24 }, (_, index) => index));
  });

  it('keeps the follow-up questions of a theme together, right after the first one', () => {
    const steps = [step('t1', 't1'), step('t1-1', 't1'), step('religiao')];
    const flow = buildFlow(24, steps, ['t1']);
    const first = flow.findIndex((entry) => entry.kind === 'step' && entry.index === 0);
    expect(flow[first + 1]).toEqual({ kind: 'step', index: 1 });
  });
});

describe('flowPosition', () => {
  it('finds where a question or a step sits in the sequence', () => {
    const flow = buildFlow(24, nineSteps, nineThemes);
    expect(flowPosition(flow, { kind: 'question', index: 5 })).toBe(flow.findIndex((entry) => entry.kind === 'question' && entry.index === 5));
    expect(flowPosition(flow, { kind: 'step', index: 99 })).toBe(-1);
  });
});

describe('flowProgress', () => {
  const flow = buildFlow(24, nineSteps, nineThemes);
  const steps9Counted = (position: number) => flow[position].kind === 'step';
  const progress = (position: number, advertised = 36) => flowProgress(flow, nineSteps, nineThemes, 24, position, advertised);

  it('starts at 1 and ends exactly on the advertised total', () => {
    expect(progress(0)).toMatchObject({ current: 1, total: 36 });
    expect(progress(flow.length - 1)).toMatchObject({ current: 36, total: 36 });
    expect(progress(flow.length - 1).before).toBeLessThan(1);
  });

  it('never goes back and never leaves 1..total', () => {
    const values = flow.map((_, position) => progress(position).current);
    expect(values).toEqual([...values].sort((a, b) => a - b));
    expect(Math.min(...values)).toBeGreaterThanOrEqual(1);
    expect(Math.max(...values)).toBe(36);
  });

  it('counts one by one inside a node, so no two screens in a row show the same number', () => {
    const counted = flow
      .map((_, position) => position)
      .filter((position) => flow[position].kind === 'question' || steps9Counted(position));
    const values = counted.map((position) => progress(position).current);
    expect(new Set(values).size).toBe(values.length);
  });

  it('opens each node on 1 + 3 per previous node (the first node has no theme, so it shows only 1 and 2)', () => {
    // O nó 1 (a partir da pergunta 2) abre com o tema 0, e o nó 3 com o tema 2: 4 e 10 de 36.
    expect(progress(flowPosition(flow, { kind: 'step', index: 0 })).current).toBe(4);
    expect(progress(flowPosition(flow, { kind: 'step', index: 2 })).current).toBe(10);
  });

  it('keeps the bar fraction in step with the nodes and monotonic', () => {
    const fractions = flow.map((_, position) => progress(position).before);
    expect(fractions).toEqual([...fractions].sort((a, b) => a - b));
    expect(fractions[0]).toBe(0);
  });

  it('stays put on the follow-up questions of a theme', () => {
    const steps = [step('t1', 't1'), step('t1-1', 't1'), step('t1-1-1', 't1'), step('religiao')];
    const own = buildFlow(24, steps, ['t1']);
    const at = (id: number) => own.findIndex((entry) => entry.kind === 'step' && entry.index === id);
    const p = (id: number) => flowProgress(own, steps, ['t1'], 24, at(id), 36);
    expect(p(1)).toEqual(p(0));
    expect(p(2)).toEqual(p(0));
  });

  it('advertises 36, 60 and 240 for the three versions', () => {
    expect(ADVERTISED_QUESTIONS).toEqual({ short: 36, extended: 60, extreme: 240 });
  });

  it('keeps the real count when there is no advertised number', () => {
    expect(flowProgress(flow, nineSteps, nineThemes, 24, flow.length - 1).total).toBe(24 + 9 + 1);
  });
});

describe('region step', () => {
  const withRegion = [step('regiao'), ...nineSteps];

  it('opens the quiz before the first question and does not count toward the total', () => {
    const flow = buildFlow(24, withRegion, nineThemes);
    expect(flow[0]).toEqual({ kind: 'step', index: 0 });
    expect(flow[1]).toEqual({ kind: 'question', index: 0 });
    const atRegion = flowProgress(flow, withRegion, nineThemes, 24, 0, ADVERTISED_QUESTIONS.short);
    const atFirst = flowProgress(flow, withRegion, nineThemes, 24, 1, ADVERTISED_QUESTIONS.short);
    expect(atRegion.current).toBe(1);
    expect(atFirst.current).toBe(1);
    expect(flowProgress(flow, withRegion, nineThemes, 24, flow.length - 1, ADVERTISED_QUESTIONS.short).current).toBe(36);
  });
});

describe('flowProgress in the 240 version', () => {
  it('counts only the common questions, so the counter starts at 1 and ends at 240', () => {
    const steps = [step('regiao'), ...nineRoots, step('religiao')];
    const flow = buildFlow(240, steps, nineThemes);
    const shown = flow.map((_, index) => flowProgress(flow, steps, nineThemes, 240, index, 240).current);
    expect(shown[0]).toBe(1);
    expect(Math.min(...shown)).toBeGreaterThanOrEqual(1);
    expect(shown.at(-1)).toBe(240);
    expect(shown.every((value, index) => index === 0 || value >= shown[index - 1])).toBe(true);
  });
});
