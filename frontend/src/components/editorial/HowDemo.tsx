import { useState, type CSSProperties } from 'react';
import { t } from '../../i18n';
import type { AnswerValue, Axis } from '../../types/quiz';
import { PoleIcon } from '../AxisIcon';
import { pct } from './primitives';

// Mesma ordem e mesmos blocos do quiz: discordo à esquerda. `stage` é o índice do nome em t.sliderStages.
const ANSWERS: { id: AnswerValue; stage: number; agreement: number }[] = [
  { id: 'STRONGLY_DISAGREE', stage: 0, agreement: 0 },
  { id: 'DISAGREE', stage: 1, agreement: 25 },
  { id: 'NEUTRAL', stage: 3, agreement: 50 },
  { id: 'AGREE', stage: 5, agreement: 75 },
  { id: 'STRONGLY_AGREE', stage: 6, agreement: 100 }
];

// Eixo de cada afirmação de t.howDemo.statements e o polo que a concordância fortalece.
const STEPS: { axisId: string; agreePole: 'left' | 'right' }[] = [
  { axisId: 'comercio', agreePole: 'right' },
  { axisId: 'religiao', agreePole: 'left' },
  { axisId: 'estrutura', agreePole: 'left' }
];

/** "Como funciona": uma afirmação de verdade para responder, com o eixo se movendo. Nada é gravado. */
export function HowDemo({ axes, onStart }: { axes: Axis[]; onStart: () => void }) {
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<AnswerValue | null>(null);
  const { axisId, agreePole } = STEPS[step];
  const axis = axes.find((item) => item.id === axisId);
  if (!axis) {
    return null;
  }

  const agreement = ANSWERS.find((answer) => answer.id === choice)?.agreement ?? 50;
  const rightPercent = agreePole === 'right' ? agreement : 100 - agreement;
  const side = rightPercent > 50 ? 'right' : rightPercent < 50 ? 'left' : null;
  const color = agreePole === 'left' ? axis.leftColor : axis.rightColor;
  const sideColor = side === 'left' ? axis.leftColor : side === 'right' ? axis.rightColor : color;
  const isLast = step === STEPS.length - 1;

  return (
    <div className="e-demo" style={{ '--c': sideColor } as CSSProperties}>
      <p className="e-demo-q">{t.howDemo.statements[step]}</p>
      <div className={choice ? 'qz-answers has-choice' : 'qz-answers'} role="radiogroup" aria-label={t.answersAria}>
        {ANSWERS.map((answer) => (
          <button
            key={answer.id}
            className="qz-ans"
            data-answer={answer.id}
            type="button"
            role="radio"
            aria-checked={choice === answer.id}
            onClick={() => setChoice(answer.id)}
          >
            {t.sliderStages[answer.stage]}
          </button>
        ))}
      </div>
      <div className="e-demo-axis">
        <div className="e-demo-poles">
          <span className={side === 'left' ? 'is-win' : undefined}>
            <PoleIcon axisId={axis.id} side="left" className="e-demo-ico" />
            {axis.leftPole}
          </span>
          <span className={side === 'right' ? 'is-win' : undefined}>
            {axis.rightPole}
            <PoleIcon axisId={axis.id} side="right" className="e-demo-ico" />
          </span>
        </div>
        <div className="e-demo-track" aria-hidden="true">
          <i style={{ left: `${Math.min(50, rightPercent)}%`, width: `${Math.abs(rightPercent - 50)}%` }} />
          <b style={{ left: `${rightPercent}%` }} />
        </div>
        <p aria-live="polite">
          {choice === null
            ? t.howDemo.hint
            : side === null
              ? t.sliderStages[3]
              : `${side === 'left' ? axis.leftPole : axis.rightPole}: ${pct(Math.max(rightPercent, 100 - rightPercent))}%`}
        </p>
      </div>
      <button
        className="e-btn e-btn-primary"
        type="button"
        disabled={!isLast && choice === null}
        onClick={() => {
          if (isLast) {
            onStart();
            return;
          }
          setStep(step + 1);
          setChoice(null);
        }}
      >
        {isLast ? t.howDemo.start : t.howDemo.next}
      </button>
    </div>
  );
}
