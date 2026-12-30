import { LANG, t } from '../i18n';
import type { PartyDimensionMatch, PartyMatch, QuizResult } from '../types/quiz';
import { textWidth } from './compareShareCard';
import { resolveCountryFlagSrc } from './countryFlags';
import { resolveIdeologyColor } from './ideologyColors';
import { resolvePartyLogoSrc } from './partyLogos';
import { personalityInitials } from './personalityImage';
import { LINE, NAME_LINE_HEIGHT, RADIUS, cornerChip, distantText, oneLine, percent, rowLines, textArea, textBlock } from './personalitiesShareCard';
import type { Religion } from './religion';
import { buildShareFooter, buildShareHeader, buildShareIdentity } from './shareCard';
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
 * Cartão de compartilhamento da seção "Partidos próximos" — stories 1080x1920, no mesmo desenho do de países:
 * o atual e o histórico lado a lado e os três por dimensão em linhas. No lugar da foto, o logo inteiro (sem deformar)
 * sobre branco. Os nomes mais longos do catálogo têm até 61 caracteres.
 */

const HERO_GAP = 22;
const HERO_PADDING = 26;
const SINGLE_HERO_WIDTH = 560;
const ROW_LOGO = 100;
const ROW_GAP = 24;
const ROW_PCT_WIDTH = 100;
const ROW_TEXT_WIDTH = (CONTENT_WIDTH - ROW_LOGO - ROW_GAP * 2 - ROW_PCT_WIDTH) * SAFETY;

const MUTED = rgba(P, 0.75);

/** Embaixo do nome: o país do partido e, no histórico, o período. */
// O período não quebra no meio: o U+2060 segura o traço junto dos anos.
const caption = (match: PartyMatch) => [match.countryName, match.historical ? match.period.replace('–', '\u2060–\u2060') : ''].filter(Boolean).join(', ');

/** Os nomes de partido são compridos: o destaque vai até três linhas. */
const heroNameLines = (name: string, width: number) => Math.min(3, Math.ceil(textWidth(name, 600, 38, SHARE_FONT_DISPLAY) / (width * 0.92)));

/** A área branca com o logo no meio, "Atual" ou "Histórico" no canto de cima e a bandeira do país no de baixo. */
function logoArea(match: PartyMatch): HTMLElement {
  const frame = el('div', { position: 'relative', flex: '1 1 0', minHeight: '0', borderRadius: `${RADIUS} ${RADIUS} 0 0`, background: '#FFFFFF' });
  const logo = el('div', {
    position: 'absolute',
    top: '80px',
    bottom: '44px',
    left: '80px',
    right: '80px',
    display: 'grid',
    placeItems: 'center',
    fontFamily: SHARE_FONT_DISPLAY,
    fontWeight: '700',
    fontSize: '72px',
    color: '#9AA0A8'
  }, personalityInitials(match.name));
  logo.dataset.shareImage = 'logofit';
  logo.dataset.shareSrc = resolvePartyLogoSrc(match.logoPath);
  const badge = el('div', { position: 'absolute', right: '18px', bottom: '18px', width: '84px', height: '56px' });
  badge.dataset.shareImage = 'badge';
  badge.dataset.shareSrc = resolveCountryFlagSrc(match.countryFlagPath);
  frame.append(logo, badge, cornerChip(match.historical ? t.shareCountryHistorical : t.shareCountryCurrent));
  return frame;
}

/** O mais compatível de um tempo: o logo e, no bloco, a porcentagem, o nome e o país. */
function hero(match: PartyMatch, color: Palette, width: number, textHeight: number): HTMLElement {
  const inner = (width - HERO_PADDING * 2) * SAFETY;
  const nameLines = heroNameLines(match.name, inner);
  const captionLines = rowLines([caption(match)], 400, SHARE_FONT_BODY, 22, inner);
  const wrap = el('div', { flex: '0 0 auto', width: `${width}px`, display: 'flex', flexDirection: 'column', minHeight: '0' });
  const text = textArea(`28px ${HERO_PADDING}px`);
  // A mesma altura nos dois blocos (os logos ficam alinhados); o nome e o país seguem juntos, sem vão entre eles.
  text.style.height = `${textHeight}px`;
  text.style.boxSizing = 'border-box';
  text.append(
    percent(match.compatibility, 64, color.bg),
    textBlock(match.name, nameLines, { weight: 600, family: SHARE_FONT_DISPLAY, max: 38, min: 20, lineHeight: NAME_LINE_HEIGHT, width: inner, color: P, marginTop: 16 }),
    textBlock(caption(match), captionLines, { weight: 400, family: SHARE_FONT_BODY, max: 24, min: 18, lineHeight: 1.25, width: inner, color: MUTED, marginTop: 10 })
  );
  wrap.append(logoArea(match), text);
  return wrap;
}

