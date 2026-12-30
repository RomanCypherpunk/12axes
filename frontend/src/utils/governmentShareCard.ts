import { P as PREMIUM_TEXT } from '../components/results/premium/premiumText';
import { LANG, t } from '../i18n';
import type { GovernmentSeat, PremiumReport, QuizResult } from '../types/quiz';
import { seatIconElement } from './governmentSeatIcons';
import { resolveIdeologyColor } from './ideologyColors';
import { resolvePersonalityImageSrc } from './personalityImage';
import type { Religion } from './religion';
import { buildShareFooter, buildShareHeader, buildShareIdentity } from './shareCard';
import {
  BLOCK,
  BLOCK_RADIUS,
  BODY_HEIGHT,
  CONTENT_WIDTH,
  GRID_GAP,
  P,
  SHARE_FONT_BODY,
  SHARE_FONT_DISPLAY,
  downloadAndShare,
  el,
  fitText,
  gridShell,
  renderSectionPng,
  type Palette
} from './sectionShareParts';
import { shortResultUrl } from './shortLinks';

/**
 * Cartão de compartilhamento do "Governo ideal" — stories 1080x1920: uma grade de 3 por 3, um bloco por cargo, na ordem do
 * governo (político, vice e economista; educação, estratégia e filosofia; assuntos sociais, indústria e cultura). Cada bloco
 * traz o retrato com o ícone do cargo e, embaixo, o cargo e o nome.
 */

type SeatKey = GovernmentSeat['seatKey'];

// Linha a linha, da esquerda para a direita: a mesma ordem do governo ideal na página.
const ORDER: SeatKey[] = ['lider', 'vice', 'economia', 'educacao', 'estrategia', 'filosofia', 'social', 'industria', 'cultura'];
const CELL_WIDTH = (CONTENT_WIDTH - GRID_GAP * 2) / 3;
const CELL_HEIGHT = Math.floor((BODY_HEIGHT - GRID_GAP * 2) / 3);
const PHOTO_HEIGHT = 280;
const PADDING = 20;
const TEXT_WIDTH = Math.floor(CELL_WIDTH - PADDING * 2);

function cell(key: SeatKey, seat: GovernmentSeat, color: Palette): HTMLElement {
  const wrap = el('div', { position: 'relative', height: `${CELL_HEIGHT}px`, display: 'flex', flexDirection: 'column' });
  // A foto é desenhada no canvas, embaixo do DOM: o ícone do cargo fica por cima dela.
  const photo = el('div', { flex: 'none', height: `${PHOTO_HEIGHT}px`, borderRadius: '36px 36px 0 0' });
  photo.dataset.shareImage = 'phototop';
  photo.dataset.shareSrc = resolvePersonalityImageSrc(seat.holder.imagePath);
  const icon = el('div', {
    position: 'absolute',
    top: '14px',
    left: '14px',
    width: '56px',
    height: '56px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(0, 0, 0, 0.62)'
  });
  icon.append(seatIconElement(key, 34, P));
  const text = el('div', { flex: '1 1 auto', padding: `14px ${PADDING}px`, borderRadius: `0 0 ${BLOCK_RADIUS} ${BLOCK_RADIUS}`, background: BLOCK });
  const name = fitText(seat.holder.name, { weight: 700, family: SHARE_FONT_DISPLAY, width: TEXT_WIDTH, lines: 2, max: 30, min: 18, color: P });
  name.style.marginTop = '8px';
  text.append(fitText(PREMIUM_TEXT.seats[key], { weight: 500, family: SHARE_FONT_BODY, width: TEXT_WIDTH, lines: 2, max: 24, min: 17, color: color.bg }), name);
  wrap.append(photo, text, icon);
  return wrap;
}

export function buildGovernmentShareCard(
  result: QuizResult,
  report: PremiumReport,
  religion: Religion | null
): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const byKey = new Map(report.idealGovernment.map((item) => [item.seatKey, item]));

  const grid = el('div', { display: 'grid', gridTemplateColumns: `repeat(3, ${CELL_WIDTH}px)`, gap: `${GRID_GAP}px`, alignContent: 'start' });
  ORDER.forEach((key) => {
    const holder = byKey.get(key);
    if (holder) grid.append(cell(key, holder, color));
  });

  return gridShell(
    color,
    buildShareHeader(t.shareIdealGovernment),
    buildShareIdentity(result, color.bg),
    grid,
    buildShareFooter(t.shareFooterCta, shortResultUrl(result.axes.map((axis) => Math.round(axis.leftPercent)), religion, LANG))
  );
}

/** Gera o PNG 1080x1920 do cartão do governo ideal (data URL), sem baixar nem compartilhar. */
export function createGovernmentSharePng(result: QuizResult, report: PremiumReport, religion: Religion | null): Promise<string> {
  return renderSectionPng(() => buildGovernmentShareCard(result, report, religion));
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportGovernmentShare(result: QuizResult, report: PremiumReport, religion: Religion | null): Promise<void> {
  const dataUrl = await createGovernmentSharePng(result, report, religion);
  const leader = report.idealGovernment.find((item) => item.seatKey === 'lider')?.holder.name ?? '';
  await downloadAndShare(dataUrl, {
    filePrefix: t.shareGovernmentFilePrefix,
    title: t.shareGovernmentTitle,
    text: t.shareGovernmentMessage(leader)
  });
}
