import { ARCHETYPE_LABELS, type Archetype } from '../data/archetypes';
import { FULL_SHARE_LABELS } from '../data/fullShareLabels';
import { LANG, t } from '../i18n';
import type { Axis, AxisResult, CountryDimensionMatch, PersonalityMatch, PoliticalValue, QuizPayload, QuizResult, QuizVariant } from '../types/quiz';
import { compassView } from '../components/results/PoliticalCompassSection';
import { findArchetypes } from './archetype';
import { artTile, blend, eyebrow, title } from './archetypeShareCard';
import { compassTiles, valueTile } from './compassShareCard';
import { fitFontSize } from './compareShareCard';
import { columns } from './countriesShareCard';
import { resolveCountryFlagSrc } from './countryFlags';
import { resolveIdeologyColor } from './ideologyColors';
import { personalityInitials, resolvePersonalityImageSrc } from './personalityImage';
import { computeCompass } from './politicalCompass';
import type { Religion } from './religion';
import {
  COLUMNS_HEIGHT,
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
  rgba,
  shareBox
} from './shareCard';
import { BOX_BORDER, box, boxLabel, downloadAndShare, fitBlock, percentText, renderSectionPng, type Palette } from './sectionShareParts';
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

/** O título de uma coluna que não tem a identidade da ideologia: o rótulo e uma linha, na base da faixa da identidade. */
function columnLabel(text: string, color: string): HTMLElement {
  const row = el('div', { alignSelf: 'end', display: 'flex', alignItems: 'center', gap: '24px', paddingBottom: '10px' });
  row.append(
    el('div', {
      fontFamily: SHARE_FONT_BODY,
      fontWeight: '600',
      fontSize: '30px',
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
      color
    }, text.toLocaleUpperCase(LANG)),
    el('div', { flex: '1 1 auto', height: '3px', background: rgba(P, 0.25) })
  );
  return row;
}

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
    fontSize: `${fitFontSize(person.name, 600, SHARE_FONT_BODY, ROW_TEXT_WIDTH, 1, 25, 14, 0)}px`,
    lineHeight: '1.2',
    whiteSpace: 'nowrap',
    color: P
  }, person.name));
  row.append(photo, words);
  return row;
}

/** As personalidades: o título e, embaixo, uma linha por dimensão (sem caixa em volta, as linhas já são as caixas). */
function personBox(people: { person: PersonalityMatch; dimension?: string }[], color: Palette): HTMLElement {
  const wrap = el('div', { display: 'flex', flexDirection: 'column', gap: '14px', minWidth: '0', minHeight: '0' });
  wrap.append(boxLabel(t.resultsNavPersonalities, color.bg, LIST_WIDTH), ...people.map(({ person, dimension }) => personRow(person, dimension, color)));
  return wrap;
}

const column = (gap: string): HTMLElement => el('div', { display: 'flex', flexDirection: 'column', gap, minWidth: '0', minHeight: '0' });

/** Cada coluna devolve a parte de cima e a de baixo, para as três se dividirem na mesma linha da grade. */
type Parts = [HTMLElement, HTMLElement];

/** O arquétipo: a arte em cima, o rótulo e o nome embaixo. */
function archetypeBox(archetype: Archetype): HTMLElement {
  const tile = shareBox({ flex: '1 1 0', minWidth: '0', minHeight: '0', border: 'none', overflow: 'hidden' });
  const name = archetype[LANG].name;
  const size = fitBlock(name, { weight: 700, family: SHARE_FONT_DISPLAY, width: (COLUMN_WIDTH - LISTS_WIDTH - 20 - 56) * 0.95, height: 100, lineHeight: 1.1, max: 44, min: 22, tracking: 0 });
  artTile(archetype, tile, blend(archetype.color, '#000000', 0.78), [eyebrow(ARCHETYPE_LABELS[LANG].nav, blend(archetype.color, P, 0.25)), title(name, size)]);
  return tile;
}

