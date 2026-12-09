import { t } from '../i18n';

interface ProgressHeaderProps {
  /** Posição mostrada ("x" de "x de 36"): perguntas comuns e de arquétipo juntas. */
  current: number;
  total: number;
  /** Fração do quiz já concluída antes da tela atual (0 a 1): preenche os nós da barra. */
  before: number;
  /** Número de nós da barra (um por eixo). */
  segments: number;
  /** Na etapa de arquétipo o texto troca de "Pergunta X de N" para "Identificando seu arquétipo". */
  inArchetype?: boolean;
}

export function ProgressHeader({ current, total, before, segments, inArchetype = false }: ProgressHeaderProps) {
  const percent = Math.round(Math.min(1, Math.max(0, before)) * 100);

  const label = inArchetype ? t.archetypeHeader : t.progress(current, total);
  const splitAt = inArchetype ? -1 : label.indexOf(' ');

  return (
    <header className="quiz-progress">
      <div className="quiz-progress-meta">
        <span>
          {splitAt > 0 ? (
            <>
              {label.slice(0, splitAt + 1)}
              <b>{label.slice(splitAt + 1)}</b>
            </>
          ) : (
            label
          )}
        </span>
        <span>{inArchetype ? t.archetypeStep(current, total) : t.progressDone(percent)}</span>
      </div>
      <div
        className="quiz-progress-segs"
        role="progressbar"
        aria-label={t.progressAria(percent)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        {Array.from({ length: segments }, (_, index) => {
          const done = Math.min(1, Math.max(0, before * segments - index));
          const isDone = done >= 1;
          const isNow = !isDone && done > 0;
          const fill = done * 100;
          return (
            <span key={index} className={isDone ? 'done' : isNow ? 'now' : undefined} aria-hidden="true">
              <i style={{ width: `${fill}%` }} />
            </span>
          );
        })}
      </div>
    </header>
  );
}
