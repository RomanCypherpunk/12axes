import type { CSSProperties, ReactNode } from 'react';
import { INTL_LOCALE, LANG, t } from '../../i18n';
import type {
  Axis,
  AxisOutlier,
  AxisResult,
  AxisTension,
  CountryDimensionMatch,
  CountryMatch,
  ConflictResult,
  ElectionResult,
  PartyDimensionMatch,
  PartyMatch,
  PoliticalValue,
  PremiumReport,
  QuizResult
} from '../../types/quiz';
import { resolveCountryFlagSrc } from '../../utils/countryFlags';
import { formatElectionDate, isElectionOver } from '../../utils/electionDate';
import { PARTIES_ENABLED, resolvePartyLogoSrc } from '../../utils/partyLogos';
import { catStyle, localCatStyle, resolveIdeologyColor } from '../../utils/ideologyColors';
import { personalityInitials, resolvePersonalityImageSrc } from '../../utils/personalityImage';
import type { Religion } from '../../utils/religion';
import { PoleIcon } from '../AxisIcon';
import { CONFLICT_TEXTS } from '../../data/conflictTexts';
import type { IdealCountry } from '../../data/idealCountries';
import { localizeIdealCountry } from '../../data/idealCountryTexts';
import { TINT_BY_SPECTRUM, tintFilter } from '../../utils/colorTint';
import { ConflictFlags } from '../results/conflictFlags';
import { conflictRows } from '../results/ConflictsSection';
import { IDEAL_COUNTRY_TITLE } from '../results/IdealCountrySection';
import { ValueCoin } from '../results/ValueCoin';
import { P } from '../results/premium/premiumText';
import { Img, Logo, PageHeader, Ring, SectionHead } from './pdfParts';
import { PremiumPdfPages } from './PremiumPdfPages';
import { CountryMapPages } from './CountryMapPages';
import type { CountryScore, SpectrumScore } from '../../services/quizApi';
import { SpectraChart } from '../results/SpectraSection';
import type { MapRegionData } from '../../utils/countryMapData';
import { pct } from '../editorial/primitives';
import { axisLeaning, displayRank } from '../results/AxesSection';
import { AmazonIcon } from '../results/BooksSection';
import { CompassBlend } from '../results/CompassBlend';
import { COMPASS_COINS } from '../results/compassCoins';
import { ARCHETYPE_LABELS, type Archetype } from '../../data/archetypes';
import { allyAndRival, findArchetypes } from '../../utils/archetype';
import { compassClamp, compassView } from '../results/PoliticalCompassSection';
import { COMPASS_QUADRANTS, COMPASS_QUADRANT_ORDER } from '../../utils/compassQuadrants';
import { commonNote, unusualLead } from '../results/SignatureSection';
import { Coin } from '../results/Coin';
import { computeCompass, economicName, type CompassPosition } from '../../utils/politicalCompass';

interface PdfReportProps {
  result: QuizResult;
  axes: Axis[];
  axisResults: Map<string, AxisResult>;
  answeredCount: number | null;
  religion?: Religion | null;
  values?: PoliticalValue[];
  idealCountry?: IdealCountry | null;
  /** O Relatório completo, só para quem tem acesso: entra no PDF depois das seções grátis. */
  premium?: PremiumReport | null;
  /** As regiões do mapa de compatibilidade, já carregadas; sem elas a seção não entra. */
  mapRegions?: MapRegionData<CountryScore>[] | null;
  spectra?: SpectrumScore[] | null;
}

/**
 * Relatório completo para impressão/PDF (design em docs/nova-identidade/12axes-relatorio.html).
 * Só aparece em @media print; a paginação fica a cargo do navegador, com a capa numa página própria.
 */
