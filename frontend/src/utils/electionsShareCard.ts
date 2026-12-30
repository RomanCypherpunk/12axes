import { ARCHETYPE_LABELS, type Archetype } from '../data/archetypes';
import { LANG, t } from '../i18n';
import type { AxisResult, ElectionCandidateMatch, ElectionResult, PartyMatch, QuizResult } from '../types/quiz';
import { findArchetypes } from './archetype';
import { resolveCountryFlagSrc } from './countryFlags';
import { resolveIdeologyColor } from './ideologyColors';
import { resolvePartyLogoSrc } from './partyLogos';
import { personalityInitials, resolvePersonalityImageSrc } from './personalityImage';
import { RADIUS, oneLine, percent, rowLines, textArea, textBlock } from './personalitiesShareCard';
import { compassFromVector, computeCompass, type CompassPosition } from './politicalCompass';
import type { Religion } from './religion';
import { DARK_CARD, buildShareCompass, buildShareFooter, buildShareHeader, buildShareIdentity } from './shareCard';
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
 * Cartão de compartilhamento da seção "Eleições" — stories 1080x1920 (peças em sectionShareParts).
 * Em cima, o candidato mais próximo ao lado do partido dele (com a bandeira do país num selo); embaixo, o arquétipo da pessoa e a bússola política
 * com os dois marcados; no fim, o aviso de que é afinidade, não voto.
 */

// A fileira de cima ocupa a altura que sobra (as imagens crescem ou encolhem); a de baixo é fixa.
const GAP = 22;
const COLUMN_WIDTH = (CONTENT_WIDTH - GAP) / 2;
const BOTTOM_HEIGHT = 570;
const ARCHETYPE_WIDTH = 440;
const COMPASS_SIDE = 366;
const SINGLE_HERO_WIDTH = 600;
const NAME_LINE_HEIGHT = 1.12;

/** Uma caixa com imagem em cima (ocupa o que sobra) e o texto embaixo. */
function tile(width: number, visual: HTMLElement, text: HTMLElement, style: Partial<CSSStyleDeclaration> = {}): HTMLElement {
  const wrap = el('div', { flex: '0 0 auto', width: `${width}px`, minHeight: '0', display: 'flex', flexDirection: 'column', ...style });
  wrap.append(visual, text);
  return wrap;
}

/** A área da imagem que o canvas desenha por baixo do DOM, cobrindo a caixa. */
function picture(src: string): HTMLElement {
  const frame = el('div', { flex: '1 1 0', minHeight: '0', borderRadius: `${RADIUS} ${RADIUS} 0 0` });
  frame.dataset.shareImage = 'phototop';
  frame.dataset.shareSrc = src;
  return frame;
}

const NAME_MAX = 44;

/** O bloco de texto sob a imagem: o que houver, com o nome. */
function labelled(name: string, width: number, height?: number, before: HTMLElement[] = []): HTMLElement {
  const inner = (width - 56) * SAFETY;
  const text = textArea('24px 28px');
  if (height) {
    text.style.height = `${height}px`;
    text.style.boxSizing = 'border-box';
    text.style.justifyContent = 'center';
  }
  text.append(
    ...before,
    textBlock(name, rowLines([name], 600, SHARE_FONT_DISPLAY, NAME_MAX, inner), { weight: 600, family: SHARE_FONT_DISPLAY, max: NAME_MAX, min: 20, lineHeight: NAME_LINE_HEIGHT, width: inner, color: P, marginTop: before.length ? 14 : 0 })
  );
  return text;
}

/** O que o bloco é ("Partido", "Seu arquétipo"), em cima do nome. */
const kicker = (text: string, width: number) => oneLine(text, 500, SHARE_FONT_BODY, 24, (width - 56) * SAFETY, rgba(P, 0.75));

