import type { ProfileDimension } from '../../types/quiz';
import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';
import { LANG, t } from '../../i18n';
import { CountUpValue } from './CountUpValue';
import { Ring } from '../editorial/primitives';
import { clickableProps } from './InfoSheet';

export type ProfileKind = 'country' | 'personality' | 'party' | 'ideology';
export interface ProfileRef {
  kind: ProfileKind;
  id: string;
}

/**
 * Só na wiki: endereço da página de um perfil. Com ele, os perfis citados nas seções (país, personalidade, partido,
 * ideologia) viram links para a página deles, abertos em outra aba, no lugar da ficha que abre nos resultados.
 */
export const ProfileLinks = createContext<((profile: ProfileRef) => string) | null>(null);

const WIKI_PATH: Record<ProfileKind, string> = { country: 'countries', personality: 'personalities', party: 'parties', ideology: 'ideologies' };

/**
 * "Ver perfil": abre a wiki em nova aba. Vem depois do texto, no "Saber mais" aberto dos cartões e nas fichas. Dentro da própria wiki não aparece:
 * lá o nome já é o link.
 */
export function WikiButton({ profile }: { profile?: ProfileRef }) {
  const insideWiki = useContext(ProfileLinks) !== null;
  if (!profile || insideWiki) return null;
  const prefix = LANG === 'pt' ? '' : `/${LANG}`;
  return (
    <p className="e-wiki-action">
      <a className="e-wiki-btn" href={`${prefix}/${WIKI_PATH[profile.kind]}/${profile.id}`} target="_blank" rel="noopener">
        {t.viewProfile}
      </a>
    </p>
  );
}

/** Link que cobre o cartão inteiro (o cartão continua com o layout de sempre); abre o perfil em outra aba. */
export function StretchLink({ href, label }: { href: string; label: string }) {
  return <a className="e-stretch" href={href} target="_blank" rel="noopener" aria-label={label} />;
}

interface MatchHeroProps {
  visual: ReactNode;
  compatibility: number;
  name: string;
  /** Nome de exibição quando difere de `name` (subregião: o nome sem o país) e o país embaixo, menor. */
  title?: string;
  titleSub?: string | null;
  tags: string[];
  description: string;
  /** Miniatura opcional exibida antes da etiqueta "Mais compatível" (ex.: bandeira do país). */
  kickerPrefix?: ReactNode;
  /** Aviso curto exibido logo depois da descrição (dentro do "Saber mais"). */
  note?: ReactNode;
  /** Classe extra no card, para layouts próprios (ex.: o card de eleição). */
  className?: string;
  /** Perfil do card: na wiki o topo dele vira link para a página do perfil. */
  profile?: ProfileRef;
}

// Card do item mais compatível de um catálogo (país ou personalidade).
export function MatchHero({ visual, compatibility, name, title, titleSub, tags, description, kickerPrefix, note, className, profile }: MatchHeroProps) {
  const caption = tags.join(' · ');
  const hrefOf = useContext(ProfileLinks);
  const href = profile && hrefOf ? hrefOf(profile) : null;

  return (
    <article className={className ? `e-match ${className}` : 'e-match'}>
      <div className={href ? 'e-match-top e-has-link' : 'e-match-top'}>
        {href && <StretchLink href={href} label={name} />}
        {visual}
        <div className="e-match-info">
          <div className="e-match-tags">
            {kickerPrefix}
            <span className="e-tag e-tag-cat e-match-pill">
              {Math.round(compatibility)}% {t.matchWord}
            </span>
          </div>
          <h3>
            {title ?? name}
            {titleSub && <small className="e-match-sub">{titleSub}</small>}
          </h3>
          {caption && <p>{caption}</p>}
        </div>
        <Ring pct={compatibility} size={104} stroke={6} />
      </div>
      {description && (
        <details className="e-more">
          <summary>{t.knowMoreAbout(name)}</summary>
          <p>{description}</p>
          {note && <p className="e-match-note">{note}</p>}
          <WikiButton profile={profile} />
        </details>
      )}
    </article>
  );
}

export function SwapIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M14.293 2.293a1 1 0 0 1 1.414 0l4 4a1 1 0 0 1 0 1.414l-4 4a1 1 0 0 1-1.414-1.414L16.586 8H5a1 1 0 0 1 0-2h11.586l-2.293-2.293a1 1 0 0 1 0-1.414m-4.586 10a1 1 0 0 1 0 1.414L7.414 16H19a1 1 0 1 1 0 2H7.414l2.293 2.293a1 1 0 0 1-1.414 1.414l-4-4a1 1 0 0 1 0-1.414l4-4a1 1 0 0 1 1.414 0"
      />
    </svg>
  );
}

