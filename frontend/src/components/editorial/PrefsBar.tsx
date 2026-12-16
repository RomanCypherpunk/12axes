import { useEffect, useRef, type ReactNode } from 'react';
import { LANG, setLang, t, type Lang } from '../../i18n';
import { RELIGION_ICONS } from '../../data/religionIcons';
import type { QuestionIcon } from '../../types/quiz';
import { REGIONS, type Region } from '../../utils/region';
import { RegionIcon } from './RegionIcons';
import type { Religion } from '../../utils/religion';
import { LANG_OPTIONS } from './SiteNav';

/** Região escolhida no quiz: "global" é o modo Mundo todo; null = ainda não respondida. */
export type RegionPref = Region | null;
/** Religião escolhida: "none" é sem religião; null = ainda não respondida. */
export type ReligionPref = Religion | 'none' | null;

const RELIGION_OPTIONS: (Religion | 'none')[] = [
  'catholic', 'protestant', 'orthodox', 'christianity', 'judaism', 'sunni', 'shia', 'islam', 'buddhism', 'hinduism', 'other', 'none'
];

function religionName(value: Religion | 'none'): string {
  switch (value) {
    case 'none':
      return t.religionNoneShort;
    case 'catholic':
    case 'protestant':
    case 'orthodox':
      return t.denominationNames[value];
    case 'sunni':
    case 'shia':
      return t.islamBranchNames[value];
    case 'christianity':
    case 'islam':
      return t.religionNames[value];
    default:
      return t.religionNames[value as 'judaism' | 'buddhism' | 'hinduism' | 'other'];
  }
}

function Glyph({ icon }: { icon: QuestionIcon }) {
  return (
    <svg className="e-pref-glyph" viewBox={icon.viewBox} fill="currentColor" fillRule={icon.fillRule as 'nonzero' | undefined} aria-hidden="true" focusable="false">
      {icon.paths.map((path) => <path key={path} d={path} />)}
    </svg>
  );
}

/** Ícone da região (globo recortado no continente); sem resposta ainda, o do Mundo todo. */
function RegionGlyph({ region }: { region: Region | null }) {
  return <RegionIcon region={region ?? 'global'} />;
}

interface MenuItem {
  key: string;
  label: string;
  icon: ReactNode;
}

const OPEN_EVENT = 'e-pref-open';

/** Botão com ícone e texto que abre uma lista (mesmo padrão do seletor de idioma). */
function PrefMenu({ ariaLabel, icon, text, items, current, onSelect }: {
  ariaLabel: string;
  icon: ReactNode;
  text: string;
  items: MenuItem[];
  current: string | null;
  onSelect: (key: string) => void;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: Event) => {
      const details = ref.current;
      if (!details?.open) return;
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !details.contains(event.target as Node)) details.open = false;
    };
    // Um menu aberto de cada vez: abrir este fecha os outros (o clique dentro de um seletor não chega ao document).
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
      className="e-lang e-pref"
      ref={ref}
      onClick={(event) => event.stopPropagation()}
      onToggle={(event) => {
        if (event.currentTarget.open) event.currentTarget.dispatchEvent(new CustomEvent(OPEN_EVENT, { bubbles: true }));
      }}
    >
      <summary aria-label={`${ariaLabel}: ${text}`} title={`${ariaLabel}: ${text}`}>
        {icon}
        <span className="e-pref-text">{text}</span>
        <svg className="e-lang-caret" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <ul className="e-lang-menu">
        {items.map((item) => (
          <li key={item.key}>
            <button
              type="button"
              aria-current={item.key === current ? 'true' : undefined}
              onClick={() => {
                if (ref.current) ref.current.open = false;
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

interface PrefsBarProps {
  region: RegionPref;
  religion: ReligionPref;
  onRegion: (region: Region) => void;
  onReligion: (religion: Religion | 'none') => void;
  /** Só o idioma, sem região nem religião (etapa de escolha de região do quiz). */
  languageOnly?: boolean;
}

/** Idioma, região e religião no cabeçalho do quiz e do resultado, cada um com ícone e o valor atual ao lado. */
export function PrefsBar({ region, religion, onRegion, onReligion, languageOnly = false }: PrefsBarProps) {
  const lang = LANG_OPTIONS.find((option) => option.code === LANG) ?? LANG_OPTIONS[0];
  return (
    <>
      <PrefMenu
        ariaLabel={t.langToggleAria}
        icon={<svg className="e-lang-flag" viewBox="0 0 64 64" aria-hidden="true" focusable="false">{lang.flag}</svg>}
        text={lang.label}
        current={LANG}
        items={LANG_OPTIONS.map((option) => ({
          key: option.code,
          label: option.label,
          icon: <svg className="e-lang-flag" viewBox="0 0 64 64" aria-hidden="true" focusable="false">{option.flag}</svg>
        }))}
        onSelect={(code) => setLang(code as Lang)}
      />
      {!languageOnly && (
        <>
      <PrefMenu
        ariaLabel={t.regionLabel}
        icon={<RegionGlyph region={region} />}
        text={region ? t.regionShortNames[region] : t.regionLabel}
        current={region}
        items={REGIONS.map((value) => ({ key: value, label: t.regionShortNames[value], icon: <RegionGlyph region={value} /> }))}
        onSelect={(value) => onRegion(value as Region)}
      />
      <PrefMenu
        ariaLabel={t.religionLabel}
        icon={<Glyph icon={RELIGION_ICONS[religion ?? 'none']} />}
        text={religion ? religionName(religion) : t.religionLabel}
        current={religion}
        items={RELIGION_OPTIONS.map((value) => ({ key: value, label: religionName(value), icon: <Glyph icon={RELIGION_ICONS[value]} /> }))}
        onSelect={(value) => onReligion(value as Religion | 'none')}
      />
        </>
      )}
    </>
  );
}
