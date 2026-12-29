import { useState, type CSSProperties } from 'react';
import { t } from '../i18n';
import type { ArchetypeQuestion, Axis, QuestionIcon } from '../types/quiz';
import { PoleIcon } from './AxisIcon';
import { GlossaryText } from './GlossaryText';
import { HelpIcon } from './QuestionCard';
import { InfoSheet } from './results/InfoSheet';

interface ArchetypeCardProps {
  question: ArchetypeQuestion;
  /** Eixos do quiz: de onde vêm o ícone e a cor dos temas que usam os de um polo (representação, liberdade, tecnologia). */
  axes?: Axis[];
  index: number;
  /** Número mostrado no canto do cartão: o mesmo do contador do quiz ("17 de 36"). */
  number?: number;
  selected?: string;
  disabled?: boolean;
  onSelect: (optionId: string) => void;
  /** id do título; precisa ser único quando várias perguntas aparecem juntas (edição das respostas). */
  titleId?: string;
  /** Desenho da tela do quiz (lista única, sem letras). */
  quiz?: boolean;
}

// Selo de cada tema, no mesmo formato do selo de eixo das perguntas comuns:
// ícone preenchido sobre o verde da marca.
const THEME_COLOR = '#102E24';

const THEME_ICONS: Record<string, { viewBox: string; d: string; evenOdd?: boolean }> = {
  sociedade: {
    viewBox: '0 0 1920 1792',
    d: 'M593 896q-162 5-265 128H194q-82 0-138-40.5T0 865q0-353 124-353q6 0 43.5 21t97.5 42.5T384 597q67 0 133-23q-5 37-5 66q0 139 81 256m1071 637q0 120-73 189.5t-194 69.5H523q-121 0-194-69.5T256 1533q0-53 3.5-103.5t14-109T300 1212t43-97.5t62-81t85.5-53.5T602 960q10 0 43 21.5t73 48t107 48t135 21.5t135-21.5t107-48t73-48t43-21.5q61 0 111.5 20t85.5 53.5t62 81t43 97.5t26.5 108.5t14 109t3.5 103.5M640 256q0 106-75 181t-181 75t-181-75t-75-181t75-181T384 0t181 75t75 181m704 384q0 159-112.5 271.5T960 1024T688.5 911.5T576 640t112.5-271.5T960 256t271.5 112.5T1344 640m576 225q0 78-56 118.5t-138 40.5h-134q-103-123-265-128q81-117 81-256q0-29-5-66q66 23 133 23q59 0 119-21.5t97.5-42.5t43.5-21q124 0 124 353m-128-609q0 106-75 181t-181 75t-181-75t-75-181t75-181t181-75t181 75t75 181'
  },
  poder: {
    viewBox: '0 0 14 14',
    evenOdd: true,
    d: 'M7 .05a.75.75 0 0 0-.75.75v2.305L2.963 5.27a.5.5 0 0 0-.204.561l.001.002h8.644v-.002a.5.5 0 0 0-.203-.561L7.75 2.997V1.551h.621a.75.75 0 0 0 0-1.5zm6.242 8.51h-.196v3.934h.196a.75.75 0 0 1 0 1.5H.922a.75.75 0 0 1 0-1.5h.196V8.559H.922a.75.75 0 1 1 0-1.5h12.32a.75.75 0 0 1 0 1.5m-2.106 0h-1.25v3.934h1.25zm-7.022 0h-1.25v3.934h1.25zm3.843 3.934v-2.11a.93.93 0 1 0-1.862 0v2.11z'
  },
  economia: {
    viewBox: '0 0 15 15',
    d: 'M8.5.5v2h1c1.56 0 2.84 1.18 2.98 2.72l.02.28h-2c0-.56-.44-1-1-1h-1v2h1c1.66 0 3 1.34 3 3s-1.34 3-3 3h-1v2h-2v-2h-1c-1.56 0-2.84-1.18-2.98-2.72L2.5 9.5h2c0 .56.44 1 1 1h1v-2h-1c-1.66 0-3-1.34-3-3s1.34-3 3-3h1v-2zm1 8h-1v2h1c.56 0 1-.44 1-1s-.44-1-1-1m-3-4h-1c-.56 0-1 .44-1 1s.44 1 1 1h1z'
  },
  mundo: {
    viewBox: '0 0 24 24',
    d: 'M5 21V4h9l.4 2H20v10h-7l-.4-2H7v7z'
  },
  // Mesmo chip do polo "Tecnologia" (filledPoleIcons.ts), com os dois paths unidos.
  tecnologia: {
    viewBox: '0 0 24 24',
    d: 'M17.504 7.501H7.5v10.003h10.003zM21.505 5.5v-2h-2v-2h-2.001v2h-2v-2h-2.001v2h-2v-2H9.501v2h-2v-2H5.5v2h-2v2h-2v2.001h2v2h-2v2.001h2v2h-2v2.001h2v2h-2v2.001h2v2h2v2.001h2.001v-2h2v2h2.001v-2h2v2h2.001v-2h2v2h2.001v-2h2v-2h2.001v-2.001h-2v-2h2v-2.001h-2v-2h2V9.501h-2v-2h2V5.5zm-2 14.004H5.5V5.501h14.003z'
  }
};

