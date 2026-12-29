import { useState, type CSSProperties } from 'react';
import { t } from '../i18n';
import type { AnswerOption, AnswerValue, Axis, Question, QuestionHelp } from '../types/quiz';
import { preciseAnswer, preciseValue, sliderValueOf, type StoredAnswer } from '../utils/answers';
import { useAnswerMode } from '../utils/answerMode';
import { AnswerModeToggle } from './AnswerModeToggle';
import { AnswerSlider } from './AnswerSlider';
import { PoleIcon } from './AxisIcon';
import { GlossaryText } from './GlossaryText';
import { InfoSheet } from './results/InfoSheet';

const answerClassById: Record<AnswerValue, string> = {
  STRONGLY_AGREE: 'answer-button answer-strong-agree',
  AGREE: 'answer-button answer-agree',
  NEUTRAL: 'answer-button answer-neutral',
  DISAGREE: 'answer-button answer-disagree',
  STRONGLY_DISAGREE: 'answer-button answer-strong-disagree'
};

interface QuestionCardProps {
  question: Question;
  axisLabel?: string;
  /** Eixo da pergunta: icone e cor do polo de concordancia no selo. */
  axis?: Axis;
  /** Numero da pergunta exibido no canto superior direito. */
  number?: number;
  options: AnswerOption[];
  selected?: StoredAnswer;
  disabled?: boolean;
  onSelect: (answer: StoredAnswer) => void;
  /** Resposta da barra ao soltar: no quiz é o momento de avançar sozinho. Sem ele, a barra só guarda o valor. */
  onCommit?: (answer: StoredAnswer) => void;
  /** Mantém a barra numa resposta dada nela, qualquer que seja o formato escolhido (edição de respostas). */
  keepPreciseAnswers?: boolean;
  /** Mostra no cartão (só no celular) a escolha entre botões e barra. */
  modeToggle?: boolean;
  /** id do título; precisa ser único quando várias perguntas aparecem juntas (edição das respostas). */
  titleId?: string;
  /** Desenho da tela do quiz (sem cartão). A edição de respostas continua com o cartão. */
  quiz?: boolean;
  /** Só no desenho do quiz: troca a pergunta por outra do mesmo eixo. */
  onSwap?: () => void;
  swapDisabled?: boolean;
}

