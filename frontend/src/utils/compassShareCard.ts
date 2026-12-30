import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { VALUE_COINS } from '../components/results/valueCoins';
import { CompassBlend } from '../components/results/CompassBlend';
import { COMPASS_COINS } from '../components/results/compassCoins';
import { compassClamp, compassView } from '../components/results/PoliticalCompassSection';
import { COMPASS_QUADRANTS, COMPASS_QUADRANT_ORDER, compassGridPath } from './compassQuadrants';
import { FILLED_POLE_ICONS } from '../data/filledPoleIcons';
import { religiousPoleIcon } from '../data/religionIcons';
import { LANG, t } from '../i18n';
import type { Axis, AxisResult, PoliticalValue, QuizResult } from '../types/quiz';
import { resolveIdeologyColor } from './ideologyColors';
import { computeCompass, economicName, type CompassPosition } from './politicalCompass';
import { valueCoinMonogram } from './politicalValues';
import type { Religion } from './religion';
import { buildShareFooter, buildShareHeader, buildShareIdentity, SHARE_COLORS } from './shareCard';
import {
  CONTENT_WIDTH,
  SAFETY,
  SHARE_FONT_BODY,
  SHARE_FONT_DISPLAY,
  downloadAndShare,
  el,
  fitBlock,
  lightShell,
  renderSectionPng,
  rgba,
  type Palette
} from './sectionShareParts';
import { fitFontSize } from './compareShareCard';
import { shortResultUrl } from './shortLinks';

/**
 * Cartão de compartilhamento de "Valores e bússola" — stories 1080x1920, num tema claro (papel com texto escuro). Não tem imagem:
 * a grade da bússola, a barra social e os ícones dos valores são caixas e SVG no DOM; só o QR é desenhado no canvas (ver renderSharePng).
 *
 * Nada pode sair do lugar: a frase da bússola e os nomes dos valores ganham o tamanho de fonte que cabe na altura reservada.
 */

const INK = SHARE_COLORS.tinta;
const CHART_WIDTH = 470;
const CHART_GAP = 36;
// A grade 9x9: o lado é a largura da caixa do gráfico menos os dois rótulos laterais (22px) e os espaços (12px).
const GRID_SIDE = CHART_WIDTH - 30 * 2 - 12 * 2;
const MARKER_SIDE = 48;
// Um cartão por categoria (8), numa grade de 2 colunas por 4 linhas: a moeda à esquerda e, à direita, o rótulo da categoria
// e o nome do valor (até 2 linhas). A altura do cartão é fixa, para a grade não crescer com um nome comprido.
const VALUE_COLUMNS = 2;
const VALUE_COIN = 76;
const VALUE_COIN_GAP = 18;
const VALUE_NAME_LINE = 1.2;
const VALUE_NAME_MAX_PX = 26;

const X_MARK =
  '<svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" width="55%" height="55%" style="display:block"><path d="M6 6l12 12M18 6 6 18"/></svg>';

/** O "X" que marca onde a pessoa está: caixa colorida com borda branca. */
function marker(style: Partial<CSSStyleDeclaration>, background: string, radius: string): HTMLElement {
  const node = el('div', {
    position: 'absolute',
    transform: 'translate(-50%, -50%)',
    display: 'grid',
    placeItems: 'center',
    background,
    border: '3px solid #FFFFFF',
    borderRadius: radius,
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
    ...style
  });
  node.innerHTML = X_MARK;
  return node;
}

function axisLabel(text: string, vertical?: 'left' | 'right'): HTMLElement {
  const style: Partial<CSSStyleDeclaration> = {
    fontFamily: SHARE_FONT_BODY,
    fontWeight: '600',
    fontSize: '24px',
    lineHeight: '1.2',
    whiteSpace: 'nowrap',
    textAlign: 'center',
    color: INK
  };
  const node = el('div', style, text);
  if (vertical) {
    node.style.setProperty('writing-mode', 'vertical-rl');
    // Em chinês o ideograma fica em pé: girar 180° o deixaria de cabeça para baixo.
    if (vertical === 'left' && !/^(zh|ja)/.test(t.htmlLang)) node.style.transform = 'rotate(180deg)';
  }
  return node;
}

