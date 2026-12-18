import { ARCHETYPE_LABELS, type Archetype } from '../data/archetypes';
import { LANG, t } from '../i18n';
import type { Axis, AxisResult, QuizPayload, QuizResult, QuizVariant } from '../types/quiz';
import { allyAndRival, findArchetypes } from './archetype';
import type { Religion } from './religion';
import {
  SHARE_COLORS,
  SHARE_FONT_BODY,
  SHARE_FONT_DISPLAY,
  SHARE_HEIGHT,
  SHARE_WIDTH,
  buildShareAxesColumn,
  buildShareFooter,
  buildShareHeader,
  buildShareIdentity,
  el,
  renderSharePng,
  shareBox
} from './shareCard';
import { downloadAndShare } from './sectionShareParts';
import { exportQuizFor, loadShareFonts } from './shareImage';
import { shortResultUrl } from './shortLinks';

/**
 * Carta de personagem do arquétipo, 1080x1920: a arte e os 12 eixos lado a lado e, embaixo, o aliado e o adversário.
 */
// A mesma altura e largura do cartão principal, para a coluna dos 12 eixos caber igual.
const COLUMNS_HEIGHT = 820;
const ART_WIDTH = 392;

/** `ratio` da cor `hex` sobre outra, em hex (os ajudantes do cartão só leem hex). */
export function blend(hex: string, other: string, ratio: number): string {
  const channel = (color: string, i: number) => parseInt(color.slice(1 + i * 2, 3 + i * 2), 16);
  return `#${[0, 1, 2].map((i) => Math.round(channel(hex, i) * ratio + channel(other, i) * (1 - ratio)).toString(16).padStart(2, '0')).join('')}`;
}

export const artSrc = (archetype: Archetype) => `/archetypes/${archetype.id}.jpg`;

function text(value: string, size: number, style: Partial<CSSStyleDeclaration> = {}): HTMLElement {
  return el('div', { fontFamily: SHARE_FONT_BODY, fontSize: `${size}px`, lineHeight: '1.3', color: SHARE_COLORS.papel, ...style }, value);
}

export const eyebrow = (value: string, color: string) => text(value, 21, { fontWeight: '600', letterSpacing: '4px', textTransform: 'uppercase', color });
export const title = (value: string, size: number) =>
  text(value, size, { fontFamily: SHARE_FONT_DISPLAY, fontWeight: '700', lineHeight: '1.1', letterSpacing: '-1px' });

/** Arte em cima, texto embaixo; a arte se funde com o fundo da caixa. */
export function artTile(source: Archetype | string, box: HTMLElement, fade: string, caption: HTMLElement[]) {
  const art = el('div', { flex: '1 1 0', minHeight: '0', borderRadius: '36px 36px 0 0', overflow: 'hidden' });
  art.dataset.shareImage = 'photofade';
  art.dataset.shareSrc = typeof source === 'string' ? source : artSrc(source);
  art.dataset.shareTint = fade;
  const words = el('div', { flex: '0 0 auto', display: 'flex', flexDirection: 'column', gap: '6px', padding: '14px 28px 26px' });
  words.append(...caption);
  box.append(art, words);
}

function buildArt(archetype: Archetype): HTMLElement {
  const fade = blend(archetype.color, '#000000', 0.78);
  const box = shareBox({ flex: `0 0 ${ART_WIDTH}px`, border: 'none', overflow: 'hidden' });
  artTile(archetype, box, fade, [
    title(archetype[LANG].name, 46)
  ]);
  return box;
}

/** Aliado e adversário: cada caixa na cor do próprio arquétipo. */
export function buildRelations(archetype: Archetype): HTMLElement {
  const row = el('div', { display: 'flex', gap: '24px', flex: '1 1 0', minHeight: '0' });
  const [ally, rival] = allyAndRival(archetype);
  const labels = ARCHETYPE_LABELS[LANG];
  ([[labels.ally, ally], [labels.rival, rival]] as const).forEach(([label, other]) => {
    const fill = blend(other.color, '#000000', 0.78);
    const box = shareBox({ flex: '1 1 0', minWidth: '0', overflow: 'hidden', background: fill });
    artTile(other, box, fill, [eyebrow(label, blend(other.color, SHARE_COLORS.papel, 0.25)), title(other[LANG].name, 30)]);
    row.append(box);
  });
  return row;
}

export function buildArchetypeShareCard(result: QuizResult, quiz: QuizPayload, religion: Religion | null): { stage: HTMLDivElement; target: HTMLDivElement } {
  const found = findArchetypes(new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis])));
  if (!found) throw new Error('Resultado sem os 12 eixos');
  const archetype = found[0];
  const accent = blend(archetype.color, SHARE_COLORS.papel, 0.22);

  const stage = el('div', { position: 'fixed', top: '0', left: `-${SHARE_WIDTH + 200}px`, width: `${SHARE_WIDTH}px`, height: `${SHARE_HEIGHT}px`, pointerEvents: 'none', zIndex: '-1' }) as HTMLDivElement;
  const target = el('div', {
    width: `${SHARE_WIDTH}px`,
    height: `${SHARE_HEIGHT}px`,
    padding: '64px',
    display: 'flex',
    flexDirection: 'column',
    gap: '22px',
    overflow: 'hidden',
    fontFamily: SHARE_FONT_BODY,
    color: SHARE_COLORS.papel
  }) as HTMLDivElement;

  const header = buildShareHeader(ARCHETYPE_LABELS[LANG].nav, { label: accent });
  (header.firstChild as HTMLElement).style.lineHeight = '1';
  const identity = buildShareIdentity(result, accent);
  identity.style.marginTop = '8px';

  const columns = el('div', { display: 'flex', gap: '24px', flex: `0 0 ${COLUMNS_HEIGHT}px`, height: `${COLUMNS_HEIGHT}px` });
  columns.append(buildArt(archetype), buildShareAxesColumn(result, quiz, { base: archetype.color, bg: accent }, religion));

  const footer = buildShareFooter(
    t.shareFooterCta,
    shortResultUrl(result.axes.map((axis) => Math.round(axis.leftPercent)), religion, LANG),
    undefined,
    { cta: accent }
  );
  footer.style.paddingTop = '24px';
  (footer.firstChild as HTMLElement).style.gap = '14px';

  target.append(header, identity, columns, buildRelations(archetype), footer);
  target.dataset.shareBase = archetype.color;
  target.dataset.shareCircle = blend(archetype.color, SHARE_COLORS.papel, 0.9);
  stage.append(target);
  return { stage, target };
}

export async function createArchetypeSharePng(result: QuizResult, quiz: QuizPayload, religion: Religion | null): Promise<string> {
  await loadShareFonts();
  const { toPng } = await import('html-to-image');
  const { stage, target } = buildArchetypeShareCard(result, quiz, religion);
  document.body.appendChild(stage);
  try {
    return await renderSharePng(target, toPng);
  } finally {
    stage.remove();
  }
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportArchetypeShare(result: QuizResult, quiz: QuizPayload | null, axes: Axis[], variant: QuizVariant, religion: Religion | null): Promise<void> {
  const dataUrl = await createArchetypeSharePng(result, await exportQuizFor(quiz, axes, variant), religion);
  const labels = ARCHETYPE_LABELS[LANG];
  const found = findArchetypes(new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis])));
  await downloadAndShare(dataUrl, {
    filePrefix: labels.filePrefix,
    title: labels.shareTitle,
    text: found ? `${labels.shareTitle}: ${found[0][LANG].name}` : labels.shareTitle
  });
}
