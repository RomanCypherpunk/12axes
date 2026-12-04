import { t } from '../i18n';
import { useAnswerMode } from '../utils/answerMode';

// Escolha do formato de resposta: botões ou barra. No desktop fica na navegação (com texto); no celular, no cartão (só ícones).
export function AnswerModeToggle({ className = '' }: { className?: string }) {
  const { mode, setMode } = useAnswerMode();
  return (
    <div className={`answer-mode-toggle ${className}`.trim()} role="group" aria-label={t.answerModeAria}>
      <button type="button" aria-pressed={mode === 'buttons'} aria-label={t.answerModeButtons} onClick={() => setMode('buttons')}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.1 15.3c-.1.1-.3.2-.4.3l-2.4.4l1.7 3.6c.2.4 0 .8-.4 1l-2.8 1.3c-.1.1-.2.1-.3.1c-.3 0-.6-.2-.7-.4L11.2 18l-1.9 1.5c-.1.1-.3.2-.5.2c-.4 0-.8-.3-.8-.8V7.5c0-.5.3-.8.8-.8c.2 0 .4.1.5.2l8.7 7.4c.3.2.4.7.1 1M6 12H4V4h16v8h-1.6l2.2 1.9c.8-.3 1.3-1 1.3-1.9V4c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h2z" /></svg>
        <span>{t.answerModeButtons}</span>
      </button>
      <button type="button" aria-pressed={mode === 'slider'} aria-label={t.answerModeSlider} onClick={() => setMode('slider')}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 11c1.86 0 3.41-1.28 3.86-3H22V6H9.86c-.45-1.72-2-3-3.86-3c-2.21 0-4 1.79-4 4s1.79 4 4 4m12 10c2.21 0 4-1.79 4-4s-1.79-4-4-4c-1.86 0-3.41 1.28-3.86 3H2v2h12.14c.45 1.72 2 3 3.86 3" /></svg>
        <span>{t.answerModeSlider}</span>
      </button>
    </div>
  );
}
