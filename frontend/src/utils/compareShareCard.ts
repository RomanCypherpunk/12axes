import { LANG, t } from '../i18n';
import type { Axis, QuizResult } from '../types/quiz';
import { resolveCountryFlagSrc } from './countryFlags';
import { splitName } from './countryMapData';
import { resolveIdeologyColor } from './ideologyColors';
import { resolvePersonalityImageSrc } from './personalityImage';
import type { Religion } from './religion';
import { compactCompareUrl } from './shortLinks';
import {
  SHARE_COLORS,
  SHARE_FONT_BODY,
  SHARE_FONT_DISPLAY,
  SHARE_HEIGHT,
  SHARE_WIDTH,
  buildPoleGlyph,
  buildShareFooter,
  buildShareHeader,
  clamp,
  el,
  mixHex,
  renderSharePng,
} from './shareCard';

/**
 * Cartão de compartilhamento da comparação entre duas pessoas — stories 1080x1920, no mesmo esquema do cartão do
 * resultado (o DOM só tem texto e caixas; fotos e bandeiras são desenhadas no canvas por renderSharePng).
 *
 * Desenho: o fundo é partido ao meio, cada metade na cor da ideologia de uma pessoa. Cada pessoa tem uma cor clara
 * própria nas porcentagens, no espectro e nas etiquetas dos eixos; quando as duas ficam juntas num eixo, a etiqueta
 * vira "Vocês".
 */
export interface CompareShareData {
  names: [string, string];
  results: [QuizResult, QuizResult];
  /** % do polo esquerdo de cada eixo, na ordem de `axes`. */
  values: [number[], number[]];
  axes: Axis[];
  religions: [Religion | null, Religion | null];
  /** Só entra no texto do compartilhamento; o cartão não mostra a compatibilidade. */
  compatibility: number;
}

interface Side {
  name: string;
  result: QuizResult;
  values: number[];
  base: string;
  accent: string;
}

const P = SHARE_COLORS.papel;
const INK = '#0B1230';
const BOX = 'rgba(0, 0, 0, 0.22)';
const MUTED = 'rgba(245, 241, 232, 0.72)';
const COLUMN_GAP = 64;
const COLUMN_WIDTH = (SHARE_WIDTH - 128 - COLUMN_GAP) / 2;
const TRACK_WIDTH = 360;
/** Cada polo fica com a metade do que a trilha não usa. */
const POLE_WIDTH = (SHARE_WIDTH - 128 - TRACK_WIDTH) / 2;

// ---- cores

// Versão clara da cor da ideologia, legível sobre o fundo escuro (o pastel da categoria é claro demais para
// distinguir duas pessoas de ideologias parecidas).
function vivid(hex: string): string {
  const h = hex.replace('#', '');
  const [red, green, blue] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  let hue = 0;
  if (delta > 0) {
    if (max === red) hue = ((green - blue) / delta) % 6;
    else if (max === green) hue = (blue - red) / delta + 2;
    else hue = (red - green) / delta + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  const light = (max + min) / 2;
  const sat = delta === 0 ? 0 : delta / (1 - Math.abs(2 * light - 1));
  const s = Math.max(0.6, Math.min(0.72, sat));
  const l = 0.77;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = l - c / 2;
  const [r1, g1, b1] =
    hue < 60 ? [c, x, 0] : hue < 120 ? [x, c, 0] : hue < 180 ? [0, c, x] : hue < 240 ? [0, x, c] : hue < 300 ? [x, 0, c] : [c, 0, x];
  const to = (v: number) => Math.round((v + m) * 255).toString(16).padStart(2, '0');
  return `#${to(r1)}${to(g1)}${to(b1)}`;
}

function sidesOf(data: CompareShareData): [Side, Side] {
  const colors = data.results.map((result) => resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId));
  // Mesma ideologia nas duas: a segunda vira papel, para os selos e as etiquetas não ficarem iguais.
  const sameColor = colors[0].base === colors[1].base;
  return [0, 1].map((index) => ({
    name: data.names[index],
    result: data.results[index],
    values: data.values[index],
    base: colors[index].base,
    accent: index === 1 && sameColor ? P : vivid(colors[index].base)
  })) as [Side, Side];
}

