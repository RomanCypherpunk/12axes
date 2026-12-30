import { P as PREMIUM_TEXT } from '../components/results/premium/premiumText';
import { LANG, t } from '../i18n';
import type { AreaCountryMatch, PremiumReport, QuizResult } from '../types/quiz';
import { resolveCountryFlagSrc } from './countryFlags';
import { resolveIdeologyColor } from './ideologyColors';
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
  percentText,
  renderSectionPng,
  type Palette
} from './sectionShareParts';
import { shortResultUrl } from './shortLinks';

/**
 * Cartão de compartilhamento de "Países mais próximos por área" — stories 1080x1920: uma grade de 2 por 3, um bloco por área
 * (sistema político e política externa; organização territorial e sistema econômico; sociedade e cultura e tecnologia e
 * natureza), com a bandeira grande em cima e a área, o país e a compatibilidade embaixo.
 */

const CELL_WIDTH = (CONTENT_WIDTH - GRID_GAP) / 2;
const CELL_HEIGHT = Math.floor((BODY_HEIGHT - GRID_GAP * 2) / 3);
const FLAG_HEIGHT = 294;
const PADDING = 24;
const PERCENT_WIDTH = 104;
const TEXT_WIDTH = CELL_WIDTH - PADDING * 2;

function cell(item: AreaCountryMatch, color: Palette): HTMLElement {
  const wrap = el('div', { height: `${CELL_HEIGHT}px`, display: 'flex', flexDirection: 'column' });
  const flag = el('div', { flex: 'none', height: `${FLAG_HEIGHT}px`, borderRadius: '36px 36px 0 0' });
  flag.dataset.shareImage = 'flagtop';
  flag.dataset.shareSrc = resolveCountryFlagSrc(item.country.flagPath);
  const text = el('div', { flex: '1 1 auto', padding: `16px ${PADDING}px`, borderRadius: `0 0 ${BLOCK_RADIUS} ${BLOCK_RADIUS}`, background: BLOCK });
  const line = el('div', { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginTop: '6px' });
  line.append(
    fitText(item.country.name, { weight: 700, family: SHARE_FONT_DISPLAY, width: TEXT_WIDTH - PERCENT_WIDTH - 12, lines: 2, max: 32, min: 20, color: P }),
    el('div', {
      width: `${PERCENT_WIDTH}px`,
      textAlign: 'right',
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '700',
      fontSize: '42px',
      lineHeight: '1.1',
      color: color.bg
    }, percentText(item.country.compatibility))
  );
  text.append(fitText(PREMIUM_TEXT.areaLabels[item.area] ?? item.area, { weight: 500, family: SHARE_FONT_BODY, width: TEXT_WIDTH, lines: 1, max: 26, min: 18, color: color.bg }), line);
  wrap.append(flag, text);
  return wrap;
}

export function buildAreasShareCard(
  result: QuizResult,
  report: PremiumReport,
  religion: Religion | null
): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);

  const grid = el('div', { display: 'grid', gridTemplateColumns: `repeat(2, ${CELL_WIDTH}px)`, gap: `${GRID_GAP}px`, alignContent: 'start' });
  (report.countriesByArea ?? []).slice(0, 6).forEach((item) => grid.append(cell(item, color)));

  return gridShell(
    color,
    buildShareHeader(t.shareAreasHeader),
    buildShareIdentity(result, color.bg),
    grid,
    buildShareFooter(t.shareFooterCta, shortResultUrl(result.axes.map((axis) => Math.round(axis.leftPercent)), religion, LANG))
  );
}

/** Gera o PNG 1080x1920 do cartão de países por área (data URL), sem baixar nem compartilhar. */
export function createAreasSharePng(result: QuizResult, report: PremiumReport, religion: Religion | null): Promise<string> {
  return renderSectionPng(() => buildAreasShareCard(result, report, religion));
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportAreasShare(result: QuizResult, report: PremiumReport, religion: Religion | null): Promise<void> {
  if ((report.countriesByArea ?? []).length === 0) return;
  const dataUrl = await createAreasSharePng(result, report, religion);
  await downloadAndShare(dataUrl, {
    filePrefix: t.shareAreasFilePrefix,
    title: t.shareAreasTitle,
    text: t.shareAreasMessage
  });
}
