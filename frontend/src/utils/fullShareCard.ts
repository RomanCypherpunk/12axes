import { ARCHETYPE_LABELS, type Archetype } from '../data/archetypes';
import { FULL_SHARE_LABELS } from '../data/fullShareLabels';
import { LANG, t } from '../i18n';
import type { Axis, AxisResult, CountryDimensionMatch, PersonalityMatch, PoliticalValue, QuizPayload, QuizResult, QuizVariant } from '../types/quiz';
import { compassView } from '../components/results/PoliticalCompassSection';
import { findArchetypes } from './archetype';
import { compassCoin, valueCoin } from './compassShareCard';
import { columns } from './countriesShareCard';
import { resolveCountryFlagSrc } from './countryFlags';
import { resolveIdeologyColor } from './ideologyColors';
import { cornerChip, oneLine, percent, rowLines, textArea, textBlock } from './personalitiesShareCard';
import { personalityInitials, resolvePersonalityImageSrc } from './personalityImage';
import { fitFontSize } from './compareShareCard';
import { computeCompass, economicName } from './politicalCompass';
import type { Religion } from './religion';
import {
  COLUMNS_HEIGHT,
  DARK_CARD,
  LISTS_WIDTH,
  SHARE_COLORS,
  SHARE_FONT_BODY,
  SHARE_FONT_DISPLAY,
  SHARE_HEIGHT,
  buildShareAxesColumn,
  buildShareCompass,
  buildShareFooter,
  buildShareHeader,
  buildShareIdentity,
  buildSharePersonalityPortrait,
  el,
  mixHex,
  rgba
} from './shareCard';
import { box, downloadAndShare, fitBlock, percentText, renderSectionPng, type Palette } from './sectionShareParts';
import { exportQuizFor } from './shareImage';
import { shortResultUrl } from './shortLinks';

/**
 * Cartão largo "resultado completo": a mesma altura dos stories (1920px) e três colunas de 952px lado a lado, com um cabeçalho só.
 * As três colunas se dividem em cima e embaixo na mesma linha.
 * Esquerda: ideologia, personalidade mais compatível e os 12 eixos; embaixo, as personalidades por dimensão e o arquétipo.
 * Meio: o país atual e o histórico lado a lado e os mais distantes; embaixo, os três por dimensão de cada um.
 * Direita, numa coluna só: a bússola, os valores e as outras ideologias.
 */
const COLUMN_WIDTH = 952;
const COLUMN_GAP = 64;
const PADDING = 64;
export const FULL_SHARE_WIDTH = PADDING * 2 + COLUMN_WIDTH * 3 + COLUMN_GAP * 2;
const P = SHARE_COLORS.papel;
const MUTED = rgba(P, 0.75);
const LINE = `2px solid ${rgba(P, 0.14)}`;
const BLOCK = 'rgba(0, 0, 0, 0.22)';
const HALF_WIDTH = (COLUMN_WIDTH - 20) / 2;
const BLOCK_PADDING = 36;
const INNER_WIDTH = COLUMN_WIDTH - BLOCK_PADDING * 2;

/** O título de um bloco, sem caixa-alta. */
const heading = (text: string, width: number, max = 32): HTMLElement => oneLine(text, 600, SHARE_FONT_DISPLAY, max, width, P);

/** O título de uma coluna que não tem a identidade da ideologia: o nome e um fio, na base da faixa da identidade. */
function columnLabel(text: string): HTMLElement {
  const row = el('div', { alignSelf: 'end', display: 'flex', alignItems: 'center', gap: '24px', paddingBottom: '6px' });
  const title = heading(text, COLUMN_WIDTH, 40);
  title.style.flex = '0 0 auto';
  row.append(title, el('div', { flex: '1 1 auto', height: '3px', background: rgba(P, 0.25) }));
  return row;
}

const column = (gap: string): HTMLElement => el('div', { display: 'flex', flexDirection: 'column', gap, minWidth: '0', minHeight: '0' });

const block = (style: Partial<CSSStyleDeclaration>): HTMLElement => el('div', { background: BLOCK, borderRadius: '36px', minWidth: '0', ...style });

const LIST_WIDTH = LISTS_WIDTH;
const ROW_PADDING = 10;
// A coluna menos o padding, a foto quadrada (a altura da linha, uns 125px), o espaço ao lado dela e a margem de segurança.
const ROW_TEXT_WIDTH = (LIST_WIDTH - ROW_PADDING * 2 - 140 - 18) * 0.95;