// ---- medidas de texto (o DOM não deixa o título e as etiquetas quebrarem, então a gente mede antes)

let measureContext: CanvasRenderingContext2D | null = null;

export function textWidth(text: string, weight: number, size: number, family: string): number {
  measureContext ??= document.createElement('canvas').getContext('2d');
  if (!measureContext) return text.length * size * 0.6;
  measureContext.font = `${weight} ${size}px ${family}`;
  return measureContext.measureText(text).width;
}

/**
 * Maior tamanho (entre max e min) em que o texto cabe em `maxLines` linhas de `width`, sem nenhuma palavra maior que a
 * largura: o texto nunca quebra o layout, a fonte é que diminui (como no título do cartão do resultado).
 */
export function fitFontSize(text: string, weight: number, family: string, width: number, maxLines: number, max: number, min: number, tracking: number): number {
  for (let size = max; size >= min; size -= 1) {
    const words = text.split(/\s+/);
    let lines = 1;
    let line = '';
    let wordTooWide = false;
    for (const word of words) {
      if (textWidth(word, weight, size, family) + tracking * size * word.length > width) wordTooWide = true;
      const candidate = line ? `${line} ${word}` : word;
      const measured = textWidth(candidate, weight, size, family) + tracking * size * candidate.length;
      if (measured > width && line) {
        lines += 1;
        line = word;
      } else {
        line = candidate;
      }
    }
    if (lines <= maxLines && !wordTooWide) return size;
  }
  return min;
}

/** Nome longo demais (o campo aceita até 40 caracteres) vira "Maximiliano Alexandre…" para caber no título. */
export const shorten = (text: string, max: number): string => (Array.from(text).length > max ? `${Array.from(text).slice(0, max - 1).join('')}…` : text);

const firstName = (name: string): string => {
  const first = name.trim().split(/\s+/)[0] || name;
  return Array.from(first).length > 14 ? `${Array.from(first).slice(0, 13).join('')}…` : first;
};

// ---- cartão

export function buildCompareShareCard(data: CompareShareData): { stage: HTMLDivElement; target: HTMLDivElement } {
  const [a, b] = sidesOf(data);
  const stage = el('div', {
    position: 'fixed',
    top: '0',
    left: `-${SHARE_WIDTH + 200}px`,
    width: `${SHARE_WIDTH}px`,
    height: `${SHARE_HEIGHT}px`,
    pointerEvents: 'none',
    zIndex: '-1'
  }) as HTMLDivElement;

  const target = el('div', {
    position: 'relative',
    width: `${SHARE_WIDTH}px`,
    height: `${SHARE_HEIGHT}px`,
    padding: '64px',
    // Fundo transparente: o degradê e as imagens são desenhados no canvas (ver renderSharePng).
    background: 'transparent',
    fontFamily: SHARE_FONT_BODY,
    color: P,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden'
  }) as HTMLDivElement;

  const content = el('div', {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    flex: '1 1 auto',
    minHeight: '0'
  });
  const header = buildShareHeader(t.shareCompareLabel);
  const footer = buildShareFooter(
    t.shareFooterCta,
    compactCompareUrl(data.names, data.values, data.religions, LANG)
  );
  footer.style.marginTop = 'auto';
  content.append(
    header,
    buildPeople(a, b),
    buildAxes(data, a, b),
    footer
  );
  target.append(content);
  target.dataset.shareBase = a.base;
  // Ideologias da mesma cor: a segunda metade escurece, para as duas pessoas não virarem um bloco só.
  target.dataset.shareGradient = [a.base, a.base === b.base ? mixHex(b.base, '#000000', 0.75) : b.base].join(';');
  stage.append(target);
  return { stage, target };
}

/** Um texto de uma linha só: a fonte diminui até caber. */
function single(text: string, weight: number, family: string, max: number, width: number, color: string): HTMLElement {
  return el('div', {
    fontFamily: family,
    fontWeight: String(weight),
    fontSize: `${fitFontSize(text, weight, family, width * 0.96, 1, max, 14, 0)}px`,
    lineHeight: '1.3',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    color
  }, text);
}