export function QuestionCard({ question, axisLabel, axis, number, options, selected, disabled = false, onSelect, onCommit, keepPreciseAnswers = false, modeToggle = false, titleId = 'question-title', quiz = false, onSwap, swapDisabled = false }: QuestionCardProps) {
  const [isAxisInfoOpen, setIsAxisInfoOpen] = useState(false);
  const agreeColor = axis && (question.agreePole === 'LEFT' ? axis.leftColor : axis.rightColor);
  const { mode } = useAnswerMode();
  // O formato escolhido manda; só a edição de respostas mantém na barra o que foi respondido nela.
  const showSlider = mode === 'slider' || (keepPreciseAnswers && preciseValue(selected) !== null);
  const sliderValue = sliderValueOf(selected);

  const sheet = axis && isAxisInfoOpen && (
    <InfoSheet
      titleId="quiz-axis-sheet-title"
      className={question.help ? 'e-question-sheet' : undefined}
      style={{ '--ac': agreeColor } as CSSProperties}
      onClose={() => setIsAxisInfoOpen(false)}
    >
      {question.help ? (
        <QuestionHelpContent help={question.help} />
      ) : (
        <>
          <p className="e-axis-sheet-label">{axis.label}</p>
          <h3 id="quiz-axis-sheet-title">
            {question.agreePole === 'LEFT' ? (
              <><span>{axis.leftPole}</span> × {axis.rightPole}</>
            ) : (
              <>{axis.leftPole} × <span>{axis.rightPole}</span></>
            )}
          </h3>
          <p className="e-axis-sheet-text">{t.axisExplanations[axis.id]}</p>
        </>
      )}
    </InfoSheet>
  );

  if (quiz) {
    return (
      <article className="qz" aria-labelledby={titleId}>
        <header>
          <p className="qz-topic">
            {axis && <PoleIcon axisId={axis.id} side={question.agreePole === 'LEFT' ? 'left' : 'right'} className="e-ico" />}
            {axis ? (question.agreePole === 'LEFT' ? axis.leftPole : axis.rightPole) : axisLabel}
          </p>
          <h2 id={titleId}><GlossaryText text={question.text} terms={question.terms} /></h2>
          <div className="qz-tools">
            {axis && (
              <button type="button" aria-label={question.help ? t.questionHelpAria : t.axisInfoAria(axis.label)} onClick={() => setIsAxisInfoOpen(true)}>
                <HelpIcon />
                {t.questionHelpLabel}
              </button>
            )}
            {onSwap && (
              <button type="button" aria-label={t.swapQuestionAria} title={t.swapQuestionAria} disabled={swapDisabled} onClick={onSwap}>
                <SwapIcon />
                {t.swapQuestion}
              </button>
            )}
          </div>
        </header>
        {showSlider ? (
          <AnswerSlider
            value={sliderValue}
            disabled={disabled}
            onChange={(value) => onSelect(preciseAnswer(value))}
            onCommit={(value) => (onCommit ?? onSelect)(preciseAnswer(value))}
          />
        ) : (
          <div className={selected ? 'qz-answers has-choice' : 'qz-answers'} role="radiogroup" aria-label={t.answersAria}>
            {/* Discordo à esquerda e concordo à direita, como na barra. */}
            {[...options].reverse().map((option) => (
              <button
                key={option.id}
                className="qz-ans"
                data-answer={option.id}
                type="button"
                role="radio"
                aria-checked={selected === option.id}
                disabled={disabled}
                onClick={(event) => {
                  event.currentTarget.blur();
                  onSelect(option.id);
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
        {sheet}
      </article>
    );
  }

  return (
    <article className={modeToggle ? 'question-card has-mode-toggle' : 'question-card'} aria-labelledby={titleId}>
      {number !== undefined && (
        <span className="question-number" aria-hidden="true">{String(number).padStart(2, '0')}</span>
      )}
      <header className="question-card-header">
        {axis ? (
          <div className="question-axis-help" style={{ '--pole': agreeColor } as CSSProperties}>
            <div className="question-axis-left">
            <p className="question-axis-tag" style={{ '--pole': agreeColor } as CSSProperties}>
              <i aria-hidden="true">
                <PoleIcon axisId={axis.id} side={question.agreePole === 'LEFT' ? 'left' : 'right'} className="question-axis-tag-ico" />
              </i>
              <span>{question.agreePole === 'LEFT' ? axis.leftPole : axis.rightPole}</span>
            </p>
            <button
              className="question-help-btn"
              type="button"
              aria-label={question.help ? t.questionHelpAria : t.axisInfoAria(axis.label)}
              onClick={() => setIsAxisInfoOpen(true)}
            >
              <i aria-hidden="true">
                <HelpIcon />
              </i>
              <span>{t.questionHelpLabel}</span>
            </button>
            </div>
            {modeToggle && <AnswerModeToggle className="in-card" />}
          </div>
        ) : (
          <p className="question-axis">{axisLabel ?? question.axisId.replace('-', ' ')}</p>
        )}
        <h2 id={titleId}><GlossaryText text={question.text} terms={question.terms} /></h2>
      </header>
      {showSlider ? (
        <AnswerSlider
          value={sliderValue}
          disabled={disabled}
          onChange={(value) => onSelect(preciseAnswer(value))}
          onCommit={(value) => (onCommit ?? onSelect)(preciseAnswer(value))}
        />
      ) : (
      <div className="answer-grid" role="radiogroup" aria-label={t.answersAria}>
        {options.map((option) => {
          const isSelected = selected === option.id;
          return (
            <button
              key={option.id}
              className={isSelected ? `${answerClassById[option.id]} selected` : answerClassById[option.id]}
              data-answer={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={(event) => {
                // Ancora a onda de confirmacao no ponto exato do clique.
                const target = event.currentTarget;
                const rect = target.getBoundingClientRect();
                const x = event.clientX - rect.left;
                if (rect.width > 0 && Number.isFinite(x)) {
                  target.style.setProperty('--commit-x', `${(x / rect.width) * 100}%`);
                }
                target.blur();
                onSelect(option.id);
              }}
            >
              <AnswerIcon answer={option.id} />
              <span>{option.label}</span>
              <span aria-hidden="true" />
            </button>
          );
        })}
      </div>
      )}
      {sheet}
    </article>
  );
}

// O que concordar e discordar significam, com um país real de cada lado quando houver; a nota avisa quem pensa fora do enquadramento da pergunta.
function QuestionHelpContent({ help }: { help: QuestionHelp }) {
  const sides = [
    { key: 'agree', label: t.questionHelpAgree, text: help.agree, example: help.agreeExample },
    { key: 'disagree', label: t.questionHelpDisagree, text: help.disagree, example: help.disagreeExample }
  ];
  return (
    <>
      <h3 id="quiz-axis-sheet-title">{t.questionHelpTitle}</h3>
      <div className="e-question-sides">
        {sides.map((side) => (
          <section key={side.key} className={`e-question-side is-${side.key}`}>
            <h4>
              <i aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d={side.key === 'agree' ? 'm6 12 4 4 8-8' : 'm7 7 10 10M17 7 7 17'} />
                </svg>
              </i>
              {side.label}
            </h4>
            <p>{side.text}</p>
            {side.example && (
              <p className="e-question-example"><strong>{t.questionHelpExample}:</strong> {side.example}</p>
            )}
          </section>
        ))}
      </div>
      {help.note && (
        <p className="e-question-note"><strong>{t.questionHelpNote}:</strong> {help.note}</p>
      )}
    </>
  );
}

export function HelpIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10m0-2a8 8 0 1 0 0-16a8 8 0 0 0 0 16m-1-4h2v2h-2zm0-1.992s2-.008 2 0C13 13.006 16 12 16 10c0-2.21-1.773-4-3.991-4A4 4 0 0 0 8 10h2c0-1.1.9-2 2-2s2 .9 2 2c0 .9-3 2.367-3 4.008"
      />
    </svg>
  );
}

function SwapIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M14.293 2.293a1 1 0 0 1 1.414 0l4 4a1 1 0 0 1 0 1.414l-4 4a1 1 0 0 1-1.414-1.414L16.586 8H5a1 1 0 0 1 0-2h11.586l-2.293-2.293a1 1 0 0 1 0-1.414m-4.586 10a1 1 0 0 1 0 1.414L7.414 16H19a1 1 0 1 1 0 2H7.414l2.293 2.293a1 1 0 0 1-1.414 1.414l-4-4a1 1 0 0 1 0-1.414l4-4a1 1 0 0 1 1.414 0"
      />
    </svg>
  );
}

function AnswerIcon({ answer }: { answer: AnswerValue }) {
  if (answer === 'NEUTRAL') {
    return (
      <span className="answer-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M6 12h12" />
        </svg>
      </span>
    );
  }

  if (answer === 'DISAGREE' || answer === 'STRONGLY_DISAGREE') {
    return (
      <span className="answer-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="m7 7 10 10" />
          <path d="m17 7-10 10" />
        </svg>
      </span>
    );
  }

  return (
    <span className="answer-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="m6 12 4 4 8-8" />
      </svg>
    </span>
  );
}
