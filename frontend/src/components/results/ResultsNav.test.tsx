import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ResultsNav } from './ResultsNav';

describe('ResultsNav', () => {
  it('grátis: seções, "Análise completa" travada e o grupo Comparativo no fim', () => {
    const html = renderToStaticMarkup(<ResultsNav premiumTarget="relatorio-completo" />);
    expect(html.indexOf('href="#relatorio-completo"')).toBeLessThan(html.indexOf('Comparativo'));
    expect(html.indexOf('Comparativo')).toBeLessThan(html.indexOf('href="#comparar-pessoa"'));
    expect(html.indexOf('href="#comparar-pessoa"')).toBeLessThan(html.indexOf('href="#comparar"'));
    expect(html).not.toContain('Relatório completo');
  });

  it('com o relatório: grupo Relatório completo e depois Comparativo', () => {
    const html = renderToStaticMarkup(<ResultsNav premium />);
    expect(html.indexOf('Relatório completo')).toBeLessThan(html.indexOf('href="#premium-eixos"'));
    expect(html.indexOf('href="#premium-paises"')).toBeLessThan(html.indexOf('Comparativo'));
    expect(html).toContain('Outra pessoa');
    expect(html).toContain('Análise comparativa');
  });

  it('na wiki (only) não mostra o comparativo', () => {
    expect(renderToStaticMarkup(<ResultsNav only={['eixos-resultado']} />)).not.toContain('Comparativo');
  });
});
