import type { KeyboardEvent, MouseEvent, ReactNode } from 'react';
import { ARCHETYPE_LABELS } from '../../data/archetypes';
import { CONFLICT_TEXTS } from '../../data/conflictTexts';
import { FULL_SHARE_LABELS } from '../../data/fullShareLabels';
import { IDEAL_COUNTRY_LABELS } from '../../data/idealCountryTexts';
import { LANG, t } from '../../i18n';
import { PoleIcon } from '../AxisIcon';
import { ShareImageIcon } from '../editorial/primitives';
import { SHARE_BUTTON_ICONS, type FilledShareIcon } from './shareButtonIcons';

/** Os cartões de compartilhamento que uma seção da página pode gerar. */
export type ShareKind = 'countries' | 'personalities' | 'parties' | 'elections' | 'compass' | 'archetype' | 'idealCountry' | 'government' | 'areas' | 'timeline' | 'living' | 'map' | 'spectra' | 'full' | 'conflicts';

const LABELS: Record<ShareKind, () => string> = {
  countries: () => t.shareCountriesCta,
  personalities: () => t.sharePersonalitiesCta,
  parties: () => t.sharePartiesCta,
  elections: () => t.shareElectionsCta,
  compass: () => t.shareCompassCta,
  archetype: () => ARCHETYPE_LABELS[LANG].share,
  idealCountry: () => IDEAL_COUNTRY_LABELS[LANG].share,
  government: () => t.shareGovernmentCta,
  areas: () => t.shareAreasCta,
  timeline: () => t.shareTimelineCta,
  living: () => t.shareLivingCta,
  map: () => t.shareMapCta,
  spectra: () => t.shareSpectraCta,
  full: () => FULL_SHARE_LABELS[LANG].share,
  conflicts: () => CONFLICT_TEXTS[LANG].share
};

// Os ícones: países usa a bandeira do polo "Protecionismo"; os de `SHARE_BUTTON_ICONS` são preenchidos; o resto é de traço.
function ShareIcon({ kind }: { kind: ShareKind }) {
  // O cartão completo usa o ícone do botão "Salvar ou compartilhar" do topo da página.
  if (kind === 'full' || kind === 'conflicts') {
    return <ShareImageIcon />;
  }
  if (kind === 'countries') {
    return <PoleIcon axisId="comercio" side="left" className="e-arr" />;
  }
  // O candidato das eleições usa a mesma urna dos partidos.
  const filled = (SHARE_BUTTON_ICONS as Partial<Record<ShareKind, FilledShareIcon>>)[kind === 'elections' ? 'parties' : kind === 'idealCountry' ? 'map' : kind];
  if (filled) {
    return (
      // `.e-arr` desenha só o contorno: o preenchimento vem por cima, no estilo.
      <svg className="e-arr" viewBox={filled.viewBox} aria-hidden="true" style={{ fill: 'currentColor', stroke: 'none' }}>
        <path d={filled.d} fillRule={filled.evenOdd ? 'evenodd' : undefined} clipRule={filled.evenOdd ? 'evenodd' : undefined} />
      </svg>
    );
  }
  return (
    <svg className="e-arr" viewBox="0 0 24 24" aria-hidden="true">
      {kind === 'compass' && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="m15.5 8.5-2 5-5 2 2-5z" />
        </>
      )}
      {kind === 'areas' && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a14 14 0 0 1 0 18" />
          <path d="M12 3a14 14 0 0 0 0 18" />
        </>
      )}
      {kind === 'timeline' && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>
      )}
      {kind === 'living' && (
        <>
          <path d="m3 11 9-8 9 8" />
          <path d="M5 10v10h14V10" />
          <path d="M10 20v-6h4v6" />
        </>
      )}
    </svg>
  );
}

// Dentro de uma seção que é toda clicável (a bússola abre a explicação), o botão não pode acionar o clique nem o teclado dela.
const stop = (event: MouseEvent | KeyboardEvent) => event.stopPropagation();

interface SectionShareButtonProps {
  kind: ShareKind;
  sharing: boolean;
  error: string | null;
  onShare: () => void;
  /** Um botão ao lado do de compartilhar (ex.: alternar a eleição mostrada). */
  extra?: ReactNode;
}

/** O botão que gera e compartilha o cartão da seção: embaixo dela, centralizado, com o texto e o ícone do cartão. */
export function SectionShareButton({ kind, sharing, error, onShare, extra }: SectionShareButtonProps) {
  const shareButton = (
    <button className="e-btn e-btn-share e-btn-sm" type="button" onClick={onShare} disabled={sharing}>
      {sharing ? t.generatingPng : LABELS[kind]()}
      <ShareIcon kind={kind} />
    </button>
  );
  return (
    <div className="e-sec-share-foot" onClick={stop} onKeyDown={stop}>
      {extra ? <div className="e-sec-share-row">{shareButton}{extra}</div> : shareButton}
      {error && (
        <p className="inline-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
