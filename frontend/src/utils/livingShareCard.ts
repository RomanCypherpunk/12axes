import { LANG, t } from '../i18n';
import type { CountryMatch, PremiumReport, QuizResult } from '../types/quiz';
import { resolveCountryFlagSrc } from './countryFlags';
import { splitName } from './countryMapData';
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
  rgba,
  type Palette
} from './sectionShareParts';
import { shortResultUrl } from './shortLinks';

/**
 * Cartão de compartilhamento dos "Países para viver" — stories 1080x1920: os 10 países atuais mais compatíveis. Os dois
 * primeiros têm a bandeira grande; os outros oito vêm em linhas, na ordem. Numa região, o país a que ela pertence vai embaixo
 * do nome.
 */

const HERO_WIDTH = (CONTENT_WIDTH - GRID_GAP) / 2;
const HERO_FLAG_HEIGHT = 268;
const HERO_HEIGHT = 432;
const LIST_GAP = 16;
const ROW_HEIGHT = Math.floor((BODY_HEIGHT - HERO_HEIGHT - LIST_GAP) / 8);
const PADDING = 24;
const FLAG_WIDTH = 132;
const FLAG_HEIGHT = 88;
const PERCENT_WIDTH = 140;
const ROW_GAP = 26;
const NAME_WIDTH = CONTENT_WIDTH - FLAG_WIDTH - PERCENT_WIDTH - ROW_GAP * 2;
const MUTED = rgba(P, 0.72);

const parts = (country: CountryMatch) => splitName({ name: country.name, region: !country.historical });

function percent(value: number, color: string, size: number): HTMLElement {
  return el('div', { fontFamily: SHARE_FONT_DISPLAY, fontWeight: '700', fontSize: `${size}px`, lineHeight: '1.1', color }, percentText(value));
}

function hero(country: CountryMatch, color: Palette): HTMLElement {
  const { main, sub } = parts(country);
  const wrap = el('div', { height: `${HERO_HEIGHT}px`, display: 'flex', flexDirection: 'column' });
  const flag = el('div', { flex: 'none', height: `${HERO_FLAG_HEIGHT}px`, borderRadius: '36px 36px 0 0' });
  flag.dataset.shareImage = 'flagtop';
  flag.dataset.shareSrc = resolveCountryFlagSrc(country.flagPath);
  const width = HERO_WIDTH - PADDING * 2;
  const text = el('div', { flex: '1 1 auto', padding: `16px ${PADDING}px`, borderRadius: `0 0 ${BLOCK_RADIUS} ${BLOCK_RADIUS}`, background: BLOCK });
  text.append(percent(country.compatibility, color.bg, 52));
  const name = fitText(main, { weight: 700, family: SHARE_FONT_DISPLAY, width, lines: 1, max: 34, min: 18, color: P });
  name.style.marginTop = '2px';
  text.append(name);
  if (sub) text.append(fitText(sub, { weight: 400, family: SHARE_FONT_BODY, width, lines: 1, max: 24, min: 16, color: MUTED }));
  wrap.append(flag, text);
  return wrap;
}

function row(country: CountryMatch, color: Palette): HTMLElement {
  const { main, sub } = parts(country);
  const line = el('div', { height: `${ROW_HEIGHT}px`, display: 'flex', alignItems: 'center', gap: `${ROW_GAP}px`, borderTop: `2px solid ${rgba(P, 0.14)}` });
  const flag = el('div', { flex: 'none', width: `${FLAG_WIDTH}px`, height: `${FLAG_HEIGHT}px` });
  flag.dataset.shareImage = 'flag';
  flag.dataset.shareSrc = resolveCountryFlagSrc(country.flagPath);
  const words = el('div', { flex: `0 0 ${NAME_WIDTH}px` });
  words.append(fitText(main, { weight: 600, family: SHARE_FONT_DISPLAY, width: NAME_WIDTH, lines: 1, max: 32, min: 18, color: P }));
  if (sub) words.append(fitText(sub, { weight: 400, family: SHARE_FONT_BODY, width: NAME_WIDTH, lines: 1, max: 24, min: 16, color: MUTED }));
  const value = percent(country.compatibility, color.bg, 44);
  Object.assign(value.style, { flex: `0 0 ${PERCENT_WIDTH}px`, textAlign: 'right' });
  line.append(flag, words, value);
  return line;
}

export function buildLivingShareCard(
  result: QuizResult,
  report: PremiumReport,
  religion: Religion | null
): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const countries = report.topCountries.slice(0, 10);

  const body = el('div', { display: 'flex', flexDirection: 'column' });
  const heroes = el('div', { display: 'grid', gridTemplateColumns: `repeat(2, ${HERO_WIDTH}px)`, gap: `${GRID_GAP}px`, marginBottom: `${LIST_GAP}px` });
  countries.slice(0, 2).forEach((country) => heroes.append(hero(country, color)));
  body.append(heroes, ...countries.slice(2).map((country) => row(country, color)));

  return gridShell(
    color,
    buildShareHeader(t.shareLiving),
    buildShareIdentity(result, color.bg),
    body,
    buildShareFooter(t.shareFooterCta, shortResultUrl(result.axes.map((axis) => Math.round(axis.leftPercent)), religion, LANG))
  );
}

/** Gera o PNG 1080x1920 do cartão dos países para viver (data URL), sem baixar nem compartilhar. */
export function createLivingSharePng(result: QuizResult, report: PremiumReport, religion: Religion | null): Promise<string> {
  return renderSectionPng(() => buildLivingShareCard(result, report, religion));
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportLivingShare(result: QuizResult, report: PremiumReport, religion: Religion | null): Promise<void> {
  const dataUrl = await createLivingSharePng(result, report, religion);
  const first = report.topCountries[0];
  await downloadAndShare(dataUrl, {
    filePrefix: t.shareLivingFilePrefix,
    title: t.shareLivingTitle,
    text: t.shareLivingMessage(first?.name ?? '', Math.round(first?.compatibility ?? 0))
  });
}