/** A bússola: a grade 9x9 colorida, as duas linhas do centro e o "X" da pessoa, com os quatro rótulos em volta. */
function compassChart(position: CompassPosition, markerColor: string): HTMLElement {
  const chart = el('div', {
    flex: `0 0 ${CHART_WIDTH}px`,
    width: `${CHART_WIDTH}px`,
    display: 'grid',
    gridTemplateColumns: '30px 1fr 30px',
    gridTemplateRows: 'auto auto auto',
    gap: '12px',
    alignItems: 'center',
    justifyItems: 'center'
  });
  const top = axisLabel(t.compassAuthoritarian);
  top.style.gridColumn = '2';
  top.style.gridRow = '1';
  const left = axisLabel(t.compassLeft, 'left');
  left.style.gridColumn = '1';
  left.style.gridRow = '2';
  const right = axisLabel(t.compassRight, 'right');
  right.style.gridColumn = '3';
  right.style.gridRow = '2';
  const bottom = axisLabel(t.compassLibertarian);
  bottom.style.gridColumn = '2';
  bottom.style.gridRow = '3';

  const grid = el('div', {
    gridColumn: '2',
    gridRow: '2',
    position: 'relative',
    width: `${GRID_SIDE}px`,
    height: `${GRID_SIDE}px`,
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gridTemplateRows: '1fr 1fr'
  });
  COMPASS_QUADRANT_ORDER.forEach((key) => {
    const quad = el('div', {
      display: 'grid',
      placeItems: 'center',
      padding: '8%',
      textAlign: 'center',
      fontFamily: SHARE_FONT_BODY,
      fontWeight: '500',
      fontSize: '20px',
      lineHeight: '1.25',
      background: COMPASS_QUADRANTS[key].bg,
      color: COMPASS_QUADRANTS[key].ink
    });
    grid.append(quad);
  });
  const blend = el('div', { position: 'absolute', inset: '0' });
  blend.innerHTML = renderToStaticMarkup(createElement(CompassBlend, { style: { display: 'block', width: '100%', height: '100%' } }));
  grid.append(blend);
  // Grade do Political Compass (20×20 células, 10×10 por quadrante), por cima das cores e por baixo dos eixos e do "X".
  const gridLine = 'rgba(90, 90, 90, 0.22)';
  const lines = el('div', { position: 'absolute', inset: '0' });
  lines.innerHTML = `<svg viewBox="0 0 ${GRID_SIDE} ${GRID_SIDE}" width="100%" height="100%" style="display:block"><path d="${compassGridPath(GRID_SIDE)}" stroke="${gridLine}" stroke-width="2" fill="none"/></svg>`;
  grid.append(lines, el('i', { position: 'absolute', inset: '0', boxShadow: `inset 0 0 0 2px ${gridLine}` }));
  const axisLine = (style: Partial<CSSStyleDeclaration>) => el('i', { position: 'absolute', background: '#101010', ...style });
  const arrow = (style: Partial<CSSStyleDeclaration>) => el('i', { position: 'absolute', width: '0', height: '0', borderStyle: 'solid', borderColor: 'transparent', ...style });
  grid.append(
    axisLine({ left: '-2%', right: '-2%', top: '50%', height: '2px', transform: 'translateY(-1px)' }),
    axisLine({ top: '-2%', bottom: '-2%', left: '50%', width: '2px', transform: 'translateX(-1px)' }),
    arrow({ left: '-3%', top: '50%', transform: 'translateY(-50%)', borderWidth: '7px 12px 7px 0', borderRightColor: '#101010' }),
    arrow({ right: '-3%', top: '50%', transform: 'translateY(-50%)', borderWidth: '7px 0 7px 12px', borderLeftColor: '#101010' }),
    arrow({ top: '-3%', left: '50%', transform: 'translateX(-50%)', borderWidth: '0 7px 12px 7px', borderBottomColor: '#101010' }),
    arrow({ bottom: '-3%', left: '50%', transform: 'translateX(-50%)', borderWidth: '12px 7px 0 7px', borderTopColor: '#101010' }),
    marker(
      { left: `${compassClamp(position.right)}%`, top: `${compassClamp(100 - position.authoritarian)}%`, width: `${MARKER_SIDE}px`, height: `${MARKER_SIDE}px` },
      markerColor,
      '8px'
    )
  );
  chart.append(top, left, grid, right, bottom);
  return chart;
}

const SUAVE = '#5B5A55';
const LINE = `2px solid ${rgba(INK, 0.14)}`;

function sectionTitle(title: string): HTMLElement {
  return el('div', {
    fontFamily: SHARE_FONT_DISPLAY,
    fontWeight: '600',
    fontSize: `${fitFontSize(title, 600, SHARE_FONT_DISPLAY, CONTENT_WIDTH * SAFETY, 1, 40, 24, -0.02)}px`,
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
    whiteSpace: 'nowrap',
    color: INK
  }, title);
}