function heroRow(matches: PartyMatch[], color: Palette): HTMLElement {
  const width = matches.length > 1 ? (CONTENT_WIDTH - HERO_GAP) / 2 : SINGLE_HERO_WIDTH;
  const inner = (width - HERO_PADDING * 2) * SAFETY;
  const nameLines = Math.max(...matches.map((match) => heroNameLines(match.name, inner)));
  const captionLines = rowLines(matches.map(caption), 400, SHARE_FONT_BODY, 22, inner);
  // Margens (28 + 28), porcentagem (64), nome, país e os espaços entre eles.
  const textHeight = 56 + 64 + 16 + Math.ceil(nameLines * 38 * NAME_LINE_HEIGHT) + 10 + captionLines * 30;
  const row = el('div', { display: 'flex', justifyContent: 'center', gap: `${HERO_GAP}px`, flex: '1 1 0', minHeight: '0' });
  row.append(...matches.map((match) => hero(match, color, width, textHeight)));
  return row;
}

/** "Politicamente / socialmente / economicamente", em linhas: logo, rótulo, nome, país e porcentagem. */
function dimensionRows(items: PartyDimensionMatch[], color: Palette): HTMLElement {
  const list = el('div', { display: 'flex', flexDirection: 'column', flex: '0 0 auto' });
  items.forEach(({ dimension, match }) => {
    const row = el('div', { display: 'flex', alignItems: 'center', gap: `${ROW_GAP}px`, height: '146px', borderBottom: LINE });
    const logo = el('div', { flex: '0 0 auto', width: `${ROW_LOGO}px`, height: `${ROW_LOGO}px`, borderRadius: '20px', background: '#FFFFFF' });
    logo.dataset.shareImage = 'logosmall';
    logo.dataset.shareSrc = resolvePartyLogoSrc(match.logoPath);
    const text = el('div', { flex: '1 1 0', minWidth: '0' });
    const lines = textWidth(match.name, 600, 26, SHARE_FONT_DISPLAY) > ROW_TEXT_WIDTH ? 2 : 1;
    text.append(
      oneLine(t.dimensionLabels[dimension], 400, SHARE_FONT_BODY, 24, ROW_TEXT_WIDTH, MUTED),
      textBlock(match.name, lines, { weight: 600, family: SHARE_FONT_DISPLAY, max: 32, min: 20, lineHeight: 1.2, width: ROW_TEXT_WIDTH, color: P, marginTop: 0 }),
      oneLine(caption(match), 400, SHARE_FONT_BODY, 24, ROW_TEXT_WIDTH, MUTED)
    );
    const pct = percent(match.compatibility, 40, color.bg);
    pct.style.width = `${ROW_PCT_WIDTH}px`;
    pct.style.textAlign = 'right';
    row.append(logo, text, pct);
    list.append(row);
  });
  return list;
}

/** O partido atual e o histórico mais compatíveis (o mesmo critério da seção na página). */
function pickFeatured(result: QuizResult): { current: PartyMatch | null; historical: PartyMatch | null } {
  const top = result.topPartyMatches ?? [];
  const current = result.topPartyMatch ?? top.find((match) => !match.historical) ?? top[0] ?? null;
  const historical = result.topHistoricalPartyMatch ?? top.find((match) => match.historical) ?? null;
  return { current, historical };
}

export function buildPartiesShareCard(result: QuizResult, religion: Religion | null): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const { stage, target } = darkShell(color);
  target.style.gap = '24px';
  // Sem o círculo do canto: ele é pintado na própria cor do fundo.
  target.dataset.shareCircle = target.dataset.shareBase;
  const { current, historical } = pickFeatured(result);
  const featured = [current, historical].filter((match): match is PartyMatch => match !== null);
  const distant = (result.bottomPartyMatches ?? []).map((match) => match.name);
  const dimensions = result.partyDimensionMatches ?? [];

  target.append(
    buildShareHeader(t.shareNearbyParties),
    buildShareIdentity(result, color.bg),
    heroRow(featured, color),
    ...(dimensions.length ? [dimensionRows(dimensions, color)] : []),
    ...(distant.length ? [distantText(t.partiesDistantTitle, distant)] : []),
    buildShareFooter(
      t.shareFooterCta,
      shortResultUrl(
        result.axes.map((axis) => Math.round(axis.leftPercent)),
        religion,
        LANG
      )
    )
  );
  return { stage, target };
}

/** Gera o PNG 1080x1920 do cartão de partidos (data URL), sem baixar nem compartilhar. */
export function createPartiesSharePng(result: QuizResult, religion: Religion | null): Promise<string> {
  return renderSectionPng(() => buildPartiesShareCard(result, religion));
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportPartiesShare(result: QuizResult, religion: Religion | null): Promise<void> {
  const dataUrl = await createPartiesSharePng(result, religion);
  const main = pickFeatured(result).current;
  await downloadAndShare(dataUrl, {
    filePrefix: t.sharePartiesFilePrefix,
    title: t.sharePartiesTitle,
    text: t.sharePartiesMessage(main?.name ?? '', Math.round(main?.compatibility ?? 0))
  });
}
