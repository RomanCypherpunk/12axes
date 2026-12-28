import { LANG, t } from '../i18n';
import type { CountryDimensionMatch, CountryGroup, CountryMatch, QuizResult } from '../types/quiz';
import { resolveCountryFlagSrc } from './countryFlags';
import { splitName } from './countryMapData';
import { fitFontSize, textWidth } from './compareShareCard';
import { resolveIdeologyColor } from './ideologyColors';
import type { Religion } from './religion';
import { buildShareFooter, buildShareHeader, buildShareIdentity } from './shareCard';
import {
  BOX_BORDER,
  CONTENT_WIDTH,
  P,
  SAFETY,
  SHARE_FONT_BODY,
  SHARE_FONT_DISPLAY,
  box,
  boxLabel,
  darkShell,
  downloadAndShare,
  el,
  farBox,
  farRowCount,
  fitBlock,
  mixHex,
  percentText,
  renderSectionPng,
  rgba,
  type Palette
} from './sectionShareParts';
import { shortResultUrl } from './shortLinks';

/**
 * Cartão de compartilhamento da seção "Países próximos" — stories 1080x1920 (peças em sectionShareParts).
 * Duas colunas (atuais e históricos): o destaque de cada uma e os três por dimensão. Quando há região muito compatível
 * (o backend só manda o grupo a partir de 89%), vira três blocos empilhados: atual, histórico e região.
 */

// Os destaques ocupam a altura que sobra (a bandeira é que cresce ou encolhe): os blocos de baixo têm a altura do
// próprio conteúdo e nada se sobrepõe, mesmo com nomes longos.
const COLUMN_GAP = 22;
const COLUMN_WIDTH = (CONTENT_WIDTH - COLUMN_GAP) / 2;
const HERO_PADDING = 30;
const LIST_PADDING = 26;
const FLAG_WIDTH = 84;
const ROW_GAP = 14;
const PCT_WIDTH = 78;
// A caixa menos o padding e a borda, a bandeira, os dois espaços e a porcentagem.
const ROW_TEXT_WIDTH = (COLUMN_WIDTH - LIST_PADDING * 2 - BOX_BORDER * 2 - FLAG_WIDTH - ROW_GAP * 2 - PCT_WIDTH) * SAFETY;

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

// Layout de três blocos: o destaque à esquerda e as três dimensões à direita.
const PANEL_PADDING = 20;
const SIDE_WIDTH = 330;
const SIDE_GAP = 24;
const WIDE_FLAG_WIDTH = 90;
const WIDE_PCT_WIDTH = 104;
const WIDE_TEXT_WIDTH =
  (CONTENT_WIDTH - PANEL_PADDING * 2 - BOX_BORDER * 2 - SIDE_WIDTH - SIDE_GAP * 2 - 2 - WIDE_FLAG_WIDTH - ROW_GAP * 2 - WIDE_PCT_WIDTH) * SAFETY;

/** Um texto em no máximo `lines` linhas, numa altura fixa: a fonte diminui até caber. */
function textBlock(text: string, lines: number, spec: { weight: number; family: string; max: number; min: number; width: number; color: string; marginTop: number }): HTMLElement {
  const lineHeight = 1.15;
  const height = Math.ceil(lines * spec.max * lineHeight);
  const size = fitBlock(text, { weight: spec.weight, family: spec.family, width: spec.width, height, lineHeight, max: spec.max, min: spec.min, tracking: 0 });
  return el('div', {
    flex: '0 0 auto',
    marginTop: `${spec.marginTop}px`,
    height: `${height}px`,
    overflow: 'hidden',
    fontFamily: spec.family,
    fontWeight: String(spec.weight),
    fontSize: `${size}px`,
    lineHeight: String(lineHeight),
    overflowWrap: 'break-word',
    color: spec.color
  }, text);
}

/** O rótulo em caixa-alta, numa linha só: a fonte diminui nos idiomas em que ele é comprido. */
function caps(text: string, max: number, width: number, color: string, marginTop = 0): HTMLElement {
  const upper = text.toLocaleUpperCase(LANG);
  return el('div', {
    flex: '0 0 auto',
    marginTop: `${marginTop}px`,
    fontFamily: SHARE_FONT_BODY,
    fontWeight: '600',
    fontSize: `${fitFontSize(upper, 600, SHARE_FONT_BODY, width, 1, max, 10, 0.14)}px`,
    letterSpacing: '0.14em',
    lineHeight: '1.3',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    color
  }, upper);
}

const lineCount = (texts: string[], weight: number, family: string, size: number, width: number): number =>
  texts.some((text) => textWidth(text, weight, size, family) > width) ? 2 : 1;

/**
 * A bandeira do destaque (desenhada no canvas, embaixo da etiqueta) com a etiqueta da coluna. Sempre 3:2, como no resto
 * do app: ocupa o maior retângulo 3:2 que cabe no espaço que sobra, sem cortar para preencher a moldura.
 */
