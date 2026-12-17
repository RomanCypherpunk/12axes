import { LANG, t } from '../i18n';
import type { DimensionMatch, PersonalityMatch, QuizResult } from '../types/quiz';
import { resolveIdeologyColor } from './ideologyColors';
import { personalityInitials, resolvePersonalityImageSrc } from './personalityImage';
import type { Religion } from './religion';
import { buildShareFooter, buildShareHeader, buildShareIdentity } from './shareCard';
import { fitFontSize, textWidth } from './compareShareCard';
import {
  CONTENT_WIDTH,
  P,
  SAFETY,
  SHARE_FONT_BODY,
  SHARE_FONT_DISPLAY,
  darkShell,
  downloadAndShare,
  el,
  farBox,
  farRowCount,
  fitBlock,
  percentText,
  renderSectionPng,
  rgba,
  type Palette
} from './sectionShareParts';
import { shortResultUrl } from './shortLinks';

/**
 * Cartão de compartilhamento da seção "Personalidades próximas" — stories 1080x1920 (peças em sectionShareParts).
 * Os nomes mais longos do catálogo têm 35 caracteres ("Luiz Philippe de Orleans e Bragança").
 */

// Os dois destaques ocupam a altura que sobra (a foto é que cresce ou encolhe): os blocos de baixo têm a altura do
// próprio conteúdo e nada se sobrepõe, mesmo com nomes longos ou os "mais distantes" em várias linhas.
export const HERO_GAP = 22;
export const DIM_GAP = 18;
export const HERO_PADDING = 30;
export const DIM_PADDING = 22;
const DIM_PHOTO_HEIGHT = 290;
// Com os "mais distantes" em três linhas, os cartões de baixo cedem altura para os destaques.
const DIM_PHOTO_COMPACT = 230;
// Sem contraste, o destaque único não ocupa a largura toda: a foto ficaria tão baixa que cortaria o rosto.
const SINGLE_HERO_WIDTH = 560;
export const NAME_LINE_HEIGHT = 1.12;
const ROLE_LINE_HEIGHT = 1.25;
export const RADIUS = '36px';
const BOX_BACKGROUND = 'rgba(0, 0, 0, 0.22)';

/** Viva = o período não tem ano final ("1964–", "1948–presente"). Mesma regra do servidor. */
const isAlive = (lifespan: string) => !/[–—-][^–—-]*\d/.test(lifespan ?? '');

/** Uma ou duas linhas: vale para todos os cartões da mesma fileira, para fotos e textos ficarem alinhados. */
export function rowLines(texts: string[], weight: number, family: string, size: number, width: number): number {
  return texts.some((text) => textWidth(text, weight, size, family) > width) ? 2 : 1;
}

/** Um texto em no máximo `lines` linhas, numa altura fixa: a fonte diminui até caber. */
export function textBlock(text: string, lines: number, spec: { weight: number; family: string; max: number; min: number; lineHeight: number; width: number; color: string; marginTop: number }): HTMLElement {
  const height = Math.ceil(lines * spec.max * spec.lineHeight);
  const size = fitBlock(text, { weight: spec.weight, family: spec.family, width: spec.width, height, lineHeight: spec.lineHeight, max: spec.max, min: spec.min, tracking: 0 });
  return el('div', {
    flex: '0 0 auto',
    marginTop: `${spec.marginTop}px`,
    height: `${height}px`,
    overflow: 'hidden',
    fontFamily: spec.family,
    fontWeight: String(spec.weight),
    fontSize: `${size}px`,
    lineHeight: String(spec.lineHeight),
    overflowWrap: 'break-word',
    color: spec.color
  }, text);
}

/** O rótulo em caixa-alta, numa linha só: a fonte diminui nos idiomas em que ele é comprido. */
export function caps(text: string, max: number, tracking: number, width: number, color: string): HTMLElement {
  const upper = text.toLocaleUpperCase(LANG);
  return el('div', {
    flex: '0 0 auto',
    marginTop: '6px',
    fontFamily: SHARE_FONT_BODY,
    fontWeight: '600',
    fontSize: `${fitFontSize(upper, 600, SHARE_FONT_BODY, width, 1, max, 11, tracking)}px`,
    letterSpacing: `${tracking}em`,
    lineHeight: '1.3',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    color
  }, upper);
}

