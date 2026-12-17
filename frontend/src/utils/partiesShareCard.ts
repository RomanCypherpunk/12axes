import { LANG, t } from '../i18n';
import type { PartyDimensionMatch, PartyMatch, QuizResult } from '../types/quiz';
import { textWidth } from './compareShareCard';
import { resolveCountryFlagSrc } from './countryFlags';
import { resolveIdeologyColor } from './ideologyColors';
import { resolvePartyLogoSrc } from './partyLogos';
import { personalityInitials } from './personalityImage';
import {
  DIM_GAP,
  DIM_PADDING,
  HERO_GAP,
  HERO_PADDING,
  NAME_LINE_HEIGHT,
  RADIUS,
  caps,
  eraChip,
  percent,
  rowLines,
  textArea,
  textBlock
} from './personalitiesShareCard';
import type { Religion } from './religion';
import { buildShareFooter, buildShareHeader, buildShareIdentity } from './shareCard';
import {
  CONTENT_WIDTH,
  P,
  SAFETY,
  SHARE_FONT_DISPLAY,
  darkShell,
  downloadAndShare,
  el,
  farBox,
  farRowCount,
  renderSectionPng,
  type Palette
} from './sectionShareParts';
import { shortResultUrl } from './shortLinks';

/**
 * Cartão de compartilhamento da seção "Partidos próximos" — stories 1080x1920, no mesmo desenho do de personalidades:
 * o atual e o histórico lado a lado e os três por dimensão embaixo. No lugar da foto, o logo inteiro (sem deformar) sobre
 * branco, com a bandeira do país num selo. Os nomes mais longos do catálogo têm até 61 caracteres.
 */

// A área branca dos destaques ocupa a altura que sobra; a dos três de baixo é fixa e encolhe quando os "mais distantes"
// ocupam três linhas.
const DIM_LOGO_HEIGHT = 250;
const DIM_LOGO_COMPACT = 200;
const SINGLE_HERO_WIDTH = 560;

interface LogoSpec {
  /** O espaço em volta do logo dentro da área branca (em cima, dos lados, embaixo). */
  inset: [number, number, number];
  badge: { width: number; height: number; offset: number };
  initials: number;
}

/** A área branca com o logo no meio e a bandeira do país no canto. */
function logoArea(match: PartyMatch, style: Partial<CSSStyleDeclaration>, spec: LogoSpec): HTMLElement {
  const frame = el('div', { position: 'relative', borderRadius: `${RADIUS} ${RADIUS} 0 0`, background: '#FFFFFF', ...style });
  const [top, side, bottom] = spec.inset;
  const logo = el('div', {
    position: 'absolute',
    top: `${top}px`,
    bottom: `${bottom}px`,
    left: `${side}px`,
    right: `${side}px`,
    display: 'grid',
    placeItems: 'center',
    fontFamily: SHARE_FONT_DISPLAY,
    fontWeight: '700',
    fontSize: `${spec.initials}px`,
    color: '#9AA0A8'
  }, personalityInitials(match.name));
  logo.dataset.shareImage = 'logofit';
  logo.dataset.shareSrc = resolvePartyLogoSrc(match.logoPath);
  const { width, height, offset } = spec.badge;
  const badge = el('div', { position: 'absolute', right: `${offset}px`, bottom: `${offset}px`, width: `${width}px`, height: `${height}px` });
  badge.dataset.shareImage = 'badge';
  badge.dataset.shareSrc = resolveCountryFlagSrc(match.countryFlagPath);
  frame.append(logo, badge);
  return frame;
}

/** O mais compatível de um tempo (atual ou histórico). */
function hero(match: PartyMatch, color: Palette, width: number, nameLines: number): HTMLElement {
  const inner = (width - HERO_PADDING * 2) * SAFETY;
  const wrap = el('div', { flex: '0 0 auto', width: `${width}px`, display: 'flex', flexDirection: 'column', minHeight: '0' });
  const area = logoArea(match, { flex: '1 1 0', minHeight: '0' }, {
    inset: [78, 104, 36],
    badge: { width: 84, height: 56, offset: 18 },
    initials: 72
  });
  area.append(eraChip(match.historical ? t.shareCountryHistorical : t.shareCountryCurrent, width, inner));
  const text = textArea(`22px ${HERO_PADDING}px 28px`);
  text.append(
    percent(match.compatibility, 72, color.bg),
    caps(t.shareMostCompatible, 22, 0.14, inner, color.bg),
    textBlock(match.name, nameLines, { weight: 600, family: SHARE_FONT_DISPLAY, max: 40, min: 18, lineHeight: NAME_LINE_HEIGHT, width: inner, color: P, marginTop: 8 })
  );
  wrap.append(area, text);
  return wrap;
}

