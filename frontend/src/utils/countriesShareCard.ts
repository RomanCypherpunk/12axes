import { LANG, t } from '../i18n';
import type { CountryDimensionMatch, CountryGroup, CountryMatch, QuizResult } from '../types/quiz';
import { resolveCountryFlagSrc } from './countryFlags';
import { splitName } from './countryMapData';
import { textWidth } from './compareShareCard';
import { resolveIdeologyColor } from './ideologyColors';
import type { Religion } from './religion';
import { buildShareFooter, buildShareHeader, buildShareIdentity } from './shareCard';
import { LINE, cornerChip, distantText, oneLine, percent, rowLines, textArea, textBlock } from './personalitiesShareCard';
import {
  CONTENT_WIDTH,
  P,
  SAFETY,
  SHARE_FONT_BODY,
  SHARE_FONT_DISPLAY,
  darkShell,
  downloadAndShare,
  el,
  renderSectionPng,
  rgba,
  type Palette
} from './sectionShareParts';
import { shortResultUrl } from './shortLinks';

/**
 * Cartão de compartilhamento da seção "Países próximos" — stories 1080x1920.
 * Duas colunas (atuais e históricos): o destaque de cada uma e os três por dimensão. Quando há região muito compatível
 * (o backend só manda o grupo a partir de 89%), vira três faixas: o destaque à esquerda e os três por dimensão à direita.
 */

const COLUMN_GAP = 22;
const COLUMN_WIDTH = (CONTENT_WIDTH - COLUMN_GAP) / 2;
const ROW_GAP = 18;
const FLAG_WIDTH = 100;
const PCT_WIDTH = 80;
const ROW_TEXT_WIDTH = (COLUMN_WIDTH - FLAG_WIDTH - ROW_GAP * 2 - PCT_WIDTH) * SAFETY;

// Layout de três faixas.
const SIDE_WIDTH = 310;
const SIDE_GAP = 28;
const WIDE_PCT_WIDTH = 100;
const WIDE_TEXT_WIDTH = (CONTENT_WIDTH - SIDE_WIDTH - SIDE_GAP - FLAG_WIDTH - ROW_GAP * 2 - WIDE_PCT_WIDTH) * SAFETY;

const HERO_TEXT_WIDTH = (COLUMN_WIDTH - 52) * SAFETY;

const MUTED = rgba(P, 0.75);

interface Column {
  key: CountryGroup['group'];
  /** Título da lista ("Atuais" ou "Históricos"). */
  title: string;
  /** A etiqueta sobre a bandeira do destaque ("Atual" ou "Histórico"). */
  chip: string;
  top: CountryMatch;
  dimensions: CountryDimensionMatch[];
}

export function columns(result: QuizResult): Column[] {
  const texts = {
    current: { title: t.countryGroupCurrent, chip: t.shareCountryCurrent },
    historical: { title: t.countryGroupHistorical, chip: t.shareCountryHistorical },
    region: { title: t.countryGroupRegion, chip: t.shareCountryRegion }
  };
  return (['current', 'historical', 'region'] as const).flatMap((key) => {
    // Resultado sem as abas: os destaques gerais, sem a lista por dimensão.
    const group = result.countryGroups?.find((item) => item.group === key);
    const top = group?.top ?? (key === 'current' ? result.topCountryMatch : key === 'historical' ? result.topHistoricalCountryMatch : undefined);
    return top ? [{ key, ...texts[key], top, dimensions: group?.dimensions ?? [] }] : [];
  });
}

/** "Texas (Estados Unidos)" vira nome e país: o país vai embaixo, menor. */
const nameParts = (match: CountryMatch) => splitName({ name: match.name, region: !match.historical });

/** Bandeira reta no alto do bloco (desenhada no canvas), com "Atual", "Histórico" ou "Região" no canto de cima. */
function topFlag(column: Column, style: Partial<CSSStyleDeclaration>): HTMLElement {
  const flag = el('div', { position: 'relative', flex: '0 0 auto', width: '100%', ...style });
  flag.dataset.shareImage = 'flagtop';
  flag.dataset.shareSrc = resolveCountryFlagSrc(column.top.flagPath);
  flag.append(cornerChip(column.chip));
  return flag;
}

