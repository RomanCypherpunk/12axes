import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ResultsNav } from './ResultsNav';

describe('ResultsNav', () => {
  it('grátis: seções, "Análise completa" travada e o grupo Comparativo no fim', () => {
    const html = renderToStaticMarkup(<ResultsNav premiumTarget="relatorio-completo" />);
    expect(html.indexOf('href="#relatorio-completo"')).toBeLessThan(html.indexOf('Comparativo'));
    expect(html.indexOf('Comparativo')).toBeLessThan(html.lastIndexOf('href="#comparar-pessoa"'));
    expect(html.indexOf('href="#comparar-pessoa"')).toBeLessThan(html.indexOf('href="#comparar"'));
    expect(html).not.toContain('href="#premium-eixos"');
  });

  it('com o relatório: grupo Relatório completo e depois Comparativo', () => {
    const html = renderToStaticMarkup(<ResultsNav premium />);
    expect(html.indexOf('Relatório completo')).toBeLessThan(html.lastIndexOf('href="#premium-eixos"'));
    expect(html.indexOf('href="#premium-paises"')).toBeLessThan(html.indexOf('Comparativo'));
    expect(html).toContain('Outra pessoa');
    expect(html).toContain('Análise comparativa');
  });

  it('só a gaveta da seção em leitura fica aberta', () => {
    const html = renderToStaticMarkup(<ResultsNav premium />);
    expect(html.match(/e-toc-drawer e-open/g)).toHaveLength(1);
    expect(html.indexOf('e-toc-drawer e-open')).toBeLessThan(html.indexOf('Seu perfil'));
  });

  it('na wiki (only) não mostra o comparativo', () => {
    expect(renderToStaticMarkup(<ResultsNav only={['eixos-resultado']} />)).not.toContain('Comparativo');
  });
});