function buildPeople(a: Side, b: Side): HTMLElement {
  const row = el('div', { display: 'flex', gap: `${COLUMN_GAP}px`, marginTop: '28px' });
  // A altura da ideologia é a mesma nas duas colunas; o que sobra quando as duas cabem numa linha vai para a foto.
  const twoLines = [a, b].some((side) => {
    const name = side.result.topMatch.name;
    return textWidth(name, 600, ideologySize(name), SHARE_FONT_DISPLAY) > COLUMN_WIDTH * 0.95;
  });
  const ideologyHeight = twoLines ? 90 : 46;
  row.append(personColumn(a, ideologyHeight), personColumn(b, ideologyHeight));
  return row;
}

const ideologySize = (name: string): number => fitFontSize(name, 600, SHARE_FONT_DISPLAY, COLUMN_WIDTH * 0.95, 2, 38, 22, -0.02);

/** Uma pessoa: o nome, o espectro, a ideologia, a personalidade mais compatível e o país. */
function personColumn(side: Side, ideologyHeight: number): HTMLElement {
  const column = el('div', { flex: `0 0 ${COLUMN_WIDTH}px`, width: `${COLUMN_WIDTH}px`, display: 'flex', flexDirection: 'column' });
  const name = side.result.topMatch.name;
  const ideology = el('div', {
    marginTop: '2px',
    height: `${ideologyHeight}px`,
    overflow: 'hidden',
    overflowWrap: 'anywhere',
    fontFamily: SHARE_FONT_DISPLAY,
    fontWeight: '600',
    fontSize: `${ideologySize(name)}px`,
    lineHeight: '1.16',
    letterSpacing: '-0.02em'
  }, name);
  const category = single(side.result.topMatch.category, 500, SHARE_FONT_BODY, 26, COLUMN_WIDTH, side.accent);
  category.style.marginTop = '20px';
  const person = single(shorten(side.name, 24), 700, SHARE_FONT_DISPLAY, 44, COLUMN_WIDTH, P);
  person.style.height = '58px';
  person.style.lineHeight = '58px';
  column.append(
    person,
    category,
    ideology,
    personalityCard(side, 418 - ideologyHeight),
    countryRow(side)
  );
  return column;
}

function percentLine(value: number, color: string, size: number): HTMLElement {
  return el('div', {
    flex: '0 0 auto',
    fontFamily: SHARE_FONT_DISPLAY,
    fontWeight: '700',
    fontSize: `${size}px`,
    lineHeight: '1',
    letterSpacing: '-0.02em',
    color
  }, `${Math.round(clamp(value))}%`);
}

/** A personalidade: a foto reta em cima e, no bloco, a porcentagem e o nome. */
function personalityCard(side: Side, photoHeight: number): HTMLElement {
  const person = side.result.topPersonalityMatch;
  const box = el('div', { marginTop: '22px', display: 'flex', flexDirection: 'column' });
  // A foto é desenhada no canvas, embaixo do DOM, só com os cantos de cima arredondados.
  const photo = el('div', { height: `${photoHeight}px`, borderRadius: '36px 36px 0 0' });
  photo.dataset.shareImage = 'phototop';
  photo.dataset.shareSrc = resolvePersonalityImageSrc(person.imagePath);
  const text = el('div', { padding: '22px 30px 24px', borderRadius: '0 0 36px 36px', background: BOX });
  const name = single(person.name, 600, SHARE_FONT_DISPLAY, 32, COLUMN_WIDTH - 60, P);
  name.style.marginTop = '12px';
  text.append(percentLine(person.compatibility, side.accent, 52), name);
  box.append(photo, text);
  return box;
}

