import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { LANG, t } from '../i18n';
import type { Axis, AxisResult, QuizResult } from '../types/quiz';
import { SafeImg } from '../components/editorial/primitives';
import { AreasSection } from '../components/results/AreasSection';
import { AxesSection } from '../components/results/AxesSection';
import { CountriesSection } from '../components/results/CountriesSection';
import { IdeologiesSection } from '../components/results/IdeologiesSection';
import { PartiesSection } from '../components/results/PartiesSection';
import { PersonalityCardSection } from './PersonalityCardSection';
import { ProfileLinks, type ProfileKind, type ProfileRef } from '../components/results/parts';
import { PersonalitiesSection } from '../components/results/PersonalitiesSection';
import { PoliticalCompassSection } from '../components/results/PoliticalCompassSection';
import { ArchetypeSection } from '../components/results/ArchetypeSection';
import { ARCHETYPE_LABELS, describeInThird } from '../data/archetypes';
import { findArchetypes } from '../utils/archetype';
import { IdealCountrySection } from '../components/results/IdealCountrySection';
import { describeIdealCountryInThird, IDEAL_COUNTRY_LABELS, localizeIdealCountry } from '../data/idealCountryTexts';
import { findIdealCountry } from '../utils/idealCountry';
import { PoliticalValuesSection } from '../components/results/PoliticalValuesSection';
import { ResultsNav } from '../components/results/ResultsNav';
import { SignatureSection } from '../components/results/SignatureSection';
import { SpectraSection } from '../components/results/SpectraSection';
import { loadLastResult } from '../utils/lastResult';
import { parseResultLink, peopleCompareUrl } from '../utils/peopleCompare';
import { resolveCountryFlagSrc } from '../utils/countryFlags';
import { resolvePartyLogoSrc } from '../utils/partyLogos';
import { useTintedNav } from '../hooks/useTintedNav';
import { catStyle, resolveIdeologyColor } from '../utils/ideologyColors';
import { personalityInitials, resolvePersonalityImageSrc } from '../utils/personalityImage';
import { compassFromVector } from '../utils/politicalCompass';
import { nearestCountry } from '../utils/nearestCountry';
import type { Religion } from '../utils/religion';
import type { WikiKind, WikiText } from './strings';

export interface WikiTag {
  label: string;
  solid?: boolean;
  /** Bandeira antes do texto e link (etiquetas de país). */
  flag?: string;
  href?: string;
}

export interface WikiImage {
  src: string;
  alt: string;
  /** Foto (preenche o espaço) ou bandeira/logo (inteiro, sem cortar). */
  fit: 'cover' | 'contain';
  credit: string;
  creditUrl: string;
}

/** O perfil da página: personalidade, ideologia, país ou partido. */
export interface WikiSubject {
  kind: WikiKind;
  id: string;
  name: string;
  tags: WikiTag[];
  description: string;
  /** Links ligados ao perfil: os períodos históricos de um país atual. */
  related?: { title: string; links: WikiTag[] };
  /** Frase da ideologia, no cartão "Em uma frase" abaixo do cabeçalho. */
  phrase?: string;
  /** Título do cartão da frase e a nota abaixo dela ([antes, nome, depois]). */
  phraseTitle?: string;
  phraseNote?: [string, string, string];
  /** Sem imagem (ideologias), o cabeçalho ocupa a largura toda. */
  image?: WikiImage;
  /** Categoria e id da ideologia que dão a cor da página (a da própria ideologia, nas ideologias). */
  colorCategory?: string;
  colorIdeologyId?: string;
  compareHref: string;
  quizHref: string;
  /** Prefixo do idioma nos links ("" em pt, "/en"...). */
  prefix: string;
}

export interface WikiProfileProps {
  subject: WikiSubject;
  result: QuizResult;
  axes: Axis[];
  religion: Religion | null;
  text: WikiText;
}

/** Texto da etiqueta, com a bandeira e o link quando houver. */
function TagContent({ tag }: { tag: WikiTag }) {
  const content = (
    <>
      {tag.flag && <SafeImg className="e-wiki-tag-flag" src={resolveCountryFlagSrc(tag.flag)} alt="" fallback="" />}
      {tag.label}
    </>
  );
  return tag.href ? <a href={tag.href}>{content}</a> : content;
}

