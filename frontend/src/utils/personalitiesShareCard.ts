import { LANG, t } from '../i18n';
import type { DimensionMatch, PersonalityMatch, QuizResult } from '../types/quiz';
import { resolveIdeologyColor } from './ideologyColors';
import { resolvePersonalityImageSrc } from './personalityImage';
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
// Sem contraste, o destaque único não ocupa a largura toda: a foto ficaria tão baixa que cortaria o rosto.
const SINGLE_HERO_WIDTH = 560;
export const NAME_LINE_HEIGHT = 1.12;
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

export const LINE = `2px solid ${rgba(P, 0.18)}`;

/** Uma linha de texto: a fonte diminui até caber. */
export function oneLine(text: string, weight: number, family: string, max: number, width: number, color: string): HTMLElement {
  return el('div', {
    fontFamily: family,
    fontWeight: String(weight),
    fontSize: `${fitFontSize(text, weight, family, width, 1, max, 14, 0)}px`,
    lineHeight: '1.3',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    color
  }, text);
}

/** A etiqueta no canto de cima da imagem de um destaque ("Atual", "Histórica", "Região"). */
export function cornerChip(label: string): HTMLElement {
  return el('div', {
    position: 'absolute',
    top: '16px',
    right: '16px',
    padding: '6px 18px',
    borderRadius: '999px',
    background: 'rgba(0, 0, 0, 0.72)',
    fontFamily: SHARE_FONT_BODY,
    fontWeight: '600',
    fontSize: '24px',
    lineHeight: '1.3',
    whiteSpace: 'nowrap',
    color: P
  }, label);
}

/** A mais compatível de um tempo: a foto reta com o tempo no canto e, no bloco, a porcentagem, o nome e o papel. */
function hero(match: PersonalityMatch, era: string | null, color: Palette, width: number, nameLines: number): HTMLElement {
  const inner = (width - HERO_PADDING * 2) * SAFETY;
  const wrap = el('div', { flex: '0 0 auto', width: `${width}px`, display: 'flex', flexDirection: 'column', minHeight: '0' });
  const text = textArea(`28px ${HERO_PADDING}px`);
  text.append(
    percent(match.compatibility, 64, color.bg),
    textBlock(match.name, nameLines, { weight: 600, family: SHARE_FONT_DISPLAY, max: 42, min: 20, lineHeight: NAME_LINE_HEIGHT, width: inner, color: P, marginTop: 10 }),
    oneLine(match.role ?? '', 400, SHARE_FONT_BODY, 24, inner, rgba(P, 0.75))
  );
  const picture = photo(match, { flex: '1 1 0', minHeight: '0' });
  if (era) picture.append(cornerChip(era));
  wrap.append(picture, text);
  return wrap;
}

/** Os dois destaques lado a lado, atual à esquerda e histórica à direita; sem contraste, um só. */
function heroRow(top: PersonalityMatch, contrast: PersonalityMatch | null | undefined, color: Palette): HTMLElement {
  const matches = contrast ? [top, contrast].sort((a, b) => Number(isAlive(b.lifespan)) - Number(isAlive(a.lifespan))) : [top];
  const width = matches.length > 1 ? (CONTENT_WIDTH - HERO_GAP) / 2 : SINGLE_HERO_WIDTH;
  const inner = (width - HERO_PADDING * 2) * SAFETY;
  const nameLines = rowLines(matches.map((match) => match.name), 600, SHARE_FONT_DISPLAY, 42, inner);
  const row = el('div', { display: 'flex', justifyContent: 'center', gap: `${HERO_GAP}px`, flex: '1 1 0', minHeight: '0' });
  matches.forEach((match) => {
    const era = contrast ? (isAlive(match.lifespan) ? t.personalityCurrentTab : t.personalityHistoricalTab) : null;
    row.append(hero(match, era, color, width, nameLines));
  });
  return row;
}

/** "Politicamente / socialmente / economicamente", em linhas: foto redonda, rótulo, nome e porcentagem. */
function dimensionRows(items: DimensionMatch[], color: Palette): HTMLElement {
  const list = el('div', { display: 'flex', flexDirection: 'column', flex: '0 0 auto' });
  items.forEach(({ dimension, match }) => {
    const row = el('div', { display: 'flex', alignItems: 'center', gap: '22px', height: '124px', borderBottom: LINE });
    const avatar = el('div', { flex: '0 0 auto', width: '92px', height: '92px', borderRadius: '50%' });
    avatar.dataset.shareImage = 'avatar';
    avatar.dataset.shareSrc = resolvePersonalityImageSrc(match.imagePath);
    const text = el('div', { flex: '1 1 auto', minWidth: '0' });
    const width = CONTENT_WIDTH - 92 - 22 * 2 - 120;
    text.append(
      oneLine(t.dimensionLabels[dimension], 400, SHARE_FONT_BODY, 24, width, rgba(P, 0.75)),
      oneLine(match.name, 600, SHARE_FONT_DISPLAY, 34, width * SAFETY, P)
    );
    row.append(avatar, text, percent(match.compatibility, 40, color.bg));
    list.append(row);
  });
  return list;
}

/** "Os mais distantes de você": o rótulo e os nomes em texto corrido, sem caixa. */
export function distantText(title: string, names: string[]): HTMLElement {
  const wrap = el('div', { flex: '0 0 auto' });
  wrap.append(
    oneLine(title, 400, SHARE_FONT_BODY, 24, CONTENT_WIDTH, rgba(P, 0.75)),
    textBlock(names.slice(0, 3).join(', '), textWidth(names.slice(0, 3).join(', '), 500, 28, SHARE_FONT_BODY) > CONTENT_WIDTH * SAFETY ? 2 : 1, { weight: 500, family: SHARE_FONT_BODY, max: 28, min: 18, lineHeight: 1.35, width: CONTENT_WIDTH * SAFETY, color: P, marginTop: 4 })
  );
  return wrap;
}

export function buildPersonalitiesShareCard(result: QuizResult, religion: Religion | null): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const { stage, target } = darkShell(color);
  target.style.gap = '24px';
  // Sem o círculo do canto: ele é pintado na própria cor do fundo.
  target.dataset.shareCircle = target.dataset.shareBase;
  const distant = (result.bottomPersonalityMatches ?? []).map((match) => match.name);
  const dimensions = result.dimensionMatches ?? [];
  target.append(
    buildShareHeader(t.shareNearbyPersonalities),
    buildShareIdentity(result, color.bg),
    heroRow(result.topPersonalityMatch, result.contrastPersonalityMatch, color),
    ...(dimensions.length ? [dimensionRows(dimensions, color)] : []),
    ...(distant.length ? [distantText(t.personalitiesDistantTitle, distant)] : []),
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
