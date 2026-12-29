import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { CONFLICT_TEXTS, type ConflictId } from '../../data/conflictTexts';
import { LANG, t } from '../../i18n';
import type { ConflictResult } from '../../types/quiz';
import { ConflictFlags, type ConflictFlagId } from './conflictFlags';

/**
 * Cor e bandeiras de cada lado: [esquerdo, direito].
 * A ordem das chaves é a da tela: no desktop, três descem pela coluna esquerda e três pela direita.
 */
const SIDES: Record<ConflictId, [{ color: string; flags: ConflictFlagId[] }, { color: string; flags: ConflictFlagId[] }]> = {
  'ordem-mundial': [
    { color: '#9A6700', flags: ['china', 'russia', 'ira'] },
    { color: '#1F6F8B', flags: ['eua', 'ue', 'ucrania'] }
  ],
  'taiwan-china': [
    { color: '#C0272D', flags: ['china'] },
    { color: '#0F7B5F', flags: ['taiwan'] }
  ],
  'guerra-fria': [
    { color: '#B3261E', flags: ['urss'] },
    { color: '#1F4E9C', flags: ['eua'] }
  ],
  'segunda-guerra': [
    { color: '#1D6FB8', flags: ['eua', 'reino-unido', 'urss'] },
    { color: '#4A4A45', flags: ['alemanha-1939', 'italia', 'japao'] }
  ],
  'primeira-guerra': [
    // A França e a Rússia czarista usam as mesmas tricolores de hoje.
    { color: '#2F6F4F', flags: ['reino-unido', 'franca-revolucionaria', 'russia'] },
    { color: '#7A4A21', flags: ['imperio-alemao', 'austria-hungria', 'otomano'] }
  ],
  'revolucao-francesa': [
    { color: '#C2410C', flags: ['franca-revolucionaria'] },
    { color: '#6D3FA9', flags: ['franca-monarquia'] }
  ]
};

/** Abaixo desta distância do meio (em pontos) o resultado é "dividido". */
const BALANCED_MARGIN = 5;
const BALANCED_COLOR = '#9C988C';

/** A posição na barra (0 = lado esquerdo, 100 = direito) é o meio mais a diferença entre as duas compatibilidades. */
export const conflictPosition = (left: number, right: number): number => Math.max(0, Math.min(100, 50 + right - left));

export interface ConflictRow {
  id: ConflictId;
  name: string;
  leftName: string;
  rightName: string;
  left: { color: string; flags: ConflictFlagId[] };
  right: { color: string; flags: ConflictFlagId[] };
  position: number;
  leftWins: boolean;
  rightWins: boolean;
  accent: string;
  value: string;
}

/** As linhas na ordem da tela, já calculadas: servem à página e ao cartão de compartilhamento. */
/** `overrides` traz posições simuladas (0–100) por conflito; sem elas vale o resultado real. */
export function conflictRows(conflicts: ConflictResult[], overrides: Record<string, number> = {}): ConflictRow[] {
  const texts = CONFLICT_TEXTS[LANG];
  return (Object.keys(SIDES) as ConflictId[]).flatMap((id) => {
    const conflict = conflicts.find((item) => item.id === id);
    if (!conflict) return [];
    const [name, leftName, rightName] = texts.conflicts[id];
    const [left, right] = SIDES[id];
    const position = overrides[id] ?? conflictPosition(conflict.left.compatibility, conflict.right.compatibility);
    const balanced = Math.abs(position - 50) < BALANCED_MARGIN;
    const rightWins = !balanced && position > 50;
    const leftWins = !balanced && !rightWins;
    const accent = balanced ? BALANCED_COLOR : rightWins ? right.color : left.color;
    const value = balanced ? texts.balanced : `${Math.round(rightWins ? position : 100 - position)}% ${rightWins ? rightName : leftName}`;
    return [{ id, name, leftName, rightName, left, right, position, leftWins, rightWins, accent, value }];
  });
}

export function ConflictsSection({ conflicts, footer, onPositions }: { conflicts: ConflictResult[]; footer?: ReactNode; onPositions?: (simulated: Record<string, number>) => void }) {
  // Simulação só nesta sessão: nada é salvo, enviado ou usado no resultado real, e recarregar a página desfaz.
  const [applied, setApplied] = useState<Record<string, number>>({});
  const [draft, setDraft] = useState<Record<string, number> | null>(null);
  const rows = conflictRows(conflicts, draft ?? applied);
  useEffect(() => onPositions?.(draft ?? applied), [draft, applied, onPositions]);
  if (!rows.length) return null;

  function startSimulation() {
    const initial: Record<string, number> = {};
    rows.forEach((row) => {
      initial[row.id] = Math.round(row.position);
    });
    setDraft(initial);
  }

  return (
    <section className={draft ? 'e-panel e-simulating' : 'e-panel'} id="conflitos">
      <h2 className="e-sec-title">{CONFLICT_TEXTS[LANG].title}</h2>
      <ul className="e-axes-list">
        {rows.map(({ id, name, leftName, rightName, left, right, position, leftWins, rightWins, accent, value }, index) => (
          // A mesma linha dos 12 eixos; só os ícones dão lugar às bandeiras.
          <li className="e-axis-row" key={id} style={{ '--ac': accent, '--al': left.color, '--ar': right.color, '--rank': index } as CSSProperties}>
            <div className="e-axis-row-head">
              <h3>{name}</h3>
              <span className="e-axis-value">
                {leftWins || rightWins ? (
                  <>
                    <strong>{value.slice(0, value.indexOf('%') + 1)}</strong> <span>{value.slice(value.indexOf('%') + 1).trim()}</span>
                  </>
                ) : (
                  value
                )}
              </span>
            </div>
            <div className="e-atrack" role="img" aria-label={`${name}: ${value}`}>
              <i className="e-afill" style={{ left: `${Math.min(position, 50)}%`, width: `${Math.abs(position - 50)}%` }} />
              <span className="e-amid" />
              <span className="e-adot" style={{ left: `${position}%` }} />
              {draft && (
                <input
                  className="e-asim"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={Math.round(position)}
                  aria-label={name}
                  onChange={(event) => setDraft((current) => (current ? { ...current, [id]: Number(event.target.value) } : current))}
                />
              )}
            </div>
            <div className="e-axis-poles">
              <div className={leftWins ? 'e-pole e-left e-win' : 'e-pole e-left'}>
                <ConflictFlags flags={left.flags} />
                <b>{leftName}</b>
              </div>
              <div className={rightWins ? 'e-pole e-right e-win' : 'e-pole e-right'}>
                <b>{rightName}</b>
                <ConflictFlags flags={right.flags} />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="e-axes-edit">
        {draft ? (
          <>
            <button
              className="e-axes-edit-btn"
              type="button"
              onClick={() => {
                setDraft(null);
                setApplied({});
              }}
            >
              {t.simulateCancel}
            </button>
            <button
              className="e-axes-apply-btn"
              type="button"
              onClick={() => {
                setApplied(draft);
                setDraft(null);
              }}
            >
              {t.simulateApply}
            </button>
          </>
        ) : (
          <>
          {Object.keys(applied).length > 0 && (
            <button className="e-axes-apply-btn" type="button" onClick={() => setApplied({})}>
              {t.simulateRevert}
            </button>
          )}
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
          </>
        )}
      </div>
      {footer}
    </section>
  );
}
