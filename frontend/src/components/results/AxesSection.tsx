import { useState, type CSSProperties, type KeyboardEvent } from 'react';
import { t } from '../../i18n';
import type { Axis, AxisResult } from '../../types/quiz';
import { PoleIcon } from '../AxisIcon';
import type { Religion } from '../../utils/religion';
import { pct } from '../editorial/primitives';

// Ordem de exibição em duas colunas (leitura por linhas): esquerda | direita.
export const DISPLAY_ORDER = [
  'estrutura', 'economia',
  'representacao', 'controle',
  'poder', 'comercio',
  'imigracao', 'religiao',
  'diplomacia', 'moral',
  'intervencao', 'tecnologia'
];

// Posicao na grade de duas colunas (desktop); no mobile vale a ordem original.
export function displayRank(axisId: string) {
  const index = DISPLAY_ORDER.indexOf(axisId);
  return index === -1 ? DISPLAY_ORDER.length : index;
}

const BALANCED_COLOR = '#9C988C';

interface AxesSectionProps {
  axes: Axis[];
  results: Map<string, AxisResult>;
  religion?: Religion | null;
  /** Quando a pessoa tem as respostas guardadas neste navegador, abre a edição delas. */
  onEditAnswers?: () => void;
  /** Simulação livre: recebe o % do polo esquerdo de cada eixo e carrega os resultados dessa combinação. */
  onSimulate?: (leftPercents: Record<string, number>) => void | Promise<void>;
  onRevert?: () => void;
}

// Mesmo resultado com o ponto movido: só o que a linha do eixo mostra (polo dominante e porcentagens).
function withLeftPercent(result: AxisResult, left: number): AxisResult {
  const leftWins = left >= 50;
  return {
    ...result,
    leftPercent: left,
    rightPercent: 100 - left,
    dominantPole: leftWins ? result.leftPole : result.rightPole
  };
}

