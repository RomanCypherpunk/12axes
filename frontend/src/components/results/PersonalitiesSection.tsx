import { ReligionFilterToggle } from './ReligionFilterToggle';
import { useState, type ReactNode } from 'react';
import { t } from '../../i18n';
import type { Axis, AxisResult, DimensionMatch, PersonalityMatch, ProfileDimension } from '../../types/quiz';
import { personalityInitials, resolvePersonalityImageSrc } from '../../utils/personalityImage';
import { SafeImg } from '../editorial/primitives';
import { DimList, FarList, MatchHero, Tabs, withSwap, type DimensionSwap, type DimItem, type FarItem } from './parts';
import { ProfileSheet } from './ProfileSheet';
import { ArtCard } from './ArtCard';

interface PersonalitiesSectionProps {
  axes: Axis[];
  results: Map<string, AxisResult>;
  top: PersonalityMatch;
  /** A mais compatível do outro tempo (atual ou histórica); com ela, o card vira duas abas. */
  contrast?: PersonalityMatch | null;
  dimensions: DimensionMatch[];
  distant: PersonalityMatch[];
  /** Para reusar a seção fora dos resultados (página de comparação entre pessoas). */
  title?: string;
  id?: string;
  header?: ReactNode;
  /** O que aparece embaixo da seção (o botão de compartilhar o cartão dela). */
  footer?: ReactNode;
  /** Relatório completo: troca do perfil de uma dimensão. */
  dimensionSwap?: DimensionSwap;
}

export function Portrait({ match, className }: { match: PersonalityMatch; className: string }) {
  return (
    <SafeImg
      className={className}
      src={resolvePersonalityImageSrc(match.imagePath)}
      alt={t.portraitAlt(match.name)}
      fallback={personalityInitials(match.name)}
    />
  );
}

/** Viva = o período não tem ano final ("1964–", "1948–presente"). Mesma regra do servidor. */
const isAlive = (lifespan: string) => !/[–—-][^–—-]*\d/.test(lifespan ?? '');

/** Card da personalidade mais compatível. */
export function PersonalityHero({ match }: { match: PersonalityMatch }) {
  return (
    <MatchHero
      visual={<Portrait match={match} className="e-portrait" />}
      compatibility={match.compatibility}
      name={match.name}
      tags={[match.role, match.lifespan].filter(Boolean)}
      description={match.description}
      profile={{ kind: 'personality', id: match.personalityId }}
    />
  );
}

export function personalityDimItems(dimensions: DimensionMatch[], onInfo?: (match: PersonalityMatch, dimension: ProfileDimension) => void): DimItem[] {
  return dimensions.map(({ dimension, match }) => ({
    key: dimension,
    visual: <Portrait match={match} className="e-avatar" />,
    label: t.dimensionLabels[dimension],
    name: match.name,
    caption: match.role,
    compatibility: match.compatibility,
    infoLabel: t.personalityInfoAria(match.name),
    onInfo: onInfo && (() => onInfo(match, dimension)),
    profile: { kind: 'personality', id: match.personalityId }
  }));
}

export function personalityFarItems(distant: PersonalityMatch[]): FarItem[] {
  return distant.map((match) => ({ key: match.personalityId, name: match.name, caption: match.role }));
}

export function PersonalitiesSection({ top, contrast, dimensions, distant, axes, results, title, id, header, footer, dimensionSwap }: PersonalitiesSectionProps) {
  const [info, setInfo] = useState<PersonalityMatch | null>(null);

  const [tab, setTab] = useState<'top' | 'contrast'>('top');
  const shown = contrast && tab === 'contrast' ? contrast : top;
  const eraLabel = (match: PersonalityMatch) => (isAlive(match.lifespan) ? t.personalityCurrentTab : t.personalityHistoricalTab);

  return (
    <section className="e-panel" id={id ?? 'personalidades'}>
      <h2>{title ?? t.personalitiesSectionTitle}</h2>
      {header}

      {contrast && (
        <Tabs
          label={title ?? t.personalitiesSectionTitle}
          value={tab}
          options={[
            { value: 'top', label: eraLabel(top) },
            { value: 'contrast', label: eraLabel(contrast) }
          ]}
          onChange={setTab}
        />
      )}
      {/* A chave remonta o card ao trocar de aba: o "saber mais" aberto não passa para a outra pessoa. */}
      <ArtCard
        key={shown.personalityId}
        visual={<Portrait match={shown} className="e-art-img" />}
        compatibility={shown.compatibility}
        name={shown.name}
        role={shown.role}
        eyebrow={shown.lifespan}
        description={shown.description}
        profile={{ kind: 'personality', id: shown.personalityId }}
      />

      <DimList items={withSwap(personalityDimItems(dimensions, setInfo), dimensionSwap)} />

      <FarList title={t.personalitiesDistantTitle} items={personalityFarItems(distant)} />
      {footer}
      <ReligionFilterToggle />
      {info && <PersonalityInfoSheet match={info} onClose={() => setInfo(null)} />}
    </section>
  );
}

/** Ficha de uma personalidade: quem é, em poucas linhas. */
export function PersonalityInfoSheet({ match, onClose }: { match: PersonalityMatch; onClose: () => void }) {
  return (
    <ProfileSheet
      titleId="e-person-sheet-title"
      visual={<Portrait match={match} className="e-sheet-face" />}
      label={t.personalityCategories[match.category]}
      name={match.name}
      caption={[match.role, match.lifespan].filter(Boolean).join(' · ')}
      description={match.description}
      vector={match.vector}
      onClose={onClose}
      profile={{ kind: 'personality', id: match.personalityId }}
    />
  );
}
