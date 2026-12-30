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
  // Blocos um tom abaixo do papel, sem borda: o mesmo peso dos blocos escuros do cartão do resultado.
  const theme = { ...LIGHT_CARD, box: '#EAE5D6', neutral: '#B4B1A5' };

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
  // Sem o círculo do canto: ele é pintado na própria cor do fundo.
  target.dataset.shareCircle = SHARE_COLORS.papel;

  const header = buildShareHeader(data.label, { ink, label: color.bg, rule: rgba(ink, 0.2) });

  const identity = buildShareTitle(data.ideologyLabel, result.topMatch.name, color.bg, ink);

  const top = el('div', { display: 'flex', gap: '20px', flex: `0 0 ${COLUMNS_HEIGHT}px`, height: `${COLUMNS_HEIGHT}px` });
  top.append(
    buildSharePersonalityPortrait({ name: data.name, role: data.role, imagePath: data.imagePath }, color, theme, true),
    buildShareAxesColumn(result, exportQuizFor(null, data.axes, 'short'), color, null, theme, data.axesTitle, true)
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
      theme,
      true
    ),
    buildShareListBox(
      t.resultsNavCountries,
      buildShareCountryItems(result),
      color,
      'flag',
      theme,
      true
    )
  );
  bottom.append(lists);
  if (position) bottom.append(buildShareCompass(position, color, 366, theme, true));

  const footer = buildShareFooter(t.shareFooterCta, `${PUBLIC_ORIGIN}${data.path}`, 132, {
    ink,
    cta: color.bg,
    footerRule: rgba(ink, 0.15),
    qr: ink
  });

  target.append(header, identity, top, bottom, footer);
  stage.append(target);
  return { stage, target };
}

export const createPersonalityCardPng = (data: PersonalityCardData): Promise<string> => renderSectionPng(() => buildPersonalityCard(data));

export async function sharePersonalityCard(dataUrl: string, data: PersonalityCardData): Promise<void> {
  await downloadAndShare(dataUrl, { filePrefix: `12axes-${data.path.split('/').pop()}`, title: data.name, text: `${data.name} · 12axes.vercel.app` });
}