/** A altura dos textos da fileira de cima: a mesma no candidato e no partido, para as imagens ficarem alinhadas. */
function topTextHeight(match: ElectionCandidateMatch, width: number): number {
  const inner = (width - 56) * SAFETY;
  const names = [match.candidate.name, match.party?.name ?? ''];
  // Margens, porcentagem, nome e o papel embaixo dele (31 + 6).
  return 48 + 64 + 14 + 37 + Math.ceil(rowLines(names, 600, SHARE_FONT_DISPLAY, NAME_MAX, inner) * NAME_MAX * NAME_LINE_HEIGHT);
}

function hero(match: ElectionCandidateMatch, color: Palette, width: number): HTMLElement {
  const { candidate } = match;
  const text = labelled(candidate.name, width, topTextHeight(match, width), [percent(candidate.compatibility, 64, color.bg)]);
  // O papel dele numa linha só, como no cartão principal.
  const role = oneLine(candidate.role ?? '', 400, SHARE_FONT_BODY, 24, (width - 56) * SAFETY, rgba(P, 0.75));
  role.style.marginTop = '6px';
  text.append(role);
  return tile(width, picture(resolvePersonalityImageSrc(candidate.imagePath)), text);
}

/** O logo inteiro sobre branco, com a bandeira do país no canto. */
function partyTile(party: PartyMatch, textHeight: number): HTMLElement {
  const area = el('div', { position: 'relative', flex: '1 1 0', minHeight: '0', borderRadius: `${RADIUS} ${RADIUS} 0 0`, background: '#FFFFFF' });
  const logo = el('div', {
    position: 'absolute',
    top: '96px',
    bottom: '96px',
    left: '60px',
    right: '60px',
    display: 'grid',
    placeItems: 'center',
    fontFamily: SHARE_FONT_DISPLAY,
    fontWeight: '700',
    fontSize: '60px',
    color: '#9AA0A8'
  }, personalityInitials(party.name));
  logo.dataset.shareImage = 'logofit';
  logo.dataset.shareSrc = resolvePartyLogoSrc(party.logoPath);
  const badge = el('div', { position: 'absolute', right: '18px', bottom: '18px', width: '84px', height: '56px' });
  badge.dataset.shareImage = 'badge';
  badge.dataset.shareSrc = resolveCountryFlagSrc(party.countryFlagPath);
  area.append(logo, badge);
  return tile(COLUMN_WIDTH, area, labelled(party.name, COLUMN_WIDTH, textHeight, [kicker(t.shareElectionsParty, COLUMN_WIDTH)]));
}

function topRow(match: ElectionCandidateMatch, color: Palette): HTMLElement {
  const row = el('div', { flex: '1 1 0', minHeight: '0', display: 'flex', justifyContent: 'center', gap: `${GAP}px` });
  const { party } = match;
  if (!party) {
    row.append(hero(match, color, SINGLE_HERO_WIDTH));
    return row;
  }
  row.append(hero(match, color, COLUMN_WIDTH), partyTile(party, topTextHeight(match, COLUMN_WIDTH)));
  return row;
}

function archetypeTile(archetype: Archetype): HTMLElement {
  const text = labelled(archetype[LANG].name, ARCHETYPE_WIDTH, undefined, [kicker(ARCHETYPE_LABELS[LANG].title, ARCHETYPE_WIDTH)]);
  // Na cor do arquétipo, como no cartão dele, e não na do espectro.
  text.style.background = archetype.color;
  return tile(ARCHETYPE_WIDTH, picture(`/archetypes/${archetype.id}.jpg`), text);
}

/** Onde um ponto da bússola cai na grade, em %, com a mesma margem do marcador do cartão do resultado. */
const spot = (position: CompassPosition) => ({
  x: Math.max(8, Math.min(92, position.right)),
  y: Math.max(8, Math.min(92, 100 - position.authoritarian))
});

