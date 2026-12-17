import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { LANG, t } from '../../i18n';
import type { ExampleResult } from '../../data/exampleResult';
import type { Axis, AxisResult, QuizVariant } from '../../types/quiz';
import { AxisIcon, PoleIcon } from '../AxisIcon';
import { resolveCountryFlagSrc } from '../../utils/countryFlags';
import { personalityInitials, resolvePersonalityImageSrc } from '../../utils/personalityImage';
import { catStyle, localCatStyle, SPECTRUM_ORDER } from '../../utils/ideologyColors';
import { assetUrl, retryLocalAsset } from '../../utils/assetUrl';
import { HomeLastResult } from './HomeLastResult';
import type { LastResult } from '../../utils/lastResult';
import { QUIZ_FORMATS } from './formats';
import { ArrowIcon, ClockIcon, pct, Ring, SafeImg } from './primitives';

interface HomeScreenProps {
  example: ExampleResult | null;
  /** Todos os exemplos: o herói os alterna como um baralho. `example` é o que abre o baralho. */
  examples: ExampleResult[];
  axes: Axis[];
  /** Resultado de quem já fez o teste neste navegador: aparece no lugar do exemplo. */
  lastResult: LastResult | null;
  showBelowFold: boolean;
  onOpenChooser: () => void;
  onStart: (variant: QuizVariant) => void;
}

const DISCOVERY_ICONS: Record<string, ReactNode> = {
  ideology: (
    <>
      <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" />
      <path d="M4 19a2 2 0 0 1 2-2h13" />
      <path d="M9 7h6" />
    </>
  ),
  country: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18Z" />
    </>
  ),
  personality: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  books: (
    <>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 1-4 4v14a3 3 0 0 1 3-3h7z" />
    </>
  ),
  profile: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="11" r="2.5" />
      <path d="M5.5 17a3.5 3.5 0 0 1 7 0" />
      <path d="M15 10h3" />
      <path d="M15 14h3" />
    </>
  ),
  compatibility: (
    <>
      <path d="M19 5 5 19" />
      <circle cx="7" cy="7" r="2.5" />
      <circle cx="17" cy="17" r="2.5" />
    </>
  )
};

