import { LANG, t } from '../i18n';
import { fetchSpectra, type SpectrumScore } from '../services/quizApi';
import type { IdeologyMatch, QuizResult } from '../types/quiz';
import { fitFontSize } from './compareShareCard';
import { resolveIdeologyColor } from './ideologyColors';
import { rowLines, textBlock } from './personalitiesShareCard';
import type { Religion } from './religion';
import { SHARE_COLORS, buildShareFooter, buildShareHeader, buildShareIdentity } from './shareCard';
import {
  BOX_BORDER,
  CONTENT_WIDTH,
  SAFETY,
  SHARE_FONT_BODY,
  SHARE_FONT_DISPLAY,
  box,
  downloadAndShare,
  el,
  lightShell,
  percentText,
  renderSectionPng,
  rgba,
  type Palette
} from './sectionShareParts';
import { shortResultUrl } from './shortLinks';
import { INNER, OUTER, SIZE, fillFor, floorOf, wedge, wheelPosition } from './spectraWheel';

/**
 * Cartão de compartilhamento da seção "Espectros políticos" — stories 1080x1920, claro e na cor do espectro da pessoa:
 * a roda com a lista dos espectros, as três ideologias seguintes e a mais distante.
 */

const INK = SHARE_COLORS.tinta;
const PADDING = 30;
const INNER_WIDTH = CONTENT_WIDTH - PADDING * 2 - BOX_BORDER * 2;
const WHEEL = 430;
const WHEEL_GAP = 36;
const LIST_WIDTH = INNER_WIDTH - WHEEL - WHEEL_GAP;
const TILE_GAP = 18;
const TILE_WIDTH = (INNER_WIDTH - TILE_GAP * 2) / 3;
const TILE_PADDING = 20;

const SVG = 'http://www.w3.org/2000/svg';

/** Um texto de uma linha só: a fonte diminui até caber. */
function line(text: string, width: number, max: number, style: Partial<CSSStyleDeclaration> = {}, weight = 600, family = SHARE_FONT_BODY, tracking = 0): HTMLElement {
  return el('div', {
    fontFamily: family,
    fontWeight: String(weight),
    fontSize: `${fitFontSize(text, weight, family, width * SAFETY, 1, max, 11, tracking)}px`,
    letterSpacing: `${tracking}em`,
    lineHeight: '1.25',
    whiteSpace: 'nowrap',
    ...style
  }, text);
}