export function percent(value: number, size: number, color: string): HTMLElement {
  return el('div', {
    flex: '0 0 auto',
    fontFamily: SHARE_FONT_DISPLAY,
    fontWeight: '700',
    fontSize: `${size}px`,
    lineHeight: '1',
    letterSpacing: '-0.02em',
    color
  }, percentText(value));
}

/** A área da foto: transparente no DOM, a imagem é desenhada no canvas por baixo (assim a etiqueta fica por cima). */
function photo(match: PersonalityMatch, style: Partial<CSSStyleDeclaration>): HTMLElement {
  const frame = el('div', { position: 'relative', borderRadius: `${RADIUS} ${RADIUS} 0 0`, overflow: 'hidden', ...style });
  frame.dataset.shareImage = 'phototop';
  frame.dataset.shareSrc = resolvePersonalityImageSrc(match.imagePath);
  return frame;
}

export function textArea(padding: string): HTMLElement {
  return el('div', { flex: '0 0 auto', display: 'flex', flexDirection: 'column', padding, borderRadius: `0 0 ${RADIUS} ${RADIUS}`, background: BOX_BACKGROUND });
}

/** A etiqueta "Atual" ou "Histórica" no canto de cima do destaque. */
export function eraChip(era: string, width: number, inner: number): HTMLElement {
  const label = era.toLocaleUpperCase(LANG);
  return el('div', {
    position: 'absolute',
    top: '22px',
    left: '22px',
    maxWidth: `${width - 44}px`,
    padding: '12px 20px',
    borderRadius: '999px',
    background: 'rgba(0, 0, 0, 0.72)',
    border: `2px solid ${rgba(P, 0.3)}`,
    fontFamily: SHARE_FONT_BODY,
    fontWeight: '600',
    fontSize: `${fitFontSize(label, 600, SHARE_FONT_BODY, inner - 44, 1, 21, 13, 0.14)}px`,
    letterSpacing: '0.14em',
    lineHeight: '1.2',
    whiteSpace: 'nowrap',
    color: P
  }, label);
}

/** A mais compatível de um tempo (atual ou histórica). */
function hero(match: PersonalityMatch, era: string | null, color: Palette, width: number, nameLines: number, roleLines: number): HTMLElement {
  const inner = (width - HERO_PADDING * 2) * SAFETY;
  const wrap = el('div', { flex: '0 0 auto', width: `${width}px`, display: 'flex', flexDirection: 'column', minHeight: '0' });
  const frame = photo(match, { flex: '1 1 0', minHeight: '0' });
  if (era) {
    frame.append(eraChip(era, width, inner));
  }
  const text = textArea(`22px ${HERO_PADDING}px 28px`);
  text.append(
    percent(match.compatibility, 72, color.bg),
    caps(t.shareMostCompatible, 22, 0.14, inner, color.bg),
    textBlock(match.name, nameLines, { weight: 600, family: SHARE_FONT_DISPLAY, max: 42, min: 20, lineHeight: NAME_LINE_HEIGHT, width: inner, color: P, marginTop: 8 }),
    textBlock(match.role ?? '', roleLines, { weight: 500, family: SHARE_FONT_BODY, max: 24, min: 15, lineHeight: ROLE_LINE_HEIGHT, width: inner, color: rgba(P, 0.75), marginTop: 4 })
  );
  wrap.append(frame, text);
  return wrap;
}