/** O país mais compatível numa linha: bandeira, nome (e o país, se for região) e porcentagem. */
function countryRow(side: Side): HTMLElement {
  const country = side.result.topCountryMatch;
  const { main, sub } = splitName({ name: country.name, region: !country.historical });
  const row = el('div', { marginTop: '38px', height: '76px', display: 'flex', alignItems: 'center', gap: '18px' });
  const flag = el('div', { flex: '0 0 auto', width: '114px', height: '76px', borderRadius: '8px' });
  flag.dataset.shareImage = 'flag';
  flag.dataset.shareSrc = resolveCountryFlagSrc(country.flagPath);
  const words = el('div', { flex: '1 1 0', minWidth: '0' });
  const width = COLUMN_WIDTH - 114 - 18 * 2 - 80;
  const title = single(main, 600, SHARE_FONT_DISPLAY, 30, width, P);
  // Não cabe numa linha nem a 24px: quebra em duas.
  if (textWidth(main, 600, 24, SHARE_FONT_DISPLAY) > width * 0.96) {
    Object.assign(title.style, { fontSize: '24px', lineHeight: '1.15', whiteSpace: 'normal' });
  }
  words.append(title);
  if (sub) words.append(single(sub, 400, SHARE_FONT_BODY, 24, width, MUTED));
  row.append(flag, words, percentLine(country.compatibility, side.accent, 36));
  return row;
}

// ---- eixos

function buildAxes(data: CompareShareData, a: Side, b: Side): HTMLElement {
  const box = el('div', { display: 'flex', flexDirection: 'column', marginTop: '36px' });
  const sharedReligion = data.religions[0] === data.religions[1] ? data.religions[0] : null;
  data.axes.forEach((axis, index) => box.append(axisRow(axis, a, b, a.values[index] ?? 50, b.values[index] ?? 50, sharedReligion)));
  return box;
}

function pole(axis: Axis, side: 'left' | 'right', religion: Religion | null): HTMLElement {
  const color = side === 'left' ? axis.leftColor : axis.rightColor;
  const label = side === 'left' ? axis.leftPole : axis.rightPole;
  const wrap = el('div', {
    flex: `0 0 ${POLE_WIDTH}px`,
    width: `${POLE_WIDTH}px`,
    display: 'flex',
    flexDirection: side === 'left' ? 'row' : 'row-reverse',
    alignItems: 'center',
    gap: '11px'
  });
  const icon = el('span', {
    flex: '0 0 auto',
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: color,
    color: '#FFFFFF',
  });
  icon.append(buildPoleGlyph(axis.id, side, religion));
  wrap.append(
    icon,
    el('span', {
      flex: '1 1 0',
      minWidth: '0',
      textAlign: side === 'left' ? 'left' : 'right',
      fontFamily: SHARE_FONT_BODY,
      fontWeight: '500',
      fontSize: `${fitFontSize(label, 600, SHARE_FONT_BODY, POLE_WIDTH - 74, 1, 24, 14, 0)}px`,
      color: P,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }, label)
  );
  return wrap;
}

interface Pill {
  text: string;
  background: string;
  /** Posição desejada, em px na trilha. */
  x: number;
  half: number;
}

function pill(text: string, background: string, x: number): Pill {
  // Largura da etiqueta: texto + 14px de cada lado + 3px de borda de cada lado.
  return { text, background, x, half: (textWidth(text, 700, 18, SHARE_FONT_BODY) + 34) / 2 };
}

const keepInside = (item: Pill): number => Math.max(item.half, Math.min(TRACK_WIDTH - item.half, item.x));

function axisRow(axis: Axis, a: Side, b: Side, valueA: number, valueB: number, religion: Religion | null): HTMLElement {
  const row = el('div', { display: 'flex', alignItems: 'center', height: '55px' });

  const track = el('div', {
    position: 'relative',
    flex: '0 0 auto',
    width: `${TRACK_WIDTH}px`,
    height: '10px',
    borderRadius: '5px',
    background: 'rgba(255, 255, 255, 0.22)'
  });
  // O risco do meio.
  track.append(el('i', { position: 'absolute', left: '50%', top: '-6px', width: '3px', height: '22px', marginLeft: '-1.5px', background: 'rgba(255, 255, 255, 0.6)' }));

  // O valor é a % do polo esquerdo: quanto maior, mais à esquerda fica a etiqueta.
  const first = pill(firstName(a.name), a.accent, ((100 - clamp(valueA)) / 100) * TRACK_WIDTH);
  const second = pill(firstName(b.name), b.accent, ((100 - clamp(valueB)) / 100) * TRACK_WIDTH);
  const placed: Array<{ item: Pill; x: number; z: number }> = [];
  const apart = Math.abs(keepInside(first) - keepInside(second));
  if (apart < first.half + second.half + 4) {
    // Etiquetas que se tocariam viram uma só, no meio.
    const both = pill(t.peopleBoth, P, (first.x + second.x) / 2);
    placed.push({ item: both, x: keepInside(both), z: 1 });
  } else {
    placed.push({ item: first, x: keepInside(first), z: 1 }, { item: second, x: keepInside(second), z: 2 });
  }
  placed.forEach(({ item, x, z }) => track.append(pillNode(item, x, z)));

  row.append(pole(axis, 'left', religion), track, pole(axis, 'right', religion));
  return row;
}

