import { useEffect, useState } from 'react';
import { t } from '../../i18n';
import { fetchSpectra, type SpectrumScore } from '../../services/quizApi';
import { resolveIdeologyColor } from '../../utils/ideologyColors';

// No celular o desenho tem menos largura de sobra: o octógono ocupa mais espaço e os nomes compostos quebram em duas linhas.
const WIDE = { width: 560, height: 420, radius: 150, labelGap: 22, dot: 6 };
const NARROW = { width: 350, height: 280, radius: 90, labelGap: 15, dot: 7 };
const NARROW_QUERY = '(max-width: 520px)';
const RINGS = 5;

// As compatibilidades ficam todas altas e próximas: o centro do gráfico começa na dezena abaixo da menor, para a
// inclinação aparecer. A borda é sempre 100%.
const floorOf = (scores: number[]): number => Math.max(0, Math.floor((Math.min(...scores) - 10) / 10) * 10);

// Ordem das pontas, no sentido horário a partir do topo.
const VERTEX_ORDER = ['terceira', 'ext-direita', 'direita', 'libertario', 'centro', 'anarquismo', 'esquerda', 'esq-radical'];

function useNarrow(): boolean {
  const [narrow, setNarrow] = useState(() => window.matchMedia?.(NARROW_QUERY).matches ?? false);
  useEffect(() => {
    const query = window.matchMedia?.(NARROW_QUERY);
    if (!query) return;
    const update = () => setNarrow(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return narrow;
}

/** Diagrama de radar com a inclinação do usuário a cada espectro político. */
// `print` é o PDF: tamanho fixo e, no lugar do ponto selecionado, a lista com todos os espectros.
export function SpectraRadar({ spectra, print = false }: { spectra: SpectrumScore[]; print?: boolean }) {
  const items = [...spectra].sort((a, b) => order(a.category) - order(b.category));
  const top = items.reduce((best, item) => (item.compatibility > best.compatibility ? item : best), items[0]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = items.find((item) => item.category === activeId) ?? top;
  const floor = floorOf(items.map((item) => item.compatibility));
  const narrow = useNarrow() && !print;
  const { width, height, radius: edge, labelGap, dot } = narrow ? NARROW : WIDE;
  const point = (index: number, total: number, radius: number): [number, number] => {
    const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
    return [width / 2 + Math.cos(angle) * radius, height / 2 + Math.sin(angle) * radius];
  };
  const radiusOf = (value: number) => (edge * (value - floor)) / Math.max(1, 100 - floor);
  const ring = (radius: number) => items.map((_, index) => point(index, items.length, radius).join(',')).join(' ');

  return (
    <div className="e-spectra">
      <svg viewBox={`0 0 ${width} ${height}`} role="group" aria-label={t.spectraTitle}>
        {Array.from({ length: RINGS }, (_, index) => (
          <polygon key={index} className="e-spectra-grid" points={ring((edge * (index + 1)) / RINGS)} />
        ))}
        {items.map((item, index) => {
          const [x, y] = point(index, items.length, edge);
          return <line key={item.category} className="e-spectra-grid" x1={width / 2} y1={height / 2} x2={x} y2={y} />;
        })}
        <polygon className="e-spectra-area" points={items.map((item, index) => point(index, items.length, radiusOf(item.compatibility)).join(',')).join(' ')} />
        {items.map((item, index) => {
          const color = resolveIdeologyColor(item.category).base;
          const [x, y] = point(index, items.length, radiusOf(item.compatibility));
          const [lx, ly] = point(index, items.length, edge + labelGap);
          const anchor = Math.abs(lx - width / 2) < 10 ? 'middle' : lx > width / 2 ? 'start' : 'end';
          const lines = narrow && anchor !== 'middle' ? item.category.split(' ') : [item.category];
          const show = () => setActiveId(item.category);
          return (
            <g
              key={item.category}
              className={item === active && !print ? 'e-spectra-item is-on' : 'e-spectra-item'}
              tabIndex={print ? undefined : 0}
              aria-label={`${item.category}: ${Math.round(item.compatibility)}%`}
              onMouseEnter={show}
              onFocus={show}
              onClick={show}
            >
              <circle cx={x} cy={y} r="20" fill="transparent" />
              <circle className="e-spectra-dot" cx={x} cy={y} r={item === active && !print ? dot + 2 : dot} fill={color} />
              <text x={lx} y={ly} textAnchor={anchor} dominantBaseline="middle">
                {lines.map((line, row) => (
                  <tspan key={line} x={lx} dy={row === 0 ? `${-0.6 * (lines.length - 1)}em` : '1.2em'}>
                    {line}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}
      </svg>
      {print ? (
        <ul className="e-spectra-list">
          {[...items]
            .sort((a, b) => b.compatibility - a.compatibility)
            .map((item) => (
              <li key={item.category}>
                <i style={{ background: resolveIdeologyColor(item.category).base }} />
                <b>{item.category}</b>
                <strong>{Math.round(item.compatibility)}%</strong>
                <span>{t.spectraClosest(item.ideologyName)}</span>
              </li>
            ))}
        </ul>
      ) : (
        <p className="e-spectra-info" aria-live="polite">
          <i style={{ background: resolveIdeologyColor(active.category).base }} />
          <strong>
            {active.category}: {Math.round(active.compatibility)}%
          </strong>
          <span>{t.spectraClosest(active.ideologyName)}</span>
        </p>
      )}
    </div>
  );
}

function order(category: string): number {
  const key = resolveIdeologyColor(category).key;
  return VERTEX_ORDER.indexOf(key);
}

export function SpectraSection({ vector, religion }: { vector: number[]; religion: string | null }) {
  const [spectra, setSpectra] = useState<SpectrumScore[] | null>(null);
  const key = `${vector.join(',')}|${religion}`;

  useEffect(() => {
    let current = true;
    fetchSpectra(vector, religion)
      .then((data) => current && setSpectra(data))
      .catch(() => current && setSpectra(null));
    return () => {
      current = false;
    };
    // `key` resume o vetor e a religião.
  }, [key]);

  return (
    <section className="e-panel" id="espectros" data-reveal>
      <h2>{t.spectraTitle}</h2>
      {spectra && spectra.length > 2 && <SpectraRadar spectra={spectra} />}
    </section>
  );
}
