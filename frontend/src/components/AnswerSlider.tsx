import { useState, type CSSProperties } from 'react';
import { t } from '../i18n';
import { NEUTRAL_STAGE, sliderLabel } from '../utils/answers';

interface AnswerSliderProps {
  /** Valor já respondido (0 a 100); nulo enquanto a pessoa ainda não mexeu na barra. */
  value: number | null;
  disabled?: boolean;
  /** Chamado a cada mudança enquanto arrasta. */
  onChange: (value: number) => void;
  /** Chamado quando a pessoa termina de escolher: ao soltar a barra (mesmo sem mexer, para escolher o centro) ou com Enter. */
  onCommit: (value: number) => void;
}

// Barra contínua de concordância: esquerda discordo (vermelho), direita concordo (verde); o centro é neutro.
export function AnswerSlider({ value, disabled = false, onChange, onCommit }: AnswerSliderProps) {
  const [draft, setDraft] = useState(value ?? 50);
  const answered = value !== null;
  const { stage, percent } = sliderLabel(draft);
  // "-60%: Discordo", "0%: Neutro", "92%: Concordo totalmente".
  const reading = t.sliderReading(percent, t.sliderStages[stage]);
  const side = stage < NEUTRAL_STAGE ? 'disagree' : stage > NEUTRAL_STAGE ? 'agree' : 'neutral';

  function commit(next: number) {
    setDraft(next);
    onChange(next);
  }

  return (
    <div className={answered ? 'answer-slider is-answered' : 'answer-slider'} data-side={answered ? side : 'none'}>
      <div className="answer-slider-row">
        <span className="answer-slider-end is-disagree">{t.sliderDisagree}</span>
        <input
          className="answer-slider-input"
          type="range"
          min={0}
          max={100}
          step={1}
          value={draft}
          disabled={disabled}
          aria-label={t.sliderAria}
          aria-valuetext={reading}
          style={{ '--p': `${draft}%` } as CSSProperties}
          onChange={(event) => commit(Number(event.target.value))}
          onPointerUp={(event) => onCommit(Number(event.currentTarget.value))}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || (!answered && event.key === ' ')) {
              event.preventDefault();
              onCommit(draft);
            }
          }}
        />
        <span className="answer-slider-end is-agree">{t.sliderAgree}</span>
      </div>
      <p className="answer-slider-reading" aria-live="polite">
        {answered ? reading : null}
      </p>
    </div>
  );
}