function heroRow(matches: PartyMatch[], color: Palette): HTMLElement {
  const width = matches.length > 1 ? (CONTENT_WIDTH - HERO_GAP) / 2 : SINGLE_HERO_WIDTH;
  const nameLines = rowLines(matches.map((match) => match.name), 600, SHARE_FONT_DISPLAY, 40, (width - HERO_PADDING * 2) * SAFETY);
  const row = el('div', { display: 'flex', justifyContent: 'center', gap: `${HERO_GAP}px`, flex: '1 1 0', minHeight: '0' });
  row.append(...matches.map((match) => hero(match, color, width, nameLines)));
  return row;
}

/** Os cartões "politicamente / socialmente / economicamente". */
function dimensionCards(items: PartyDimensionMatch[], color: Palette, logoHeight: number): HTMLElement {
  const width = (CONTENT_WIDTH - DIM_GAP * 2) / 3;
  const inner = (width - DIM_PADDING * 2) * SAFETY;
  // Até três linhas: os nomes de partido são compridos para um cartão estreito.
  const nameLines = Math.min(3, Math.max(...items.map((item) => Math.ceil(textWidth(item.match.name, 600, 28, SHARE_FONT_DISPLAY) / (inner * 0.92)))));
  const row = el('div', { display: 'flex', justifyContent: 'center', gap: `${DIM_GAP}px`, flex: '0 0 auto' });
  items.forEach(({ dimension, match }) => {
    const card = el('div', { flex: '0 0 auto', width: `${width}px`, display: 'flex', flexDirection: 'column' });
    const text = textArea(`16px ${DIM_PADDING}px 22px`);
    text.append(
      percent(match.compatibility, 46, color.bg),
      caps(t.dimensionLabels[dimension], 18, 0.14, inner, color.bg),
      textBlock(match.name, nameLines, { weight: 600, family: SHARE_FONT_DISPLAY, max: 28, min: 15, lineHeight: NAME_LINE_HEIGHT, width: inner, color: P, marginTop: 4 })
    );
    card.append(logoArea(match, { height: `${logoHeight}px`, flex: '0 0 auto' }, { inset: [28, 24, 66], badge: { width: 66, height: 44, offset: 12 }, initials: 44 }), text);
    row.append(card);
  });
  return row;
}

/** O partido atual e o histórico mais compatíveis (o mesmo critério da seção na página). */
function pickFeatured(result: QuizResult): { current: PartyMatch | null; historical: PartyMatch | null } {
  const top = result.topPartyMatches ?? [];
  const current = result.topPartyMatch ?? top.find((match) => !match.historical) ?? top[0] ?? null;
  const historical = result.topHistoricalPartyMatch ?? top.find((match) => match.historical) ?? null;
  return { current, historical };
}

export function buildPartiesShareCard(result: QuizResult, religion: Religion | null): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const { stage, target } = darkShell(color);
  target.style.gap = '22px';
  const { current, historical } = pickFeatured(result);
  const featured = [current, historical].filter((match): match is PartyMatch => match !== null);
  const distant = (result.bottomPartyMatches ?? []).map((match) => match.name);
  const dimensions = result.partyDimensionMatches ?? [];

  target.append(
    buildShareHeader(t.shareNearbyParties),
    buildShareIdentity(result, color.bg),
    heroRow(featured, color),
    ...(dimensions.length ? [dimensionCards(dimensions, color, farRowCount(distant) >= 3 ? DIM_LOGO_COMPACT : DIM_LOGO_HEIGHT)] : []),
    farBox(t.partiesDistantTitle, distant, color, true),
    buildShareFooter(
      t.shareFooterCta,
      shortResultUrl(
        result.axes.map((axis) => Math.round(axis.leftPercent)),
        religion,
        LANG
      )
    )
  );
  return { stage, target };
}

/** Gera o PNG 1080x1920 do cartão de partidos (data URL), sem baixar nem compartilhar. */
export function createPartiesSharePng(result: QuizResult, religion: Religion | null): Promise<string> {
  return renderSectionPng(() => buildPartiesShareCard(result, religion));
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportPartiesShare(result: QuizResult, religion: Religion | null): Promise<void> {
  const dataUrl = await createPartiesSharePng(result, religion);
  const main = pickFeatured(result).current;
  await downloadAndShare(dataUrl, {
    filePrefix: t.sharePartiesFilePrefix,
    title: t.sharePartiesTitle,
    text: t.sharePartiesMessage(main?.name ?? '', Math.round(main?.compatibility ?? 0))
  });
}