// Ordem das seções pedida pelo autor (spec da reforma da wiki).
const PROFILE_PATH: Record<ProfileKind, string> = { country: 'countries', personality: 'personalities', party: 'parties', ideology: 'ideologies' };

export const WIKI_SECTIONS = ['eixos-resultado', 'assinatura', 'bussola', 'valores', 'arquetipo', 'personalidades', 'areas', 'paises', 'pais-ideal', 'partidos', 'espectros', 'ideologias'];

/** `external`: o card leva a outro perfil, aberto em outra aba. */
function NearCard({ href, label, name, visual, tint, external }: { href: string; label: string; name: string; visual?: ReactNode; tint?: CSSProperties; external?: boolean }) {
  return (
    <li>
      <a className={tint ? 'e-dim-row e-wiki-tinted' : 'e-dim-row'} href={href} style={tint} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
        {visual}
        <div>
          <span className="e-dim">{label}</span>
          <strong>{name}</strong>
        </div>
      </a>
    </li>
  );
}

/** O perfil no lugar do "X" da bússola: foto redonda, bandeira, logo no quadrado branco; ideologia fica com o X. */
function compassFace(subject: WikiSubject): ReactNode {
  if (!subject.image) return undefined;
  const fallback = personalityInitials(subject.name);
  if (subject.kind === 'personality') {
    return <SafeImg className="e-compass-img e-wiki-mk-round" src={resolvePersonalityImageSrc(subject.image.src)} alt="" fallback={fallback} />;
  }
  if (subject.kind === 'country') {
    return <SafeImg className="e-compass-img e-wiki-mk-flag" src={resolveCountryFlagSrc(subject.image.src)} alt="" fallback={fallback} />;
  }
  return <SafeImg className="e-compass-img e-wiki-mk-logo" src={resolvePartyLogoSrc(subject.image.src)} alt="" fallback={fallback} />;
}

/**
 * "Comparar com outro perfil" e, para quem já fez o teste neste navegador (último resultado guardado, como na home),
 * "Comparar com seu resultado". O resultado salvo só existe no navegador: o botão entra depois da hidratação.
 */
function CompareActions({ subject, text, vector, axes }: { subject: WikiSubject; text: WikiText; vector: Record<string, number>; axes: Axis[] }) {
  const [yourHref, setYourHref] = useState<string | null>(null);
  useEffect(() => {
    const saved = loadLastResult();
    const mine = saved ? parseResultLink(saved.url) : null;
    if (!mine?.ok) return;
    const lang = subject.prefix.replace('/', '');
    const url = peopleCompareUrl({
      names: [t.peopleYou, subject.name],
      people: [
        { values: mine.values, religion: mine.religion },
        { values: axes.map((axis) => vector[axis.id] ?? 50), religion: null }
      ],
      refs: [null, `${subject.kind}:${subject.id}`]
    });
    setYourHref(lang ? `${url}&lang=${lang}` : url);
  }, [subject.id, subject.kind, subject.name, subject.prefix, axes, vector]);

  return (
    <div className="e-wiki-actions">
      <a className="e-btn e-btn-primary e-wiki-compare" href={subject.compareHref}>
        {text.compare}
      </a>
      {yourHref && (
        <a className="e-btn e-btn-ghost e-wiki-compare" href={yourHref}>
          {text.compareYou}
        </a>
      )}
    </div>
  );
}

