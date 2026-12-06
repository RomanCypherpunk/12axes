// Botão "Filtrar" ao lado da busca das listas da wiki: um painel com seções recolhíveis, uma por eixo (escolhe o polo)
// e as extras de cada lista (religião, época). Eixos diferentes se somam (E); opções da mesma seção extra alternam (OU).
import { useEffect, useRef, useState } from 'react';
import type { WikiFilterText } from './strings';

export interface WikiFilterAxis {
  id: string;
  label: string;
  left: string;
  right: string;
}

export interface WikiFilterSection {
  id: string;
  label: string;
  options: { id: string; label: string }[];
}

/** Escolhas do painel: polo por índice do eixo e opções marcadas por seção. */
export interface WikiFilterState {
  poles: Record<number, 'L' | 'R'>;
  extra: Record<string, string[]>;
}

export const EMPTY_FILTER: WikiFilterState = { poles: {}, extra: {} };

/**
 * `poles` tem um caractere por eixo ('L', 'R' ou '-' perto do centro); `tags` lista, por seção extra, o que o item tem.
 */
export function matchesFilter(item: { poles?: string; tags?: Record<string, string[]> }, filter: WikiFilterState): boolean {
  const poles = Object.entries(filter.poles).every(([index, side]) => item.poles?.[Number(index)] === side);
  return poles && Object.entries(filter.extra).every(([section, chosen]) => chosen.length === 0 || chosen.some((value) => item.tags?.[section]?.includes(value)));
}

export const countFilters = (filter: WikiFilterState): number => Object.keys(filter.poles).length + Object.values(filter.extra).reduce((sum, list) => sum + list.length, 0);

interface Props {
  axes: WikiFilterAxis[];
  sections?: WikiFilterSection[];
  value: WikiFilterState;
  onChange: (next: WikiFilterState) => void;
  text: WikiFilterText;
}

export function WikiFilter({ axes, sections = [], value, onChange, text }: Props) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const active = countFilters(value);

  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  const togglePole = (index: number, side: 'L' | 'R') => {
    const poles = { ...value.poles };
    if (poles[index] === side) delete poles[index];
    else poles[index] = side;
    onChange({ ...value, poles });
  };

  const toggleExtra = (section: string, option: string) => {
    const chosen = value.extra[section] ?? [];
    onChange({ ...value, extra: { ...value.extra, [section]: chosen.includes(option) ? chosen.filter((id) => id !== option) : [...chosen, option] } });
  };

  const group = (id: string, label: string, picked: string, options: { id: string; label: string; pressed: boolean; pick: () => void }[]) => (
    <li key={id}>
      <button type="button" className="e-wiki-filter-row" aria-expanded={expanded === id} onClick={() => setExpanded(expanded === id ? null : id)}>
        <span>{label}</span>
        {picked && <em>{picked}</em>}
        <i aria-hidden="true" />
      </button>
      {expanded === id && (
        <div className="e-wiki-filter-options" role="group" aria-label={label}>
          {options.map((option) => (
            <button key={option.id} type="button" aria-pressed={option.pressed} onClick={option.pick}>
              {option.label}
            </button>
          ))}
        </div>
      )}
    </li>
  );

  return (
    <div className="e-wiki-filter" ref={root}>
      <button type="button" className="e-wiki-filter-btn" aria-expanded={open} aria-label={text.title} onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M4 5h16l-6 7v6l-4 2v-8z" />
        </svg>
        {active > 0 && <b>{active}</b>}
      </button>
      {open && (
        <div className="e-wiki-filter-panel">
          <div className="e-wiki-filter-head">
            <strong>{text.title}</strong>
            <button type="button" disabled={active === 0} onClick={() => onChange(EMPTY_FILTER)}>
              {text.clear}
            </button>
          </div>
          <ul>
            {sections.map((section) =>
              group(
                section.id,
                section.label,
                section.options.filter((option) => value.extra[section.id]?.includes(option.id)).map((option) => option.label).join(', '),
                section.options.map((option) => ({ id: option.id, label: option.label, pressed: Boolean(value.extra[section.id]?.includes(option.id)), pick: () => toggleExtra(section.id, option.id) }))
              )
            )}
            {axes.map((axis, index) =>
              group(
                axis.id,
                axis.label,
                value.poles[index] === 'L' ? axis.left : value.poles[index] === 'R' ? axis.right : '',
                (['L', 'R'] as const).map((side) => ({ id: side, label: side === 'L' ? axis.left : axis.right, pressed: value.poles[index] === side, pick: () => togglePole(index, side) }))
              )
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