function wheel(items: SpectrumScore[], floor: number): HTMLElement {
  const wrap = el('div', { position: 'relative', flex: '0 0 auto', width: `${WHEEL}px`, height: `${WHEEL}px` });
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', `0 0 ${SIZE} ${SIZE}`);
  svg.setAttribute('width', String(WHEEL));
  svg.setAttribute('height', String(WHEEL));
  const path = (d: string, fill: string) => {
    const node = document.createElementNS(SVG, 'path');
    node.setAttribute('d', d);
    node.setAttribute('fill', fill);
    svg.append(node);
  };
  [...items].sort((a, b) => wheelPosition(a) - wheelPosition(b)).forEach((item, index) => {
    const color = resolveIdeologyColor(item.category);
    path(wedge(index, items.length, OUTER), color.bg);
    path(wedge(index, items.length, INNER + (OUTER - INNER) * fillFor(item.compatibility, floor)), color.base);
  });
  const best = items[0];
  const color = resolveIdeologyColor(best.category).base;
  const hole = (INNER * 2 * WHEEL) / SIZE - 20;
  const center = el('div', { position: 'absolute', inset: '0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color });
  center.append(
    el('div', { fontFamily: SHARE_FONT_DISPLAY, fontWeight: '700', fontSize: '56px', lineHeight: '1.05', letterSpacing: '-0.03em' }, percentText(best.compatibility)),
    line(best.category, hole, 20)
  );
  wrap.append(svg, center);
  return wrap;
}

function list(items: SpectrumScore[], floor: number): HTMLElement {
  const wrap = el('div', { flex: '0 0 auto', width: `${LIST_WIDTH}px`, alignSelf: 'stretch', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' });
  items.forEach((item) => {
    const color = resolveIdeologyColor(item.category).base;
    const row = el('div', { display: 'flex', flexDirection: 'column', gap: '8px' });
    const head = el('div', { display: 'flex', alignItems: 'center', gap: '12px' });
    head.append(
      el('div', { flex: '0 0 auto', width: '14px', height: '14px', borderRadius: '4px', background: color }),
      line(item.category, LIST_WIDTH - 26 - 90, 26, { flex: '1 1 0', minWidth: '0' }),
      el('div', { flex: '0 0 auto', fontFamily: SHARE_FONT_DISPLAY, fontWeight: '700', fontSize: '30px', lineHeight: '1.2' }, percentText(item.compatibility))
    );
    const track = el('div', { height: '8px', borderRadius: '4px', background: '#E2E0DA', overflow: 'hidden' });
    track.append(el('div', { width: `${fillFor(item.compatibility, floor) * 100}%`, height: '8px', borderRadius: '4px', background: color }));
    row.append(head, track);
    wrap.append(row);
  });
  return wrap;
}

const sectionTitle = (text: string, color: string): HTMLElement =>
  line(text.toLocaleUpperCase(LANG), INNER_WIDTH, 24, { color }, 600, SHARE_FONT_BODY, 0.15);

/** A etiqueta da categoria, na cor dela. */
function tag(category: string, width: number, background: string, color: string): HTMLElement {
  return line(category, width - 36, 20, { alignSelf: 'flex-start', padding: '7px 18px', borderRadius: '999px', background, color });
}

function ideologies(matches: IdeologyMatch[]): HTMLElement {
  const wrap = box({ flex: 'none', display: 'flex', flexDirection: 'column', gap: '18px', padding: `${PADDING}px` }, true);
  const row = el('div', { display: 'flex', justifyContent: 'center', gap: `${TILE_GAP}px` });
  const inner = (TILE_WIDTH - TILE_PADDING * 2) * SAFETY;
  const lines = Math.min(3, Math.max(2, ...matches.map((match) => rowLines([match.name], 600, SHARE_FONT_DISPLAY, 28, inner))));
  matches.forEach((match) => {
    const color = resolveIdeologyColor(match.category, match.ideologyId);
    const tile = el('div', {
      flex: '0 0 auto',
      width: `${TILE_WIDTH}px`,
      height: '250px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: `${TILE_PADDING + 4}px ${TILE_PADDING}px`,
      borderRadius: '28px',
      background: color.bg
    });
    tile.append(
      tag(match.category, TILE_WIDTH - TILE_PADDING * 2, color.base, SHARE_COLORS.papel),
      textBlock(match.name, lines, { weight: 600, family: SHARE_FONT_DISPLAY, max: 28, min: 15, lineHeight: 1.15, width: inner, color: color.base, marginTop: 0 })
    );
    row.append(tile);
  });
  wrap.append(sectionTitle(t.shareSpectraClosest, INK), row);
  return wrap;
}

function distantBox(match: IdeologyMatch): HTMLElement {
  const color = resolveIdeologyColor(match.category, match.ideologyId);
  const wrap = box({ flex: 'none', display: 'flex', flexDirection: 'column', gap: '12px', padding: `26px ${PADDING}px` }, true);
  const row = el('div', { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 20px' });
  row.append(
    line(match.name, INNER_WIDTH, 44, { color: INK }, 600, SHARE_FONT_DISPLAY),
    tag(match.category, 360, color.bg, color.base)
  );
  wrap.append(sectionTitle(t.ideologyDistantTitle, rgba(INK, 0.6)), row);
  return wrap;
}

export function buildSpectraShareCard(result: QuizResult, spectra: SpectrumScore[], religion: Religion | null): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color: Palette = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const { stage, target } = lightShell(color);
  target.style.justifyContent = 'flex-start';
  target.style.gap = '22px';

  const items = [...spectra].sort((a, b) => b.compatibility - a.compatibility);
  const floor = floorOf(items.map((item) => item.compatibility));
  const chart = box({ flex: '1 1 0', minHeight: '0', display: 'flex', alignItems: 'center', gap: `${WHEEL_GAP}px`, padding: `36px ${PADDING}px` }, true);
  chart.style.color = INK;
  chart.append(wheel(items, floor), list(items, floor));

  const header = buildShareHeader(t.resultsNavSpectra, { ink: INK, label: color.base, rule: rgba(INK, 0.2) });
  const identity = buildShareIdentity(result, color.base, color.base);
  Object.assign((identity.lastElementChild as HTMLElement).style, { display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' });
  const footer = buildShareFooter(
    t.shareFooterCta,
    shortResultUrl(result.axes.map((axis) => Math.round(axis.leftPercent)), religion, LANG),
    undefined,
    { ink: color.base, cta: color.base, footerRule: rgba(INK, 0.2), qr: color.base }
  );
  [header, identity, footer].forEach((node) => (node.style.flex = 'none'));
  const others = result.matches.slice(1, 4);
  target.append(
    header,
    identity,
    chart,
    ...(others.length ? [ideologies(others)] : []),
    ...(result.bottomIdeologyMatch ? [distantBox(result.bottomIdeologyMatch)] : []),
    footer
  );
  return { stage, target };
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportSpectraShare(result: QuizResult, religion: Religion | null): Promise<void> {
  const spectra = await fetchSpectra(result.axes.map((axis) => axis.leftPercent), religion);
  const dataUrl = await renderSectionPng(() => buildSpectraShareCard(result, spectra, religion));
  const best = [...spectra].sort((a, b) => b.compatibility - a.compatibility)[0];
  await downloadAndShare(dataUrl, {
    filePrefix: t.shareSpectraFilePrefix,
    title: t.shareSpectraTitle,
    text: t.shareSpectraMessage(best.category, Math.round(best.compatibility))
  });
}
