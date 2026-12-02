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
  BOX_BORDER,
  CONTENT_WIDTH,
  SAFETY,
  SHARE_FONT_BODY,
  SHARE_FONT_DISPLAY,
  box,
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
const BOX_PADDING = 36;
const BOX_INNER = CONTENT_WIDTH - BOX_PADDING * 2 - BOX_BORDER * 2;

const HERO_PAD = 32;
const HERO_FLAG_WIDTH = 150;
const HERO_GAP = 30;
const HERO_PCT_WIDTH = 220;
const HERO_NAME_WIDTH = BOX_INNER - HERO_PAD * 2 - HERO_FLAG_WIDTH - HERO_PCT_WIDTH - HERO_GAP * 2;
const HERO_NAME_HEIGHT = 124;

const ROW_PAD = 8;
const ROW_GAP = 22;
const ROW_NUMBER_WIDTH = 40;
const ROW_FLAG_WIDTH = 84;
const ROW_NAME_WIDTH = 280;
const ROW_PCT_WIDTH = 100;
const ROW_HEIGHT = 74;

function text(style: Partial<CSSStyleDeclaration>, content: string): HTMLElement {
  return el('div', { fontFamily: SHARE_FONT_BODY, ...style }, content);
}

function flag(country: CountryScore, width: number, height: number, style: Partial<CSSStyleDeclaration> = {}): HTMLElement {
  const node = el('div', { flex: 'none', width: `${width}px`, height: `${height}px`, borderRadius: '12px', background: '#E8E3D3', ...style });
  node.dataset.shareImage = 'flag';
  node.dataset.shareSrc = resolveCountryFlagSrc(country.flagPath);
  return node;
}

function mapBox(map: MapData, scores: Map<string, CountryScore>, ranked: CountryScore[], color: Palette): HTMLElement {
  const shades = mapShades(color.base, color.bg);
  const wrap = box(
    { flex: '1 1 0', minHeight: '0', display: 'flex', flexDirection: 'column', gap: '18px', padding: `30px ${BOX_PADDING}px` },
    true
  );
  const frame = el('div', { flex: '1 1 0', minHeight: '0', position: 'relative' });
  const drawing = el('div', { position: 'absolute', inset: '0' });
  drawing.innerHTML = mapSvg(map, scores, ranked, shades);
  frame.append(drawing);

  const legend = el('div', { flex: 'none', display: 'flex', alignItems: 'center', gap: '12px' });
  const word = (content: string) => text({ fontWeight: '500', fontSize: '22px', whiteSpace: 'nowrap', color: '#5A5D63' }, content);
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
    padding: `22px ${HERO_PAD}px`,
    borderRadius: '28px',
    background: color.bg
  });
  const middle = el('div', { flex: '1 1 0', minWidth: '0' });
  const label = t.mapLegendMore.toLocaleUpperCase(LANG);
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
    text({ fontWeight: '600', fontSize: '21px', letterSpacing: '0.14em', lineHeight: '1.2', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: rgba(color.base, 0.8) }, label),
    el('div', {
      marginTop: '6px',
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
      ? [text({ marginTop: '6px', fontWeight: '500', fontSize: '26px', lineHeight: '1.2', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: rgba(color.base, 0.8) }, sub)]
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
  wrap.append(flag(country, HERO_FLAG_WIDTH, 100, { borderRadius: '16px', boxShadow: '0 8px 20px -10px rgba(16,16,16,.5)' }), middle, pct);
  return wrap;
}

/** O nome de uma linha do ranking: numa subregião, o nome em cima e o país embaixo, menor. */
function rowName(main: string, sub: string | null, size: number, nameHeight: number): HTMLElement {
  const wrap = el('div', { flex: 'none', width: `${ROW_NAME_WIDTH}px`, overflow: 'hidden' });
  wrap.append(
    el('div', {
      maxHeight: `${nameHeight}px`,
      overflow: 'hidden',
      overflowWrap: 'break-word',
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '600',
      fontSize: `${size}px`,
      lineHeight: '1.12',
      letterSpacing: '-0.02em',
      color: INK
    }, main)
  );
  if (sub) {
    wrap.append(text({ marginTop: '2px', fontWeight: '500', fontSize: '19px', lineHeight: '1.2', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: '#8A877D' }, sub));
  }
  return wrap;
}

function row(country: CountryScore, position: number, color: Palette): HTMLElement {
  const line = el('div', { display: 'flex', alignItems: 'center', gap: `${ROW_GAP}px`, height: `${ROW_HEIGHT}px`, padding: `0 ${ROW_PAD}px` });
  const { main, sub } = splitName(country);
  const nameHeight = sub ? 38 : ROW_HEIGHT - 6;
  const size = fitBlock(main, {
    weight: 600,
    family: SHARE_FONT_DISPLAY,
    width: ROW_NAME_WIDTH * SAFETY,
    height: nameHeight,
    lineHeight: 1.12,
    max: 32,
    min: 17,
    tracking: -0.02
  });
  const bar = el('div', { flex: '1 1 0', minWidth: '0', height: '14px', borderRadius: '7px', background: color.bg, overflow: 'hidden' });
  bar.append(el('div', { width: `${clamp(country.compatibility)}%`, height: '14px', borderRadius: '7px', background: color.base }));
  line.append(
    text({ flex: 'none', width: `${ROW_NUMBER_WIDTH}px`, fontWeight: '600', fontSize: '24px', color: '#9A9684' }, String(position).padStart(2, '0')),
    flag(country, ROW_FLAG_WIDTH, 56, { border: `${BOX_BORDER}px solid #E8E3D3` }),
    rowName(main, sub, size, nameHeight),
    bar,
    el('div', {
      flex: 'none',
      width: `${ROW_PCT_WIDTH}px`,
      textAlign: 'right',
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '700',
      fontSize: '36px',
      letterSpacing: '-0.03em',
      color: color.base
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
  target.style.gap = '16px';

  const ranked = rankRegion(map, scores);
  const [best, ...others] = topFive(region === 'world', topCandidates(map, scores));

  const list = box({ flex: 'none', display: 'flex', flexDirection: 'column', padding: `28px ${BOX_PADDING}px` }, true);
  if (best) list.append(hero(best, color));
  if (others.length > 0) {
    const rows = el('div', { display: 'flex', flexDirection: 'column', marginTop: '12px' });
    others.forEach((country, index) => rows.append(row(country, index + 2, color)));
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
  target.append(header, identity, mapBox(map, scores, ranked, color), ...(best ? [list] : []), footer);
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
