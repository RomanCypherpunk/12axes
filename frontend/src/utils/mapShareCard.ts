import { LANG, t } from '../i18n';
import { fetchCountriesMap, type CountryScore } from '../services/quizApi';
import type { QuizResult } from '../types/quiz';
import { resolveCountryFlagSrc } from './countryFlags';
import { mapShades } from './countryMap';
import { loadMap, rankRegion, splitName, topCandidates, topFive, type MapData, type MapRegion } from './countryMapData';
import { mapSvg } from './countryMapSvg';
import { resolveIdeologyColor } from './ideologyColors';
import type { Religion } from './religion';
import { SHARE_COLORS, buildShareFooter, buildShareHeader, buildShareIdentity } from './shareCard';
import {
  CONTENT_WIDTH,
  SAFETY,
  SHARE_FONT_BODY,
  SHARE_FONT_DISPLAY,
  clamp,
  downloadAndShare,
  el,
  fitBlock,
  lightShell,
  renderSectionPng,
  rgba,
  type Palette
} from './sectionShareParts';
import { shortResultUrl } from './shortLinks';

/**
 * Cartão de compartilhamento do mapa de compatibilidade — stories 1080x1920, claro como o da bússola e na cor do espectro.
 *
 * Nada estoura: a caixa do mapa ocupa o que sobrar da altura (o desenho encolhe dentro dela) e todo nome tem a fonte
 * calculada para caber num bloco de tamanho fixo.
 */

const INK = SHARE_COLORS.tinta;
const MUTED = '#6F6B60';

const HERO_PAD = 36;
const HERO_FLAG_WIDTH = 180;
const HERO_GAP = 32;
const HERO_PCT_WIDTH = 220;
const HERO_NAME_WIDTH = CONTENT_WIDTH - HERO_PAD * 2 - HERO_FLAG_WIDTH - HERO_PCT_WIDTH - HERO_GAP * 2;
const HERO_NAME_HEIGHT = 124;

const ROW_GAP = 26;
const ROW_FLAG_WIDTH = 108;
const ROW_PCT_WIDTH = 120;
const ROW_NAME_WIDTH = CONTENT_WIDTH - ROW_FLAG_WIDTH - ROW_PCT_WIDTH - ROW_GAP * 2;
const ROW_HEIGHT = 108;

function text(style: Partial<CSSStyleDeclaration>, content: string): HTMLElement {
  return el('div', { fontFamily: SHARE_FONT_BODY, ...style }, content);
}

function flag(country: CountryScore, width: number, height: number, style: Partial<CSSStyleDeclaration> = {}): HTMLElement {
  const node = el('div', { flex: 'none', width: `${width}px`, height: `${height}px`, borderRadius: '12px', background: '#E8E3D3', ...style });
  node.dataset.shareImage = 'flag';
  node.dataset.shareSrc = resolveCountryFlagSrc(country.flagPath);
  return node;
}

/** O mapa direto sobre o fundo, sem caixa, com a legenda embaixo. */
function mapArea(map: MapData, scores: Map<string, CountryScore>, ranked: CountryScore[], color: Palette): HTMLElement {
  const shades = mapShades(color.base, color.bg);
  const wrap = el('div', { flex: '1 1 0', minHeight: '0', display: 'flex', flexDirection: 'column', gap: '18px' });
  const frame = el('div', { flex: '1 1 0', minHeight: '0', position: 'relative' });
  const drawing = el('div', { position: 'absolute', inset: '0' });
  drawing.innerHTML = mapSvg(map, scores, ranked, shades);
  frame.append(drawing);

  const legend = el('div', { flex: 'none', display: 'flex', alignItems: 'center', gap: '12px' });
  const word = (content: string) => text({ fontWeight: '500', fontSize: '24px', whiteSpace: 'nowrap', color: MUTED }, content);
  legend.append(
    word(t.mapLegendLess),
    ...shades.map((shade) => el('i', { width: '46px', height: '14px', borderRadius: '7px', background: shade })),
    word(t.mapLegendMore)
  );
  wrap.append(frame, legend);
  return wrap;
}

/** O país mais compatível da região: bandeira grande, nome (até 2 linhas) e a porcentagem. */
function hero(country: CountryScore, color: Palette): HTMLElement {
  const wrap = el('div', {
    display: 'flex',
    alignItems: 'center',
    gap: `${HERO_GAP}px`,
    padding: `28px ${HERO_PAD}px`,
    borderRadius: '36px',
    background: color.bg
  });
  const middle = el('div', { flex: '1 1 0', minWidth: '0' });
  const { main, sub } = splitName(country);
  // Subregião: o nome em uma linha só e o país embaixo, menor, como no cartão do resultado.
  const nameHeight = sub ? 64 : HERO_NAME_HEIGHT;
  const size = fitBlock(main, {
    weight: 700,
    family: SHARE_FONT_DISPLAY,
    width: HERO_NAME_WIDTH * SAFETY,
    height: nameHeight,
    lineHeight: 1.1,
    max: 56,
    min: 24,
    tracking: -0.02
  });
  middle.append(
    el('div', {
      maxHeight: `${nameHeight}px`,
      overflow: 'hidden',
      overflowWrap: 'break-word',
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '700',
      fontSize: `${size}px`,
      lineHeight: '1.1',
      letterSpacing: '-0.02em',
      color: color.base
    }, main),
    ...(sub
      ? [text({ marginTop: '4px', fontWeight: '500', fontSize: '26px', lineHeight: '1.3', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: INK }, sub)]
      : [])
  );
  const pct = el('div', {
    flex: 'none',
    width: `${HERO_PCT_WIDTH}px`,
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'baseline',
    fontFamily: SHARE_FONT_DISPLAY,
    fontWeight: '700',
    lineHeight: '1',
    color: color.base
  });
  pct.append(
    el('span', { fontSize: '96px', letterSpacing: '-0.05em' }, String(Math.round(clamp(country.compatibility)))),
    el('span', { fontSize: '52px' }, '%')
  );
  wrap.append(flag(country, HERO_FLAG_WIDTH, 120), middle, pct);
  return wrap;
}