export function AxesSection({ axes, results, religion, onEditAnswers, onSimulate, onRevert }: AxesSectionProps) {
  const [draft, setDraft] = useState<Record<string, number> | null>(null);
  const [applying, setApplying] = useState(false);

  function startSimulation() {
    const initial: Record<string, number> = {};
    results.forEach((result, axisId) => {
      initial[axisId] = Math.round(result.leftPercent);
    });
    setDraft(initial);
  }

  async function applySimulation() {
    if (!draft || !onSimulate || applying) {
      return;
    }
    setApplying(true);
    try {
      await onSimulate(draft);
      setDraft(null);
    } finally {
      setApplying(false);
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!draft) {
      return;
    }
    if (event.key === 'Escape') {
      setDraft(null);
    } else if (event.key === 'Enter' && !(event.target instanceof HTMLButtonElement)) {
      event.preventDefault();
      void applySimulation();
    }
  }

  return (
    <section className={draft ? 'e-panel e-simulating' : 'e-panel'} id="eixos-resultado" onKeyDown={onKeyDown}>
      <h2 className="e-sec-title">
        {t.axesSectionTitle}
      </h2>
      <ul className="e-axes-list">
        {axes.map((axis) => {
          const result = results.get(axis.id);
          if (!result) {
            return null;
          }
          return draft ? (
            <AxisRow
              key={axis.id}
              axis={axis}
              result={withLeftPercent(result, draft[axis.id] ?? result.leftPercent)}
              religion={religion}
              onDrag={(left) => setDraft((current) => (current ? { ...current, [axis.id]: left } : current))}
            />
          ) : (
            <AxisRow key={axis.id} axis={axis} result={result} religion={religion} />
          );
        })}
      </ul>
      {(onEditAnswers || onSimulate) && (
        <div className="e-axes-edit">
          {draft ? (
            <>
              <button className="e-axes-edit-btn" type="button" onClick={() => setDraft(null)} disabled={applying}>
                {t.simulateCancel}
              </button>
              <button className="e-axes-apply-btn" type="button" onClick={() => void applySimulation()} disabled={applying}>
                {t.simulateApply}
              </button>
            </>
          ) : (
            <>
              {onRevert && (
                <button className="e-axes-apply-btn" type="button" onClick={onRevert}>
                  {t.simulateRevert}
                </button>
              )}
              {onSimulate && (
                <button className="e-axes-edit-btn" type="button" onClick={startSimulation}>
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4">
                      <path d="M18 31h20V5" />
                      <path d="M30 21H10v22m34-32l-6-6l-6 6" />
                      <path d="m16 37l-6 6l-6-6" />
                    </g>
                  </svg>
                  {t.simulateButton}
                </button>
              )}
              {onEditAnswers && (
                <button className="e-axes-edit-btn" type="button" onClick={onEditAnswers}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m5 16l-1 4l4-1L19.586 7.414a2 2 0 0 0 0-2.828l-.172-.172a2 2 0 0 0-2.828 0zM15 6l3 3m-5 11h8"
                    />
                  </svg>
                  {t.editAnswersButton}
                </button>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}

// Mesma regra do backend (distância < 7.5 do centro) — independe do idioma do rótulo.
export function axisLeaning(axis: Axis, result: AxisResult) {
  const balanced = Math.abs(result.rightPercent - 50) < 7.5;
  const rightWins = !balanced && result.dominantPole === result.rightPole;
  const leftWins = !balanced && !rightWins;
  const accent = balanced ? BALANCED_COLOR : rightWins ? axis.rightColor : axis.leftColor;
  return { balanced, rightWins, leftWins, accent };
}

export function AxisRow({
  axis,
  result,
  religion,
  onDrag
}: {
  axis: Axis;
  result: AxisResult;
  religion?: Religion | null;
  /** Simulação: a pessoa arrasta o ponto; recebe o novo % do polo esquerdo. */
  onDrag?: (leftPercent: number) => void;
}) {
  const { balanced: nearCenter, rightWins, leftWins, accent } = axisLeaning(axis, result);
  const balanced = nearCenter && !onDrag;
  const winnerPct = pct(rightWins ? result.rightPercent : result.leftPercent);
  const dotAt = Math.max(0, Math.min(100, result.rightPercent));

  const style = { '--ac': accent, '--al': axis.leftColor, '--ar': axis.rightColor, '--rank': displayRank(axis.id) } as CSSProperties;

  return (
    <li className="e-axis-row" style={style}>
      <div className="e-axis-row-head">
        <h3>{result.label}</h3>
        <span className="e-axis-value">{balanced ? (
          result.intensity
        ) : (
          <>
            <strong>{winnerPct}%</strong> <span>{result.dominantPole}</span>
          </>
        )}</span>
      </div>
      <div
        className="e-atrack"
        role="img"
        aria-label={`${result.label}: ${result.leftPole} ${pct(result.leftPercent)}%, ${result.rightPole} ${pct(result.rightPercent)}%`}
      >
        <i className="e-afill" style={{ left: `${Math.min(dotAt, 50)}%`, width: `${Math.abs(dotAt - 50)}%` }} />
        <span className="e-amid" />
        <span className="e-adot" style={{ left: `${dotAt}%` }} />
        {onDrag && (
          <input
            className="e-asim"
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(result.rightPercent)}
            aria-label={result.label}
            onChange={(event) => onDrag(100 - Number(event.target.value))}
          />
        )}
      </div>
      <div className="e-axis-poles">
        <div className={leftWins ? 'e-pole e-left e-win' : 'e-pole e-left'}>
          <PoleIcon axisId={axis.id} side="left" className="e-ico" />
          <b>{result.leftPole}</b>
        </div>
        <div className={rightWins ? 'e-pole e-right e-win' : 'e-pole e-right'}>
          <b>{result.rightPole}</b>
          <PoleIcon axisId={axis.id} side="right" className="e-ico" religion={religion} />
        </div>
      </div>
    </li>
  );
}