function buildLeft(result: QuizResult, quiz: QuizPayload, color: Palette, religion: Religion | null): Parts {
  const top = el('div', { display: 'flex', gap: '24px', height: `${COLUMNS_HEIGHT}px` });
  top.append(buildSharePersonalityPortrait(result.topPersonalityMatch, color), buildShareAxesColumn(result, quiz, color, religion));

  const bottom = el('div', { display: 'flex', gap: '20px', minHeight: '0' });
  // Uma personalidade por dimensão (política, social e econômica); sem elas, as próximas mais compatíveis.
  const people = result.dimensionMatches?.length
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

const HALF_WIDTH = (COLUMN_WIDTH - 20) / 2;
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

/** O país mais compatível: a bandeira inteira (3:2) de borda a borda no topo da caixa a faixa atual/histórico e, embaixo, a porcentagem e o nome. */
function countryHero(group: ReturnType<typeof columns>[number], color: Palette): HTMLElement {
  const textWidth = (HALF_WIDTH - 64) * 0.95;
  const wrap = el('div', { flex: '1 1 0', minWidth: '0', display: 'flex', flexDirection: 'column', minHeight: '0' });
  const flag = el('div', { flex: '0 0 auto', width: '100%', height: `${Math.round((HALF_WIDTH * 2) / 3)}px` });
  flag.dataset.shareImage = 'phototop';
  flag.dataset.shareSrc = resolveCountryFlagSrc(group.top.flagPath);
  const chip = group.chip.toLocaleUpperCase(LANG);
  // Atual ou histórico: uma faixa fina de ponta a ponta logo abaixo da bandeira, um pouco mais escura que o espectro.
  const strip = el('div', { flex: '0 0 auto', padding: '7px 0', textAlign: 'center', background: mixHex(color.base, '#000000', 0.72), fontFamily: SHARE_FONT_BODY, fontWeight: '600', fontSize: `${fitFontSize(chip, 600, SHARE_FONT_BODY, textWidth, 1, 19, 11, 0.14)}px`, letterSpacing: '0.14em', lineHeight: '1.3', whiteSpace: 'nowrap', color: P }, chip);
  // O fundo fica só na parte de baixo: um fundo na caixa toda cobriria a bandeira, desenhada no canvas por baixo do texto.
  const words = el('div', { flex: '1 1 0', minHeight: '0', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '6px', padding: '8px 32px', borderRadius: '0 0 36px 36px', background: 'rgba(0, 0, 0, 0.22)', overflow: 'hidden' });
  const label = t.shareMostCompatible.toLocaleUpperCase(LANG);
  const nameSize = fitBlock(group.top.name, { weight: 600, family: SHARE_FONT_DISPLAY, width: textWidth, height: 80, lineHeight: 1.15, max: 34, min: 18, tracking: 0 });
  words.append(
    el('div', { flex: '0 0 auto', fontFamily: SHARE_FONT_DISPLAY, fontWeight: '700', fontSize: '72px', lineHeight: '1', letterSpacing: '-0.02em', color: color.bg }, percentText(group.top.compatibility)),
    el('div', { flex: '0 0 auto', fontFamily: SHARE_FONT_BODY, fontWeight: '600', fontSize: `${fitFontSize(label, 600, SHARE_FONT_BODY, textWidth, 1, 19, 11, 0.14)}px`, letterSpacing: '0.14em', lineHeight: '1.3', whiteSpace: 'nowrap', color: color.bg }, label),
    el('div', { flex: '0 0 auto', fontFamily: SHARE_FONT_DISPLAY, fontWeight: '600', fontSize: `${nameSize}px`, lineHeight: '1.15', maxHeight: '80px', overflow: 'hidden', overflowWrap: 'break-word', color: P }, group.top.name)
  );
  wrap.append(flag, strip, words);
  return wrap;
}

/** Os mais distantes: as etiquetas de sempre, com os quatro nomes (países ou personalidades) menos compatíveis. */
function farChips(result: QuizResult, color: Palette): HTMLElement {
  const wrap = box({ flex: '0 0 auto', padding: '20px 30px' });
  const chips = el('div', { display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '14px' });
  // Os quatro de menor compatibilidade, juntando países e personalidades.
  const matches = [...(result.bottomCountryMatches ?? []), ...(result.bottomPersonalityMatches ?? [])].sort((a, b) => a.compatibility - b.compatibility).slice(0, 4);
  matches.forEach(({ name }) => {
    chips.append(el('span', { maxWidth: '100%', padding: '10px 20px', borderRadius: '999px', background: rgba(P, 0.09), border: `${BOX_BORDER}px solid ${rgba(P, 0.14)}`, fontFamily: SHARE_FONT_BODY, fontWeight: '500', fontSize: '22px', lineHeight: '1.1', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: rgba(P, 0.92) }, name));
  });
  wrap.append(boxLabel(t.countriesDistantTitle, color.bg, INNER_WIDTH), chips);
  return wrap;
}

function buildMiddle(result: QuizResult, color: Palette): Parts {
  const groups = columns(result).filter((item) => item.key !== 'region');
  const top = column('20px');
  const heroes = el('div', { display: 'flex', gap: '20px', flex: '1 1 0', minHeight: '0' });
  heroes.append(...groups.map((group) => countryHero(group, color)));
  top.append(heroes, farChips(result, color));

  const bottom = el('div', { display: 'flex', gap: '20px', minHeight: '0' });
  groups.forEach((group) => {
    const list = column('14px');
    list.style.flex = '1 1 0';
    list.append(boxLabel(group.title, color.bg, HALF_WIDTH), ...group.dimensions.map((item) => countryRow(item, color)));
    bottom.append(list);
  });
  return [top, bottom];
}

// ---- direita: arquétipo, valores e outras ideologias

const INNER_WIDTH = COLUMN_WIDTH - 72 - BOX_BORDER * 2;
const COMPASS_WIDTH = 470;
const COMPASS_SIDE = 400;

/** A bússola como no cartão de valores e bússola: a grade e, ao lado, as três leituras. */
function compassRow(result: QuizResult, quiz: QuizPayload, color: Palette): HTMLElement | null {
  const position = computeCompass(new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis])));
  if (!position) return null;
  const wrap = box({ flex: '0 0 auto', display: 'flex', gap: '36px', padding: '22px 36px' });
  const chart = buildShareCompass(position, color, COMPASS_SIDE);
  Object.assign(chart.style, { flex: `0 0 ${COMPASS_WIDTH}px`, padding: '0', border: 'none', background: 'transparent' });
  // Sem o título: a grade já se explica e ganha o espaço.
  chart.firstElementChild?.remove();
  const moral = quiz.axes.find((axis) => axis.id === 'moral');
  const view = compassView(position, result.topMatch.category, moral, result.topMatch.ideologyId);
  // No cartão escuro as três leituras vão no tom cheio, com o texto e a moeda no pastel: é a mesma peça com as cores trocadas.
  const read = compassTiles({
    ...view,
    spectrum: { ...view.spectrum, base: view.spectrum.bg, bg: view.spectrum.base },
    economicColor: view.economicBg,
    economicBg: view.economicColor,
    socialBase: view.socialBg,
    socialBg: view.socialBase
  });
  // Os ícones desenhados com --cat-bg usam, em cada leitura, o fundo dela (a moeda é o pastel).
  [view.spectrum.base, view.economicColor, view.socialBase].forEach((base, index) => (read.children[index] as HTMLElement | undefined)?.style.setProperty('--cat-bg', base));
  read.style.flex = '1 1 0';
  read.style.minWidth = '0';
  wrap.append(chart, read);
  return wrap;
}

