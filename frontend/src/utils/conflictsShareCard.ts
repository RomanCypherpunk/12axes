import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ConflictFlags, type ConflictFlagId } from '../components/results/conflictFlags';
import { conflictRows, type ConflictRow } from '../components/results/ConflictsSection';
import { CONFLICT_TEXTS } from '../data/conflictTexts';
import { LANG, t } from '../i18n';
import type { ConflictResult, QuizResult } from '../types/quiz';
import { textWidth } from './compareShareCard';
import { resolveIdeologyColor } from './ideologyColors';
import type { Religion } from './religion';
import { SHARE_COLORS, SHARE_FONT_BODY, SHARE_FONT_DISPLAY, buildShareFooter, buildShareHeader, buildShareIdentity } from './shareCard';
import { downloadAndShare, el, lightShell, renderSectionPng, rgba } from './sectionShareParts';
import { shortResultUrl } from './shortLinks';

/**
 * Cartão dos conflitos geopolíticos, 1080x1920, no desenho claro: cabeçalho, identidade e um mosaico 2x3 com o lado da pessoa em
 * cada conflito.
 */

const INK = SHARE_COLORS.tinta;
const MUTED = '#8A867A';

// A largura útil dentro de cada bloco: os textos usam o maior tamanho que couber nela, em qualquer idioma.
const TILE_WIDTH = 416;
const TITLE_SIZE = 36;
const SIDE_SIZE = 46;

/** Encolhe o texto quando ele passa da largura disponível. */
const fit = (text: string, weight: number, size: number, family: string) =>
  Math.floor(size * Math.min(1, (TILE_WIDTH * 0.97) / textWidth(text, weight, size, family)));

/** As bandeiras de um lado, no tamanho pedido. `images` troca o endereço de cada bandeira do catálogo pelo conteúdo dela. */
function flags(ids: ConflictFlagId[], images: Map<string, string>, size: number): HTMLElement {
  const wrap = el('div', { display: 'flex', flex: 'none' });
  wrap.innerHTML = renderToStaticMarkup(createElement(ConflictFlags, { flags: ids }));
  wrap.querySelectorAll('svg').forEach((svg, index) => {
    Object.assign(svg.style, { width: `${size}px`, height: `${size}px`, borderRadius: '50%', marginLeft: index ? `-${Math.round(size * 0.24)}px` : '0', background: '#fff', boxShadow: `0 0 0 ${Math.max(3, Math.round(size / 24))}px #fff` });
    const image = svg.querySelector('image');
    const data = image && images.get(image.getAttribute('href') ?? '');
    if (data) image.setAttribute('href', data);
  });
  return wrap;
}

/** Um bloco do mosaico: o lado da pessoa com bandeiras grandes; sem lado, os dois lados pequenos e em cinza. */
function buildTile(row: ConflictRow, images: Map<string, string>): HTMLElement {
  const won = row.leftWins ? row.left : row.rightWins ? row.right : null;
  const tile = el('div', {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    minWidth: '0',
    minHeight: '0',
    padding: '26px 18px',
    borderRadius: '36px',
    textAlign: 'center',
    whiteSpace: 'nowrap',
    background: won ? rgba(row.accent, 0.13) : '#FAF8F3',
    border: `3px solid ${won ? rgba(row.accent, 0.45) : '#E8E3D3'}`
  });
  const title = el('div', { fontFamily: SHARE_FONT_DISPLAY, fontWeight: '700', fontSize: `${fit(row.name, 700, TITLE_SIZE, SHARE_FONT_DISPLAY)}px` }, row.name);

  let art: HTMLElement;
  let label: string;
  if (won) {
    art = flags(won.flags, images, won.flags.length > 1 ? 132 : 164);
    label = row.value;
  } else {
    art = el('div', { display: 'flex', alignItems: 'center', gap: '28px', opacity: '0.75' });
    art.append(flags(row.left.flags, images, 76), flags(row.right.flags, images, 76));
    // Três bandeiras de cada lado não cabem lado a lado: os lados vão um embaixo do outro.
    if (row.left.flags.length > 1) Object.assign(art.style, { flexDirection: 'column', gap: '14px' });
    label = row.value;
  }
  const side = el('div', { fontWeight: '700', fontSize: `${fit(label, 700, SIDE_SIZE, SHARE_FONT_BODY)}px`, color: won ? row.accent : MUTED }, label);
  tile.append(title, art, side);
  return tile;
}

export function buildConflictsShareCard(result: QuizResult, rows: ConflictRow[], images: Map<string, string>, color: { base: string; bg: string }, religion: Religion | null): { stage: HTMLDivElement; target: HTMLDivElement } {
  const { stage, target } = lightShell(color);
  target.style.justifyContent = 'flex-start';
  target.style.gap = '16px';
  const header = buildShareHeader(undefined, { ink: INK, label: color.base, rule: rgba(INK, 0.2) });
  const identity = buildShareIdentity(result, color.base, color.base);
  const panel = el('div', { flex: '1 1 0', minHeight: '0', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gridAutoRows: 'minmax(0, 1fr)', gap: '20px' });
  panel.append(...rows.map((row) => buildTile(row, images)));
  const footer = buildShareFooter(
    t.shareFooterCta,
    shortResultUrl(result.axes.map((axis) => Math.round(axis.leftPercent)), religion, LANG),
    undefined,
    { ink: color.base, cta: color.base, footerRule: rgba(INK, 0.2), qr: color.base }
  );
  [header, identity, footer].forEach((node) => (node.style.flex = 'none'));
  target.append(header, identity, panel, footer);
  return { stage, target };
}

/** As bandeiras do catálogo são imagens: vão embutidas no SVG, senão não aparecem no PNG. */
async function loadFlagImages(rows: ConflictRow[]): Promise<Map<string, string>> {
  const markup = renderToStaticMarkup(createElement(ConflictFlags, { flags: rows.flatMap((row) => [...row.left.flags, ...row.right.flags]) }));
  const urls = [...new Set([...markup.matchAll(/<image href="([^"]+)"/g)].map((match) => match[1]))];
  const images = new Map<string, string>();
  await Promise.all(
    urls.map(async (url) => {
      try {
        const response = await fetch(url);
        if (!response.ok) return;
        const blob = await response.blob();
        const data = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(reader.error);
          reader.readAsDataURL(blob);
        });
        images.set(url, data);
      } catch {
        // Sem a imagem o cartão sai do mesmo jeito, só sem essa bandeira.
      }
    })
  );
  return images;
}

export async function createConflictsSharePng(result: QuizResult, religion: Religion | null, simulated: Record<string, number> = {}): Promise<string> {
  const rows = conflictRows(result.conflicts ?? [], simulated);
  if (!rows.length) throw new Error('Resultado sem conflitos');
  const images = await loadFlagImages(rows);
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  return renderSectionPng(() => buildConflictsShareCard(result, rows, images, color, religion));
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportConflictsShare(result: QuizResult, religion: Religion | null, simulated: Record<string, number> = {}): Promise<void> {
  const dataUrl = await createConflictsSharePng(result, religion, simulated);
  const { title } = CONFLICT_TEXTS[LANG];
  await downloadAndShare(dataUrl, { filePrefix: '12axes-conflitos', title: `${title} · 12axes.vercel.app`, text: title });
}
