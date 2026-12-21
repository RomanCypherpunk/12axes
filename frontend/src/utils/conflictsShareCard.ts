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
 * Cartão dos conflitos geopolíticos, 1080x1920, no desenho claro: cabeçalho, identidade e as seis linhas da seção uma embaixo da
 * outra, como na página no celular.
 */

const INK = SHARE_COLORS.tinta;
const TRACK = '#E3DED0';
const MUTED = '#8A867A';

// A largura útil dentro da caixa: os textos usam o maior tamanho que couber nela, em qualquer idioma.
const ROW_WIDTH = 868;
const FLAG = 68;
const FLAG_OVERLAP = 16;
const POLE_GAP = 14;
const POLE_FRAME = 36;
const HEAD_GAP = 20;

/** Encolhe os dois tamanhos na mesma proporção quando os textos juntos passam da largura disponível. */
const shrink = (measured: number, available: number) => Math.min(1, (available * 0.97) / measured);

/** As bandeiras de um lado, no tamanho do cartão. `images` troca o endereço de cada bandeira do catálogo pelo conteúdo dela. */
function flags(ids: ConflictFlagId[], images: Map<string, string>): HTMLElement {
  const wrap = el('div', { display: 'flex', flex: 'none' });
  wrap.innerHTML = renderToStaticMarkup(createElement(ConflictFlags, { flags: ids }));
  wrap.querySelectorAll('svg').forEach((svg, index) => {
    Object.assign(svg.style, { width: `${FLAG}px`, height: `${FLAG}px`, borderRadius: '50%', marginLeft: index ? `-${FLAG_OVERLAP}px` : '0', boxShadow: '0 0 0 3px #FAF8F3' });
    const image = svg.querySelector('image');
    const data = image && images.get(image.getAttribute('href') ?? '');
    if (data) image.setAttribute('href', data);
  });
  return wrap;
}

function pole(row: ConflictRow, side: 'left' | 'right', images: Map<string, string>, size: number): HTMLElement {
  const won = side === 'left' ? row.leftWins : row.rightWins;
  const info = side === 'left' ? row.left : row.right;
  const box = el('div', {
    display: 'flex',
    alignItems: 'center',
    gap: `${POLE_GAP}px`,
    flexDirection: side === 'left' ? 'row' : 'row-reverse',
    padding: '8px 16px',
    borderRadius: '18px',
    border: `2px solid ${won ? rgba(info.color, 0.45) : 'transparent'}`,
    background: won ? rgba(info.color, 0.13) : 'transparent'
  });
  box.append(flags(info.flags, images), el('div', { fontSize: `${size}px`, fontWeight: '600', whiteSpace: 'nowrap', color: won ? INK : MUTED }, side === 'left' ? row.leftName : row.rightName));
  return box;
}

function buildRow(row: ConflictRow, images: Map<string, string>): HTMLElement {
  const wrap = el('div', { display: 'flex', flexDirection: 'column', gap: '14px' });
  const head = el('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: `${HEAD_GAP}px`, whiteSpace: 'nowrap' });
  const headScale = shrink(textWidth(row.name, 700, 42, SHARE_FONT_DISPLAY) + textWidth(row.value, 600, 38, SHARE_FONT_BODY), ROW_WIDTH - HEAD_GAP);
  head.append(
    el('div', { fontFamily: SHARE_FONT_DISPLAY, fontWeight: '700', fontSize: `${Math.floor(42 * headScale)}px`, letterSpacing: '-0.5px' }, row.name),
    el('div', { fontWeight: '600', fontSize: `${Math.floor(38 * headScale)}px`, color: row.accent }, row.value)
  );
  const track = el('div', { position: 'relative', height: '16px', borderRadius: '8px', background: TRACK });
  track.append(
    el('div', { position: 'absolute', top: '0', height: '16px', left: `${Math.min(row.position, 50)}%`, width: `${Math.abs(row.position - 50)}%`, background: row.accent }),
    el('div', { position: 'absolute', left: '50%', top: '-6px', width: '3px', height: '28px', background: '#BDB8A9' }),
    // O marcador não sai da barra nos 0% e 100%.
    el('div', { position: 'absolute', top: '-9px', left: `calc(${row.position}% - ${(row.position / 100) * 34}px)`, width: '34px', height: '34px', borderRadius: '50%', background: '#FFFFFF', border: `7px solid ${row.accent}` })
  );
  const poles = el('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'center' });
  const fixed = [row.left, row.right].reduce((sum, side) => sum + FLAG + (side.flags.length - 1) * (FLAG - FLAG_OVERLAP) + POLE_GAP + POLE_FRAME, 0);
  const names = textWidth(row.leftName, 600, 36, SHARE_FONT_BODY) + textWidth(row.rightName, 600, 36, SHARE_FONT_BODY);
  const size = Math.floor(36 * shrink(names, ROW_WIDTH - fixed - HEAD_GAP));
  poles.append(pole(row, 'left', images, size), pole(row, 'right', images, size));
  wrap.append(head, track, poles);
  return wrap;
}

export function buildConflictsShareCard(result: QuizResult, rows: ConflictRow[], images: Map<string, string>, color: { base: string; bg: string }, religion: Religion | null): { stage: HTMLDivElement; target: HTMLDivElement } {
  const { stage, target } = lightShell(color);
  target.style.justifyContent = 'flex-start';
  target.style.gap = '16px';
  const header = buildShareHeader(undefined, { ink: INK, label: color.base, rule: rgba(INK, 0.2) });
  const identity = buildShareIdentity(result, color.base, color.base);
  const panel = el('div', { flex: '1 1 0', minHeight: '0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '34px 40px', borderRadius: '36px', background: '#FAF8F3', border: '2px solid #E8E3D3' });
  // Sem título: o cartão mostra só as linhas, que ficam maiores.
  panel.append(...rows.map((row) => buildRow(row, images)));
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

export async function createConflictsSharePng(result: QuizResult, religion: Religion | null): Promise<string> {
  const rows = conflictRows(result.conflicts ?? []);
  if (!rows.length) throw new Error('Resultado sem conflitos');
  const images = await loadFlagImages(rows);
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  return renderSectionPng(() => buildConflictsShareCard(result, rows, images, color, religion));
}

/** Gera o PNG, baixa e abre a folha de compartilhamento do aparelho (quando existe). */
export async function exportConflictsShare(result: QuizResult, religion: Religion | null): Promise<void> {
  const dataUrl = await createConflictsSharePng(result, religion);
  const { title } = CONFLICT_TEXTS[LANG];
  await downloadAndShare(dataUrl, { filePrefix: '12axes-conflitos', title: `${title} · 12axes.vercel.app`, text: title });
}