/** Embaixo do nome do destaque: o período do histórico, ou o que o país atual é. */
const caption = (match: CountryMatch) => (match.historical ? match.period : match.category) ?? '';

/** O destaque de uma coluna: bandeira, "Atual" ou "Histórico", porcentagem, nome e legenda. */
function hero(column: Column, color: Palette, nameLines: number, captionLines: number): HTMLElement {
  const inner = HERO_TEXT_WIDTH;
  const wrap = el('div', { flex: '0 0 auto', width: `${COLUMN_WIDTH}px`, display: 'flex', flexDirection: 'column' });
  const text = textArea('28px 26px');
  text.append(
    percent(column.top.compatibility, 64, color.bg),
    textBlock(column.top.name, nameLines, { weight: 600, family: SHARE_FONT_DISPLAY, max: 40, min: 22, lineHeight: 1.12, width: inner, color: P, marginTop: 16 }),
    textBlock(caption(column.top), captionLines, { weight: 400, family: SHARE_FONT_BODY, max: 24, min: 18, lineHeight: 1.25, width: inner, color: MUTED, marginTop: 10 })
  );
  wrap.append(topFlag(column, { aspectRatio: '3 / 2' }), text);
  return wrap;
}

/** Uma linha por dimensão: bandeira, rótulo, nome (e o país, se for região) e porcentagem. */
function row(item: CountryDimensionMatch, color: Palette, options: { textWidth: number; pctWidth: number; divider: boolean }): HTMLElement {
  const line = el('div', { flex: '1 1 0', minHeight: '0', display: 'flex', alignItems: 'center', gap: `${ROW_GAP}px` });
  if (options.divider) line.style.borderBottom = LINE;
  const flag = el('div', { flex: '0 0 auto', width: `${FLAG_WIDTH}px`, height: '68px', borderRadius: '8px' });
  flag.dataset.shareImage = 'flag';
  flag.dataset.shareSrc = resolveCountryFlagSrc(item.match.flagPath);
  const text = el('div', { flex: '1 1 0', minWidth: '0', display: 'flex', flexDirection: 'column' });
  const { main, sub } = nameParts(item.match);
  const lines = !sub && textWidth(main, 600, 30, SHARE_FONT_DISPLAY) > options.textWidth ? 2 : 1;
  text.append(
    oneLine(t.dimensionLabels[item.dimension], 400, SHARE_FONT_BODY, 24, options.textWidth, MUTED),
    textBlock(main, lines, { weight: 600, family: SHARE_FONT_DISPLAY, max: 30, min: 20, lineHeight: 1.18, width: options.textWidth, color: P, marginTop: 0 })
  );
  if (sub) text.append(oneLine(sub, 400, SHARE_FONT_BODY, 24, options.textWidth, MUTED));
  const pct = percent(item.match.compatibility, 36, color.bg);
  pct.style.width = `${options.pctWidth}px`;
  pct.style.textAlign = 'right';
  line.append(flag, text, pct);
  return line;
}

/** As duas colunas de dimensões, sob os destaques. */
function list(column: Column, color: Palette): HTMLElement {
  const wrap = el('div', { width: `${COLUMN_WIDTH}px`, display: 'flex', flexDirection: 'column', minHeight: '0' });
  wrap.append(...column.dimensions.map((item, index) =>
    row(item, color, { textWidth: ROW_TEXT_WIDTH, pctWidth: PCT_WIDTH, divider: index < column.dimensions.length - 1 })
  ));
  return wrap;
}

