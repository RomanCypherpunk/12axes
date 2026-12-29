import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { LANG, t } from '../../i18n';
import type { ExampleResult } from '../../data/exampleResult';
import type { Axis, AxisResult, QuizVariant } from '../../types/quiz';
import { PoleIcon } from '../AxisIcon';
import { resolveCountryFlagSrc } from '../../utils/countryFlags';
import { personalityInitials, resolvePersonalityImageSrc } from '../../utils/personalityImage';
import { catStyle, localCatStyle, SPECTRUM_ORDER } from '../../utils/ideologyColors';
import { assetUrl, retryLocalAsset } from '../../utils/assetUrl';
import { HomeLastResult } from './HomeLastResult';
import { HowDemo } from './HowDemo';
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

export function HomeScreen({ example, examples, axes, lastResult, showBelowFold, onOpenChooser, onStart }: HomeScreenProps) {
  const style = (example ? catStyle(example.ideology.category) : undefined) as CSSProperties | undefined;
  const exampleCard = example && (
    <>
      {examples.length > 1 ? <HeroDeck examples={examples} /> : <HeroExample example={example} />}
      <p className="e-hero-caption">{t.heroTeaserTag}</p>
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
                  <button className={format.featured ? 'e-hero-fmt is-rec' : 'e-hero-fmt'} type="button" onClick={() => onStart(format.variant)} aria-label={format.action}>
                    <span className="e-hero-fmt-box">
                      {format.featured && <em>{t.recommended}</em>}
                      <strong>{format.count}</strong>
                      <span>{format.countWord}</span>
                    </span>
                    <span className="e-hero-fmt-meta">
                      <span>{format.duration}</span>
                      <span className="e-hero-fmt-depth" role="img" aria-label={t.depthAria(format.depth)}>
                        {t.depthLabel}
                        <span className="e-hero-fmt-bars" aria-hidden="true">
                          {[1, 2, 3].map((level) => (
                            <i key={level} className={level <= format.depth ? 'is-on' : undefined} />
                          ))}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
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
          <section className="e-sec e-portrait" id="descubra">
            <div className="e-wrap">
              <div className="e-split-head">
                <div>
                  <h2>{t.discoveryTitle}</h2>
                </div>
                <p className="e-lead">{t.discoveryLead}</p>
              </div>
              {example && <ExampleMosaic example={example} />}
              <p className="e-portrait-note">{t.homeExampleNote}</p>
            </div>
          </section>

          <section className="e-sec e-dark e-how" id="como-funciona">
            <div className="e-wrap">
              <div>
                <h2>{t.howTitle}</h2>
                <p className="e-lead">{t.howLead}</p>
              </div>
              <HowDemo axes={axes} onStart={onOpenChooser} />
            </div>
          </section>

          <section className="e-sec e-guide" id="guia-eixos">
            <div className="e-wrap">
              <div className="e-split-head">
                <div>
                  <h2>{t.axesGuideTitle}</h2>
                </div>
                <p className="e-lead">{t.axesGuideLead}</p>
              </div>
              {/* A explicação fica no HTML mesmo fechada: o buscador e o leitor de tela a alcançam. */}
              <div className="e-guide-list">
                {axes.map((axis) => (
                  <details key={axis.id} style={{ '--l': axis.leftColor, '--r': axis.rightColor } as CSSProperties}>
                    <summary>
                      <span className="e-guide-top">
                        <h3>{axis.label}</h3>
                        <span className="e-plus" aria-hidden="true" />
                      </span>
                      <span className="e-guide-poles">
                        <span>
                          <PoleIcon axisId={axis.id} side="left" className="e-guide-ico" />
                          {axis.leftPole}
                        </span>
                        <i aria-hidden="true" />
                        <span>
                          {axis.rightPole}
                          <PoleIcon axisId={axis.id} side="right" className="e-guide-ico" />
                        </span>
                      </span>
                    </summary>
                    <p>{t.axisExplanations[axis.id]}</p>
                  </details>
                ))}
              </div>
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

function ExampleMosaic({ example }: { example: ExampleResult }) {
  const { ideology, country, personality } = example;

  return (
    <div className="e-mosaic">
      <article className="e-mosaic-ideo">
        <div className="e-mosaic-head">
          <div>
            <p>{ideology.category}</p>
            <h3>{ideology.name}</h3>
          </div>
          <strong>{pct(ideology.compatibility)}%</strong>
        </div>
        <p className="e-mosaic-desc">{ideology.description}</p>
        <ul className="e-mosaic-axes">
          {example.axes.map((axis) => (
            <MosaicAxis key={axis.axisId} axis={axis} />
          ))}
        </ul>
      </article>
      <article className="e-mosaic-photo">
        <SafeImg
          className="e-mosaic-portrait"
          src={resolvePersonalityImageSrc(personality.imagePath)}
          alt={t.portraitAlt(personality.name)}
          fallback={personalityInitials(personality.name)}
        />
        <div>
          <strong>{pct(personality.compatibility)}%</strong>
          <h3>{personality.name}</h3>
          <p>{t.personalityKicker}</p>
        </div>
      </article>
      <article className="e-mosaic-photo">
        <span className="e-mosaic-flag">
          <SafeImg className="" src={resolveCountryFlagSrc(country.flagPath)} alt={t.flagAlt(t.flagLabel, country.name)} fallback={t.flagUnavailable} />
        </span>
        <div>
          <strong>{pct(country.compatibility)}%</strong>
          <h3>{country.name}</h3>
          <p>{t.countryKicker}</p>
        </div>
      </article>
    </div>
  );
}

function MosaicAxis({ axis }: { axis: AxisResult }) {
  const leftWins = axis.leftPercent >= axis.rightPercent;
  const winner = leftWins ? axis.leftPercent : axis.rightPercent;

  return (
    <li>
      <span className={leftWins ? 'is-win' : undefined}>{axis.leftPole}</span>
      <i aria-hidden="true">
        <b style={{ [leftWins ? 'right' : 'left']: '50%', width: `${Math.max(0, winner - 50)}%` }} />
      </i>
      <span className={leftWins ? undefined : 'is-win'}>{axis.rightPole}</span>
      <em>{pct(winner)}%</em>
    </li>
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