/** Uma linha como as da página: a moeda, o rótulo em cima e o nome embaixo. */
function listRow(coin: HTMLElement, label: string, name: string, width: number, max: number): HTMLElement {
  const nameLines = name.split('\n');
  const nameSize = Math.min(...nameLines.map((line) => fitBlock(line, {
    weight: 600,
    family: SHARE_FONT_DISPLAY,
    width: width * SAFETY,
    height: (nameLines.length > 1 ? 1 : 2) * max * VALUE_NAME_LINE,
    lineHeight: VALUE_NAME_LINE,
    max,
    min: 14,
    tracking: -0.015
  })));
  const text = el('div', { minWidth: '0', flex: '1 1 0' });
  text.append(
    el('div', { fontFamily: SHARE_FONT_BODY, fontWeight: '400', fontSize: '24px', lineHeight: '1.25', whiteSpace: 'nowrap', overflow: 'hidden', color: SUAVE }, label),
    el('div', { fontFamily: SHARE_FONT_DISPLAY, fontWeight: '600', fontSize: `${nameSize}px`, lineHeight: String(VALUE_NAME_LINE), letterSpacing: '-0.015em', overflowWrap: 'break-word', whiteSpace: 'pre-line', color: INK }, name)
  );
  const row = el('div', { minWidth: '0', display: 'flex', alignItems: 'center', gap: `${VALUE_COIN_GAP}px`, borderBottom: LINE });
  row.append(coin, text);
  return row;
}

export function compassCoin(coinKey: string, name: string, base: string, bg: string): HTMLElement {
  const circle = el('div', { flex: '0 0 auto', display: 'grid', placeItems: 'center', width: `${VALUE_COIN}px`, height: `${VALUE_COIN}px`, borderRadius: '50%', background: base });
  const coin = COMPASS_COINS[coinKey];
  if (coin?.glyph) {
    circle.innerHTML = renderToStaticMarkup(createElement('svg', { width: 42, height: 42, fill: bg, viewBox: coin.viewBox, style: { display: 'block' } }, coin.glyph));
  } else {
    circle.append(el('span', { fontFamily: SHARE_FONT_BODY, fontWeight: '700', fontSize: '30px', color: bg }, valueCoinMonogram(name)));
  }
  return circle;
}

function compassBox(position: CompassPosition, color: Palette, category: string, moralAxis: Axis | undefined, ideologyId?: string): HTMLElement {
  const view = compassView(position, category, moralAxis, ideologyId);
  // O mesmo bloco do cartão de personalidade: um tom abaixo do papel, sem borda.
  const wrap = el('div', { display: 'flex', flexDirection: 'column', gap: '20px', background: '#EAE5D6', borderRadius: '36px', padding: '28px 24px 24px' });
  const body = el('div', { display: 'flex', alignItems: 'center', gap: `${CHART_GAP}px` });
  const list = el('div', { flex: '1 1 0', minWidth: '0', display: 'grid', gridTemplateRows: 'repeat(3, 132px)' });
  const width = CONTENT_WIDTH - 48 - CHART_WIDTH - CHART_GAP - VALUE_COIN - VALUE_COIN_GAP;
  const row = (key: string, label: string, name: string, base: string, bg: string) =>
    list.append(listRow(compassCoin(key, name, base, bg), label, name, width, 32));
  row(`political:${view.spectrum.key}`, t.dimensionLabels.political, t.compassSpectrumLabels[view.spectrum.key], view.spectrum.base, view.spectrum.bg);
  row(`economic:${view.economic}`, t.dimensionLabels.economic, economicName(t, view.economic, view.method), view.economicColor, view.economicBg);
  row(`social:${view.social}`, t.dimensionLabels.social, t.compassSocialLabels[view.social], view.socialBase, view.socialBg);
  (list.lastChild as HTMLElement).style.borderBottom = 'none';
  body.append(compassChart(position, view.markerColor ?? color.base), list);
  wrap.append(sectionTitle(t.compassTitle), body);
  return wrap;
}