/** Uma faixa do layout com região: o destaque ao lado dos três por dimensão. */
function band(column: Column, color: Palette, last: boolean): HTMLElement {
  const inner = (SIDE_WIDTH - 48) * SAFETY;
  const nameLines = rowLines([nameParts(column.top).main], 600, SHARE_FONT_DISPLAY, 34, inner);
  const wrap = el('div', { flex: '1 1 0', minHeight: '0', display: 'flex', gap: `${SIDE_GAP}px` });
  const side = el('div', { flex: `0 0 ${SIDE_WIDTH}px`, display: 'flex', flexDirection: 'column', minHeight: '0' });
  // Bandeiras da mesma altura nas três faixas; o texto fica no meio do que resta, sem sobra só embaixo.
  const text = textArea('0 24px');
  text.style.flex = '1 1 0';
  text.style.justifyContent = 'center';
  text.append(
    percent(column.top.compatibility, 56, color.bg),
    textBlock(nameParts(column.top).main, nameLines, { weight: 600, family: SHARE_FONT_DISPLAY, max: 34, min: 20, lineHeight: 1.12, width: inner, color: P, marginTop: 14 })
  );
  side.append(topFlag(column, { height: '226px' }), text);
  const rows = el('div', { flex: '1 1 0', minWidth: '0', minHeight: '0', display: 'flex', flexDirection: 'column' });
  rows.append(...column.dimensions.map((item, index) =>
    row(item, color, { textWidth: WIDE_TEXT_WIDTH, pctWidth: WIDE_PCT_WIDTH, divider: !last || index < column.dimensions.length - 1 })
  ));
  wrap.append(side, rows);
  return wrap;
}

/** Os blocos do meio: três faixas quando há região, senão os destaques e as listas em duas colunas. */
function middle(result: QuizResult, color: Palette): HTMLElement[] {
  const shown = columns(result);
  if (shown.some((column) => column.key === 'region')) {
    return shown.map((column, index) => band(column, color, index === shown.length - 1));
  }
  const inner = HERO_TEXT_WIDTH;
  const nameLines = rowLines(shown.map((column) => column.top.name), 600, SHARE_FONT_DISPLAY, 40, inner);
  const captionLines = rowLines(shown.map((column) => caption(column.top)), 400, SHARE_FONT_BODY, 22, inner);
  const columnRow = (extra: Partial<CSSStyleDeclaration>, items: HTMLElement[]) => {
    const wrap = el('div', { display: 'flex', justifyContent: 'center', gap: `${COLUMN_GAP}px`, ...extra });
    wrap.append(...items);
    return wrap;
  };
  const listed = shown.filter((column) => column.dimensions.length > 0);
  return [
    columnRow({ flex: '0 0 auto' }, shown.map((column) => hero(column, color, nameLines, captionLines))),
    ...(listed.length ? [columnRow({ flex: '1 1 0', minHeight: '0' }, listed.map((column) => list(column, color)))] : [])
  ];
}

export function buildCountriesShareCard(result: QuizResult, religion: Religion | null): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const { stage, target } = darkShell(color);
  target.style.gap = '22px';
  // Sem o círculo do canto: ele é pintado na própria cor do fundo.
  target.dataset.shareCircle = target.dataset.shareBase;
  const distant = (result.bottomCountryMatches ?? []).map((match) => match.name);
  const far = distant.length ? distantText(t.countriesDistantTitle, distant) : null;
  if (far) {
    far.style.borderTop = LINE;
    far.style.paddingTop = '20px';
  }

  target.append(
    buildShareHeader(t.resultsNavCountries.toLocaleUpperCase(LANG)),
    buildShareIdentity(result, color.bg),
    ...middle(result, color),
    ...(far ? [far] : []),
    buildShareFooter(
      t.shareFooterCta,
      // Inteiros: link mais curto e QR menor, como no cartão do resultado.
      shortResultUrl(
        result.axes.map((axis) => Math.round(axis.leftPercent)),
        religion,
        LANG
      )
    )
  );
  return { stage, target };
}

/** Gera o PNG 1080x1920 do cartão de países (data URL), sem baixar nem compartilhar. */
export function createCountriesSharePng(result: QuizResult, religion: Religion | null): Promise<string> {
  return renderSectionPng(() => buildCountriesShareCard(result, religion));
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportCountriesShare(result: QuizResult, religion: Religion | null): Promise<void> {
  const dataUrl = await createCountriesSharePng(result, religion);
  await downloadAndShare(dataUrl, {
    filePrefix: t.shareCountriesFilePrefix,
    title: t.shareCountriesTitle,
    text: t.shareCountriesMessage(result.topCountryMatch.name, Math.round(result.topCountryMatch.compatibility))
  });
}
