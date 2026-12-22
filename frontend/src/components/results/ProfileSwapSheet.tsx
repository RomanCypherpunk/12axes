import type { ReactNode } from 'react';
import { t } from '../../i18n';
import { InfoSheet } from './InfoSheet';
import { P } from './premium/premiumText';

export interface SwapChoice {
  id: string;
  visual: ReactNode;
  name: string;
  caption: string;
  compatibility: number;
}

interface Props {
  /** O que está sendo trocado: a dimensão ou a era. */
  label: string;
  current: SwapChoice;
  options: SwapChoice[];
  /** Quem está na posição é uma escolha do usuário, não a sugestão. */
  swapped: boolean;
  /** Id da sugestão original, para marcá-la na lista. */
  originalId: string;
  onPick: (id: string) => void;
  onClose: () => void;
}

/** Escolher outro perfil para uma posição do relatório completo (mesmo desenho da troca do governo ideal). */
export function ProfileSwapSheet({ label, current, options, swapped, originalId, onPick, onClose }: Props) {
  return (
    <InfoSheet titleId="profile-swap-title" className="e-gov-swap-sheet" onClose={onClose}>
      <div className="e-gov-swap-body">
        <h3 id="profile-swap-title">{P.profileSwap.title(label)}</h3>
        <p className="e-gov-swap-lead">{P.profileSwap.lead}</p>

        <div className="e-gov-swap-current">
          {current.visual}
          <span>
            <small>{swapped ? P.governmentSwap.swapped : P.governmentSwap.current}</small>
            <b>{current.name}</b>
            <em>
              {Math.round(current.compatibility)}% {t.matchWord}
            </em>
          </span>
        </div>

        {options.length === 0 ? (
          <p className="e-gov-swap-none">{P.profileSwap.none}</p>
        ) : (
          <ul className="e-gov-swap-list">
            {options.map((option) => (
              <li key={option.id}>
                <button type="button" onClick={() => onPick(option.id)}>
                  {option.visual}
                  <span>
                    <b>{option.name}</b>
                    <small>{option.caption}</small>
                    {option.id === originalId && <small className="e-gov-swap-held">{P.profileSwap.original}</small>}
                  </span>
                  <em>
                    {Math.round(option.compatibility)}% {t.matchWord}
                  </em>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </InfoSheet>
  );
}