/** Uma linha como a da página de resultado: a foto quadrada à esquerda e, ao lado, a porcentagem, a dimensão e o nome. */
function personRow(person: PersonalityMatch, dimension: string | undefined, color: Palette): HTMLElement {
  const row = box({
    flex: '1 1 0',
    minHeight: '0',
    display: 'flex',
    alignItems: 'center',
    gap: '18px',
    // A foto vai até a borda esquerda, em cima e embaixo: sem padding desse lado e sem borda.
    padding: `0 ${ROW_PADDING * 2}px 0 0`,
    border: 'none',
    overflow: 'hidden',
    borderRadius: '28px'
  });
  const photo = el('div', {
    flex: '0 0 auto',
    height: '100%',
    aspectRatio: '1 / 1',
    overflow: 'hidden',
    background: mixHex(color.base, '#000000', 0.6),
    display: 'grid',
    placeItems: 'center',
    fontFamily: SHARE_FONT_DISPLAY,
    fontWeight: '700',
    fontSize: '28px',
    color: rgba(P, 0.7)
  }, personalityInitials(person.name));
  // A foto é desenhada no canvas por cima das iniciais (que só ficam visíveis se ela não carregar).
  photo.dataset.shareImage = 'photoleft';
  photo.dataset.shareSrc = resolvePersonalityImageSrc(person.imagePath);
  const words = el('div', { flex: '1 1 auto', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' });
  words.append(
    el('div', { fontFamily: SHARE_FONT_DISPLAY, fontWeight: '700', fontSize: '42px', lineHeight: '1', letterSpacing: '-0.02em', color: color.bg }, percentText(person.compatibility))
  );
  if (dimension) {
    const upper = dimension.toLocaleUpperCase(LANG);
    words.append(el('div', {
      fontFamily: SHARE_FONT_BODY,
      fontWeight: '600',
      fontSize: `${fitFontSize(upper, 600, SHARE_FONT_BODY, ROW_TEXT_WIDTH, 1, 16, 10, 0.14)}px`,
      letterSpacing: '0.14em',
      lineHeight: '1.3',
      whiteSpace: 'nowrap',
      color: rgba(color.bg, 0.85)
    }, upper));
  }
  words.append(el('div', {
    fontFamily: SHARE_FONT_BODY,
    fontWeight: '600',
    // Nome comprido quebra em duas linhas, em vez de ser cortado na borda.
    fontSize: `${fitFontSize(person.name, 600, SHARE_FONT_BODY, ROW_TEXT_WIDTH * 0.92, 2, 25, 14, 0)}px`,
    lineHeight: '1.2',
    overflowWrap: 'anywhere',
    color: P
  }, person.name));
  row.append(photo, words);
  return row;
}

/** As personalidades: o título e, embaixo, uma linha por dimensão (sem caixa em volta, as linhas já são as caixas). */
function personBox(people: { person: PersonalityMatch; dimension?: string }[], color: Palette): HTMLElement {
  const wrap = el('div', { display: 'flex', flexDirection: 'column', gap: '14px', minWidth: '0', minHeight: '0' });
  wrap.append(heading(t.resultsNavPersonalities, LIST_WIDTH), ...people.map(({ person, dimension }) => personRow(person, dimension, color)));
  return wrap;
}

/** Cada coluna devolve a parte de cima e a de baixo, para as três se dividirem na mesma linha da grade. */
type Parts = [HTMLElement, HTMLElement];

/** O arquétipo como no cartão das eleições: a arte reta e, no bloco da cor dele, o rótulo e o nome. */
function archetypeBox(archetype: Archetype): HTMLElement {
  const width = (COLUMN_WIDTH - LISTS_WIDTH - 20 - 56) * 0.95;
  const tile = el('div', { flex: '1 1 0', minWidth: '0', minHeight: '0', display: 'flex', flexDirection: 'column' });
  const art = el('div', { flex: '1 1 0', minHeight: '0' });
  art.dataset.shareImage = 'phototop';
  art.dataset.shareSrc = `/archetypes/${archetype.id}.jpg`;
  const text = textArea('18px 28px 24px');
  text.style.background = archetype.color;
  text.append(
    oneLine(ARCHETYPE_LABELS[LANG].nav, 500, SHARE_FONT_BODY, 24, width, MUTED),
    oneLine(archetype[LANG].name, 600, SHARE_FONT_DISPLAY, 44, width, P)
  );
  tile.append(art, text);
  return tile;
}

function buildLeft(result: QuizResult, quiz: QuizPayload, color: Palette, religion: Religion | null): Parts {
  const top = el('div', { display: 'flex', gap: '24px', height: `${COLUMNS_HEIGHT}px` });
  top.append(
    buildSharePersonalityPortrait(result.topPersonalityMatch, color, DARK_CARD, true),
    buildShareAxesColumn(result, quiz, color, religion, DARK_CARD, t.axesSectionTitle, true)
  );

  const bottom = el('div', { display: 'flex', gap: '20px', minHeight: '0' });
  // Uma personalidade por dimensão (política, social e econômica); sem elas, as próximas mais compatíveis.
  const people: { person: PersonalityMatch; dimension?: string }[] = result.dimensionMatches?.length
    ? result.dimensionMatches.map((item) => ({ person: item.match, dimension: t.dimensionLabels[item.dimension] }))
    : result.personalityMatches.slice(1, 4).map((person) => ({ person, dimension: undefined }));
  const found = findArchetypes(new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis])));
  const list = personBox(people, color);
  list.style.flex = found ? `0 0 ${LISTS_WIDTH}px` : '1 1 0';
  bottom.append(list);
  if (found) bottom.append(archetypeBox(found[0]));

  return [top, bottom];
}