/** A bússola com "Você" no lugar do X e o retrato do candidato. */
function compass(you: CompassPosition, match: ElectionCandidateMatch, color: Palette): HTMLElement {
  const wrap = buildShareCompass(you, color, COMPASS_SIDE, DARK_CARD, true);
  wrap.style.flex = '1 1 0';
  const grid = wrap.querySelector('svg')!.parentElement!;
  grid.lastElementChild!.remove();

  const mine = spot(you);
  const vector = match.candidate.vector;
  const theirs = vector ? compassFromVector(vector) : null;
  if (theirs) {
    const other = spot(theirs);
    // Quase no mesmo lugar: o retrato sobe (ou desce, junto da borda de cima) para não cobrir o "Você".
    if (Math.abs(other.x - mine.x) < 22 && Math.abs(other.y - mine.y) < 16) other.y = mine.y > 30 ? mine.y - 17 : mine.y + 17;
    const face = el('div', {
      position: 'absolute',
      left: `${other.x}%`,
      top: `${other.y}%`,
      width: '56px',
      height: '56px',
      transform: 'translate(-50%, -50%)',
      borderRadius: '50%',
      border: `3px solid ${P}`,
      boxShadow: '0 6px 14px rgba(0, 0, 0, 0.5)'
    });
    const image = el('div', { width: '100%', height: '100%', borderRadius: '50%' });
    image.dataset.shareImage = 'avatar';
    image.dataset.shareSrc = resolvePersonalityImageSrc(match.candidate.imagePath);
    face.append(image);
    grid.append(face);
  }
  grid.append(el('div', {
    position: 'absolute',
    left: `${mine.x}%`,
    top: `${mine.y}%`,
    transform: 'translate(-50%, -50%)',
    padding: '10px 18px',
    borderRadius: '999px',
    background: color.base,
    border: `3px solid ${P}`,
    boxShadow: '0 6px 14px rgba(0, 0, 0, 0.5)',
    fontFamily: SHARE_FONT_BODY,
    fontWeight: '600',
    fontSize: '24px',
    lineHeight: '1.2',
    whiteSpace: 'nowrap',
    color: P
  }, t.peopleYou));
  return wrap;
}

function bottomRow(result: QuizResult, match: ElectionCandidateMatch, color: Palette): HTMLElement {
  const axes = new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis]));
  const archetype = findArchetypes(axes)?.[0];
  const you = computeCompass(axes);
  const row = el('div', { flex: `0 0 ${BOTTOM_HEIGHT}px`, height: `${BOTTOM_HEIGHT}px`, display: 'flex', justifyContent: 'center', gap: `${GAP}px` });
  if (archetype) row.append(archetypeTile(archetype));
  if (you) row.append(compass(you, match, color));
  return row;
}

function notice(): HTMLElement {
  return el('div', {
    padding: '0 8px',
    fontFamily: SHARE_FONT_BODY,
    fontWeight: '500',
    fontSize: '24px',
    lineHeight: '1.35',
    color: rgba(P, 0.7)
  }, t.electionsNotice);
}

export function buildElectionsShareCard(
  result: QuizResult,
  election: ElectionResult,
  religion: Religion | null
): { stage: HTMLDivElement; target: HTMLDivElement } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const { stage, target } = darkShell(color);
  target.style.gap = `${GAP}px`;
  // Sem o círculo do canto: ele é pintado na própria cor do fundo.
  target.dataset.shareCircle = target.dataset.shareBase;
  const top = election.candidates[0];

  target.append(
    buildShareHeader(t.shareElectionsHeader),
    buildShareIdentity(result, color.bg),
    topRow(top, color),
    bottomRow(result, top, color),
    notice(),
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

/** Gera o PNG 1080x1920 do cartão de eleições (data URL), sem baixar nem compartilhar. */
export function createElectionsSharePng(result: QuizResult, election: ElectionResult, religion: Religion | null): Promise<string> {
  return renderSectionPng(() => buildElectionsShareCard(result, election, religion));
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportElectionsShare(result: QuizResult, election: ElectionResult | undefined, religion: Religion | null): Promise<void> {
  if (!election || election.candidates.length === 0) return;
  const dataUrl = await createElectionsSharePng(result, election, religion);
  const top = election.candidates[0];
  await downloadAndShare(dataUrl, {
    filePrefix: t.shareElectionsFilePrefix,
    title: t.shareElectionsTitle,
    text: t.shareElectionsMessage(top.candidate.name, top.party?.name ?? '', Math.round(top.candidate.compatibility))
  });
}