function pillNode(item: Pill, x: number, z: number): HTMLElement {
  return el('i', {
    position: 'absolute',
    top: '50%',
    left: `${x}px`,
    transform: 'translate(-50%, -50%)',
    zIndex: `${z}`,
    height: '34px',
    padding: '0 14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '17px',
    border: '3px solid rgba(0, 0, 0, 0.4)',
    background: item.background,
    color: INK,
    fontStyle: 'normal',
    fontFamily: SHARE_FONT_BODY,
    fontWeight: '700',
    fontSize: '18px',
    whiteSpace: 'nowrap',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.35)'
  }, item.text);
}

// ---- exportação

function downloadDataUrl(dataUrl: string, fileName: string) {
  const anchor = document.createElement('a');
  anchor.href = dataUrl;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

async function loadCompareFonts(): Promise<void> {
  if (!document.fonts) {
    return;
  }
  await Promise.allSettled([
    document.fonts.load('600 30px "Manrope"', 'Абвгдежзийклмнопрстуфхцчшщыэюя'),
    document.fonts.load('700 30px "Manrope"', 'Абвгдежзийклмнопрстуфхцчшщыэюя'),
    document.fonts.load('800 30px "Manrope"', 'Абвгдежзийклмнопрстуфхцчшщыэюя'),
    document.fonts.load('400 30px "Montserrat"', 'Абвгдежзийклмнопрстуфхцчшщыэюя'),
    document.fonts.load('600 30px "Montserrat"', 'Абвгдежзийклмнопрстуфхцчшщыэюя'),
    document.fonts.load('400 30px "Poppins"'),
    document.fonts.load('500 30px "Poppins"'),
    document.fonts.load('600 30px "Poppins"'),
    document.fonts.load('700 18px "Poppins"'),
    document.fonts.load('600 22px "Poppins"'),
    document.fonts.load('600 30px "Sora"'),
    document.fonts.load('700 30px "Sora"'),
    document.fonts.load('800 30px "Sora"')
  ]);
  await document.fonts.ready;
}

/** Gera o PNG 1080x1920 da comparação (data URL), sem baixar nem compartilhar. */
export async function createCompareSharePng(data: CompareShareData): Promise<string> {
  await loadCompareFonts();
  const { toPng } = await import('html-to-image');
  const { stage, target } = buildCompareShareCard(data);
  document.body.appendChild(stage);
  try {
    return await renderSharePng(target, toPng);
  } finally {
    stage.remove();
  }
}

/** Gera o PNG da comparação, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportCompareShare(data: CompareShareData): Promise<void> {
  const dataUrl = await createCompareSharePng(data);
  downloadDataUrl(dataUrl, `${t.shareCompareFilePrefix}-${new Date().toISOString().slice(0, 10)}.png`);
  await shareImage(dataUrl, t.shareCompareMessage(data.names[1], Math.round(data.compatibility), data.results[0].topMatch.name, data.results[1].topMatch.name, window.location.href), Math.round(data.compatibility));
}

async function shareImage(dataUrl: string, text: string, percent: number) {
  if (typeof navigator.share !== 'function') return;
  try {
    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], `${t.shareCompareFilePrefix}.png`, { type: 'image/png' });
    // O link vai dentro do texto, como no cartão do resultado (alguns apps repetiriam um `url` à parte).
    const base: ShareData = { title: t.shareCompareTitle(percent), text };
    if (navigator.canShare?.({ files: [file] }) === false) {
      await navigator.share(base);
      return;
    }
    try {
      await navigator.share({ ...base, files: [file] });
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      await navigator.share(base);
    }
  } catch {
    // Cancelado pelo usuário ou sem permissão: o download já garantiu a imagem.
  }
}