// ---- meio: os países

// O texto ao lado da bandeira da linha (a metade da coluna menos a bandeira 3:2 e os espaços).
const FLAG_TEXT_WIDTH = 160;

/** Uma linha de país por dimensão, no desenho das linhas de personalidade: a bandeira à esquerda e o resto ao lado. */
function countryRow(item: CountryDimensionMatch, color: Palette): HTMLElement {
  const row = box({ flex: '1 1 0', minHeight: '0', display: 'flex', alignItems: 'center', gap: '18px', border: 'none', overflow: 'hidden', borderRadius: '28px', padding: '0 20px 0 0' });
  const flag = el('div', { flex: '0 0 auto', height: '100%', aspectRatio: '3 / 2', background: mixHex(color.base, '#000000', 0.6) });
  flag.dataset.shareImage = 'photoleft';
  flag.dataset.shareSrc = resolveCountryFlagSrc(item.match.flagPath);
  const words = el('div', { flex: '1 1 0', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' });
  const dimension = t.dimensionLabels[item.dimension].toLocaleUpperCase(LANG);
  const nameSize = fitBlock(item.match.name, { weight: 600, family: SHARE_FONT_BODY, width: FLAG_TEXT_WIDTH, height: 58, lineHeight: 1.15, max: 25, min: 12, tracking: 0 });
  words.append(
    el('div', { fontFamily: SHARE_FONT_DISPLAY, fontWeight: '700', fontSize: '42px', lineHeight: '1', letterSpacing: '-0.02em', color: color.bg }, percentText(item.match.compatibility)),
    el('div', { fontFamily: SHARE_FONT_BODY, fontWeight: '600', fontSize: `${fitFontSize(dimension, 600, SHARE_FONT_BODY, FLAG_TEXT_WIDTH, 1, 15, 8, 0.1)}px`, letterSpacing: '0.1em', lineHeight: '1.3', whiteSpace: 'nowrap', color: rgba(color.bg, 0.85) }, dimension),
    el('div', { fontFamily: SHARE_FONT_BODY, fontWeight: '600', fontSize: `${nameSize}px`, lineHeight: '1.15', maxHeight: '58px', overflow: 'hidden', overflowWrap: 'break-word', color: P }, item.match.name)
  );
  row.append(flag, words);
  return row;
}

/** O país mais compatível, como no cartão dos países: a bandeira reta com "Atual" ou "Histórico" no canto e, no bloco, o resto. */
function countryHero(group: ReturnType<typeof columns>[number], color: Palette, nameLines: number, captionLines: number): HTMLElement {
  const inner = (HALF_WIDTH - 52) * 0.95;
  const wrap = el('div', { flex: '1 1 0', minWidth: '0', display: 'flex', flexDirection: 'column', minHeight: '0' });
  const flag = el('div', { position: 'relative', flex: '0 0 auto', width: '100%', aspectRatio: '3 / 2' });
  flag.dataset.shareImage = 'flagtop';
  flag.dataset.shareSrc = resolveCountryFlagSrc(group.top.flagPath);
  flag.append(cornerChip(group.chip));
  const text = textArea('22px 26px');
  text.style.flex = '1 1 0';
  text.style.justifyContent = 'center';
  text.append(
    percent(group.top.compatibility, 64, color.bg),
    textBlock(group.top.name, nameLines, { weight: 600, family: SHARE_FONT_DISPLAY, max: 38, min: 20, lineHeight: 1.12, width: inner, color: P, marginTop: 12 }),
    textBlock((group.top.historical ? group.top.period : group.top.category) ?? '', captionLines, { weight: 400, family: SHARE_FONT_BODY, max: 24, min: 18, lineHeight: 1.25, width: inner, color: MUTED, marginTop: 8 })
  );
  wrap.append(flag, text);
  return wrap;
}

/** Os quatro menos compatíveis, juntando países e personalidades, em texto corrido. */
function farText(result: QuizResult): HTMLElement {
  const names = [...(result.bottomCountryMatches ?? []), ...(result.bottomPersonalityMatches ?? [])]
    .sort((a, b) => a.compatibility - b.compatibility)
    .slice(0, 4)
    .map((match) => match.name)
    .join(', ');
  const wrap = el('div', { flex: '0 0 auto', borderTop: LINE, borderBottom: LINE, padding: '18px 0' });
  wrap.append(
    oneLine(t.countriesDistantTitle, 400, SHARE_FONT_BODY, 24, COLUMN_WIDTH, MUTED),
    textBlock(names, rowLines([names], 500, SHARE_FONT_BODY, 28, COLUMN_WIDTH * 0.95), { weight: 500, family: SHARE_FONT_BODY, max: 28, min: 20, lineHeight: 1.35, width: COLUMN_WIDTH * 0.95, color: P, marginTop: 4 })
  );
  return wrap;
}

function buildMiddle(result: QuizResult, color: Palette): Parts {
  const groups = columns(result).filter((item) => item.key !== 'region');
  const inner = (HALF_WIDTH - 52) * 0.95;
  const nameLines = rowLines(groups.map((group) => group.top.name), 600, SHARE_FONT_DISPLAY, 38, inner);
  const captionLines = rowLines(groups.map((group) => (group.top.historical ? group.top.period : group.top.category) ?? ''), 400, SHARE_FONT_BODY, 22, inner);
  const top = column('20px');
  const heroes = el('div', { display: 'flex', gap: '20px', flex: '1 1 0', minHeight: '0' });
  heroes.append(...groups.map((group) => countryHero(group, color, nameLines, captionLines)));
  top.append(heroes, farText(result));

  const bottom = el('div', { display: 'flex', gap: '20px', minHeight: '0' });
  groups.forEach((group) => {
    const list = column('14px');
    list.style.flex = '1 1 0';
    list.append(heading(group.title, HALF_WIDTH), ...group.dimensions.map((item) => countryRow(item, color)));
    bottom.append(list);
  });
  return [top, bottom];
}

// ---- direita: bússola, valores e outras ideologias

const COMPASS_WIDTH = 470;
const COMPASS_SIDE = 400;

/** Uma linha com moeda, rótulo e nome, como no cartão de valores e bússola. */
function coinRow(coin: HTMLElement, label: string, name: string, width: number): HTMLElement {
  const row = el('div', { minWidth: '0', display: 'flex', alignItems: 'center', gap: '20px' });
  const words = el('div', { flex: '1 1 0', minWidth: '0' });
  const lines = name.split('\n');
  words.append(
    oneLine(label, 400, SHARE_FONT_BODY, 22, width, MUTED),
    ...(lines.length > 1
      ? lines.map((line) => oneLine(line, 600, SHARE_FONT_DISPLAY, 28, width, P))
      : [textBlock(name, rowLines([name], 600, SHARE_FONT_DISPLAY, 28, width), { weight: 600, family: SHARE_FONT_DISPLAY, max: 28, min: 17, lineHeight: 1.2, width, color: P, marginTop: 0 })])
  );
  row.append(coin, words);
  return row;
}

/** A bússola como no cartão de valores e bússola: a grade e, ao lado, as três leituras em linhas. */
function compassRow(result: QuizResult, quiz: QuizPayload, color: Palette): HTMLElement | null {
  const position = computeCompass(new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis])));
  if (!position) return null;
  const wrap = block({ flex: '0 0 auto', display: 'flex', gap: '36px', padding: `24px ${BLOCK_PADDING}px` });
  const chart = buildShareCompass(position, color, COMPASS_SIDE, DARK_CARD, true);
  Object.assign(chart.style, { flex: `0 0 ${COMPASS_WIDTH}px`, padding: '0', background: 'transparent' });
  // Sem o título: o da coluna já diz o que é, e a grade ganha o espaço.
  chart.firstElementChild?.remove();
  const moral = quiz.axes.find((axis) => axis.id === 'moral');
  const view = compassView(position, result.topMatch.category, moral, result.topMatch.ideologyId);
  const list = el('div', { flex: '1 1 0', minWidth: '0', display: 'grid', gridTemplateRows: 'repeat(3, minmax(0, 1fr))' });
  const width = INNER_WIDTH - COMPASS_WIDTH - 36 - 100;
  // No cartão escuro a moeda é o pastel e o desenho dela, o tom cheio.
  list.append(
    coinRow(compassCoin(`political:${view.spectrum.key}`, t.compassSpectrumLabels[view.spectrum.key], view.spectrum.bg, view.spectrum.base), t.dimensionLabels.political, t.compassSpectrumLabels[view.spectrum.key], width),
    coinRow(compassCoin(`economic:${view.economic}`, economicName(t, view.economic, view.method), view.economicBg, view.economicColor), t.dimensionLabels.economic, economicName(t, view.economic, view.method), width),
    coinRow(compassCoin(`social:${view.social}`, t.compassSocialLabels[view.social], view.socialBg, view.socialBase), t.dimensionLabels.social, t.compassSocialLabels[view.social], width)
  );
  [...list.children].slice(0, 2).forEach((row) => ((row as HTMLElement).style.borderBottom = LINE));
  wrap.append(chart, list);
  return wrap;
}