/** Os dois destaques lado a lado, atual à esquerda e histórica à direita; sem contraste, um só na largura toda. */
function heroRow(top: PersonalityMatch, contrast: PersonalityMatch | null | undefined, color: Palette): HTMLElement {
  const matches = contrast ? [top, contrast].sort((a, b) => Number(isAlive(b.lifespan)) - Number(isAlive(a.lifespan))) : [top];
  const width = matches.length > 1 ? (CONTENT_WIDTH - HERO_GAP) / 2 : SINGLE_HERO_WIDTH;
  const inner = (width - HERO_PADDING * 2) * SAFETY;
  const nameLines = rowLines(matches.map((match) => match.name), 600, SHARE_FONT_DISPLAY, 42, inner);
  const roleLines = rowLines(matches.map((match) => match.role ?? ''), 500, SHARE_FONT_BODY, 24, inner);
  const row = el('div', { display: 'flex', justifyContent: 'center', gap: `${HERO_GAP}px`, flex: '1 1 0', minHeight: '0' });
  matches.forEach((match) => {
    const era = contrast ? (isAlive(match.lifespan) ? t.personalityCurrentTab : t.personalityHistoricalTab) : null;
    row.append(hero(match, era, color, width, nameLines, roleLines));
  });
  return row;
}

/** Os cartões "politicamente / socialmente / economicamente", com a foto em cima. */
function dimensionCards(items: DimensionMatch[], color: Palette, photoHeight: number): HTMLElement {
  const width = (CONTENT_WIDTH - DIM_GAP * 2) / 3;
  const inner = (width - DIM_PADDING * 2) * SAFETY;
  const nameLines = rowLines(items.map((item) => item.match.name), 600, SHARE_FONT_DISPLAY, 28, inner);
  const row = el('div', { display: 'flex', justifyContent: 'center', gap: `${DIM_GAP}px`, flex: '0 0 auto' });
  items.forEach(({ dimension, match }) => {
    const card = el('div', { flex: '0 0 auto', width: `${width}px`, display: 'flex', flexDirection: 'column' });
    const text = textArea(`16px ${DIM_PADDING}px 22px`);
    text.append(
      percent(match.compatibility, 46, color.bg),
      caps(t.dimensionLabels[dimension], 18, 0.14, inner, color.bg),
      textBlock(match.name, nameLines, { weight: 600, family: SHARE_FONT_DISPLAY, max: 28, min: 15, lineHeight: NAME_LINE_HEIGHT, width: inner, color: P, marginTop: 4 })
    );
    card.append(photo(match, { height: `${photoHeight}px`, flex: '0 0 auto' }), text);
    row.append(card);
  });
  return row;
}

export function buildPersonalitiesShareCard(result: QuizResult, religion: Religion | null): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const { stage, target } = darkShell(color);
  target.style.gap = '22px';
  const distant = (result.bottomPersonalityMatches ?? []).map((match) => match.name);
  const dimensions = result.dimensionMatches ?? [];
  target.append(
    buildShareHeader(t.shareNearbyPersonalities),
    buildShareIdentity(result, color.bg),
    heroRow(result.topPersonalityMatch, result.contrastPersonalityMatch, color),
    ...(dimensions.length ? [dimensionCards(dimensions, color, farRowCount(distant) >= 3 ? DIM_PHOTO_COMPACT : DIM_PHOTO_HEIGHT)] : []),
    farBox(t.personalitiesDistantTitle, distant, color, farRowCount(distant) >= 2),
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

/** Gera o PNG 1080x1920 do cartão de personalidades (data URL), sem baixar nem compartilhar. */
export function createPersonalitiesSharePng(result: QuizResult, religion: Religion | null): Promise<string> {
  return renderSectionPng(() => buildPersonalitiesShareCard(result, religion));
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportPersonalitiesShare(result: QuizResult, religion: Religion | null): Promise<void> {
  const dataUrl = await createPersonalitiesSharePng(result, religion);
  await downloadAndShare(dataUrl, {
    filePrefix: t.sharePersonalitiesFilePrefix,
    title: t.sharePersonalitiesTitle,
    text: t.sharePersonalitiesMessage(result.topPersonalityMatch.name, Math.round(result.topPersonalityMatch.compatibility))
  });
}