/** Botão redondo de troca; não deixa o clique (nem o Enter) abrir a ficha do cartão em volta. */
export function SwapButton({ label, swapped, onOpen }: { label: string; swapped: boolean; onOpen: () => void }) {
  return (
    <button
      type="button"
      className={swapped ? 'e-swap is-swapped' : 'e-swap'}
      aria-label={label}
      title={label}
      onKeyDown={(event) => event.stopPropagation()}
      onClick={(event) => {
        event.stopPropagation();
        onOpen();
      }}
    >
      <SwapIcon />
    </button>
  );
}

export interface DimItem {
  key: string;
  visual: ReactNode;
  label: string;
  name: string;
  /** Subregião: o país dela, em uma segunda linha menor. */
  sub?: string | null;
  caption: string;
  compatibility: number;
  infoLabel?: string;
  onInfo?: () => void;
  /** Perfil da linha: na wiki ela vira link para a página dele. */
  profile?: ProfileRef;
  /** Relatório completo: botão para trocar o perfil desta linha. */
  swap?: { label: string; swapped: boolean; onOpen: () => void };
}

interface DimRowProps {
  /** Abre os detalhes ao clicar no cartão inteiro (aria-label incluído). */
  open?: { label: string; onOpen: () => void };
  /** Em vez de abrir a ficha, leva à página do perfil, em outra aba (só na wiki). */
  link?: { href: string; label: string };
  visual: ReactNode;
  label: string;
  name: string;
  /** Subregião: o país dela, em uma segunda linha menor. */
  nameSub?: string | null;
  /** Linha extra abaixo do nome. */
  note?: ReactNode;
  /** Coluna da direita (a porcentagem ou uma ação). */
  children: ReactNode;
  /** Variáveis de cor próprias (--cat/--cat-bg) no lugar das da página. */
  style?: CSSProperties;
}

/** Linha de perfil (miniatura, tipo, nome e valor à direita), também usada em /compare. */
export function DimRow({ open, link, visual, label, name, nameSub, note, children, style }: DimRowProps) {
  return (
    <li
      {...(link ? { className: 'e-dim-row e-clickable e-has-link' } : open ? { ...clickableProps(open.label, open.onOpen), className: 'e-dim-row e-clickable' } : { className: 'e-dim-row' })}
      style={style}
    >
      {link && <StretchLink href={link.href} label={link.label} />}
      {visual}
      <div>
        <span className="e-dim">{label}</span>
        <strong>{name}</strong>
        {nameSub && <small className="e-dim-sub">{nameSub}</small>}
        {note}
      </div>
      <span className="e-pctc">{children}</span>
    </li>
  );
}

/** Como trocar o perfil de cada dimensão: o que o botão de uma linha faz. */
export type DimensionSwap = (dimension: ProfileDimension) => DimItem['swap'];

export function withSwap(items: DimItem[], swap: DimensionSwap | null | undefined): DimItem[] {
  return swap ? items.map((item) => ({ ...item, swap: swap(item.key as ProfileDimension) })) : items;
}

export function DimList({ items, hideTitle = false, hideValue = false }: { items: DimItem[]; hideTitle?: boolean; hideValue?: boolean }) {
  const hrefOf = useContext(ProfileLinks);
  if (items.length === 0) {
    return null;
  }
  return (
    <>
      {!hideTitle && <p className="e-sub">{t.dimensionsTitleShort}</p>}
      <ul className="e-dims">
        {items.map((item) => (
          <DimRow
            key={item.key}
            open={item.onInfo && item.infoLabel ? { label: item.infoLabel, onOpen: item.onInfo } : undefined}
            link={item.profile && hrefOf ? { href: hrefOf(item.profile), label: item.name } : undefined}
            visual={item.visual}
            label={item.label}
            name={item.name}
            nameSub={item.sub}
          >
            {hideValue ? null : <CountUpValue value={item.compatibility} decimals={0} />}
            {item.swap && <SwapButton {...item.swap} />}
          </DimRow>
        ))}
      </ul>
    </>
  );
}

export interface FarItem {
  key: string;
  name: string;
  caption: string;
}

export function FarList({ title, items }: { title: string; items: FarItem[] }) {
  if (items.length === 0) {
    return null;
  }
  return (
    <div className="e-far">
      <p className="e-sub">{title}</p>
      <ul className="e-fars">
        {items.map((item) => (
          <li className="e-far-row" key={item.key}>
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

interface TabsProps<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

export function Tabs<T extends string>({ label, value, options, onChange }: TabsProps<T>) {
  return (
    <div className="e-tabs" role="tablist" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
