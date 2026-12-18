import { LANG, t } from '../i18n';
import { IDEAL_COUNTRY_LABELS, localizeIdealCountry } from '../data/idealCountryTexts';
import type { IdealCountry } from '../data/idealCountries';
import type { AxisResult, QuizResult } from '../types/quiz';
import { TINT_BY_SPECTRUM, hueAndSaturation, tintMatrix, tintedDataUrl } from './colorTint';
import { findIdealCountry } from './idealCountry';
import { resolveIdeologyColor } from './ideologyColors';
import type { Religion } from './religion';
import {
  SHARE_COLORS,
  SHARE_FONT_DISPLAY,
  SHARE_HEIGHT,
  SHARE_WIDTH,
  buildShareFooter,
  buildShareHeader,
  buildShareIdentity,
  el,
  mixHex,
  renderSharePng
} from './shareCard';
import { downloadAndShare } from './sectionShareParts';
import { loadShareFonts } from './shareImage';
import { shortResultUrl } from './shortLinks';

/**
 * Cartão do país ideal, 1080x1920: cabeçalho, espectro e ideologia e, no resto, a arte do país na largura toda, entre o espectro e o
 * rodapé, misturada ao fundo por um degradê em cima e outro embaixo, com o nome no canto de baixo à esquerda.
 */

const artUrl = (country: IdealCountry) => `/ideal-countries/${country.id}.jpg`;

/**
 * A arte na largura toda do cartão, entre o espectro e o rodapé, com a cor do fundo (a do espectro) se misturando à foto num
 * degradê em cima e outro embaixo; o nome do país fica sobre o degradê de baixo, à esquerda.
 */
function buildArt(country: IdealCountry, src: string, base: string): HTMLElement {
  const box = el('div', { position: 'relative', flex: '1 1 0', minHeight: '0', margin: '0 -64px' });
  box.dataset.shareImage = 'artunder';
  box.dataset.shareSrc = src;
  const fade = (side: 'top' | 'bottom', height: number) =>
    el('div', {
      position: 'absolute',
      left: '0',
      right: '0',
      [side]: '0',
      height: `${height}px`,
      background: `linear-gradient(to ${side === 'top' ? 'bottom' : 'top'}, ${base} 0%, ${base}D9 28%, ${base}66 62%, ${base}00 100%)`
    });
  box.append(
    fade('top', 220),
    fade('bottom', 560),
    el('div', {
      position: 'absolute',
      left: '80px',
      right: '80px',
      bottom: '28px',
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '700',
      fontSize: '86px',
      lineHeight: '1.05',
      letterSpacing: '-2px',
      color: SHARE_COLORS.papel
    }, country.name)
  );
  return box;
}

export function buildIdealCountryShareCard(result: QuizResult, country: IdealCountry, src: string, base: string, religion: Religion | null): { stage: HTMLDivElement; target: HTMLDivElement } {
  const accent = mixHex(base, SHARE_COLORS.papel, 0.22);
  const stage = el('div', { position: 'fixed', top: '0', left: `-${SHARE_WIDTH + 200}px`, width: `${SHARE_WIDTH}px`, height: `${SHARE_HEIGHT}px`, pointerEvents: 'none', zIndex: '-1' }) as HTMLDivElement;
  const target = el('div', {
    width: `${SHARE_WIDTH}px`,
    height: `${SHARE_HEIGHT}px`,
    padding: '64px',
    display: 'flex',
    flexDirection: 'column',
    gap: '22px',
    overflow: 'hidden',
    color: SHARE_COLORS.papel
  }) as HTMLDivElement;

  const header = buildShareHeader(IDEAL_COUNTRY_LABELS[LANG].nav, { label: accent });
  (header.firstChild as HTMLElement).style.lineHeight = '1';
  const identity = buildShareIdentity(result, accent);
  identity.style.marginTop = '8px';

  const footer = buildShareFooter(t.shareFooterCta, shortResultUrl(result.axes.map((axis) => Math.round(axis.leftPercent)), religion, LANG), undefined, { cta: accent });
  footer.style.paddingTop = '24px';
  (footer.firstChild as HTMLElement).style.gap = '14px';

  target.append(header, identity, buildArt(country, src, base), footer);
  target.dataset.shareBase = base;
  target.dataset.shareCircle = base;
  stage.append(target);
  return { stage, target };
}

/** O país ideal do resultado, no idioma da página; null quando faltam eixos. */
function resolve(result: QuizResult): IdealCountry | null {
  const found = findIdealCountry(new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis])));
  return found ? localizeIdealCountry(found, LANG) : null;
}

export async function createIdealCountrySharePng(result: QuizResult, religion: Religion | null): Promise<string> {
  const country = resolve(result);
  if (!country) throw new Error('Resultado sem os 12 eixos');
  await loadShareFonts();
  const spectrum = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId).base;
  const base = TINT_BY_SPECTRUM ? spectrum : country.color;
  // A mesma troca de tom da página: o filtro do CSS não vale no canvas, então a arte é tingida antes.
  let src = artUrl(country);
  if (TINT_BY_SPECTRUM) {
    try {
      src = await tintedDataUrl(src, tintMatrix(country.hue, spectrum));
    } catch {
      src = artUrl(country);
    }
  }
  const { toPng } = await import('html-to-image');
  const { stage, target } = buildIdealCountryShareCard(result, country, src, hueAndSaturation(base).saturation < 0.05 ? '#2B2B2B' : base, religion);
  document.body.appendChild(stage);
  try {
    return await renderSharePng(target, toPng);
  } finally {
    stage.remove();
  }
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportIdealCountryShare(result: QuizResult, religion: Religion | null): Promise<void> {
  const country = resolve(result);
  const dataUrl = await createIdealCountrySharePng(result, religion);
  await downloadAndShare(dataUrl, {
    filePrefix: '12axes-pais-ideal',
    title: `${IDEAL_COUNTRY_LABELS[LANG].title} · 12axes.vercel.app`,
    text: country ? `${IDEAL_COUNTRY_LABELS[LANG].title}: ${country.name}` : IDEAL_COUNTRY_LABELS[LANG].title
  });
}
