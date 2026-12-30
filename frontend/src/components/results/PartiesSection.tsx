import { ReligionFilterToggle } from './ReligionFilterToggle';
import { useState, type ReactNode } from 'react';
import { t } from '../../i18n';
import type { Axis, AxisResult, PartyDimensionMatch, PartyMatch, ProfileDimension } from '../../types/quiz';
import { resolveCountryFlagSrc } from '../../utils/countryFlags';
import { resolvePartyLogoSrc } from '../../utils/partyLogos';
import { SafeImg } from '../editorial/primitives';
import { ArtCard } from './ArtCard';
import { ProfileSheet } from './ProfileSheet';
import { DimList, FarList, MatchHero, Tabs, withSwap, type DimensionSwap, type DimItem, type FarItem } from './parts';

interface PartiesSectionProps {
  current?: PartyMatch | null;
  historical?: PartyMatch | null;
  top?: PartyMatch[];
  dimensions?: PartyDimensionMatch[];
  distant: PartyMatch[];
  axes?: Axis[];
  results?: Map<string, AxisResult>;
  /** Para reusar a seção fora dos resultados (página de comparação entre pessoas). */
  title?: string;
  id?: string;
  header?: ReactNode;
  /** O que aparece embaixo da seção (o botão de compartilhar o cartão dela). */
  footer?: ReactNode;
  /** Relatório completo: troca do partido de uma dimensão. */
  dimensionSwap?: DimensionSwap;
}

// Tipo · período (se histórico) · país associado, abaixo do nome.
function tags(match: PartyMatch): string[] {
  return [match.category, match.historical ? match.period : '', match.countryName].filter(Boolean);
}

// Logo oficial quadrado 1:1 do partido/organização, sobre fundo claro para qualquer símbolo escuro.
export function Logo({ match, className }: { match: PartyMatch; className: string }) {
  return (
    <SafeImg
      className={className}
      src={resolvePartyLogoSrc(match.logoPath)}
      alt={t.partyLogoAlt(match.name)}
      fallback={t.partyLogoUnavailable}
    />
  );
}

/** Card do partido mais compatível (aba atual ou histórica). */
export function PartyHero({ match }: { match: PartyMatch }) {
  return (
    <MatchHero
      visual={<Logo match={match} className="e-logobig" />}
      compatibility={match.compatibility}
      name={match.name}
      tags={tags(match)}
      description={match.description}
      profile={{ kind: 'party', id: match.partyId }}
      kickerPrefix={
        match.countryFlagPath ? (
          <SafeImg
            className="e-flagmini"
            src={resolveCountryFlagSrc(match.countryFlagPath)}
            alt={t.flagAlt(match.historical ? t.flagHistoricLabel : t.flagLabel, match.countryName)}
            fallback=""
          />
        ) : null
      }
    />
  );
}

/** Destaque da seção: o mesmo cartão dos países, com o logo no lugar da bandeira. */
function PartyArtCard({ match }: { match: PartyMatch }) {
  return (
    <ArtCard
      visual={<Logo match={match} className="e-flag-art e-logo-art" />}
      compatibility={match.compatibility}
      name={match.name}
      role={tags(match).join(' · ')}
      description={match.description}
      profile={{ kind: 'party', id: match.partyId }}
    />
  );
}

export function partyDimItems(dimensions: PartyDimensionMatch[], onInfo?: (match: PartyMatch, dimension: ProfileDimension) => void): DimItem[] {
  return dimensions.map(({ dimension, match }) => ({
    key: dimension,
    visual: (
      <div className="e-dim-visual">
        <Logo match={match} className="e-logoimg" />
        {match.countryFlagPath && (
          <SafeImg
            className="e-flagmini"
            src={resolveCountryFlagSrc(match.countryFlagPath)}
            alt={t.flagAlt(match.historical ? t.flagHistoricLabel : t.flagLabel, match.countryName)}
            fallback=""
          />
        )}
      </div>
    ),
    label: t.dimensionLabels[dimension],
    name: match.name,
    caption: tags(match).join(' · '),
    compatibility: match.compatibility,
    infoLabel: t.personalityInfoAria(match.name),
    onInfo: onInfo && (() => onInfo(match, dimension)),
    profile: { kind: 'party', id: match.partyId }
  }));
}

export function partyFarItems(distant: PartyMatch[]): FarItem[] {
  return distant.map((match) => ({ key: match.partyId, name: match.name, caption: tags(match).join(' · ') }));
}

export function PartiesSection({
  current,
  historical,
  top = [],
  dimensions = [],
  distant,
  axes,
  results,
  title,
  id,
  header,
  footer,
  dimensionSwap
}: PartiesSectionProps) {
  const currentMatch = current ?? top.find((m) => !m.historical) ?? top[0] ?? null;
  const historicalMatch = historical ?? top.find((m) => m.historical) ?? null;
  const [tab, setTab] = useState<'current' | 'historical'>('current');
  const [info, setInfo] = useState<PartyMatch | null>(null);

  const shown = tab === 'current' ? (currentMatch ?? historicalMatch) : (historicalMatch ?? currentMatch);
  if (!shown) {
    return null;
  }

  return (
    <section className="e-panel" id={id ?? 'partidos'}>
      <h2>{title ?? t.partiesSectionTitle}</h2>
      {header}

      {currentMatch && historicalMatch && (
        <Tabs
          label={title ?? t.partiesSectionTitle}
          value={tab}
          onChange={setTab}
          options={[
            { value: 'current', label: t.partyCurrentTab },
            { value: 'historical', label: t.partyHistoricalTab }
          ]}
        />
      )}

      <PartyArtCard key={shown.partyId} match={shown} />

      <DimList items={withSwap(partyDimItems(dimensions, setInfo), dimensionSwap)} />

      <FarList title={t.partiesDistantTitle} items={partyFarItems(distant)} />
      {footer}
      <ReligionFilterToggle />
      {info && <PartyInfoSheet match={info} onClose={() => setInfo(null)} />}
    </section>
  );
}

/** Ficha de um partido ou organização: o que é, em poucas linhas. */
export function PartyInfoSheet({ match, onClose }: { match: PartyMatch; onClose: () => void }) {
  return (
    <ProfileSheet
      titleId="e-party-sheet-title"
      visual={<Logo match={match} className="e-sheet-logo" />}
      label={match.category}
      name={match.name}
      caption={tags(match).join(' · ')}
      description={match.description}
      vector={match.vector}
      onClose={onClose}
      profile={{ kind: 'party', id: match.partyId }}
    />
  );
}
