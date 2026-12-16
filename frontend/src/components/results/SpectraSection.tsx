import { useEffect, useState, type CSSProperties } from 'react';
import { t } from '../../i18n';
import { fetchSpectra, type SpectrumScore } from '../../services/quizApi';
import { resolveIdeologyColor } from '../../utils/ideologyColors';

// Medidas do desenho: o miolo leva o texto, as fatias crescem dele até a borda.
const SIZE = 320;
const INNER = 58;
const OUTER = 158;
const GAP = 0.04; // meio vão entre fatias, em radianos
const MIN_FILL = 0.14; // a menor fatia continua visível

// As compatibilidades ficam todas altas e próximas: o preenchimento começa na dezena abaixo da menor, para a
// inclinação aparecer. A borda é sempre 100%.
const floorOf = (scores: number[]): number => Math.max(0, Math.floor((Math.min(...scores) - 10) / 10) * 10);

// Ordem das fatias, no sentido horário a partir do topo. A lista ao lado vai por porcentagem.
const WHEEL_ORDER = ['ext-direita', 'direita', 'libertario', 'centro', 'anarquismo', 'esquerda', 'esq-radical', 'terceira'];
const wheelPosition = (item: SpectrumScore) => WHEEL_ORDER.indexOf(resolveIdeologyColor(item.category).key);

function wedge(index: number, total: number, outer: number): string {
  const step = (Math.PI * 2) / total;
  const from = index * step - Math.PI / 2 + GAP;
  const to = from + step - GAP * 2;
  const at = (angle: number, radius: number) => `${(SIZE / 2 + Math.cos(angle) * radius).toFixed(2)} ${(SIZE / 2 + Math.sin(angle) * radius).toFixed(2)}`;
  return `M ${at(from, INNER)} L ${at(from, outer)} A ${outer} ${outer} 0 0 1 ${at(to, outer)} L ${at(to, INNER)} A ${INNER} ${INNER} 0 0 0 ${at(from, INNER)} Z`;
}

/** Gráfico de fatias com a inclinação do usuário a cada espectro político, e a lista ao lado. */
// `print` é o PDF: nada fica selecionado além do primeiro colocado.
export function SpectraChart({ spectra, print = false }: { spectra: SpectrumScore[]; print?: boolean }) {
  const items = [...spectra].sort((a, b) => b.compatibility - a.compatibility);
  const slices = [...items].sort((a, b) => wheelPosition(a) - wheelPosition(b));
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = items.find((item) => item.category === activeId) ?? items[0];
  const floor = floorOf(items.map((item) => item.compatibility));
  const fillOf = (value: number) => MIN_FILL + ((1 - MIN_FILL) * (value - floor)) / Math.max(1, 100 - floor);
  const stateOf = (item: SpectrumScore) => (item === active && !print ? ' is-on' : '');
  const handlers = (item: SpectrumScore) => {
    const show = () => setActiveId(item.category);
    return print ? {} : { onMouseEnter: show, onFocus: show, onClick: show };
  };
  const colorOf = (item: SpectrumScore) => ({ '--spec': resolveIdeologyColor(item.category).base }) as CSSProperties;

  return (
    <div className="e-spectra">
      <div className="e-spectra-wheel" style={colorOf(active)}>
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
          {slices.map((item, index) => (
            <g key={item.category} className={`e-spectra-slice${stateOf(item)}`} style={colorOf(item)} {...handlers(item)}>
              <path className="e-spectra-track" d={wedge(index, items.length, OUTER)} />
              <path className="e-spectra-fill" d={wedge(index, items.length, INNER + (OUTER - INNER) * fillOf(item.compatibility))} />
            </g>
          ))}
        </svg>
        <div className="e-spectra-center">
          <strong>{Math.round(active.compatibility)}%</strong>
          <b>{active.category}</b>
        </div>
      </div>
      <ol className="e-spectra-list">
        {items.map((item) => (
          <li
            key={item.category}
            className={stateOf(item).trim() || undefined}
            style={colorOf(item)}
            tabIndex={print ? undefined : 0}
            title={print ? undefined : t.spectraClosest(item.ideologyName)}
            {...handlers(item)}
          >
            <i />
            <p>
              <b>{item.category}</b> <span>{item.ideologyName}</span>
            </p>
            <strong>{Math.round(item.compatibility)}%</strong>
            <em aria-hidden="true">
              <u style={{ width: `${fillOf(item.compatibility) * 100}%` }} />
            </em>
          </li>
        ))}
      </ol>
    </div>
  );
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
      {spectra && spectra.length > 2 && <SpectraChart spectra={spectra} />}
    </section>
  );
}
