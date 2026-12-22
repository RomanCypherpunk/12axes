import { LANG, t } from '../i18n';
import type { Axis, AxisResult, QuizResult } from '../types/quiz';
import { resolveIdeologyColor } from './ideologyColors';
import { personalityInitials, resolvePersonalityImageSrc } from './personalityImage';
import { computeCompass } from './politicalCompass';
import { downloadAndShare, renderSectionPng } from './sectionShareParts';
import {
  COLUMNS_HEIGHT,
  LIGHT_CARD,
  LISTS_WIDTH,
  SHARE_COLORS,
  SHARE_FONT_BODY,
  buildShareAxesColumn,
  buildShareCompass,
  buildShareCountryItems,
  buildShareFooter,
  buildShareHeader,
  buildShareListBox,
  buildSharePersonalityPortrait,
  buildShareTitle,
  el,
  mixHex,
  rgba
} from './shareCard';
import { exportQuizFor } from './shareImage';
import { PUBLIC_ORIGIN } from './shortLinks';

/**
 * Cartão de compartilhamento de uma personalidade do catálogo (página dela na wiki): o mesmo desenho do cartão do resultado, no
 * tema claro, com a própria pessoa no retrato.
 */
export interface PersonalityCardData {
  name: string;
  role: string;
  imagePath: string;
  /** Caminho da página dela no site: é para onde o QR code aponta. */
  path: string;
  /** "Personalidade": a etiqueta do canto. */
  label: string;
  /** "Ideologia aproximada": a linha em cima do nome da ideologia. */
  ideologyLabel: string;
  axesTitle: string;
  result: QuizResult;
  axes: Axis[];
}

export function buildPersonalityCard(data: PersonalityCardData): { stage: HTMLDivElement; target: HTMLDivElement } {
  const { result } = data;
  const spectrum = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  // No papel os destaques usam a cor forte do espectro (o pastel, do cartão escuro, sumiria).
  const color = { base: spectrum.base, bg: spectrum.base };
  const ink = SHARE_COLORS.tinta;

  const stage = el('div', { position: 'fixed', top: '0', left: '-1280px', width: '1080px', height: '1920px', pointerEvents: 'none', zIndex: '-1' }) as HTMLDivElement;
  const target = el('div', {
    position: 'relative',
    width: '1080px',
    height: '1920px',
    padding: '64px',
    boxSizing: 'border-box',
    background: 'transparent',
    fontFamily: SHARE_FONT_BODY,
    color: ink,
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    overflow: 'hidden'
  }) as HTMLDivElement;
  target.dataset.shareBase = SHARE_COLORS.papel;
  target.dataset.shareCircle = mixHex(spectrum.bg, SHARE_COLORS.papel, 0.45);

  const header = buildShareHeader(data.label, { ink, label: color.bg, rule: rgba(ink, 0.2) });
  (header.firstChild as HTMLElement).style.lineHeight = '1';

  const identity = buildShareTitle(data.ideologyLabel, result.topMatch.name, color.bg, ink);
  identity.style.marginTop = '12px';
  const eyebrow = identity.firstChild as HTMLElement;
  eyebrow.style.fontSize = '30px';
  eyebrow.style.letterSpacing = '0.16em';

  const top = el('div', { display: 'flex', gap: '24px', flex: `0 0 ${COLUMNS_HEIGHT}px`, height: `${COLUMNS_HEIGHT}px` });
  top.append(
    buildSharePersonalityPortrait({ name: data.name, role: data.role, imagePath: data.imagePath }, color, LIGHT_CARD),
    buildShareAxesColumn(result, exportQuizFor(null, data.axes, 'short'), color, null, LIGHT_CARD, data.axesTitle)
  );

  const bottom = el('div', { display: 'flex', gap: '20px', flex: '1 1 0', minHeight: '0' });
  const position = computeCompass(new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis])));
  const lists = el('div', { flex: position ? `0 0 ${LISTS_WIDTH}px` : '1 1 0', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '20px' });
  lists.append(
    buildShareListBox(
      t.resultsNavPersonalities,
      result.personalityMatches.slice(0, 3).map((person) => ({
        label: person.name,
        pct: person.compatibility,
        avatar: resolvePersonalityImageSrc(person.imagePath),
        initials: personalityInitials(person.name)
      })),
      color,
      'avatar',
      LIGHT_CARD
    ),
    buildShareListBox(
      t.resultsNavCountries,
      buildShareCountryItems(result),
      color,
      'flag',
      LIGHT_CARD
    )
  );
  bottom.append(lists);
  if (position) bottom.append(buildShareCompass(position, color, undefined, LIGHT_CARD));

  const footer = buildShareFooter(t.shareFooterCta, `${PUBLIC_ORIGIN}${data.path}`, undefined, {
    ink,
    cta: color.bg,
    footerRule: rgba(ink, 0.15),
    qr: ink
  });
  footer.style.paddingTop = '24px';
  (footer.firstChild as HTMLElement).style.gap = '14px';

  target.append(header, identity, top, bottom, footer);
  stage.append(target);
  return { stage, target };
}

export const createPersonalityCardPng = (data: PersonalityCardData): Promise<string> => renderSectionPng(() => buildPersonalityCard(data));

export async function sharePersonalityCard(dataUrl: string, data: PersonalityCardData): Promise<void> {
  await downloadAndShare(dataUrl, { filePrefix: `12axes-${data.path.split('/').pop()}`, title: data.name, text: `${data.name} · 12axes.vercel.app` });
}
