import type { KeyboardEvent, MouseEvent, ReactNode } from 'react';
import { ARCHETYPE_LABELS } from '../../data/archetypes';
import { LANG, t } from '../../i18n';
import { PoleIcon } from '../AxisIcon';

/** Os cartões de compartilhamento que uma seção da página pode gerar. */
export type ShareKind = 'countries' | 'personalities' | 'parties' | 'elections' | 'archetype' | 'government' | 'areas' | 'timeline' | 'living' | 'map' | 'spectra';

const LABELS: Record<ShareKind, () => string> = {
  countries: () => t.shareCountriesCta,
  personalities: () => t.sharePersonalitiesCta,
  parties: () => t.sharePartiesCta,
  elections: () => t.shareElectionsCta,
  archetype: () => ARCHETYPE_LABELS[LANG].share,
  government: () => t.shareGovernmentCta,
  areas: () => t.shareAreasCta,
  timeline: () => t.shareTimelineCta,
  living: () => t.shareLivingCta,
  map: () => t.shareMapCta,
  spectra: () => t.shareSpectraCta
};

// Os ícones: países usa a bandeira do polo "Protecionismo"; os outros são traços simples, no mesmo estilo dos ícones dos botões.
function ShareIcon({ kind }: { kind: ShareKind }) {
  if (kind === 'countries') {
    return <PoleIcon axisId="comercio" side="left" className="e-arr" />;
  }
  return (
    <svg className="e-arr" viewBox="0 0 24 24" aria-hidden="true">
      {kind === 'personalities' && (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </>
      )}
      {kind === 'parties' && (
        <>
          <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
          <path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
          <path d="M3 20a5 5 0 0 1 10 0" />
          <path d="M11 20a5 5 0 0 1 10 0" />
        </>
      )}
      {kind === 'elections' && (
        <>
          <path d="M5 10h14v10H5z" />
          <path d="M9 10V6l3 3 3-3v4" />
          <path d="M9 15h6" />
        </>
      )}
      {kind === 'archetype' && (
        <>
          <path d="M12 3 4 6v6c0 4.5 3.4 7.7 8 9 4.6-1.3 8-4.5 8-9V6z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}
      {kind === 'government' && (
        <>
          <path d="M5 11h14" />
          <path d="M7 11v8" />
          <path d="M17 11v8" />
          <path d="M12 5v14" />
          <path d="M4 19h16" />
          <path d="m12 4 8 4H4z" />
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
      {kind === 'map' && (
        <>
          <path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2z" />
          <path d="M9 4v14M15 6v14" />
        </>
      )}
      {kind === 'spectra' && (
        <>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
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
