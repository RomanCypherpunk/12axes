import { t } from '../../i18n';
import '../../styles/continue-quiz.css';

export interface ContinueQuizProps {
  /** Quantas perguntas tem a versão maior (60 ou 240) e quantas já contam como feitas. */
  total: number;
  done: number;
  busy: boolean;
  onContinue: () => void;
}

/** Botão "Continuar para N perguntas", com a barra do que já foi respondido. */
export function ContinueQuiz({ total, done, busy, onContinue }: ContinueQuizProps) {
  return (
    <div className="e-continue">
      <button type="button" className="e-btn e-continue-btn" onClick={onContinue} disabled={busy}>
        {t.continueTo(total)}
      </button>
      <div className="e-continue-bar" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-label={t.continueTo(total)}>
        <span style={{ width: `${Math.round((done / total) * 100)}%` }} />
      </div>
      <small>
        {done}/{total}
      </small>
    </div>
  );
}