export function WikiProfilePage({ subject, result, axes, religion, text }: WikiProfileProps) {
  const top = result.topMatch;
  const results = new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis]));
  const vector = Object.fromEntries(result.axes.map((axis) => [axis.axisId, axis.leftPercent]));
  const compass = compassFromVector(vector);
  const archetypes = findArchetypes(results);
  const idealCountry = findIdealCountry(results);
  const closest = result.topPersonalityMatch;
  // O país do cabeçalho: atual ou histórico, o que combinar mais; sem subregiões.
  const country = nearestCountry(result);
  const p = subject.prefix;
  // O espectro do perfil: numa ideologia é o dela mesma; nos outros perfis, o da ideologia mais próxima.
  const spectrumCategory = subject.kind === 'ideology' ? subject.colorCategory ?? top.category : top.category;
  const spectrumIdeologyId = subject.kind === 'ideology' ? subject.colorIdeologyId ?? top.ideologyId : top.ideologyId;
  const heroColor = resolveIdeologyColor(subject.colorCategory ?? top.category, subject.colorIdeologyId ?? top.ideologyId).base;
  // A barra das páginas da wiki é o cabeçalho gerado, fora do React.
  const hero = useTintedNav('.sh', heroColor);
  const pageColor = catStyle(subject.colorCategory ?? top.category, subject.colorIdeologyId ?? top.ideologyId) as CSSProperties;

  const spectrumCard = (
    <NearCard key="spectrum" href={`${p}/ideologies`} label={text.nearestSpectrum} name={top.category} tint={catStyle(top.category) as CSSProperties} />
  );
  const ideologyCard = (
    <NearCard
      key="ideology"
      href={`${p}/ideologies/${top.ideologyId}`}
      label={text.nearestIdeology}
      external
      name={top.name}
      tint={catStyle(top.category, top.ideologyId) as CSSProperties}
    />
  );
  const personCard = closest && (
    <NearCard
      key="person"
      href={`${p}/personalities/${closest.personalityId}`}
      label={text.nearestPerson}
      external
      name={closest.name}
      visual={<SafeImg className="e-wiki-face" src={resolvePersonalityImageSrc(closest.imagePath)} alt="" fallback={personalityInitials(closest.name)} />}
    />
  );
  const countryCard = (
    <NearCard
      key="country"
      href={`${p}/countries/${country.countryId}`}
      label={text.nearestCountry}
      external
      name={country.name}
      visual={<SafeImg className="e-wiki-flag" src={resolveCountryFlagSrc(country.flagPath)} alt="" fallback="" />}
    />
  );
  // Numa ideologia o espectro é o da própria ideologia; no lugar dele entra o país mais próximo.
  const nearCards = subject.kind === 'ideology' ? [ideologyCard, personCard, countryCard] : [spectrumCard, ideologyCard, personCard];

  const profileHref = ({ kind, id }: ProfileRef) => `${p}/${PROFILE_PATH[kind]}/${id}`;

  return (
    <ProfileLinks.Provider value={profileHref}>
    <main className="ed e-res has-hero e-wiki" style={pageColor}>
      {/* Faixa de fora a fora na cor do espectro, como o cabeçalho dos resultados. */}
      <header ref={hero} className="e-rhero e-whero" style={{ '--hero': heroColor } as CSSProperties}>
        <div className="e-wrap">
          {subject.image && (
            <figure className={`e-whero-photo is-${subject.kind}`}>
              <SafeImg eager className="e-whero-img" src={subject.image.src} alt={subject.image.alt} fallback={personalityInitials(subject.name)} />
              {subject.image.credit && (
                <figcaption>
                  {subject.image.creditUrl ? (
                    <a href={subject.image.creditUrl} rel="noopener nofollow">
                      {subject.image.credit}
                    </a>
                  ) : (
                    subject.image.credit
                  )}
                </figcaption>
              )}
            </figure>
          )}
          <div className="e-rhero-main">
            {subject.tags.length > 0 && (
              <p className="e-rhero-eyebrow">
                {subject.tags.map((tag) => (
                  <span key={tag.label} className={tag.solid ? 'e-tag e-tag-solid' : 'e-tag e-tag-neutral'}>
                    <TagContent tag={tag} />
                  </span>
                ))}
              </p>
            )}
            <h1>{subject.name}</h1>
            {/* Nas ideologias, a frase abre; a descrição vem embaixo dela. */}
            {subject.phrase && (
              <blockquote className="e-whero-phrase">“{subject.phrase}”</blockquote>
            )}
            <p className="e-wiki-desc">{subject.description}</p>
            {subject.related && (
              <div className="e-wiki-related">
                <h2>{subject.related.title}</h2>
                <ul>
                  {subject.related.links.map((link) => (
                    <li key={link.href}>
                      <TagContent tag={link} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <CompareActions subject={subject} text={text} vector={vector} axes={axes} />
          </div>
          <aside className="e-rhero-side">
            <ul className="e-wiki-near">{nearCards}</ul>
          </aside>
        </div>
      </header>
      <div className="e-wrap e-res-grid e-wiki-body">
        <div className="e-res-main">
          <AxesSection axes={axes} results={results} religion={religion} />

          <SignatureSection unusual={result.mostUnusualAxis} common={result.mostCommonAxis} tension={result.axisTension} axes={axes} results={results} />

          {compass && (
            <PoliticalCompassSection position={compass} category={spectrumCategory} ideologyId={spectrumIdeologyId} moralAxis={axes.find((axis) => axis.id === 'moral')} face={compassFace(subject)} />
          )}

          <PoliticalValuesSection values={result.politicalValues ?? []} category={spectrumCategory} ideologyId={spectrumIdeologyId} religion={religion} />

          {archetypes && (
            <ArchetypeSection
              primary={archetypes[0]}
              secondary={archetypes[1]}
              title={ARCHETYPE_LABELS[LANG].approx}
              description={describeInThird(archetypes[0], LANG, subject.name)}
              secondaryDescription={describeInThird(archetypes[1], LANG, subject.name)}
            />
          )}

          <PersonalitiesSection top={result.topPersonalityMatch} contrast={result.contrastPersonalityMatch} dimensions={result.dimensionMatches} distant={[]} axes={axes} results={results} />

          <AreasSection generalMatches={result.personalityMatches} areaMatches={[]} axes={axes} results={results} areaLocked />

          <CountriesSection
            current={result.topCountryMatch}
            historical={result.topHistoricalCountryMatch}
            dimensions={result.countryDimensionMatches}
            groups={result.countryGroups}
            distant={[]}
            axes={axes}
            results={results}
          />

          {idealCountry && (
            <IdealCountrySection
              country={idealCountry}
              tint={heroColor}
              title={IDEAL_COUNTRY_LABELS[LANG].approx}
              description={describeIdealCountryInThird(localizeIdealCountry(idealCountry, LANG), LANG, subject.name)}
            />
          )}

          {(result.topPartyMatches?.length ?? 0) > 0 && (
            <PartiesSection
              current={result.topPartyMatch}
              historical={result.topHistoricalPartyMatch}
              top={result.topPartyMatches ?? []}
              dimensions={result.partyDimensionMatches ?? []}
              distant={[]}
              axes={axes}
              results={results}
            />
          )}

          <SpectraSection vector={axes.map((axis) => vector[axis.id] ?? 50)} religion={null} />

          <IdeologiesSection others={result.matches.slice(0, 4)} />

          {subject.kind === 'personality' && subject.image && (
            <PersonalityCardSection
              title={text.cardSection}
              data={{
                name: subject.name,
                role: subject.tags[0]?.label ?? '',
                imagePath: subject.image.src,
                path: `${p}/personalities/${subject.id}`,
                label: text.cardLabel,
                ideologyLabel: text.cardIdeology,
                axesTitle: text.cardAxes,
                result,
                axes
              }}
            />
          )}

          <section className="e-wiki-cta">
            <div>
              <h2>{text.ctaTitle}</h2>
              <p>{text.ctaText(subject.name)}</p>
            </div>
            <a className="e-btn" href={subject.quizHref}>
              {text.ctaButton}
            </a>
          </section>
        </div>

        <aside className="e-side" aria-label={t.navOnThisPage}>
          <ResultsNav hasArchetype={archetypes !== null} only={WIKI_SECTIONS.filter((id) => (id !== 'partidos' || (result.topPartyMatches?.length ?? 0) > 0) && (id !== 'pais-ideal' || idealCountry !== null))} />
        </aside>
      </div>
    </main>
    </ProfileLinks.Provider>
  );
}
