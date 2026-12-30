import { ReligionFilterToggle } from './ReligionFilterToggle';
import { useEffect, useState, type ReactNode } from 'react';
import { t } from '../../i18n';
import type { Axis, AxisResult, CountryDimensionMatch, CountryGroup, CountryMatch, ProfileDimension } from '../../types/quiz';
import { resolveCountryFlagSrc } from '../../utils/countryFlags';
import { splitName } from '../../utils/countryMapData';
import { SafeImg } from '../editorial/primitives';
import { ArtCard } from './ArtCard';
import { ProfileSheet } from './ProfileSheet';
import { COUNTRY_TAB_EVENT } from './countryTab';
import { DimList, FarList, MatchHero, Tabs, withSwap, type DimensionSwap, type DimItem, type FarItem } from './parts';

interface CountriesSectionProps {
  axes: Axis[];
  results: Map<string, AxisResult>;
  current: CountryMatch;
  historical: CountryMatch;
  dimensions: CountryDimensionMatch[];
  /** Com elas, as abas passam a ser Atuais, Históricos e Regiões, cada uma com as próprias dimensões. */
  groups?: CountryGroup[];
  distant: CountryMatch[];
  /** Para reusar a seção fora dos resultados (página de comparação entre pessoas). */
  title?: string;
  id?: string;
  header?: ReactNode;
  /** O que aparece embaixo da seção (o botão de compartilhar o cartão dela); sem ele a seção fica como era (página de comparação entre pessoas). */
  footer?: ReactNode;
  /** Relatório completo: troca do país de uma dimensão, na aba aberta. */
  dimensionSwap?: (group: CountryGroup['group']) => DimensionSwap;
}

function caption(match: CountryMatch): string {
  return match.historical && match.period ? match.period : match.category;
}

export function flagAlt(match: CountryMatch): string {
  return t.flagAlt(match.historical ? t.flagHistoricLabel : t.flagLabel, match.name);
}

/** Card do país mais compatível (aba atual ou histórica). */
export function CountryHero({ match }: { match: CountryMatch }) {
  return (
    <MatchHero
      visual={<SafeImg className="e-flagbig" src={resolveCountryFlagSrc(match.flagPath)} alt={flagAlt(match)} fallback={t.flagUnavailable} />}
      compatibility={match.compatibility}
      name={match.name}
      title={splitName({ name: match.name, region: !match.historical }).main}
      titleSub={splitName({ name: match.name, region: !match.historical }).sub}
      tags={[match.category, match.historical ? match.period : ''].filter(Boolean)}
      description={match.description}
      profile={{ kind: 'country', id: match.countryId }}
    />
  );
}

/** Destaque da seção: o mesmo cartão das personalidades. */
function CountryArtCard({ match }: { match: CountryMatch }) {
  const { main, sub } = splitName({ name: match.name, region: !match.historical });
  return (
    <ArtCard
      visual={<SafeImg className="e-flag-art" src={resolveCountryFlagSrc(match.flagPath)} alt={flagAlt(match)} fallback={t.flagUnavailable} />}
      compatibility={match.compatibility}
      name={match.name}
      title={main}
      role={[sub, match.category, match.historical ? match.period : ''].filter(Boolean).join(' · ')}
      description={match.description}
      profile={{ kind: 'country', id: match.countryId }}
    />
  );
}

export function countryDimItems(dimensions: CountryDimensionMatch[], onInfo?: (match: CountryMatch, dimension: ProfileDimension) => void): DimItem[] {
  return dimensions.map(({ dimension, match }) => ({
    key: dimension,
    visual: <SafeImg className="e-flagimg" src={resolveCountryFlagSrc(match.flagPath)} alt={flagAlt(match)} fallback={t.flagUnavailable} />,
    label: t.dimensionLabels[dimension],
    name: splitName({ name: match.name, region: !match.historical }).main,
    sub: splitName({ name: match.name, region: !match.historical }).sub,
    caption: caption(match),
    compatibility: match.compatibility,
    infoLabel: t.personalityInfoAria(match.name),
    onInfo: onInfo && (() => onInfo(match, dimension)),
    profile: { kind: 'country', id: match.countryId }
  }));
}

export function countryFarItems(distant: CountryMatch[]): FarItem[] {
  return distant.map((match) => ({ key: match.countryId, name: match.name, caption: caption(match) }));
}

export function CountriesSection({ current, historical, dimensions, groups, distant, axes, results, title, id, header, footer, dimensionSwap }: CountriesSectionProps) {
  const [tab, setTab] = useState<CountryGroup['group']>('current');
  useEffect(() => {
    const show = (event: Event) => setTab((event as CustomEvent<CountryGroup['group']>).detail);
    window.addEventListener(COUNTRY_TAB_EVENT, show);
    return () => window.removeEventListener(COUNTRY_TAB_EVENT, show);
  }, []);
  const groupLabels = { current: t.countryGroupCurrent, historical: t.countryGroupHistorical, region: t.countryGroupRegion };
  const group = groups?.find((item) => item.group === tab) ?? groups?.[0];
  const shown = group ? group.top : tab === 'current' ? current : historical;
  const [info, setInfo] = useState<CountryMatch | null>(null);

  return (
    <section className="e-panel" id={id ?? 'paises'}>
      <h2>{title ?? t.countriesSectionTitle}</h2>
      {header}
      <Tabs
        label={title ?? t.countriesSectionTitle}
        value={group?.group ?? tab}
        onChange={setTab}
        options={
          groups?.length
            ? groups.map((item) => ({ value: item.group, label: groupLabels[item.group] }))
            : [
                { value: 'current', label: t.countryCurrentTab },
                { value: 'historical', label: t.countryHistoricalTab }
              ]
        }
      />

      <CountryArtCard key={shown.countryId} match={shown} />

      <DimList items={withSwap(countryDimItems(group?.dimensions ?? dimensions, setInfo), group && dimensionSwap?.(group.group))} />

      <FarList title={t.countriesDistantTitle} items={countryFarItems(distant)} />
      {footer}
      <ReligionFilterToggle />
      {info && <CountryInfoSheet match={info} onClose={() => setInfo(null)} />}
    </section>
  );
}

/** Ficha de um país ou regime: o que é, em poucas linhas. */
export function CountryInfoSheet({ match, onClose }: { match: CountryMatch; onClose: () => void }) {
  return (
    <ProfileSheet
      titleId="e-country-sheet-title"
      visual={<SafeImg className="e-sheet-flag" src={resolveCountryFlagSrc(match.flagPath)} alt={flagAlt(match)} fallback={t.flagUnavailable} />}
      label={match.category}
      name={match.name}
      caption={match.historical && match.period ? match.period : undefined}
      description={match.description}
      vector={match.vector}
      onClose={onClose}
      profile={{ kind: 'country', id: match.countryId }}
    />
  );
}
