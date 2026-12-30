import { LANG, t } from '../i18n';
import { IDEAL_COUNTRY_LABELS, localizeIdealCountry } from '../data/idealCountryTexts';
import type { IdealCountry } from '../data/idealCountries';
import type { AxisResult, QuizResult } from '../types/quiz';
import { TINT_BY_SPECTRUM, tintMatrix, tintedDataUrl } from './colorTint';
import { findIdealCountry } from './idealCountry';
import { resolveIdeologyColor } from './ideologyColors';
import type { Religion } from './religion';
import { SHARE_COLORS, SHARE_FONT_DISPLAY, buildShareFooter, buildShareHeader, buildShareIdentity } from './shareCard';
import { downloadAndShare, el, lightShell, renderSectionPng, rgba } from './sectionShareParts';
import { shortResultUrl } from './shortLinks';

/**
 * Cartão do país ideal, 1080x1920, no desenho claro do cartão do mapa: fundo de papel, espectro e ideologia, e no meio a "ficha" do
 * país (a mesma da página no celular): a arte com cantos redondos, o degradê da cor do espectro por baixo e o nome sobre ele.
 */

const INK = SHARE_COLORS.tinta;

export const artUrl = (country: IdealCountry) => `/ideal-countries/${country.id}.jpg`;

/** A ficha: arte (desenhada embaixo do DOM) com o degradê e o nome por cima, no canto de baixo à esquerda. */
export function buildCard(country: IdealCountry, src: string, base: string, nameSize = 84): HTMLElement {
  const card = el('div', { position: 'relative', flex: '1 1 0', minHeight: '0', borderRadius: '36px', overflow: 'hidden' });
  card.dataset.shareImage = 'artunder';
  card.dataset.shareSrc = src;
  card.append(
    el('div', {
      position: 'absolute',
      left: '0',
      right: '0',
      bottom: '0',
      height: '56%',
      background: `linear-gradient(to top, ${base}F2 0%, ${base}D0 34%, ${base}66 70%, ${base}00 100%)`
    }),
    el('div', {
      position: 'absolute',
      left: '44px',
      right: '44px',
      bottom: '40px',
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '700',
      fontSize: `${nameSize}px`,
      lineHeight: '1.05',
      letterSpacing: '-2px',
      color: '#FFFFFF'
    }, country.name)
  );
  return card;
}

export function buildIdealCountryShareCard(result: QuizResult, country: IdealCountry, src: string, color: { base: string; bg: string }, religion: Religion | null): { stage: HTMLDivElement; target: HTMLDivElement } {
  const { stage, target } = lightShell(color);
  // Como os outros cartões claros: cabeçalho e identidade juntos no topo, a ficha ocupa o que sobra até o rodapé.
  target.style.justifyContent = 'flex-start';
  target.style.gap = '16px';
  // Sem o círculo do canto: ele é pintado na própria cor do fundo.
  target.dataset.shareCircle = target.dataset.shareBase;
  const header = buildShareHeader(IDEAL_COUNTRY_LABELS[LANG].nav, { ink: INK, label: color.base, rule: rgba(INK, 0.2) });
  const identity = buildShareIdentity(result, color.base, color.base);
  const footer = buildShareFooter(
    t.shareFooterCta,
    shortResultUrl(result.axes.map((axis) => Math.round(axis.leftPercent)), religion, LANG),
    undefined,
    { ink: color.base, cta: color.base, footerRule: rgba(INK, 0.2), qr: color.base }
  );
  [header, identity, footer].forEach((node) => (node.style.flex = 'none'));
  target.append(header, identity, buildCard(country, src, color.base), footer);
  return { stage, target };
}

/** O país ideal do resultado, no idioma da página; null quando faltam eixos. */
export function resolve(result: QuizResult): IdealCountry | null {
  const found = findIdealCountry(new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis])));
  return found ? localizeIdealCountry(found, LANG) : null;
}

export async function createIdealCountrySharePng(result: QuizResult, religion: Religion | null): Promise<string> {
  const country = resolve(result);
  if (!country) throw new Error('Resultado sem os 12 eixos');
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  // A mesma troca de tom da página: o filtro do CSS não vale no canvas, então a arte é tingida antes.
  let src = artUrl(country);
  if (TINT_BY_SPECTRUM) {
    try {
      src = await tintedDataUrl(src, tintMatrix(country.hue, color.base));
    } catch {
      src = artUrl(country);
    }
  }
  return renderSectionPng(() => buildIdealCountryShareCard(result, country, src, color, religion));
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