const VALUE_GAP = 12;

/** Os valores em duas colunas, com as peças do cartão de valores (as duas caixas têm a mesma largura). */
function valuesGrid(values: PoliticalValue[], color: Palette, religion: Religion | null): HTMLElement {
  const wrap = box({ flex: '1 1 0', display: 'flex', flexDirection: 'column', minHeight: '0', padding: '22px 36px' });
  const grid = el('div', { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gridAutoRows: 'minmax(0, 1fr)', marginTop: '10px', flex: '1 1 0', minHeight: '0' });
  const line = `${BOX_BORDER}px solid ${rgba(P, 0.12)}`;
  values.forEach((value, index) => {
    // Sem fundo próprio (a caixa já é o fundo): as cores vão trocadas e o que separa um valor do outro são linhas suaves.
    const tile = valueTile(value, { ...color, base: color.bg, bg: color.base }, religion);
    Object.assign(tile.style, { height: '100%', background: 'transparent', borderRadius: '0' });
    // Há ícones desenhados com as variáveis da página (--cat-bg é o desenho sobre a moeda): aqui elas vão trocadas junto.
    tile.style.setProperty('--cat', color.bg);
    tile.style.setProperty('--cat-bg', color.base);
    if (index % 2 === 0) tile.style.borderRight = line;
    if (index < values.length - 2) tile.style.borderBottom = line;
    grid.append(tile);
  });
  wrap.append(boxLabel(t.valuesSectionTitle, color.bg, INNER_WIDTH), grid);
  return wrap;
}