/** Os valores em duas colunas, separados por fios. */
function valuesGrid(values: PoliticalValue[], color: Palette, religion: Religion | null): HTMLElement {
  const wrap = block({ flex: '1 1 0', display: 'flex', flexDirection: 'column', minHeight: '0', padding: `24px ${BLOCK_PADDING}px` });
  const grid = el('div', { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gridAutoRows: 'minmax(0, 1fr)', columnGap: '32px', marginTop: '10px', flex: '1 1 0', minHeight: '0' });
  values.forEach((value, index) => {
    // Há ícones desenhados com as variáveis da página (--cat-bg é o desenho sobre a moeda): no escuro elas vão trocadas.
    const coin = valueCoin(value, { ...color, base: color.bg, bg: color.base }, religion);
    coin.style.setProperty('--cat', color.bg);
    coin.style.setProperty('--cat-bg', color.base);
    const row = coinRow(coin, value.categoryLabel, value.name, INNER_WIDTH / 2 - 16 - 100);
    if (index < values.length - 2) row.style.borderBottom = LINE;
    grid.append(row);
  });
  wrap.append(heading(t.valuesSectionTitle, INNER_WIDTH), grid);
  return wrap;
}

/** As quatro ideologias seguintes à principal, numa grade 2x2 separada por fios, cada uma no pastel do próprio espectro. */
function otherIdeologies(result: QuizResult): HTMLElement {
  const wrap = block({ flex: '0 0 auto', padding: `24px ${BLOCK_PADDING}px` });
  const grid = el('div', { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: '32px', marginTop: '6px' });
  const others = result.matches.slice(1, 5);
  const width = (INNER_WIDTH / 2 - 16) * 0.95;
  others.forEach((match, index) => {
    const own = resolveIdeologyColor(match.category, match.ideologyId);
    const tile = el('div', { minWidth: '0', height: '108px', display: 'flex', flexDirection: 'column', justifyContent: 'center', overflow: 'hidden' });
    tile.append(
      oneLine(match.category, 400, SHARE_FONT_BODY, 22, width, MUTED),
      textBlock(match.name, rowLines([match.name], 600, SHARE_FONT_DISPLAY, 28, width), { weight: 600, family: SHARE_FONT_DISPLAY, max: 28, min: 17, lineHeight: 1.18, width, color: own.bg, marginTop: 2 })
    );
    if (index < others.length - (others.length % 2 || 2)) tile.style.borderBottom = LINE;
    grid.append(tile);
  });
  wrap.append(heading(t.otherMatches, INNER_WIDTH), grid);
  return wrap;
}

