// Botões de região e religião ao lado do filtro de eixos das listas da wiki (mesmos ícones e nomes do cabeçalho do resultado).
// Cada um abre uma lista de escolha única; tocar de novo na opção marcada volta ao padrão.
import { useEffect, useRef, type ReactNode } from 'react';
import { RELIGION_ICONS } from '../data/religionIcons';
import { RegionIcon } from '../components/editorial/RegionIcons';
import { REGIONS, type Region } from '../utils/region';
import type { WikiFilterText } from './strings';

export interface WikiPrefsState {
  region: Region;
  religion: string | null;
}

export const DEFAULT_PREFS: WikiPrefsState = { region: 'global', religion: null };

const OPEN_EVENT = 'e-wiki-pref-open';

/** Região do item: sem regiões (ideologias universais, ou lista sem regiões) aparece em qualquer uma; "global" mostra tudo. */
export function matchesPrefs(item: { regions?: string[]; tags?: Record<string, string[]> }, prefs: WikiPrefsState): boolean {
  const regionOk = prefs.region === 'global' || !item.regions || item.regions.length === 0 || item.regions.includes(prefs.region);
  const religionOk = !prefs.religion || Boolean(item.tags?.religion?.includes(prefs.religion));
  return regionOk && religionOk;
}

function Glyph({ religion }: { religion: string }) {
  const icon = RELIGION_ICONS[religion as keyof typeof RELIGION_ICONS] ?? RELIGION_ICONS.none;
  return (
    <svg className="e-pref-glyph" viewBox={icon.viewBox} fill="currentColor" fillRule={icon.fillRule as 'nonzero' | undefined} aria-hidden="true" focusable="false">
      {icon.paths.map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}

function PrefMenu({ label, icon, text, items, current, active, onSelect }: {
  label: string;
  icon: ReactNode;
  text: string;
  items: { key: string; label: string; icon: ReactNode }[];
  current: string | null;
  active: boolean;
  onSelect: (key: string) => void;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: Event) => {
      const details = ref.current;
      if (!details?.open) return;
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !details.contains(event.target as Node)) details.open = false;
    };
    // Um menu aberto de cada vez.
    const closeWhenAnotherOpens = (event: Event) => {
      if (event.target !== ref.current && ref.current?.open) ref.current.open = false;
    };
    document.addEventListener('click', close);
    document.addEventListener('keydown', close);
    document.addEventListener(OPEN_EVENT, closeWhenAnotherOpens);
    return () => {
      document.removeEventListener('click', close);
      document.removeEventListener('keydown', close);
      document.removeEventListener(OPEN_EVENT, closeWhenAnotherOpens);
    };
  }, []);
  return (
    <details
      className="e-wiki-pref"
      data-active={active ? 'true' : undefined}
      ref={ref}
      onToggle={(event) => {
        if (event.currentTarget.open) event.currentTarget.dispatchEvent(new CustomEvent(OPEN_EVENT, { bubbles: true }));
      }}
    >
      <summary aria-label={`${label}: ${text}`} title={`${label}: ${text}`}>
        {icon}
        <span className="e-wiki-pref-text">{text}</span>
        <svg className="e-wiki-pref-caret" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <ul className="e-wiki-pref-menu">
        {items.map((item) => (
          <li key={item.key}>
            <button
              type="button"
              aria-current={item.key === current ? 'true' : undefined}
              onClick={(event) => {
                const details = event.currentTarget.closest('details');
                if (details) details.open = false;
                onSelect(item.key);
              }}
            >
              {item.icon}
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}

interface Props {
  value: WikiPrefsState;
  onChange: (next: WikiPrefsState) => void;
  text: WikiFilterText;
  /** Esconde o botão de região nas listas sem regiões (países). */
  showRegion: boolean;
}

export function WikiPrefs({ value, onChange, text, showRegion }: Props) {
  const religions = Object.keys(text.religions);
  return (
    <>
      {showRegion && (
        <PrefMenu
          label={text.regionLabel}
          icon={<RegionIcon region={value.region} />}
          text={text.regions[value.region]}
          current={value.region}
          active={value.region !== 'global'}
          items={REGIONS.map((region) => ({ key: region, label: text.regions[region], icon: <RegionIcon region={region} /> }))}
          onSelect={(key) => onChange({ ...value, region: key as Region })}
        />
      )}
      <PrefMenu
        label={text.religion}
        icon={<Glyph religion={value.religion ?? 'none'} />}
        text={value.religion ? text.religions[value.religion] : text.religion}
        current={value.religion}
        active={value.religion !== null}
        items={religions.map((key) => ({ key, label: text.religions[key], icon: <Glyph religion={key} /> }))}
        onSelect={(key) => onChange({ ...value, religion: value.religion === key ? null : key })}
      />
    </>
  );
}