function heroFlag(column: Column, width: number, align: 'center' | 'flex-start'): HTMLElement {
  const slot = el('div', { flex: '1 1 0', minHeight: '0', display: 'flex', alignItems: 'center', justifyContent: align });
  slot.style.containerType = 'size';
  const flag = el('div', { position: 'relative', flex: '0 0 auto', aspectRatio: '3 / 2' });
  flag.style.width = 'min(100cqw, 150cqh)';
  flag.dataset.shareImage = 'flagunder';
  flag.dataset.shareSrc = resolveCountryFlagSrc(column.top.flagPath);
  const label = column.chip.toLocaleUpperCase(LANG);
  flag.append(el('div', {
    position: 'absolute',
    right: '14px',
    bottom: '14px',
    padding: '11px 18px',
    borderRadius: '999px',
    background: 'rgba(0, 0, 0, 0.62)',
    border: `2px solid ${rgba(P, 0.3)}`,
    fontFamily: SHARE_FONT_BODY,
    fontWeight: '600',
    fontSize: `${fitFontSize(label, 600, SHARE_FONT_BODY, width - 80, 1, 20, 12, 0.14)}px`,
    letterSpacing: '0.14em',
    lineHeight: '1.2',
    whiteSpace: 'nowrap',
    color: P
  }, label));
  slot.append(flag);
  return slot;
}

/** O destaque de uma coluna: bandeira, porcentagem e nome. */
function hero(column: Column, color: Palette, nameLines: number): HTMLElement {
  const inner = (COLUMN_WIDTH - HERO_PADDING * 2) * SAFETY;
  const wrap = el('div', {
    flex: `0 0 ${COLUMN_WIDTH}px`,
    display: 'flex',
    flexDirection: 'column',
    minHeight: '0',
    padding: `${HERO_PADDING}px`,
    border: `${BOX_BORDER}px solid transparent`
  });
  // Só marca onde o canvas desenha a caixa: um fundo no DOM cobriria a bandeira.
  wrap.dataset.shareImage = 'panel';
  wrap.append(
    heroFlag(column, inner, 'center'),
    el('div', {
      flex: '0 0 auto',
      marginTop: '22px',
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '700',
      fontSize: '68px',
      lineHeight: '1',
      letterSpacing: '-0.02em',
      color: color.bg
    }, percentText(column.top.compatibility)),
    caps(t.shareMostCompatible, 21, inner, color.bg, 10),
    textBlock(column.top.name, nameLines, { weight: 600, family: SHARE_FONT_DISPLAY, max: 40, min: 18, width: inner, color: P, marginTop: 8 })
  );
  return wrap;
}

function flagSmall(match: CountryMatch, color: Palette): HTMLElement {
  const flag = el('div', {
    flex: '0 0 auto',
    width: `${FLAG_WIDTH}px`,
    height: '56px',
    borderRadius: '10px',
    background: mixHex(color.base, '#000000', 0.6)
  });
  flag.dataset.shareImage = 'flag';
  flag.dataset.shareSrc = resolveCountryFlagSrc(match.flagPath);
  return flag;
}

function row(item: CountryDimensionMatch, color: Palette, nameLines: number): HTMLElement {
  const line = el('div', { display: 'flex', alignItems: 'center', gap: `${ROW_GAP}px` });
  const text = el('div', { flex: '1 1 0', minWidth: '0', display: 'flex', flexDirection: 'column' });
  text.append(
    caps(t.dimensionLabels[item.dimension], 17, ROW_TEXT_WIDTH, rgba(color.bg, 0.8)),
    textBlock(item.match.name, nameLines, { weight: 500, family: SHARE_FONT_BODY, max: 25, min: 13, width: ROW_TEXT_WIDTH, color: rgba(P, 0.94), marginTop: 2 })
  );
  line.append(
    flagSmall(item.match, color),
    text,
    el('div', {
      flex: `0 0 ${PCT_WIDTH}px`,
      textAlign: 'right',
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '700',
      fontSize: '30px',
      color: color.bg
    }, percentText(item.match.compatibility))
  );
  return line;
}

function list(column: Column, color: Palette, nameLines: number): HTMLElement {
  const wrap = box({ flex: `0 0 ${COLUMN_WIDTH}px`, display: 'flex', flexDirection: 'column', gap: '34px', padding: `28px ${LIST_PADDING}px 32px` });
  wrap.append(
    boxLabel(column.title, color.bg, COLUMN_WIDTH - LIST_PADDING * 2),
    ...column.dimensions.map((item) => row(item, color, nameLines))
  );
  return wrap;
}

/** "Texas (Estados Unidos)" vira nome e país: o país vai embaixo, menor. */
const nameParts = (match: CountryMatch) => splitName({ name: match.name, region: !match.historical });