const OTHER_PAD = 28;
const OTHER_TEXT_WIDTH = ((INNER_WIDTH - VALUE_GAP) / 2 - OTHER_PAD * 2) * 0.95;

/** As quatro ideologias seguintes à principal, numa grade 2x2 separada por linhas, como a dos valores, cada uma no pastel do próprio espectro. */
function otherIdeologies(result: QuizResult, color: Palette): HTMLElement {
  const wrap = box({ flex: '0 0 auto', padding: '22px 36px' });
  const grid = el('div', { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', marginTop: '10px' });
  const line = `${BOX_BORDER}px solid ${rgba(P, 0.12)}`;
  const others = result.matches.slice(1, 5);
  others.forEach((match, index) => {
    const own = resolveIdeologyColor(match.category, match.ideologyId);
    const tile = el('div', { minWidth: '0', height: '112px', padding: `0 ${OTHER_PAD}px`, display: 'flex', alignItems: 'center', overflow: 'hidden' });
    const words = el('div', { flex: '1 1 0', minWidth: '0' });
    const category = match.category.toLocaleUpperCase(LANG);
    const nameSize = fitBlock(match.name, { weight: 600, family: SHARE_FONT_DISPLAY, width: OTHER_TEXT_WIDTH, height: 64, lineHeight: 1.2, max: 26, min: 13, tracking: 0 });
    words.append(
      el('div', { fontFamily: SHARE_FONT_BODY, fontWeight: '600', fontSize: `${fitFontSize(category, 600, SHARE_FONT_BODY, OTHER_TEXT_WIDTH, 1, 16, 9, 0.14)}px`, letterSpacing: '0.14em', lineHeight: '1.2', whiteSpace: 'nowrap', color: rgba(own.bg, 0.75) }, category),
      el('div', { marginTop: '6px', fontFamily: SHARE_FONT_DISPLAY, fontWeight: '600', fontSize: `${nameSize}px`, lineHeight: '1.2', maxHeight: '64px', overflow: 'hidden', overflowWrap: 'break-word', color: own.bg }, match.name)
    );
    if (index % 2 === 0) tile.style.borderRight = line;
    if (index < others.length - (others.length % 2 || 2)) tile.style.borderBottom = line;
    tile.append(words);
    grid.append(tile);
  });
  wrap.append(boxLabel(t.otherMatches, color.bg, INNER_WIDTH), grid);
  return wrap;
}

function buildRight(result: QuizResult, quiz: QuizPayload, color: Palette, religion: Religion | null): HTMLElement {
  const col = column('20px');
  const compass = compassRow(result, quiz, color);
  if (compass) col.append(compass);
  const values = result.politicalValues ?? [];
  if (values.length > 0) col.append(valuesGrid(values, color, religion));
  col.append(otherIdeologies(result, color));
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
  target.dataset.shareCircle = mixHex(color.base, P, 0.9);

  const header = buildShareHeader(t.shareResultLabel, { label: color.bg });
  (header.firstChild as HTMLElement).style.lineHeight = '1';
  header.style.flex = 'none';

  const identity = buildShareIdentity(result, color.bg);
  identity.style.marginTop = '12px';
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
  place(columnLabel(t.resultsNavCountries, color.bg), 2, '1');
  place(columnLabel(t.shareValuesCompass, color.bg), 3, '1');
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
  footer.style.paddingTop = '24px';
  footer.style.flex = 'none';
  (footer.firstChild as HTMLElement).style.gap = '14px';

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