// Temas que usam o ícone e a cor de um polo (os mesmos das perguntas comuns), em vez do selo verde.
const THEME_POLE: Record<string, { axisId: string; side: 'left' | 'right' }> = {
  representacao: { axisId: 'representacao', side: 'left' },
  'controle-social': { axisId: 'poder', side: 'right' },
  tecnologia: { axisId: 'tecnologia', side: 'left' }
};

// Temas novos reaproveitam o ícone do tema mais próximo.
const THEME_ICON_ALIASES: Record<string, string> = {
  comercio: 'economia',
  estrutura: 'poder',
  representacao: 'poder',
  'controle-social': 'poder',
  nacao: 'mundo',
  geopolitica: 'mundo'
};

function FilledSvg({ icon, className }: { icon: QuestionIcon; className?: string }) {
  const rule = icon.fillRule ?? 'evenodd';
  return (
    <svg className={className} viewBox={icon.viewBox} aria-hidden="true" style={{ fill: 'currentColor', stroke: 'none' }}>
      {icon.paths.map((d) => <path key={d} d={d} fillRule={rule} clipRule={rule} />)}
    </svg>
  );
}

/** Pergunta de arquétipo do quiz: alternativas com letra (ou ícone), uma escolha. */
export function ArchetypeCard({ question, axes, index, number, selected, disabled = false, onSelect, titleId = 'archetype-title', quiz = false }: ArchetypeCardProps) {
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const themeId = question.theme ?? question.id;
  const theme = THEME_ICONS[THEME_ICON_ALIASES[themeId] ?? themeId] ?? THEME_ICONS.sociedade;
  const icon: QuestionIcon = question.icon ?? {
    viewBox: theme.viewBox,
    paths: [theme.d],
    fillRule: theme.evenOdd ? 'evenodd' : 'nonzero'
  };
  // Representação, liberdade e tecnologia usam o ícone e a cor do polo do eixo, como o selo das perguntas comuns.
  const pole = THEME_POLE[themeId];
  const poleAxis = pole ? axes?.find((axis) => axis.id === pole.axisId) : undefined;
  const color = poleAxis ? (pole.side === 'left' ? poleAxis.leftColor : poleAxis.rightColor) : THEME_COLOR;
  const sheet = question.help && isHelpOpen && (
    <InfoSheet titleId={`${titleId}-help`} style={{ '--ac': color } as CSSProperties} onClose={() => setIsHelpOpen(false)}>
      <p className="e-axis-sheet-label">{question.label}</p>
      <h3 id={`${titleId}-help`}>{question.text}</h3>
      <p className="e-axis-sheet-text">{question.help}</p>
    </InfoSheet>
  );

  if (quiz) {
    return (
      <article className="qz" aria-labelledby={titleId}>
        <header>
          <p className="qz-topic">
            {poleAxis ? <PoleIcon axisId={poleAxis.id} side={pole.side} className="e-ico" /> : <FilledSvg icon={icon} className="e-ico" />}
            {question.label}
          </p>
          <h2 id={titleId}><GlossaryText text={question.text} terms={question.terms} /></h2>
          {question.help && (
            <div className="qz-tools">
              <button type="button" aria-label={t.axisInfoAria(question.label)} onClick={() => setIsHelpOpen(true)}>
                <HelpIcon />
                {t.questionHelpLabel}
              </button>
            </div>
          )}
        </header>
        <div className={['qz-opts', question.options.length > 5 && 'is-two', selected && 'has-choice'].filter(Boolean).join(' ')} role="radiogroup" aria-label={question.text}>
          {question.options.map((option) => (
            <button
              key={option.id}
              className={option.wide ? 'qz-opt is-wide' : 'qz-opt'}
              type="button"
              role="radio"
              aria-checked={selected === option.id}
              disabled={disabled}
              onClick={(event) => {
                event.currentTarget.blur();
                onSelect(option.id);
              }}
            >
              {option.icon && <FilledSvg icon={option.icon} className="qz-opt-ico" />}
              <span>
                {option.text}
                {option.badge && <em>{option.badge}</em>}
              </span>
              {option.flags && (
                <span className="qz-flags" aria-hidden="true">
                  {option.flags.map((flag) => (
                    <img key={flag} src={`/region-flags/${flag}.svg`} alt="" loading="lazy" />
                  ))}
                </span>
              )}
            </button>
          ))}
        </div>
        {sheet}
      </article>
    );
  }

  return (
    <article
      className={question.layout === 'tiles' ? 'question-card archetype-card archetype-card--tiles' : 'question-card archetype-card'}
      aria-labelledby={titleId}
    >
      <span className="question-number" aria-hidden="true">{String(number ?? index + 1).padStart(2, '0')}</span>
      <header className="question-card-header">
        <div className="question-axis-help" style={{ '--pole': color } as CSSProperties}>
          <div className="question-axis-left">
            <p className="question-axis-tag" style={{ '--pole': color } as CSSProperties}>
              <i aria-hidden="true">
                {poleAxis ? <PoleIcon axisId={poleAxis.id} side={pole.side} className="question-axis-tag-ico" /> : <FilledSvg icon={icon} className="question-axis-tag-ico" />}
              </i>
              <span>{question.label}</span>
            </p>
            {question.help && (
              <button className="question-help-btn" type="button" aria-label={t.axisInfoAria(question.label)} onClick={() => setIsHelpOpen(true)}>
                <i aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      fillRule="evenodd"
                      d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10m0-2a8 8 0 1 0 0-16a8 8 0 0 0 0 16m-1-4h2v2h-2zm0-1.992s2-.008 2 0C13 13.006 16 12 16 10c0-2.21-1.773-4-3.991-4A4 4 0 0 0 8 10h2c0-1.1.9-2 2-2s2 .9 2 2c0 .9-3 2.367-3 4.008"
                    />
                  </svg>
                </i>
                <span>{t.questionHelpLabel}</span>
              </button>
            )}
          </div>
        </div>
        <h2 id={titleId}><GlossaryText text={question.text} terms={question.terms} /></h2>
      </header>
      <div className="answer-grid" role="radiogroup" aria-label={question.text}>
        {question.options.map((option, optionIndex) => {
          const isSelected = selected === option.id;
          return (
            <button
              key={option.id}
              className={[
                'answer-button archetype-option',
                option.wide ? 'archetype-option--wide' : '',
                isSelected ? 'selected' : ''
              ].filter(Boolean).join(' ')}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={(event) => {
                event.currentTarget.blur();
                onSelect(option.id);
              }}
            >
              {!(option.flags && !option.icon) && (
                <span className="answer-icon archetype-letter" aria-hidden="true">
                  {/* A letra é a posição: o id da alternativa ("poder-anarquismo-1") diria o espectro. */}
                  {option.icon ? <FilledSvg icon={option.icon} className="archetype-option-ico" /> : String.fromCharCode(65 + optionIndex)}
                </span>
              )}
              <span>
                {option.badge && <em className="archetype-badge">{option.badge}</em>}
                {option.text}
              </span>
              {option.flags ? (
                <span className="archetype-flags" aria-hidden="true">
                  {option.flags.map((flag) => (
                    <img key={flag} src={`/region-flags/${flag}.svg`} alt="" loading="lazy" />
                  ))}
                </span>
              ) : (
                <span aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
      {sheet}
    </article>
  );
}
