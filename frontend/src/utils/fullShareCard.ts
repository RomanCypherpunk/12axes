import { ARCHETYPE_LABELS } from '../data/archetypes';
import { FULL_SHARE_LABELS } from '../data/fullShareLabels';
import { IDEAL_COUNTRY_LABELS } from '../data/idealCountryTexts';
import { LANG, t } from '../i18n';
import type { AxisResult, PersonalityMatch, QuizPayload, QuizResult } from '../types/quiz';
import { findArchetypes } from './archetype';
import { TINT_BY_SPECTRUM, tintMatrix, tintedDataUrl } from './colorTint';
import { middle } from './countriesShareCard';
import { findIdealCountry } from './idealCountry';
import { artUrl } from './idealCountryShareCard';
import { localizeIdealCountry } from '../data/idealCountryTexts';
import type { IdealCountry } from '../data/idealCountries';
import { artTile, blend, buildRelations, eyebrow, title } from './archetypeShareCard';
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
import { fitFontSize } from './compareShareCard';
import { BOX_BORDER, box, boxLabel, downloadAndShare, farBox, farRowCount, percentText, renderSectionPng, type Palette } from './sectionShareParts';
import { exportQuizFor } from './shareImage';
import { shortResultUrl } from './shortLinks';
import type { Axis, QuizVariant } from '../types/quiz';

/**
 * Cartão largo "resultado completo": a mesma altura dos stories (1920px) e três colunas de 952px lado a lado, com um cabeçalho só.
 * Esquerda: ideologia, personalidade mais compatível, os 12 eixos, as personalidades por dimensão e a bússola.
 * Meio: o arquétipo, o país ideal, o aliado e o adversário. Direita: os países atual e histórico mais compatíveis, os três por
 * dimensão de cada um e os mais distantes. As peças são as dos cartões de cada seção.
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

function buildLeft(result: QuizResult, quiz: QuizPayload, color: Palette, religion: Religion | null): HTMLElement {
  const col = column('20px');
  const top = el('div', { display: 'flex', gap: '24px', flex: `0 0 ${COLUMNS_HEIGHT}px`, height: `${COLUMNS_HEIGHT}px` });
  top.append(buildSharePersonalityPortrait(result.topPersonalityMatch, color), buildShareAxesColumn(result, quiz, color, religion));

  const bottom = el('div', { display: 'flex', gap: '20px', flex: '1 1 0', minHeight: '0' });
  // Uma personalidade por dimensão (política, social e econômica); sem elas, as próximas mais compatíveis.
  const people = result.dimensionMatches?.length
    ? result.dimensionMatches.map((item) => ({ person: item.match, dimension: t.dimensionLabels[item.dimension] }))
    : result.personalityMatches.slice(1, 4).map((person) => ({ person, dimension: undefined }));
  const position = computeCompass(new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis])));
  const list = personBox(people, color);
  list.style.flex = position ? `0 0 ${LISTS_WIDTH}px` : '1 1 0';
  bottom.append(list);
  if (position) bottom.append(buildShareCompass(position, color));

  col.append(top, bottom);
  return col;
}

function buildMiddle(result: QuizResult, ideal: IdealCountry | null, idealSrc: string, color: Palette): HTMLElement {
  const col = column('20px');
  const found = findArchetypes(new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis])));
  if (!found) return col;
  const archetype = found[0];
  const labels = ARCHETYPE_LABELS[LANG];

  const upper = el('div', { display: 'flex', gap: '20px', flex: '1.3 1 0', minHeight: '0' });
  const fade = blend(archetype.color, '#000000', 0.78);
  const mine = shareBox({ flex: '1 1 0', minWidth: '0', border: 'none', overflow: 'hidden' });
  artTile(archetype, mine, fade, [eyebrow(labels.nav, blend(archetype.color, P, 0.25)), title(archetype[LANG].name, 44)]);
  upper.append(mine);
  if (ideal) {
    // O mesmo desenho do arquétipo: a arte em cima, o rótulo e o nome embaixo.
    const idealFade = blend(color.base, '#000000', 0.78);
    const tile = shareBox({ flex: '1 1 0', minWidth: '0', border: 'none', overflow: 'hidden' });
    artTile(idealSrc, tile, idealFade, [eyebrow(IDEAL_COUNTRY_LABELS[LANG].nav, blend(color.base, P, 0.25)), title(ideal.name, 44)]);
    upper.append(tile);
  }
  col.append(upper, buildRelations(archetype));
  return col;
}

function buildRight(result: QuizResult, color: Palette): HTMLElement {
  const col = column('22px');
  const distant = (result.bottomCountryMatches ?? []).map((match) => match.name);
  const stacked = result.countryGroups?.some((group) => group.group === 'region') ?? false;
  col.append(...middle(result, color), farBox(t.countriesDistantTitle, distant, color, stacked || farRowCount(distant) >= 2));
  return col;
}

export function buildFullShareCard(
  result: QuizResult,
  quiz: QuizPayload,
  religion: Religion | null,
  ideal: IdealCountry | null,
  idealSrc: string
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

  // A faixa de cima (identidade, título do arquétipo e título dos países) e, embaixo, as três colunas na mesma altura.
  const grid = el('div', {
    display: 'grid',
    gridTemplateColumns: `repeat(3, ${COLUMN_WIDTH}px)`,
    gridTemplateRows: 'auto minmax(0, 1fr)',
    columnGap: `${COLUMN_GAP}px`,
    rowGap: '20px',
    flex: '1 1 0',
    minHeight: '0'
  });
  grid.append(
    identity,
    columnLabel(`${ARCHETYPE_LABELS[LANG].nav} · ${IDEAL_COUNTRY_LABELS[LANG].nav}`, color.bg),
    columnLabel(t.resultsNavCountries, color.bg),
    buildLeft(result, quiz, color, religion),
    buildMiddle(result, ideal, idealSrc, color),
    buildRight(result, color)
  );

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

/** O país ideal do resultado e a arte dele já tingida com a cor do espectro (a mesma troca do cartão do país ideal). */
async function idealWithArt(result: QuizResult, base: string): Promise<{ ideal: IdealCountry | null; src: string }> {
  const found = findIdealCountry(new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis])));
  if (!found) return { ideal: null, src: '' };
  const ideal = localizeIdealCountry(found, LANG);
  let src = artUrl(ideal);
  if (TINT_BY_SPECTRUM) {
    try {
      src = await tintedDataUrl(src, tintMatrix(ideal.hue, base));
    } catch {
      src = artUrl(ideal);
    }
  }
  return { ideal, src };
}

/** Gera o PNG largo (data URL), sem baixar nem compartilhar. */
export async function createFullSharePng(result: QuizResult, quiz: QuizPayload, religion: Religion | null): Promise<string> {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const { ideal, src } = await idealWithArt(result, color.base);
  return renderSectionPng(() => buildFullShareCard(result, quiz, religion, ideal, src));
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
