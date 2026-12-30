import { P as PREMIUM_TEXT } from '../components/results/premium/premiumText';
import { LANG, t } from '../i18n';
import type { PremiumReport, QuizResult, TimelineEntry, TimelineEra } from '../types/quiz';
import { resolveCountryFlagSrc } from './countryFlags';
import { resolveIdeologyColor } from './ideologyColors';
import { resolvePartyLogoSrc } from './partyLogos';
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
  rgba,
  type Palette
} from './sectionShareParts';
import { shortResultUrl } from './shortLinks';

/**
 * Cartão de compartilhamento da "Linha do tempo ideológica" — stories 1080x1920: uma grade de 2 por 3, um bloco por era, na
 * ordem do tempo, com os dois perfis mais compatíveis dela em imagens grandes. O bloco da época mais compatível é claro.
 */

const CELL_WIDTH = (CONTENT_WIDTH - GRID_GAP) / 2;
const CELL_HEIGHT = Math.floor((BODY_HEIGHT - GRID_GAP * 2) / 3);
const PADDING = 14;
const IMAGE_GAP = 10;
const IMAGE_WIDTH = (CELL_WIDTH - PADDING * 2 - IMAGE_GAP) / 2;
const IMAGE_HEIGHT = 240;
const INK = '#0B1230';

interface EntryInfo {
  name: string;
  date: string;
  imageSrc: string;
  kind: 'person' | 'flag' | 'logo';
}

/** O nome, a data e a imagem de um perfil da linha do tempo (personalidade, país ou partido). */
function entryInfo(entry: TimelineEntry): EntryInfo | null {
  if (entry.type === 'personality' && entry.personality) {
    const match = entry.personality;
    return { name: match.name, date: match.lifespan, imageSrc: resolvePersonalityImageSrc(match.imagePath), kind: 'person' };
  }
  if (entry.type === 'country' && entry.country) {
    const match = entry.country;
    return {
      name: match.name,
      date: match.historical && match.period ? match.period : PREMIUM_TEXT.timelineCurrent,
      imageSrc: resolveCountryFlagSrc(match.flagPath),
      kind: 'flag'
    };
  }
  if (entry.type === 'party' && entry.party) {
    const match = entry.party;
    return {
      name: match.name,
      date: match.historical && match.period ? match.period : PREMIUM_TEXT.timelineCurrent,
      imageSrc: resolvePartyLogoSrc(match.logoPath),
      kind: 'logo'
    };
  }
  return null;
}

/** A era com a maior compatibilidade (empate: a mais antiga); as que não têm perfis ficam de fora. */
function bestEra(timeline: TimelineEra[]): TimelineEra | null {
  let best: TimelineEra | null = null;
  for (const era of timeline) {
    if (era.entries.length > 0 && (best === null || era.compatibility > best.compatibility)) best = era;
  }
  return best;
}

function profile(info: EntryInfo | undefined, ink: string, muted: string): HTMLElement {
  const column = el('div', { flex: `0 0 ${IMAGE_WIDTH}px`, width: `${IMAGE_WIDTH}px` });
  if (!info) return column;
  const image = el('div', { height: `${IMAGE_HEIGHT}px`, borderRadius: '22px' });
  // Retrato e bandeira preenchem o quadro; o logo aparece inteiro, sobre branco.
  image.dataset.shareImage = info.kind === 'logo' ? 'logosmall' : 'photo';
  image.dataset.shareSrc = info.imageSrc;
  const name = fitText(info.name, { weight: 600, family: SHARE_FONT_DISPLAY, width: IMAGE_WIDTH, lines: 2, max: 24, min: 15, color: ink });
  // Sem altura fixa: a data vem logo abaixo do nome, com ele em uma ou duas linhas.
  Object.assign(name.style, { marginTop: '10px', height: 'auto', maxHeight: '58px' });
  column.append(image, name, fitText(info.date, { weight: 400, family: SHARE_FONT_BODY, width: IMAGE_WIDTH, lines: 1, max: 22, min: 12, color: muted }));
  return column;
}

function eraBlock(era: TimelineEra, best: boolean, color: Palette): HTMLElement {
  const ink = best ? INK : P;
  const muted = best ? 'rgba(11, 18, 48, 0.74)' : rgba(P, 0.72);
  const block = el('div', { height: `${CELL_HEIGHT}px`, padding: `${PADDING}px`, borderRadius: BLOCK_RADIUS, background: best ? color.bg : BLOCK });
  const width = CELL_WIDTH - PADDING * 2 - 12;
  const heading = el('div', { padding: '0 6px', marginBottom: '12px' });
  const range = PREMIUM_TEXT.timelineRange(era.fromYear, era.toYear);
  heading.append(
    fitText(PREMIUM_TEXT.timelineEraNames[era.key], { weight: 700, family: SHARE_FONT_DISPLAY, width, lines: 1, max: 34, min: 20, color: ink }),
    fitText(best ? `${range} · ${t.shareBestEra}` : range, { weight: best ? 600 : 400, family: SHARE_FONT_BODY, width, lines: 1, max: 24, min: 15, color: muted })
  );
  const infos = era.highlights.map(entryInfo).filter((info): info is EntryInfo => info !== null);
  const images = el('div', { display: 'flex', gap: `${IMAGE_GAP}px` });
  images.append(profile(infos[0], ink, muted), profile(infos[1], ink, muted));
  block.append(heading, images);
  return block;
}

export function buildTimelineShareCard(
  result: QuizResult,
  report: PremiumReport,
  religion: Religion | null
): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const best = bestEra(report.timeline);

  const grid = el('div', { display: 'grid', gridTemplateColumns: `repeat(2, ${CELL_WIDTH}px)`, gap: `${GRID_GAP}px`, alignContent: 'start' });
  report.timeline.forEach((era) => grid.append(eraBlock(era, era === best, color)));

  return gridShell(
    color,
    buildShareHeader(t.shareTimeline),
    buildShareIdentity(result, color.bg),
    grid,
    buildShareFooter(t.shareFooterCta, shortResultUrl(result.axes.map((axis) => Math.round(axis.leftPercent)), religion, LANG))
  );
}

/** Gera o PNG 1080x1920 do cartão da linha do tempo (data URL), sem baixar nem compartilhar. */
export function createTimelineSharePng(result: QuizResult, report: PremiumReport, religion: Religion | null): Promise<string> {
  return renderSectionPng(() => buildTimelineShareCard(result, report, religion));
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportTimelineShare(result: QuizResult, report: PremiumReport, religion: Religion | null): Promise<void> {
  const dataUrl = await createTimelineSharePng(result, report, religion);
  const best = bestEra(report.timeline);
  await downloadAndShare(dataUrl, {
    filePrefix: t.shareTimelineFilePrefix,
    title: t.shareTimelineTitle,
    text: t.shareTimelineMessage(best ? PREMIUM_TEXT.timelineEraNames[best.key] : '')
  });
}