function wideRow(item: CountryDimensionMatch, color: Palette): HTMLElement {
  const line = el('div', { display: 'flex', alignItems: 'center', gap: `${ROW_GAP}px` });
  const flag = flagSmall(item.match, color);
  flag.style.width = `${WIDE_FLAG_WIDTH}px`;
  flag.style.height = '60px';
  const text = el('div', { flex: '1 1 0', minWidth: '0', display: 'flex', flexDirection: 'column' });
  const { main, sub } = nameParts(item.match);
  text.append(
    caps(t.dimensionLabels[item.dimension], 18, WIDE_TEXT_WIDTH, rgba(color.bg, 0.8)),
    // Com o país embaixo, o nome fica numa linha só: as três linhas precisam caber no bloco.
    textBlock(main, sub ? 1 : lineCount([main], 500, SHARE_FONT_BODY, 28, WIDE_TEXT_WIDTH), { weight: 500, family: SHARE_FONT_BODY, max: 28, min: 15, width: WIDE_TEXT_WIDTH, color: rgba(P, 0.94), marginTop: 2 })
  );
  if (sub) {
    text.append(textBlock(sub, 1, { weight: 500, family: SHARE_FONT_BODY, max: 18, min: 12, width: WIDE_TEXT_WIDTH, color: rgba(P, 0.65), marginTop: 0 }));
  }
  line.append(
    flag,
    text,
    el('div', {
      flex: `0 0 ${WIDE_PCT_WIDTH}px`,
      textAlign: 'right',
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '700',
      fontSize: '38px',
      color: color.bg
    }, percentText(item.match.compatibility))
  );
  return line;
}

/** Um bloco do layout com região: o destaque (bandeira e nome) ao lado dos três por dimensão. */
function panel(column: Column, color: Palette, nameLines: number): HTMLElement {
  const wrap = el('div', {
    flex: '1 1 0',
    minHeight: '0',
    display: 'flex',
    gap: `${SIDE_GAP}px`,
    padding: `${PANEL_PADDING}px`,
    border: `${BOX_BORDER}px solid transparent`
  });
  wrap.dataset.shareImage = 'panel';
  const side = el('div', { flex: `0 0 ${SIDE_WIDTH}px`, display: 'flex', flexDirection: 'column', minHeight: '0' });
  side.append(
    heroFlag(column, SIDE_WIDTH, 'flex-start'),
    caps(t.shareMostCompatible, 19, SIDE_WIDTH, color.bg, 10),
    textBlock(nameParts(column.top).main, nameLines, { weight: 600, family: SHARE_FONT_DISPLAY, max: 38, min: 18, width: SIDE_WIDTH * SAFETY, color: P, marginTop: 4 })
  );
  const rows = el('div', {
    flex: '1 1 0',
    minWidth: '0',
    minHeight: '0',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-around',
    paddingLeft: `${SIDE_GAP}px`,
    borderLeft: `2px solid ${rgba(P, 0.18)}`
  });
  rows.append(...column.dimensions.map((item) => wideRow(item, color)));
  wrap.append(side, rows);
  return wrap;
}

/** Os blocos do meio: três empilhados quando há região, senão os destaques e as listas em duas colunas. */
export function middle(result: QuizResult, color: Palette): HTMLElement[] {
  const shown = columns(result);
  if (shown.some((column) => column.key === 'region')) {
    const lines = lineCount(shown.map((column) => nameParts(column.top).main), 600, SHARE_FONT_DISPLAY, 38, SIDE_WIDTH * SAFETY);
    return shown.map((column) => panel(column, color, lines));
  }
  const inner = (COLUMN_WIDTH - HERO_PADDING * 2) * SAFETY;
  const nameLines = lineCount(shown.map((column) => column.top.name), 600, SHARE_FONT_DISPLAY, 40, inner);
  const rowLines = lineCount(shown.flatMap((column) => column.dimensions.map((item) => item.match.name)), 500, SHARE_FONT_BODY, 25, ROW_TEXT_WIDTH);
  const columnRow = (extra: Partial<CSSStyleDeclaration>, items: HTMLElement[]) => {
    const wrap = el('div', { display: 'flex', justifyContent: 'center', gap: `${COLUMN_GAP}px`, ...extra });
    wrap.append(...items);
    return wrap;
  };
  const listed = shown.filter((column) => column.dimensions.length > 0);
  return [
    columnRow({ flex: '1 1 0', minHeight: '0' }, shown.map((column) => hero(column, color, nameLines))),
    ...(listed.length ? [columnRow({ flex: '0 0 auto' }, listed.map((column) => list(column, color, rowLines)))] : [])
  ];
}

export function buildCountriesShareCard(result: QuizResult, religion: Religion | null): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const { stage, target } = darkShell(color);
  const stacked = result.countryGroups?.some((group) => group.group === 'region') ?? false;
  target.style.gap = stacked ? '18px' : '22px';
  const distant = (result.bottomCountryMatches ?? []).map((match) => match.name);

  target.append(
    buildShareHeader(t.resultsNavCountries.toLocaleUpperCase(LANG)),
    buildShareIdentity(result, color.bg),
    ...middle(result, color),
    farBox(t.countriesDistantTitle, distant, color, stacked || farRowCount(distant) >= 2),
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