/** O ícone de um valor, desenhado em SVG: o glifo da moeda (ou o da religião do usuário) na cor do pastel, ou o monograma. */
export function valueCoin(value: PoliticalValue, color: Palette, religion: Religion | null): HTMLElement {
  const circle = el('div', {
    flex: '0 0 auto',
    display: 'grid',
    placeItems: 'center',
    width: `${VALUE_COIN}px`,
    height: `${VALUE_COIN}px`,
    borderRadius: '50%',
    background: color.base
  });
  const coin = VALUE_COINS[value.valueId];
  const faith = coin?.religious ? (religiousPoleIcon(religion) ?? FILLED_POLE_ICONS.religiao.right) : null;
  const common = { width: 42, height: 42, fill: color.bg, style: { display: 'block' } };
  if (faith) {
    circle.innerHTML = renderToStaticMarkup(
      createElement(
        'svg',
        { ...common, viewBox: faith.viewBox },
        faith.paths.map((d) => createElement('path', { key: d, d, fillRule: faith.fillRule ?? 'evenodd', clipRule: faith.fillRule ?? 'evenodd' }))
      )
    );
  } else if (coin?.glyph) {
    circle.innerHTML = renderToStaticMarkup(createElement('svg', { ...common, viewBox: coin.viewBox }, coin.glyph));
  } else {
    circle.append(el('span', { fontFamily: SHARE_FONT_BODY, fontWeight: '700', fontSize: '30px', color: color.bg }, valueCoinMonogram(value.name)));
  }
  return circle;
}

function valuesBox(values: PoliticalValue[], color: Palette, religion: Religion | null): HTMLElement {
  const wrap = el('div', { display: 'flex', flexDirection: 'column', gap: '24px' });
  const grid = el('div', {
    display: 'grid',
    gridTemplateColumns: `repeat(${VALUE_COLUMNS}, minmax(0, 1fr))`,
    gridAutoRows: '128px',
    columnGap: '48px',
    borderTop: 'none'
  });
  const width = (CONTENT_WIDTH - 48) / VALUE_COLUMNS - VALUE_COIN - VALUE_COIN_GAP;
  values.forEach((value, index) => {
    const row = listRow(valueCoin(value, color, religion), value.categoryLabel, value.name, width, VALUE_NAME_MAX_PX);
    if (index < VALUE_COLUMNS) row.style.borderTop = LINE;
    grid.append(row);
  });
  wrap.append(sectionTitle(t.valuesSectionTitle), grid);
  return wrap;
}

export function buildCompassShareCard(
  result: QuizResult,
  axes: Axis[],
  religion: Religion | null
): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const { stage, target } = lightShell(color);
  // Os ícones dos valores usam --cat e --cat-bg (a cor da ideologia), como na página.
  target.style.setProperty('--cat', color.base);
  target.style.setProperty('--cat-bg', color.bg);

  // Sem o círculo do canto: ele é pintado na própria cor do fundo.
  target.dataset.shareCircle = target.dataset.shareBase;
  // O título fica logo abaixo do cabeçalho, como nos outros cartões; a sobra vai para antes do rodapé.
  Object.assign(target.style, { justifyContent: 'flex-start', gap: '44px' });

  const results = new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis]));
  const position = computeCompass(results);
  const moralAxis = axes.find((axis) => axis.id === 'moral');

  target.append(
    buildShareHeader(t.shareValuesCompass, { ink: INK, label: color.base, rule: rgba(INK, 0.2) }),
    buildShareIdentity(result, color.base, color.base)
  );
  if (position) target.append(compassBox(position, color, result.topMatch.category, moralAxis, result.topMatch.ideologyId));
  const values = result.politicalValues ?? [];
  if (values.length > 0) target.append(valuesBox(values, color, religion));
  target.append(
    buildShareFooter(
      t.shareFooterCta,
      shortResultUrl(
        result.axes.map((axis) => Math.round(axis.leftPercent)),
        religion,
        LANG
      ),
      undefined,
      { ink: color.base, cta: color.base, footerRule: rgba(INK, 0.2), qr: color.base }
    )
  );
  return { stage, target };
}

/** Gera o PNG 1080x1920 do cartão de valores e bússola (data URL), sem baixar nem compartilhar. */
export function createCompassSharePng(result: QuizResult, axes: Axis[], religion: Religion | null): Promise<string> {
  return renderSectionPng(() => buildCompassShareCard(result, axes, religion));
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportCompassShare(result: QuizResult, axes: Axis[], religion: Religion | null): Promise<void> {
  const dataUrl = await createCompassSharePng(result, axes, religion);
  await downloadAndShare(dataUrl, {
    filePrefix: t.shareCompassFilePrefix,
    title: t.shareCompassTitle,
    text: t.shareCompassMessage(result.topMatch.name)
  });
}
