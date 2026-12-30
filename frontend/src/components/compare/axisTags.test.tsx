import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import type { Axis, CompareProfile } from '../../types/quiz';
import { AxisTags, clusterIndexes, spreadTags } from './axisTags';

const axis = { id: 'economia', label: 'Economia', leftPole: 'Público', rightPole: 'Privado', leftColor: '#000', rightColor: '#fff' } as unknown as Axis;
const person = (id: string, value: number): CompareProfile =>
  ({ item: { id, type: 'person', name: `Pessoa ${id}`, initials: id.toUpperCase(), category: 'Esquerda' }, vector: { economia: value } }) as unknown as CompareProfile;

describe('clusterIndexes', () => {
  it('junta quem está a menos de 12 pontos do primeiro do grupo', () => {
    expect(clusterIndexes([50, 52, 80, 55, 20])).toEqual([[4], [0, 1, 3], [2]]);
    expect(clusterIndexes([10, 30])).toEqual([[0], [1]]);
  });
});

describe('AxisTags', () => {
  it('três pessoas juntas viram uma etiqueta "Vocês", não "Vocês dois"', () => {
    const html = renderToStaticMarkup(<AxisTags axis={axis} profiles={[person('a', 50), person('b', 51), person('c', 52)]} />);
    expect(html.match(/is-both/g)).toHaveLength(1);
    expect(html).toContain('>Vocês<');
    expect(html).not.toContain('dois');
  });

  it('duas pessoas juntas continuam com o rótulo das duas', () => {
    const html = renderToStaticMarkup(<AxisTags axis={axis} profiles={[person('a', 50), person('b', 52)]} />);
    expect(html.match(/is-both/g)).toHaveLength(1);
  });

  it('quatro pessoas, duas juntas: uma etiqueta do grupo e duas individuais', () => {
    const html = renderToStaticMarkup(<AxisTags axis={axis} profiles={[person('a', 10), person('b', 11), person('c', 50), person('d', 90)]} />);
    expect(html.match(/e-cp-pin/g)).toHaveLength(3);
    expect(html.match(/is-both/g)).toHaveLength(1);
  });
});

describe('spreadTags', () => {
  it('separa duas etiquetas que se cobrem sem sair da trilha', () => {
    expect(spreadTags([18, 40], [90, 80], -14, 300)).toEqual([31, 120]);
  });

  it('empurra para a esquerda quem encosta na ponta direita', () => {
    expect(spreadTags([250, 285], [90, 80], -14, 300)).toEqual([171, 260]);
  });

  it('não mexe em quem já tem espaço', () => {
    expect(spreadTags([60, 220], [80, 80], -14, 300)).toEqual([60, 220]);
  });
});