function buildRight(result: QuizResult, quiz: QuizPayload, color: Palette, religion: Religion | null): HTMLElement {
  const col = column('20px');
  const compass = compassRow(result, quiz, color);
  if (compass) col.append(compass);
  const values = result.politicalValues ?? [];
  if (values.length > 0) col.append(valuesGrid(values, color, religion));
  col.append(otherIdeologies(result));
  return col;
}

export function buildFullShareCard(
  result: QuizResult,
  quiz: QuizPayload,
  religion: Religion | null
): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const stage = el('div', {
    position: 'fixed',
    top: '0',
    left: `-${FULL_SHARE_WIDTH + 200}px`,
    width: `${FULL_SHARE_WIDTH}px`,
    height: `${SHARE_HEIGHT}px`,
    pointerEvents: 'none',
    zIndex: '-1'
  }) as HTMLDivElement;
  const target = el('div', {
    position: 'relative',
    width: `${FULL_SHARE_WIDTH}px`,
    height: `${SHARE_HEIGHT}px`,
    padding: `${PADDING}px`,
    background: 'transparent',
    fontFamily: SHARE_FONT_BODY,
    color: P,
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    overflow: 'hidden'
  }) as HTMLDivElement;
  target.dataset.shareWidth = String(FULL_SHARE_WIDTH);
  target.dataset.shareHeight = String(SHARE_HEIGHT);
  target.dataset.shareBase = color.base;
  // Sem o círculo do canto: ele é pintado na própria cor do fundo.
  target.dataset.shareCircle = color.base;

  const header = buildShareHeader(t.shareResultLabel, { label: color.bg });
  header.style.flex = 'none';

  const identity = buildShareIdentity(result, color.bg);
  const category = identity.firstChild as HTMLElement;
  category.style.fontSize = '30px';
  category.style.letterSpacing = '0.16em';

  // Três linhas: a identidade (ou o título da coluna), a parte de cima e a de baixo.
  const grid = el('div', {
    display: 'grid',
    gridTemplateColumns: `repeat(3, ${COLUMN_WIDTH}px)`,
    gridTemplateRows: `auto ${COLUMNS_HEIGHT}px minmax(0, 1fr)`,
    columnGap: `${COLUMN_GAP}px`,
    rowGap: '20px',
    flex: '1 1 0',
    minHeight: '0'
  });
  const place = (item: HTMLElement, col: number, row: string) => {
    item.style.gridColumn = String(col);
    item.style.gridRow = row;
    grid.append(item);
  };
  place(identity, 1, '1');
  place(columnLabel(t.resultsNavCountries), 2, '1');
  place(columnLabel(t.shareValuesCompass), 3, '1');
  const [leftTop, leftBottom] = buildLeft(result, quiz, color, religion);
  place(leftTop, 1, '2');
  place(leftBottom, 1, '3');
  const [middleTop, middleBottom] = buildMiddle(result, color);
  place(middleTop, 2, '2');
  place(middleBottom, 2, '3');
  place(buildRight(result, quiz, color, religion), 3, '2 / span 2');
  // Os ícones dos valores usam --cat e --cat-bg, como na página.
  target.style.setProperty('--cat', color.base);
  target.style.setProperty('--cat-bg', color.bg);

  const footer = buildShareFooter(
    t.shareFooterCta,
    shortResultUrl(result.axes.map((axis) => Math.round(axis.leftPercent)), religion, LANG),
    undefined,
    { cta: color.bg }
  );
  footer.style.flex = 'none';

  target.append(header, grid, footer);
  stage.append(target);
  return { stage, target };
}

/** Gera o PNG largo (data URL), sem baixar nem compartilhar. */
export async function createFullSharePng(result: QuizResult, quiz: QuizPayload, religion: Religion | null): Promise<string> {
  return renderSectionPng(() => buildFullShareCard(result, quiz, religion));
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportFullShare(result: QuizResult, quiz: QuizPayload | null, axes: Axis[], variant: QuizVariant, religion: Religion | null): Promise<void> {
  const dataUrl = await createFullSharePng(result, exportQuizFor(quiz, axes, variant), religion);
  const labels = FULL_SHARE_LABELS[LANG];
  await downloadAndShare(dataUrl, {
    filePrefix: labels.filePrefix,
    title: labels.title,
    text: `${result.topMatch.name} · 12axes.vercel.app`
  });
}