/** O nome de uma linha do ranking: numa subregião, o nome em cima e o país embaixo, menor. */
function rowName(main: string, sub: string | null): HTMLElement {
  const nameHeight = sub ? 40 : ROW_HEIGHT - 20;
  const size = fitBlock(main, {
    weight: 600,
    family: SHARE_FONT_DISPLAY,
    width: ROW_NAME_WIDTH * SAFETY,
    height: nameHeight,
    lineHeight: 1.2,
    max: 32,
    min: 20,
    tracking: 0
  });
  const wrap = el('div', { flex: '1 1 0', minWidth: '0', overflow: 'hidden' });
  wrap.append(
    el('div', {
      maxHeight: `${nameHeight}px`,
      overflow: 'hidden',
      overflowWrap: 'break-word',
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '600',
      fontSize: `${size}px`,
      lineHeight: '1.2',
      color: INK
    }, main)
  );
  if (sub) {
    wrap.append(text({ fontWeight: '500', fontSize: '24px', lineHeight: '1.3', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: MUTED }, sub));
  }
  return wrap;
}

/** Uma linha do ranking: bandeira, nome e porcentagem, separadas por um fio. */
function row(country: CountryScore, divider: boolean): HTMLElement {
  const line = el('div', { display: 'flex', alignItems: 'center', gap: `${ROW_GAP}px`, height: `${ROW_HEIGHT}px` });
  if (divider) line.style.borderBottom = `2px solid ${rgba(INK, 0.12)}`;
  const { main, sub } = splitName(country);
  line.append(
    flag(country, ROW_FLAG_WIDTH, 72),
    rowName(main, sub),
    el('div', {
      flex: 'none',
      width: `${ROW_PCT_WIDTH}px`,
      textAlign: 'right',
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '700',
      fontSize: '36px',
      color: INK
    }, `${Math.round(clamp(country.compatibility))}%`)
  );
  return line;
}

export function buildMapShareCard(
  result: QuizResult,
  region: MapRegion,
  map: MapData,
  scores: Map<string, CountryScore>,
  religion: Religion | null
): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const { stage, target } = lightShell(color);
  target.style.justifyContent = 'flex-start';
  target.style.gap = '24px';
  // Sem o círculo do canto: ele é pintado na própria cor do fundo.
  target.dataset.shareCircle = target.dataset.shareBase;

  const ranked = rankRegion(map, scores);
  const [best, ...others] = topFive(region === 'world', topCandidates(map, scores));

  const list = el('div', { flex: 'none', display: 'flex', flexDirection: 'column' });
  if (best) list.append(hero(best, color));
  if (others.length > 0) {
    const rows = el('div', { display: 'flex', flexDirection: 'column', marginTop: '8px' });
    others.forEach((country, index) => rows.append(row(country, index < others.length - 1)));
    list.append(rows);
  }

  const header = buildShareHeader(t.mapRegions[region], { ink: INK, label: color.base, rule: rgba(INK, 0.2) });
  const identity = buildShareIdentity(result, color.base, color.base);
  // O título já encolhe para caber; a reticência é só a rede de segurança para um nome fora do comum.
  Object.assign((identity.lastElementChild as HTMLElement).style, { display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' });
  const footer = buildShareFooter(
    t.shareFooterCta,
    shortResultUrl(result.axes.map((axis) => Math.round(axis.leftPercent)), religion, LANG),
    undefined,
    { ink: color.base, cta: color.base, footerRule: rgba(INK, 0.2), qr: color.base }
  );
  [header, identity, footer].forEach((node) => (node.style.flex = 'none'));
  target.append(header, identity, mapArea(map, scores, ranked, color), ...(best ? [list] : []), footer);
  return { stage, target };
}

async function loadData(result: QuizResult, region: MapRegion, religion: Religion | null) {
  const [map, list] = await Promise.all([loadMap(region), fetchCountriesMap(result.axes.map((axis) => axis.leftPercent), religion)]);
  return { map, scores: new Map(list.map((country) => [country.countryId, country])) };
}

/** Gera o PNG 1080x1920 do cartão do mapa (data URL), sem baixar nem compartilhar. */
export async function createMapSharePng(result: QuizResult, region: MapRegion, religion: Religion | null): Promise<string> {
  const { map, scores } = await loadData(result, region, religion);
  return renderSectionPng(() => buildMapShareCard(result, region, map, scores, religion));
}

/** Gera o PNG da região aberta, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportMapShare(result: QuizResult, region: MapRegion, religion: Religion | null): Promise<void> {
  const { map, scores } = await loadData(result, region, religion);
  const [best] = topFive(region === 'world', topCandidates(map, scores));
  const dataUrl = await renderSectionPng(() => buildMapShareCard(result, region, map, scores, religion));
  await downloadAndShare(dataUrl, {
    filePrefix: t.shareMapFilePrefix,
    title: t.shareMapTitle,
    text: best ? t.shareMapMessage(best.name, Math.round(best.compatibility)) : t.shareMapTitle
  });
}