export function PdfReport({ result, axes, axisResults, answeredCount, religion, values = [], idealCountry = null, premium = null, mapRegions = null, spectra = null }: PdfReportProps) {
  const top = result.topMatch;
  const books = result.bookRecommendations ?? [];
  const others = result.matches.slice(1, 5);
  const compass = computeCompass(axisResults);
  const partyTop = result.topPartyMatches ?? [];
  const showParties = PARTIES_ENABLED && partyTop.length > 0;
  const hasBooks = books.length > 0;
  const archetypes = findArchetypes(axisResults);
  const elections = (result.elections ?? []).filter((election) => election.candidates.length > 0);
  const conflicts = conflictRows(result.conflicts ?? ([] as ConflictResult[]));
  const ideal = idealCountry ? localizeIdealCountry(idealCountry, LANG) : null;
  const idealTint = resolveIdeologyColor(top.category, top.ideologyId).base;
  // A mesma ordem da página de resultados.
  const sections = [
    t.axesSectionTitle,
    t.signatureTitle,
    ...(compass ? [t.compassTitle] : []),
    ...(values.length > 0 ? [t.valuesSectionTitle] : []),
    ...(archetypes ? [ARCHETYPE_LABELS[LANG].title] : []),
    t.personalitiesSectionTitle,
    ...(result.personalityMatches.length > 0 ? [t.areasGeneralTitle] : []),
    t.countriesSectionTitle,
    ...(mapRegions?.length ? [t.mapTitle] : []),
    ...(conflicts.length > 0 ? [CONFLICT_TEXTS[LANG].title] : []),
    ...(idealCountry ? [IDEAL_COUNTRY_TITLE] : []),
    ...(hasBooks ? [t.booksTitle] : []),
    ...(showParties ? [t.partiesSectionTitle] : []),
    ...(elections.length > 0 ? [t.electionsClosestLabel] : []),
    ...(spectra?.length ? [t.spectraTitle] : []),
    t.otherMatches,
    ...(premium ? [P.axisTitle, P.disagreeTitle, P.governmentTitle, P.timelineTitle, P.countriesTitle] : [])
  ];
  const today = new Date().toLocaleDateString(INTL_LOCALE[LANG], {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const closing = (
    <div className="close">
      <div>
        <p className="eb">{t.report.aboutTitle}</p>
        <p>{t.report.aboutText}</p>
      </div>
      <div className="close-cta">
        <b>{t.report.ctaTitle}</b>
        <span>12axes.vercel.app</span>
      </div>
    </div>
  );

  return (
    <div className="rp" style={catStyle(top.category, top.ideologyId) as CSSProperties}>
      <section className="rp-cover">
        <div className="cv-top">
          <div className="cv-bar">
            <Logo />
            <span className="cv-line" />
            <span className="cv-lab">{t.report.docLabel}</span>
          </div>
          <div className="cv-main">
            <div>
              <span className="tag cv-tag">{top.category}</span>
              <h1>{top.name}</h1>
            </div>
            <Ring value={top.compatibility} size={132} stroke={6} />
          </div>
          <p className="cv-desc">
            {top.longDescription || top.description}
          </p>
        </div>
        <div className="cv-body">
          {top.phrase && <Quote phrase={top.phrase} />}
          <div className="kpis">
            <div>
              <small>{t.metaTop}</small>
              <b className="c">{formatPct(top.compatibility, 1)}</b>
              <span>{top.name}</span>
            </div>
            <div>
              <small>{t.report.kpiCountry}</small>
              <b>{formatPct(result.topCountryMatch.compatibility, 0)}</b>
              <span>{result.topCountryMatch.name}</span>
            </div>
            <div>
              <small>{t.report.kpiPersonality}</small>
              <b>{formatPct(result.topPersonalityMatch.compatibility, 0)}</b>
              <span>{result.topPersonalityMatch.name}</span>
            </div>
            <div>
              <small>{t.report.kpiAxes}</small>
              <b>12</b>
              {answeredCount ? <span>{t.report.kpiAnswered(answeredCount)}</span> : null}
            </div>
          </div>
          <div className={sections.length > 10 ? "toc toc-2" : "toc"}>
            <p className="eb">{t.report.tocTitle}</p>
            <ol>
              {sections.map((title, index) => (
                <li key={title}>
                  <span className="tn">{String(index + 1).padStart(2, '0')}</span>
                  <span className="tt">{title}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <footer className="pf cv-f">
          <span>
            {t.report.generatedOn(today)} · 12axes.vercel.app
          </span>
        </footer>
      </section>

      <div className="rp-body">
        {/* PÁGINA 2: Eixos e Distinção */}
        <div className="rp-page">
          <PageHeader topName={top.name} />

          <section className="rp-sec">
            <SectionHead title={t.axesSectionTitle} />
            <ul className="axes">
              {[...axes]
                .sort((first, second) => displayRank(first.id) - displayRank(second.id))
                .map((axis) => {
                  const axisResult = axisResults.get(axis.id);
                  return axisResult ? <AxisRow key={axis.id} axis={axis} result={axisResult} religion={religion} /> : null;
                })}
            </ul>
          </section>

          <section className="rp-sec">
            <SectionHead title={t.signatureTitle} />
            <div className="dist">
              <SignatureCard outlier={result.mostUnusualAxis} strong label={t.signatureUnusualLabel} axisResults={axisResults} />
              <SignatureCard outlier={result.mostCommonAxis} strong={false} label={t.signatureCommonLabel} axisResults={axisResults} />
              {result.axisTension && <TensionBlock tension={result.axisTension} axes={axes} axisResults={axisResults} />}
            </div>
          </section>
        </div>

        {/* PÁGINA 3: Bússola política e Arquétipo */}
        <div className="rp-page">
          <PageHeader topName={top.name} />

          {compass && (
            <section className="rp-sec">
              <SectionHead title={t.compassTitle} />
              <Compass position={compass} category={top.category} ideologyId={top.ideologyId} moralAxis={axes.find((axis) => axis.id === 'moral')} />
            </section>
          )}

          {values.length > 0 && (
            <section className="rp-sec">
              <SectionHead title={t.valuesSectionTitle} />
              <ul className="vals">
                {values.map((value) => (
                  <li key={value.categoryId}>
                    <ValueCoin valueId={value.valueId} name={value.name} size={38} religion={religion} />
                    <span className="dim">{value.categoryLabel}</span>
                    <b>{value.name}</b>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {archetypes && (
            <section className="rp-sec">
              <SectionHead title={ARCHETYPE_LABELS[LANG].title} />
              <ArchetypeBlock primary={archetypes[0]} secondary={archetypes[1]} />
            </section>
          )}
        </div>

        {/* Personalidades */}
        <div className="rp-page">
          <PageHeader topName={top.name} />

          <section className="rp-sec">
            <SectionHead title={t.personalitiesSectionTitle} />
            <MatchCard
              visual={<Img className="av-b" src={resolvePersonalityImageSrc(result.topPersonalityMatch.imagePath)} name={result.topPersonalityMatch.name} />}
              compatibility={result.topPersonalityMatch.compatibility}
              name={result.topPersonalityMatch.name}
              tags={[result.topPersonalityMatch.role, result.topPersonalityMatch.lifespan].filter(Boolean)}
              description={result.topPersonalityMatch.description}
            />
            <p className="lbl">{t.dimensionsTitleShort}</p>
            <ul className="dims">
              {result.dimensionMatches.map(({ dimension, match }) => (
                <li className="dc" key={dimension}>
                  <Img className="av-s" src={resolvePersonalityImageSrc(match.imagePath)} name={match.name} />
                  <span className="dim">{t.dimensionLabels[dimension]}</span>
                  <b>{match.name}</b>
                  <strong>{Math.round(match.compatibility)}%</strong>
                </li>
              ))}
            </ul>
            <FarList
              title={t.personalitiesDistantTitle}
              items={result.bottomPersonalityMatches.map((match) => ({ key: match.personalityId, name: match.name, caption: match.role }))}
            />
          </section>
        </div>

        {/* PÁGINA 4: Áreas de atuação e Países (Atual + Histórico) */}
        <div className="rp-page">
          <PageHeader topName={top.name} />

          {result.personalityMatches.length > 0 && (
            <section className="rp-sec">
              <SectionHead title={t.areasGeneralTitle} />
              <ol className="rank">
                {result.personalityMatches.map((match, index) => (
                  <li className="rk" key={match.personalityId}>
                    <span className="rk-n">{String(index + 1).padStart(2, '0')}</span>
                    <Img className="av-m" src={resolvePersonalityImageSrc(match.imagePath)} name={match.name} />
                    <div className="rk-i">
                      <b>{match.name}</b>
                      <small>{t.personalityCategories[match.category]}</small>
                      <div className="bar">
                        <i style={{ width: `${Math.max(0, Math.min(100, match.compatibility))}%` }} />
                      </div>
                    </div>
                    <strong>{Math.round(match.compatibility)}%</strong>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className="rp-sec">
            <SectionHead title={t.countriesSectionTitle} />
            <CountryBlock
              label={t.countryCurrentTab}
              match={result.topCountryMatch}
              dimensions={result.countryDimensionMatches}
              distant={result.bottomCountryMatches}
            />
            {result.topHistoricalCountryMatch && (
              <div style={{ marginTop: '5mm' }}>
                <CountryBlock label={t.countryHistoricalTab} match={result.topHistoricalCountryMatch} />
              </div>
            )}
          </section>
        </div>

        {/* PÁGINAS 4b: Mapa de compatibilidade, as regiões duas por página */}
        {mapRegions && mapRegions.length > 0 && (
          <CountryMapPages regions={mapRegions} color={resolveIdeologyColor(top.category, top.ideologyId)} topName={top.name} />
        )}

        {/* Conflitos geopolíticos e país ideal */}
        {(conflicts.length > 0 || ideal) && (
          <div className="rp-page">
            <PageHeader topName={top.name} />

            {conflicts.length > 0 && (
              <section className="rp-sec">
                <SectionHead title={CONFLICT_TEXTS[LANG].title} />
                <ul className="confl">
                  {conflicts.map((row) => (
                    <li key={row.id} style={{ '--ac': row.accent } as CSSProperties}>
                      <div className="confl-head">
                        <b>{row.name}</b>
                        <strong>{row.value}</strong>
                      </div>
                      <div className="confl-track">
                        <i style={{ left: `${Math.min(row.position, 50)}%`, width: `${Math.abs(row.position - 50)}%` }} />
                        <em />
                        <span style={{ left: `${row.position}%` }} />
                      </div>
                      <div className="confl-poles">
                        <div>
                          <ConflictFlags flags={row.left.flags} />
                          <small>{row.leftName}</small>
                        </div>
                        <div>
                          <small>{row.rightName}</small>
                          <ConflictFlags flags={row.right.flags} />
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {ideal && (
              <section className="rp-sec">
                <SectionHead title={IDEAL_COUNTRY_TITLE} />
                <article className="ideal">
                  <img src={`/ideal-countries/${ideal.id}.jpg`} alt="" style={TINT_BY_SPECTRUM ? { filter: tintFilter(ideal.hue, idealTint) } : undefined} />
                  <div>
                    <h3>{ideal.name}</h3>
                    <p>{ideal.description}</p>
                  </div>
                </article>
              </section>
            )}
          </div>
        )}

        {/* PÁGINA 5: Livros recomendados e Partidos (Atual + Dimensões + Distantes + Histórico) */}
        {(hasBooks || (showParties && result.topPartyMatch)) && (
          <div className="rp-page">
            <PageHeader topName={top.name} />

            {hasBooks && (
              <section className="rp-sec">
                <SectionHead title={t.booksTitle} />
                <p className="intro">{t.report.booksIntro}</p>
                <ul className="books">
                  {books.map((book, index) => (
                    <li className={index === 0 ? 'bk top' : 'bk'} key={book.personalityId}>
                      <div className="bk-top">
                        <span className="bk-n">{String(index + 1).padStart(2, '0')}</span>
                        <span className="tag tc">{t.booksWhy(Math.round(book.compatibility))}</span>
                      </div>
                      <div className="bk-a">
                        <Img className="av-x" src={resolvePersonalityImageSrc(book.imagePath)} name={book.personalityName} />
                        <div>
                          <small>{index === 0 ? t.booksTopLabel : t.booksAuthorLabel}</small>
                          <b>{book.personalityName}</b>
                        </div>
                      </div>
                      <div className="bk-t">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2" />
                          <path d="M4 19a2 2 0 0 1 2-2h13" />
                        </svg>
                        <div>
                          <h4>{book.title}</h4>
                          {book.year ? <span>{book.year < 0 ? t.booksYearBc(-book.year) : book.year}</span> : null}
                        </div>
                      </div>
                      <a className="bk-btn" href={book.url} target="_blank" rel="sponsored noopener noreferrer">
                        {t.booksCta} <AmazonIcon />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {showParties && result.topPartyMatch && (
              <section className="rp-sec">
                <SectionHead title={t.partiesSectionTitle} />
                <PartyBlock
                  label={t.partyCurrentTab}
                  match={result.topPartyMatch}
                  dimensions={result.partyDimensionMatches}
                  distant={result.bottomPartyMatches ?? []}
                />
                {result.topHistoricalPartyMatch && (
                  <div style={{ marginTop: '5mm' }}>
                    <PartyBlock label={t.partyHistoricalTab} match={result.topHistoricalPartyMatch} />
                  </div>
                )}
              </section>
            )}
          </div>
        )}

        {/* PÁGINA 6: Eleições (o candidato mais próximo de cada eleição ativa) */}
        {elections.length > 0 && (
          <div className="rp-page">
            <PageHeader topName={top.name} />

            <section className="rp-sec">
              <SectionHead title={t.electionsClosestLabel} />
              {elections.map((election, index) => (
                <div key={election.id} style={index > 0 ? { marginTop: '5mm' } : undefined}>
                  <ElectionBlock election={election} />
                </div>
              ))}
              <p className="el-note">{t.electionsNotice}</p>
            </section>
          </div>
        )}

        {/* Espectros, Outras ideologias e Fechamento */}
        {spectra?.length ? (
          <div className="rp-page">
            <PageHeader topName={top.name} />

            <section className="rp-sec">
              <SectionHead title={t.spectraTitle} />
              <SpectraChart spectra={spectra} print />
            </section>
          </div>
        ) : null}

        <div className="rp-page">
          <PageHeader topName={top.name} />

          <section className="rp-sec">
            <SectionHead title={t.otherMatches} />
            <ul className="others">
              {others.map((match) => (
                <li className="oc" key={match.ideologyId} style={localCatStyle(match.category, match.ideologyId) as CSSProperties}>
                  <span className="tag osol">{match.category}</span>
                  <h3>{match.name}</h3>
                  <p>{match.longDescription || match.description}</p>
                </li>
              ))}
            </ul>
            <div className="far-i" style={localCatStyle(result.bottomIdeologyMatch.category, result.bottomIdeologyMatch.ideologyId) as CSSProperties}>
              <span className="lab">{t.ideologyDistantTitle}</span>
              <b>{result.bottomIdeologyMatch.name}</b>
              <span className="tag osol-l">{result.bottomIdeologyMatch.category}</span>
              <p>{result.bottomIdeologyMatch.longDescription || result.bottomIdeologyMatch.description}</p>
            </div>
          </section>

          {!premium && closing}
        </div>

        {/* O Relatório completo: uma página por seção, no mesmo padrão das anteriores, e o fechamento na última. */}
        {premium && <PremiumPdfPages premium={premium} axes={axes} axisResults={axisResults} topName={top.name} closing={closing} />}
      </div>
    </div>
  );
}

function Compass({ position, category, ideologyId, moralAxis }: { position: CompassPosition; category: string; ideologyId?: string; moralAxis?: Axis }) {
  const { right, authoritarian } = position;
  const view = compassView(position, category, moralAxis, ideologyId);
  const { markerColor } = view;
  const tiles = [
    { key: `political:${view.spectrum.key}`, label: t.dimensionLabels.political, name: t.compassSpectrumLabels[view.spectrum.key], base: view.spectrum.base, bg: view.spectrum.bg },
    { key: `economic:${view.economic}`, label: t.dimensionLabels.economic, name: economicName(t, view.economic, view.method), base: view.economicColor, bg: view.economicBg },
    { key: `social:${view.social}`, label: t.dimensionLabels.social, name: t.compassSocialLabels[view.social], base: view.socialBase, bg: view.socialBg }
  ];
  return (
    <div className="cmp">
      <div className="cmp-chart">
        <span className="cmp-lbl cmp-top">{t.compassAuthoritarian}</span>
        <span className="cmp-lbl cmp-left">{t.compassLeft}</span>
        <div className="cmp-plot">
          {COMPASS_QUADRANT_ORDER.map((key) => (
            <div key={key} className="cmp-quad" style={{ background: COMPASS_QUADRANTS[key].bg }} />
          ))}
          <CompassBlend className="cmp-blend" />
          <i className="cmp-grid" />
          <i className="cmp-axis cmp-x" />
          <i className="cmp-axis cmp-y" />
          <CompassX left={right} top={100 - authoritarian} color={markerColor ?? 'var(--cat)'} />
        </div>
        <span className="cmp-lbl cmp-right">{t.compassRight}</span>
        <span className="cmp-lbl cmp-bottom">{t.compassLibertarian}</span>
      </div>
      <div className="cmp-read">
        <ul className="cmp-tiles">
          {tiles.map((tile) => (
            <li key={tile.key} style={{ '--tile': tile.base, '--cat-bg': tile.bg } as CSSProperties}>
              <Coin size={30} coin={COMPASS_COINS[tile.key]} />
              <div>
                <span className="dim">{tile.label}</span>
                <b>{tile.name}</b>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ArchetypeBlock({ primary, secondary }: { primary: Archetype; secondary: Archetype }) {
  const labels = ARCHETYPE_LABELS[LANG];
  const text = primary[LANG];
  const [, rival] = allyAndRival(primary);
  const art = (archetype: Archetype) => `/archetypes/${archetype.id}.jpg`;
  const groups = [
    [labels.political, text.political],
    [labels.social, text.social],
    [labels.economic, text.economic]
  ] as const;
  return (
    <article className="arch" style={{ '--arch': primary.color } as CSSProperties}>
      <div className="arch-main">
        <img src={art(primary)} alt="" />
        <div>
          <h3>{text.name}</h3>
          <p>{text.description}</p>
        </div>
      </div>
      <div className="arch-values">
        {groups.map(([label, tags]) => (
          <div key={label}>
            <span className="lab">{label}</span>
            <ul>
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <ul className="arch-rel">
        {([[labels.traits, secondary], [labels.rival, rival]] as const).map(([label, other]) => (
          <li key={label}>
            <img src={art(other)} alt="" />
            <span>
              <span className="lab">{label}</span>
              <b>{other[LANG].name}</b>
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function CompassX({ left, top, color }: { left: number; top?: number; color: string }) {
  return (
    <span
      className="cmp-mark"
      style={{ left: `${compassClamp(left)}%`, top: top === undefined ? '50%' : `${compassClamp(top)}%`, background: color }}
    >
      <svg viewBox="0 0 24 24">
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    </span>
  );
}

function formatPct(value: number, decimals: number): string {
  return `${value.toLocaleString(INTL_LOCALE[LANG], {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })}%`;
}

function Quote({ phrase }: { phrase: string }) {
  return (
    <figure className="quote">
      <span className="q">“</span>
      <div>
        <blockquote>{phrase}</blockquote>
      </div>
    </figure>
  );
}

function AxisRow({ axis, result, religion }: { axis: Axis; result: AxisResult; religion?: Religion | null }) {
  const { balanced, rightWins, leftWins, accent } = axisLeaning(axis, result);
  const style = { '--ac': accent, '--al': axis.leftColor, '--ar': axis.rightColor } as CSSProperties;
  const winnerPct = pct(rightWins ? result.rightPercent : result.leftPercent);
  const dotAt = Math.max(0, Math.min(100, result.rightPercent));
  return (
    <li className="ax" style={style}>
      <div className="ax-h">
        <b>{result.label}</b>
        <span className="ax-v">{balanced ? result.intensity : `${winnerPct}% ${result.dominantPole}`}</span>
      </div>
      <div className="tr">
        <i className="fill" style={{ left: `${Math.min(dotAt, 50)}%`, width: `${Math.abs(dotAt - 50)}%` }} />
        <span className="mid" />
        <span className="dot" style={{ left: `${dotAt}%` }} />
      </div>
      <div className="ax-e">
        <div className={leftWins ? 'pl l win' : 'pl l'}>
          <PoleIcon axisId={axis.id} side="left" className="ico" />
          <span>{result.leftPole}</span>
        </div>
        <div className={rightWins ? 'pl r win' : 'pl r'}>
          <span>{result.rightPole}</span>
          <PoleIcon axisId={axis.id} side="right" className="ico" religion={religion} />
        </div>
      </div>
    </li>
  );
}

function SignatureCard({ outlier, strong, label, axisResults }: {
  outlier: AxisOutlier;
  strong: boolean;
  label: string;
  axisResults: Map<string, AxisResult>;
}) {
  const clamp = (value: number) => Math.max(0, Math.min(100, value));
  // O backend manda % do polo esquerdo; a regua tem o polo esquerdo na ponta esquerda.
  const median = clamp(100 - outlier.catalogMedian);
  const you = clamp(100 - outlier.userPercent);
  const axisResult = axisResults.get(outlier.axisId);

  let big = '';
  let cap: string;
  if (strong) {
    big = outlier.balanced ? '' : String(outlier.abovePercent >= 99.5 ? 100 : Math.round(outlier.abovePercent));
    cap = outlier.balanced ? unusualLead(outlier) : t.signatureBigCap(outlier.abovePole);
  } else {
    big = outlier.balanced ? t.signatureAtCentre : t.signatureAtMedian;
    cap = commonNote(outlier);
  }

  return (
    <article className={strong ? 'dcard s' : 'dcard'}>
      <div className="dc-h">
        <span className={strong ? 'tag tw' : 'tag tc'}>{label}</span>
        <h3>{outlier.label}</h3>
      </div>
      <div className="dc-b">
        {big && (
          <p className="big">
            {big}
            {strong && <small>%</small>}
          </p>
        )}
        <p className="cap">{cap}</p>
      </div>
      <div className="mbar">
        <span className="mfill" style={{ left: `${Math.min(median, you)}%`, width: `${Math.abs(you - median)}%` }} />
        <span className="mm" style={{ left: `${median}%` }} />
        <span className={strong ? 'my s' : 'my'} style={{ left: `${you}%` }} />
      </div>
      {axisResult && (
        <div className="ml">
          <span>{axisResult.leftPole}</span>
          <span>{axisResult.rightPole}</span>
        </div>
      )}
      <p className="mleg">
        <span>
          <i className="k-m" />
          {t.signatureMedian}
        </span>
        <span>
          <i className="k-y" />
          {t.signatureYou}
        </span>
      </p>
    </article>
  );
}

function TensionBlock({ tension, axes, axisResults }: {
  tension: AxisTension;
  axes: Axis[];
  axisResults: Map<string, AxisResult>;
}) {
  const colorOf = (axisLabel: string, pole: string): string | undefined => {
    const axis = axes.find((candidate) => axisResults.get(candidate.id)?.label === axisLabel);
    const axisResult = axis ? axisResults.get(axis.id) : undefined;
    if (!axis || !axisResult) {
      return undefined;
    }
    return axisResult.rightPole === pole ? axis.rightColor : axis.leftColor;
  };
  const hidden = tension.matchingIdeologies - tension.examples.length;
  return (
    <article className="tension">
      <div>
        <span className="tag tw">{t.tensionLabel}</span>
        <div className="pair">
          <span style={{ '--c': colorOf(tension.firstAxisLabel, tension.firstPole) } as CSSProperties}>{tension.firstPole}</span>
          <em>+</em>
          <span style={{ '--c': colorOf(tension.secondAxisLabel, tension.secondPole) } as CSSProperties}>{tension.secondPole}</span>
        </div>
      </div>
      <div>
        <p>
          {tension.matchingIdeologies === 0 ? (
            t.tensionUnique
          ) : (
            <b>{t.tensionRareShort(tension.matchingIdeologies, tension.catalogSize)}</b>
          )}
        </p>
        {tension.examples.length > 0 && (
          <ul className="chips">
            {tension.examples.map((name) => (
              <li key={name}>{name}</li>
            ))}
            {hidden > 0 && <li>+{hidden}</li>}
          </ul>
        )}
      </div>
    </article>
  );
}

function MatchCard({ visual, compatibility, name, tags, description, kickerPrefix }: {
  visual: ReactNode;
  compatibility: number;
  name: string;
  tags: string[];
  description: string;
  kickerPrefix?: ReactNode;
}) {
  return (
    <article className="mc">
      {visual}
      <div>
        <div className="tags">
          {kickerPrefix}
          <span className="tag ts">
            {Math.round(compatibility)}% {t.matchWord}
          </span>
        </div>
        <h3>{name}</h3>
        {tags.length > 0 && <p className="mc-cap">{tags.join(' · ')}</p>}
        <p>{description}</p>
      </div>
    </article>
  );
}

function ElectionBlock({ election }: { election: ElectionResult }) {
  const first = election.candidates[0];
  if (!first) return null;
  const { candidate, party } = first;
  const ended = isElectionOver(election.date) ? ` · ${t.electionsEnded}` : '';
  return (
    <>
      <div className="sub-h">
        <span>
          {election.name} · {formatElectionDate(election.date, LANG)}
          {ended}
        </span>
      </div>
      <MatchCard
        visual={<Img className="av-b" src={resolvePersonalityImageSrc(candidate.imagePath)} name={candidate.name} />}
        compatibility={candidate.compatibility}
        name={candidate.name}
        tags={[candidate.role, party?.name ?? ''].filter(Boolean)}
        description={candidate.description}
      />
    </>
  );
}

function PartyBlock({ label, match, dimensions, distant }: {
  label: string;
  match: PartyMatch;
  dimensions?: PartyDimensionMatch[];
  distant?: PartyMatch[];
}) {
  const tag = (item: PartyMatch) =>
    [item.category, item.historical ? item.period : '', item.countryName].filter((x): x is string => Boolean(x));
  return (
    <>
      <div className="sub-h">
        <span>{label}</span>
      </div>
      <MatchCard
        visual={<Img className="lg-b" src={resolvePartyLogoSrc(match.logoPath)} name={match.name} />}
        compatibility={match.compatibility}
        name={match.name}
        tags={tag(match)}
        description={match.description}
        kickerPrefix={
          match.countryFlagPath ? (
            <Img className="fl-tag" src={resolveCountryFlagSrc(match.countryFlagPath)} name={match.countryName} />
          ) : null
        }
      />
      {dimensions && dimensions.length > 0 && (
        <>
          <p className="lbl">{t.dimensionsTitleShort}</p>
          <ul className="dims">
            {dimensions.map(({ dimension, match: dimMatch }) => (
              <li className="dc" key={dimension}>
                <div className="v-wrap">
                  <Img className="lg-s" src={resolvePartyLogoSrc(dimMatch.logoPath)} name={dimMatch.name} />
                  {dimMatch.countryFlagPath && (
                    <Img className="fl-mini" src={resolveCountryFlagSrc(dimMatch.countryFlagPath)} name={dimMatch.countryName} />
                  )}
                </div>
                <span className="dim">{t.dimensionLabels[dimension]}</span>
                <b>{dimMatch.name}</b>
                <strong>{Math.round(dimMatch.compatibility)}%</strong>
              </li>
            ))}
          </ul>
        </>
      )}
      {distant && distant.length > 0 && (
        <FarList
          title={t.partiesDistantTitle}
          items={distant.map((item) => ({ key: item.partyId, name: item.name }))}
        />
      )}
    </>
  );
}

function countryCaption(match: CountryMatch): string {
  return match.historical && match.period ? match.period : match.category;
}

function CountryBlock({ label, match, dimensions, distant }: {
  label: string;
  match: CountryMatch;
  dimensions?: CountryDimensionMatch[];
  distant?: CountryMatch[];
}) {
  return (
    <>
      <div className="sub-h">
        <span>{label}</span>
      </div>
      <MatchCard
        visual={<Img className="fl-b" src={resolveCountryFlagSrc(match.flagPath)} name={match.name} />}
        compatibility={match.compatibility}
        name={match.name}
        tags={[match.category, match.historical ? match.period : ''].filter((tag): tag is string => Boolean(tag))}
        description={match.description}
      />
      {dimensions && dimensions.length > 0 && (
        <>
          <p className="lbl">{t.dimensionsTitleShort}</p>
          <ul className="dims">
            {dimensions.map(({ dimension, match: item }) => (
              <li className="dc" key={dimension}>
                <Img className="fl-s" src={resolveCountryFlagSrc(item.flagPath)} name={item.name} />
                <span className="dim">{t.dimensionLabels[dimension]}</span>
                <b>{item.name}</b>
                <strong>{Math.round(item.compatibility)}%</strong>
              </li>
            ))}
          </ul>
        </>
      )}
      {distant && distant.length > 0 && (
        <FarList
          title={t.countriesDistantTitle}
          items={distant.map((item) => ({ key: item.countryId, name: item.name, caption: countryCaption(item) }))}
        />
      )}
    </>
  );
}

function FarList({ title, items }: {
  title: string;
  items: { key: string; name: string; caption?: string }[];
}) {
  return (
    <div className="far">
      <span className="lab">{title}</span>
      <ul className="fars">
        {items.map((item) => (
          <li className="fr" key={item.key}>
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