export function HomeScreen({ example, examples, axes, lastResult, showBelowFold, onOpenChooser, onStart }: HomeScreenProps) {
  const style = (example ? catStyle(example.ideology.category) : undefined) as CSSProperties | undefined;
  const exampleCard = example && (
    <>
      <p className="e-hero-example-label">{t.heroTeaserTag}</p>
      {examples.length > 1 ? <HeroDeck examples={examples} /> : <HeroExample example={example} />}
    </>
  );

  return (
    <div className="ed" style={style}>
      <section className="e-hero" id="inicio">
        <div className="e-wrap">
          <div>
            <h1>
              {t.h1Pre}
              <span className="e-accent">
                {t.h1Em}
                {t.h1Post}
              </span>
            </h1>
            <p className="e-lead">{t.introLead}</p>
            {/* Escolher a versão aqui já começa o quiz: nenhuma vem marcada, a pessoa escolhe ao clicar. */}
            <ul className="e-hero-fmts" aria-label={t.variantTitlePre + t.variantTitleEm}>
              {QUIZ_FORMATS.map((format) => (
                <li key={format.variant}>
                  <button className="e-hero-fmt" type="button" onClick={() => onStart(format.variant)} aria-label={format.action}>
                    <span className="e-hero-fmt-main">
                      <span className="e-hero-fmt-top">
                        <span className="e-fmt-tag">{format.label}</span>
                        {format.featured && <span className="e-hero-fmt-rec">{t.recommended}</span>}
                      </span>
                      <span className="e-hero-fmt-num">
                        <strong>{format.count}</strong> {format.countWord}
                      </span>
                    </span>
                    <span className="e-hero-fmt-meta">
                      <span>
                        <ClockIcon />
                        {format.duration}
                      </span>
                      <span className="e-hero-fmt-depth" role="img" aria-label={t.depthAria(format.depth)}>
                        {t.depthLabel}
                        <span className="e-depth" aria-hidden="true">
                          {[1, 2, 3].map((level) => (
                            <i key={level} className={level <= format.depth ? 'e-on' : undefined} />
                          ))}
                        </span>
                      </span>
                    </span>
                    <span className="e-hero-fmt-go" aria-hidden="true">
                      <ArrowIcon />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <ul className="e-hero-labels">
              {t.heroLabels.map((label) => (
                <li key={label}>{label}</li>
              ))}
            </ul>
          </div>
          <div className={lastResult ? 'e-hero-result is-mine' : 'e-hero-result'}>
            {lastResult ? (
              <HomeLastResult lastResult={lastResult} axes={axes} fallback={exampleCard} />
            ) : (
              exampleCard
            )}
          </div>
        </div>
      </section>

      {showBelowFold && (
        <>
          <section className="e-sec" id="descubra" style={{ paddingTop: 24 }}>
            <div className="e-wrap" data-reveal>
              <div className="e-split-head">
                <div>
                  <h2>{t.discoveryTitle}</h2>
                </div>
                <p className="e-lead">{t.discoveryLead}</p>
              </div>
              <ul className="e-disc-list">
                {t.discoveryItems.map((item) => (
                  <li className="e-disc-item" key={item.title}>
                    <svg className="e-ico" viewBox="0 0 24 24" aria-hidden="true">
                      {DISCOVERY_ICONS[item.icon]}
                    </svg>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="e-sec e-example" id="exemplo">
            <div className="e-wrap" data-reveal>
              <div className="e-sec-head">
                <h2>{t.exampleTitle}</h2>
              </div>
              {example && <ExampleGrid example={example} />}
              <div className="e-ex-foot">
                <p>{t.exampleCaption}</p>
                <button className="e-btn e-btn-primary" type="button" onClick={onOpenChooser}>
                  {t.exampleCta} <ArrowIcon />
                </button>
              </div>
            </div>
          </section>

          <section className="e-sec e-dark" id="como-funciona">
            <div className="e-wrap" data-reveal>
              <div className="e-sec-head">
                <h2>{t.howTitle}</h2>
                <p className="e-lead">{t.howLead}</p>
              </div>
              <ol className="e-steps">
                {t.steps.map((step, index) => (
                  <li className="e-step" key={step.title}>
                    <span className="e-n">{String(index + 1).padStart(2, '0')}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="e-sec" id="guia-eixos">
            <div className="e-wrap" data-reveal>
              <div className="e-split-head">
                <div>
                  <h2>{t.axesGuideTitle}</h2>
                </div>
                <p className="e-lead">{t.axesGuideLead}</p>
              </div>
              <ul className="e-axes-grid">
                {axes.map((axis, index) => (
                  <li className="e-axis-card" key={axis.id}>
                    <div className="e-axis-top">
                      <span className="e-num">{String(index + 1).padStart(2, '0')}</span>
                      <h3>{axis.label}</h3>
                    </div>
                    <p className="e-poles">
                      <PoleIcon axisId={axis.id} side="left" className="e-ico" />
                      <span>{axis.leftPole}</span>
                      <em>↔</em>
                      <span>{axis.rightPole}</span>
                      <PoleIcon axisId={axis.id} side="right" className="e-ico" />
                    </p>
                    <p>{t.axisExplanations[axis.id]}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="e-sec e-spectrum" id="espectro-politico">
            <div className="e-wrap" data-reveal>
              <div className="e-sec-head">
                <h2>{t.spectrumTitle}</h2>
                <p className="e-lead">{t.spectrumLead}</p>
              </div>
              <div className="e-spec-bar" role="img" aria-label={t.spectrumBarAria}>
                {SPECTRUM_ORDER.map((color) => (
                  <span key={color.key} style={{ background: color.base }} />
                ))}
              </div>
              <ul className="e-spec-grid">
                {t.spectrumItems.map((item) => (
                  <li className="e-spec-card" key={item.id} style={localCatStyle(item.id) as CSSProperties}>
                    <span className="e-spec-dot" />
                    <h3>{item.label}</h3>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="e-sec e-faq" id="faq">
            <div className="e-wrap" data-reveal>
              <div>
                <h2>{t.faqTitle}</h2>
                <p className="e-lead">{t.faqLead}</p>
              </div>
              <div className="e-faq-list">
                {t.faqItems.map((item) => (
                  <details key={item.question}>
                    <summary>
                      {item.question}
                      <span className="e-plus" aria-hidden="true" />
                    </summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="e-sec e-dark" id="versoes">
            <div className="e-wrap" data-reveal>
              <div className="e-sec-head">
                <h2>{t.versionsTitle}</h2>
                <p className="e-lead">{t.versionsLead}</p>
              </div>
              <ul className="e-ver-grid">
                {QUIZ_FORMATS.map((format) => (
                  <li className={format.featured ? 'e-ver-card e-hi' : 'e-ver-card'} key={format.variant}>
                    <div className="e-ver-top">
                      <span className="e-ver-tag">{format.label}</span>
                      {format.featured && <span className="e-rec">{t.recommended}</span>}
                    </div>
                    <p className="e-ver-num">
                      <strong>{format.count}</strong> {format.countWord}
                    </p>
                    <p className="e-ver-desc">{format.description}</p>
                    <p className="e-ver-time">
                      <ClockIcon />
                      {format.duration}
                    </p>
                    <button
                      className={format.featured ? 'e-btn e-btn-light' : 'e-btn e-btn-primary'}
                      type="button"
                      onClick={() => onStart(format.variant)}
                    >
                      {format.action} <ArrowIcon />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

function ExampleGrid({ example }: { example: ExampleResult }) {
  const { ideology, country, personality } = example;
  const flagSrc = resolveCountryFlagSrc(country.flagPath);
  const portraitSrc = resolvePersonalityImageSrc(personality.imagePath);

  return (
    <div className="e-ex-grid">
      <article className="e-card">
        <div className="e-ex-main-head">
          <div>
            <span className="e-tag e-tag-solid">{ideology.category}</span>
            <h3 className={ideology.name.length >= 18 ? 'e-long-name' : undefined}>{ideology.name}</h3>
          </div>
          <Ring pct={ideology.compatibility} size={112} stroke={5} sized={false} />
        </div>
        <p className="e-ex-desc">{ideology.description}</p>
        <div className="e-ex-axes">
          {example.axes.map((axis) => (
            <ExampleAxis key={axis.axisId} axis={axis} />
          ))}
        </div>
      </article>
      <div className="e-ex-side">
        <article className="e-card e-mini">
          <SafeImg className="e-flag" src={flagSrc} alt={t.flagAlt(t.flagLabel, country.name)} fallback={t.flagUnavailable} />
          <div>
            <div className="e-mini-top">
              <span className="e-tag e-tag-cat">{t.countryKicker}</span>
              <span className="e-tag e-tag-solid">
                {pct(country.compatibility)}% {t.matchWord}
              </span>
            </div>
            <h3>{country.name}</h3>
            <p className="e-meta">
              <span className="e-tag e-tag-neutral">{country.historical && country.period ? country.period : country.category}</span>
            </p>
            <p>{country.description}</p>
          </div>
        </article>
        <article className="e-card e-mini">
          <SafeImg
            className=""
            src={portraitSrc}
            alt={t.portraitAlt(personality.name)}
            fallback={personalityInitials(personality.name)}
          />
          <div>
            <div className="e-mini-top">
              <span className="e-tag e-tag-cat">{t.personalityKicker}</span>
              <span className="e-tag e-tag-solid">
                {pct(personality.compatibility)}% {t.matchWord}
              </span>
            </div>
            <h3>{personality.name}</h3>
            <p className="e-meta">
              <span className="e-tag e-tag-neutral">
                {[personality.role, personality.lifespan].filter(Boolean).join(' · ')}
              </span>
            </p>
            <p>{personality.description}</p>
          </div>
        </article>
      </div>
    </div>
  );
}

const DECK_INTERVAL_MS = 5200;
const DECK_LEAVE_MS = 520;
// Quantas cartas aparecem empilhadas (a da frente e as que espiam por trás).
const DECK_VISIBLE = 3;
// O baralho de cada visita tem só estas cartas, sorteadas entre todos os exemplos: cada carta é uma imagem
// de ~30 KB, e a banda da home é o que mais pesa na conta de hospedagem.
const DECK_SIZE = 3;

function pickDeck<T>(items: T[], size: number): T[] {
  const pool = [...items];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, size);
}

// Baralho de exemplos: cada carta é a imagem de compartilhamento de um resultado de exemplo
// (public/share-examples, gerada com o próprio cartão do app). A carta da frente sai para o lado e vai para o fundo, as de trás avançam.
// Para sozinho no hover/foco e com "reduzir movimento"; os pontos levam direto a um exemplo.
function HeroDeck({ examples: all }: { examples: ExampleResult[] }) {
  const [examples] = useState(() => pickDeck(all, DECK_SIZE));
  const count = examples.length;
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [paused, setPaused] = useState(false);
  const busy = useRef(false);

  const advance = useCallback(() => {
    if (busy.current) {
      return;
    }
    busy.current = true;
    setLeaving(true);
    window.setTimeout(() => {
      setActive((current) => (current + 1) % count);
      setLeaving(false);
      busy.current = false;
    }, DECK_LEAVE_MS);
  }, [count]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduced) {
      return undefined;
    }
    const id = window.setInterval(() => {
      if (!document.hidden) {
        advance();
      }
    }, DECK_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, advance]);

  return (
    <div
      className="e-deck"
      role="group"
      aria-roledescription="carousel"
      aria-label={t.heroTeaserTag}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="e-deck-stack">
        {examples.map((item, index) => {
          const offset = (index - active + count) % count;
          const front = offset === 0;
          // Durante a saída da carta da frente, as outras já avançam uma posição.
          const place = leaving ? (front ? -1 : offset - 1) : offset;
          return (
            <div
              key={item.ideology.ideologyId}
              className="e-deck-card"
              data-pos={place < 0 ? 'out' : Math.min(place, DECK_VISIBLE - 1)}
              data-hidden={place >= DECK_VISIBLE}
              aria-hidden={!front}
            >
              <img
                className="e-deck-img"
                src={assetUrl(`/share-examples/${LANG}/${item.ideology.ideologyId}.webp`)}
                onError={retryLocalAsset}
                alt={front ? t.heroDeckAlt(item.ideology.name) : ''}
                width={480}
                height={853}
                decoding="async"
                draggable={false}
              />
            </div>
          );
        })}
      </div>
      <div className="e-deck-dots">
        {examples.map((item, index) => (
          <button
            key={item.ideology.ideologyId}
            type="button"
            className={index === active ? 'is-on' : undefined}
            aria-label={t.heroDeckDot(index + 1, count)}
            aria-current={index === active}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}

function HeroExample({ example }: { example: ExampleResult }) {
  const { ideology, personality, country } = example;
  const portraitSrc = resolvePersonalityImageSrc(personality.imagePath);
  const flagSrc = resolveCountryFlagSrc(country.flagPath);

  return (
    <article className="e-hero-summary">
      <div className="e-hero-summary-main">
        <div>
          <span className="e-tag e-tag-solid">{ideology.category}</span>
          <h2 className={ideology.name.length >= 18 ? 'e-long-name' : undefined}>{ideology.name}</h2>
        </div>
        <Ring pct={ideology.compatibility} size={104} stroke={5} />
      </div>
      <div className="e-hero-summary-detail">
        <SafeImg
          className="e-hero-summary-portrait"
          src={portraitSrc}
          alt={t.portraitAlt(personality.name)}
          fallback={personalityInitials(personality.name)}
        />
        <div>
          <span className="e-tag e-tag-cat">{t.personalityKicker}</span>
          <h3>{personality.name}</h3>
          {(personality.role || personality.lifespan) && (
            <span className="e-tag e-tag-neutral">
              {[personality.role, personality.lifespan].filter(Boolean).join(' · ')}
            </span>
          )}
        </div>
      </div>
      <div className="e-hero-summary-detail">
        <SafeImg
          className="e-hero-summary-portrait e-hero-summary-flag"
          src={flagSrc}
          alt={t.flagAlt(t.flagLabel, country.name)}
          fallback={t.flagUnavailable}
        />
        <div>
          <span className="e-tag e-tag-cat">{t.countryKicker}</span>
          <h3>{country.name}</h3>
          <span className="e-tag e-tag-neutral">
            {country.historical && country.period ? country.period : country.category}
          </span>
        </div>
      </div>
    </article>
  );
}

function ExampleAxis({ axis }: { axis: AxisResult }) {
  const leftWins = axis.leftPercent >= axis.rightPercent;
  const leftFill = leftWins ? Math.max(0, (axis.leftPercent - 50) * 2) : 0;
  const rightFill = leftWins ? 0 : Math.max(0, (axis.rightPercent - 50) * 2);

  return (
    <div className="e-ax-row">
      <div className="e-ax-head">
        <AxisIcon id={axis.axisId} className="e-ico" />
        <h4>{axis.label}</h4>
        <span className="e-tag e-tag-cat">
          {axis.intensity} · {axis.dominantPole}
        </span>
      </div>
      <div className="e-ax-bar">
        <span className={leftWins ? 'e-win' : undefined}>
          {axis.leftPole} {pct(axis.leftPercent)}%
        </span>
        <div className="e-track" aria-hidden="true">
          <div className="e-half e-l">
            <i style={{ width: `${leftFill}%` }} />
          </div>
          <b />
          <div className="e-half e-r">
            <i style={{ width: `${rightFill}%` }} />
          </div>
        </div>
        <span className={leftWins ? undefined : 'e-win'}>
          {pct(axis.rightPercent)}% {axis.rightPole}
        </span>
      </div>
    </div>
  );
}
