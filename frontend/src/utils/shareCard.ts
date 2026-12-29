import { shareAxisLeaning } from './shareAxis';
import { LANG, t } from '../i18n';
import type { AxisResult, PersonalityMatch, QuizPayload, QuizResult } from '../types/quiz';
import { resolveCountryFlagSrc } from './countryFlags';
import { personalityInitials, resolvePersonalityImageSrc } from './personalityImage';
import { resolveIdeologyColor } from './ideologyColors';
import { FILLED_POLE_ICONS } from '../data/filledPoleIcons';
import { religiousPoleIcon } from '../data/religionIcons';
import { qrModules } from './qrMatrix';
import type { Religion } from './religion';
import { shortResultUrl } from './shortLinks';
import { COMPASS_CELLS, compassBlendCells, compassGridPath } from './compassQuadrants';
import { computeCompass, type CompassPosition } from './politicalCompass';

/**
 * Cartão de compartilhamento social — formato stories 1080x1920.
 *
 * O fundo é a cor base da categoria de espectro do top match; os destaques
 * usam o pastel da mesma categoria. Ver
 * docs/nova-identidade/12axes-identidade-visual.md §11.
 */
export const SHARE_WIDTH = 1080;
export const SHARE_HEIGHT = 1920;

export const SHARE_FONT_DISPLAY = '"Sora", "Manrope", sans-serif';
export const SHARE_FONT_BODY = '"Poppins", "Montserrat", sans-serif';
const SVG_NS = 'http://www.w3.org/2000/svg';

export const SHARE_COLORS = {
  papel: '#F4F1E8',
  tinta: '#101010'
};

type Style = Partial<CSSStyleDeclaration>;

/**
 * Cores do cabeçalho, da identidade e do rodapé. O padrão é o do cartão escuro (texto em papel sobre a cor da ideologia); os cartões
 * claros (papel com texto escuro) passam as suas. Tudo opcional: o que faltar usa o padrão.
 */
export interface ShareTheme {
  /** O texto principal (a marca, o título e o site). */
  ink?: string;
  /** A etiqueta do canto do cabeçalho. */
  label?: string;
  /** A linha do cabeçalho. */
  rule?: string;
  /** A frase do rodapé. */
  cta?: string;
  /** A linha em cima do rodapé. */
  footerRule?: string;
  /** Os módulos do QR code. */
  qr?: string;
}
/** As cores das caixas do cartão: o escuro (o padrão, sobre a cor do espectro) ou o claro (sobre papel). */
export interface CardTheme {
  ink: string;
  box: string;
  border: string;
  track: string;
  /** Cor do eixo equilibrado; sem ela, o pastel do espectro. */
  neutral?: string;
}

export const DARK_CARD: CardTheme = {
  ink: SHARE_COLORS.papel,
  box: 'rgba(0, 0, 0, 0.22)',
  border: 'rgba(244, 241, 232, 0.14)',
  track: 'rgba(244, 241, 232, 0.16)'
};

export const LIGHT_CARD: CardTheme = {
  ink: SHARE_COLORS.tinta,
  box: '#FAF8F3',
  border: '#E8E3D3',
  track: 'rgba(16, 16, 16, 0.1)',
  neutral: '#CFCCC2'
};

export type PoleSide = 'left' | 'right';

export function el(tag: string, style: Style, text?: string): HTMLElement {
  const node = document.createElement(tag);
  node.style.boxSizing = 'border-box';
  Object.assign(node.style, style);
  if (text != null) {
    node.textContent = text;
  }
  return node;
}

export function clamp(value: number): number {
  return Math.max(0, Math.min(100, value));
}

function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace('#', '');
  if (h.length === 3) {
    h = h.split('').map((c) => c + c).join('');
  }
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

/** Mistura `a` e `b` com `ratioA` peso de `a` (equivalente a color-mix). */
export function mixHex(a: string, b: string, ratioA: number): string {
  const [ar, ag, ab] = hexToRgb(a);
  const [br, bg, bb] = hexToRgb(b);
  const r = Math.round(ar * ratioA + br * (1 - ratioA));
  const g = Math.round(ag * ratioA + bg * (1 - ratioA));
  const bl = Math.round(ab * ratioA + bb * (1 - ratioA));
  return `rgb(${r}, ${g}, ${bl})`;
}

export function rgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function readableInk(hex: string): string {
  const [r, g, b] = hexToRgb(hex);
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance > 0.48 ? SHARE_COLORS.tinta : SHARE_COLORS.papel;
}

function svgEl(tag: string, attrs: Record<string, string | number>): SVGElement {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key, String(value));
  }
  return node;
}

const sharePoleIconPaths: Record<string, Record<PoleSide, string[]>> = {
  estrutura: {
    left: ['M4 10h16', 'M6 10v8', 'M10 10v8', 'M14 10v8', 'M18 10v8', 'M3 18h18', 'm12 4 8 4H4l8-4Z'],
    right: ['M6 8h12v12H6z', 'M9 8V5h6v3', 'M9 12h6', 'M9 16h6']
  },
  representacao: {
    left: ['M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M3 20a5 5 0 0 1 10 0', 'M11 20a5 5 0 0 1 10 0'],
    right: ['m4 9 4 3 4-7 4 7 4-3-2 10H6L4 9Z', 'M8 19h8']
  },
  poder: {
    left: ['M12 3 5 6v5c0 4.2 2.7 7.9 7 10 4.3-2.1 7-5.8 7-10V6l-7-3Z', 'm9 12 2 2 4-5'],
    right: ['M12 3v18', 'M6 9h12', 'M8 21h8', 'M5 13c1.5 2 4.5 2 6 0', 'M13 13c1.5 2 4.5 2 6 0']
  },
  imigracao: {
    left: ['M7 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M2 19a5 5 0 0 1 10 0', 'M15 5h5', 'M15 10h5', 'M15 15h5'],
    right: ['M8 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M3 20a5 5 0 0 1 10 0', 'M14 8h6', 'm17 5 3 3-3 3', 'M15 16h6', 'm18 13 3 3-3 3']
  },
  diplomacia: {
    left: ['M5 20V4', 'M5 5h11l-2 4 2 4H5'],
    right: ['M6 19c6-2 10-6 12-13', 'M7 8c3 1 5 3 6 6', 'M5 13c4 0 7 1 10 4', 'M18 6c-3-1-6-1-9 1']
  },
  intervencao: {
    left: ['M7 12h10', 'm10 8-4 4 4 4', 'M18 5v14'],
    right: ['M6 20V4', 'M6 5h11l-2 4 2 4H6', 'M4 20h8']
  },
  economia: {
    left: ['M5 11h14', 'M7 11v8', 'M17 11v8', 'M12 5v14', 'M4 19h16'],
    right: ['M12 3v18', 'M17 7.5C16 5.8 14.3 5 12 5 9.2 5 7.5 6.3 7.5 8.5S9 12 12 12s4.5 1.2 4.5 3.5S14.8 19 12 19c-2.3 0-4-.8-5-2.5']
  },
  controle: {
    left: ['M4 7h16', 'M4 12h16', 'M4 17h16', 'M9 5v4', 'M15 10v4', 'M11 15v4'],
    right: ['M12 3v18', 'M17 7.5C16 5.8 14.3 5 12 5 9.2 5 7.5 6.3 7.5 8.5S9 12 12 12s4.5 1.2 4.5 3.5S14.8 19 12 19c-2.3 0-4-.8-5-2.5']
  },
  comercio: {
    left: ['M12 3 5 6v5c0 4.2 2.7 7.9 7 10 4.3-2.1 7-5.8 7-10V6l-7-3Z', 'm9 12 2 2 4-5'],
    right: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'M3 12h18', 'M12 3c2.4 2.5 3.6 5.5 3.6 9S14.4 18.5 12 21', 'M12 3c-2.4 2.5-3.6 5.5-3.6 9s1.2 6.5 3.6 9']
  },
  religiao: {
    left: ['M12 4v16', 'M4 12h16', 'M6 18 18 6'],
    right: ['M12 3v18', 'M7 8h10', 'M6 20h12']
  },
  moral: {
    left: ['M20 8c0 6-8 11-8 11S4 14 4 8a4 4 0 0 1 7-2.7A4 4 0 0 1 20 8Z'],
    right: ['M7 4h10', 'M8 20h8', 'M9 4c0 5 6 5 6 10 0 2-1.3 4-3 6-1.7-2-3-4-3-6 0-5 6-5 6-10']
  },
  tecnologia: {
    left: ['M8 8h8v8H8z', 'M4 10h4', 'M4 14h4', 'M16 10h4', 'M16 14h4', 'M10 4v4', 'M14 4v4', 'M10 16v4', 'M14 16v4'],
    right: ['M5 19c8 0 13-5 14-14-7 1-13 5-14 14Z', 'M5 19c4-5 8-8 14-14']
  }
};

// Escala tipográfica do cartão principal: um tamanho de título de caixa, um de texto (nomes, eixos e porcentagens) e um menor.
const TITLE_SIZE = 24;
const TEXT_SIZE = 23;
const SMALL_SIZE = 18;
// A caixa dos 12 eixos é a maior do cartão: texto e porcentagem um pouco maiores e mais pesados.
const AXIS_SIZE = 27;

export function buildShareCard(
  result: QuizResult,
  quiz: QuizPayload,
  religion: Religion | null = null
): { stage: HTMLDivElement; target: HTMLDivElement; backgroundColor: string } {
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const stage = el('div', {
    position: 'fixed',
    top: '0',
    left: `-${SHARE_WIDTH + 200}px`,
    width: `${SHARE_WIDTH}px`,
    height: `${SHARE_HEIGHT}px`,
    pointerEvents: 'none',
    zIndex: '-1'
  }) as HTMLDivElement;

  const target = el('div', {
    position: 'relative',
    width: `${SHARE_WIDTH}px`,
    height: `${SHARE_HEIGHT}px`,
    padding: '64px',
    boxSizing: 'border-box',
    // Fundo transparente: o fundo e as fotos são desenhados direto no canvas
    // (ver renderSharePng), o html-to-image só renderiza texto e caixas.
    background: 'transparent',
    fontFamily: SHARE_FONT_BODY,
    color: SHARE_COLORS.papel,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden'
  }) as HTMLDivElement;

  const content = el('div', {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    flex: '1 1 auto',
    minHeight: '0',
    gap: '20px'
  });

  const header = buildShareHeader(t.shareResultLabel, { label: color.bg });
  // Sem a folga da entrelinha, o topo da marca fica na mesma margem das laterais.
  (header.firstChild as HTMLElement).style.lineHeight = '1';

  const identity = buildShareIdentity(result, color.bg);
  identity.style.marginTop = '12px';
  const category = identity.firstChild as HTMLElement;
  category.style.fontSize = '30px';
  category.style.letterSpacing = '0.16em';

  const footer = buildShareFooter(
    t.shareFooterCta,
    // Inteiros (meio ponto a menos de precisão): link mais curto, QR 33x33 e não 37x37.
    shortResultUrl(
      result.axes.map((axis) => Math.round(axis.leftPercent)),
      religion,
      LANG
    ),
    undefined,
    { cta: color.bg }
  );
  footer.style.paddingTop = '24px';
  // A frase e o endereço ficam juntos, centralizados na altura do QR.
  (footer.firstChild as HTMLElement).style.gap = '14px';

  content.append(
    header,
    identity,
    buildShareTwoColumns(result, quiz, color, religion),
    buildShareBottom(result, color),
    footer
  );

  target.append(content);
  target.dataset.shareBase = color.base;
  target.dataset.shareCircle = mixHex(color.base, SHARE_COLORS.papel, 0.9);
  stage.append(target);
  return { stage, target, backgroundColor: color.base };
}

export function buildShareHeader(label: string = t.shareResultLabel, theme: ShareTheme = {}): HTMLElement {
  const P = theme.ink ?? SHARE_COLORS.papel;
  const header = el('div', {
    display: 'flex',
    alignItems: 'center',
    gap: '28px'
  });
  header.append(
    el('div', {
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '800',
      fontSize: '58px',
      letterSpacing: '-0.03em',
      color: P,
      display: 'inline-flex',
      alignItems: 'baseline',
      gap: '9px'
    }),
    el('div', { flex: '1 1 auto', height: '3px', background: theme.rule ?? rgba(P, 0.35) }),
    el('div', {
      fontFamily: SHARE_FONT_BODY,
      fontWeight: '600',
      fontSize: '30px',
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
      color: theme.label ?? rgba(P, 0.82)
    }, label)
  );
  const brand = header.firstChild as HTMLElement;
  brand.append(
    el('span', {}, '12'),
    el('span', { fontFamily: SHARE_FONT_BODY, fontWeight: '400' }, 'axes')
  );
  return header;
}

export function buildShareIdentity(result: QuizResult, bgColor: string, ink: string = SHARE_COLORS.papel): HTMLElement {
  return buildShareTitle(result.topMatch.category, result.topMatch.name, bgColor, ink);
}

export function buildShareTitle(eyebrow: string, name: string, bgColor: string, ink: string = SHARE_COLORS.papel): HTMLElement {
  const P = ink;
  const wrap = el('div', { display: 'flex', flexDirection: 'column', gap: '0', marginTop: '18px' });
  wrap.append(
    el('div', {
      fontFamily: SHARE_FONT_BODY,
      fontWeight: '600',
      fontSize: '34px',
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      color: bgColor
    }, eyebrow),
    el('div', {
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '600',
      fontSize: `${fitTitleFontSize(name)}px`,
      lineHeight: '1.05',
      letterSpacing: '-0.02em',
      // Uma linha só: a faixa do título é fixa e uma segunda linha sobrepõe o retrato e os eixos.
      whiteSpace: 'nowrap',
      // Altura fixa (a do tamanho máximo): título menor não puxa o resto do card para cima.
      height: `${Math.round(TITLE_MAX_PX * 1.05)}px`,
      display: 'flex',
      alignItems: 'center',
      color: P,
      // O devanágari tem sinais acima da linha: sem folga, o título encosta na categoria.
      marginTop: LANG === 'hi' ? '6px' : '-8px'
    }, name)
  );
  return wrap;
}

const TITLE_MAX_PX = 76;
const TITLE_MIN_PX = 40;
// Largura útil do título (card menos o padding de 64px de cada lado) com folga: a fonte do
// aparelho pode renderizar um pouco mais larga que a medida aqui e o título não pode quebrar.
const TITLE_MAX_WIDTH = (SHARE_WIDTH - 128) * 0.88;

/** Maior tamanho entre `min` e `max` em que o texto cabe numa linha de `width` px. */
function fitFontPx(text: string, weight: number, family: string, max: number, min: number, width: number): number {
  const ctx = document.createElement('canvas').getContext('2d');
  if (!ctx) {
    return max;
  }
  ctx.font = `${weight} ${max}px ${family}`;
  const measured = ctx.measureText(text).width;
  return !measured || measured <= width ? max : Math.max(min, Math.floor((max * width) / measured));
}

/** Maior tamanho (até 76px) em que o nome da ideologia cabe numa linha. */
function fitTitleFontSize(text: string): number {
  return fitFontPx(text, 600, SHARE_FONT_DISPLAY, TITLE_MAX_PX, TITLE_MIN_PX, TITLE_MAX_WIDTH);
}

function buildShareTwoColumns(
  result: QuizResult,
  quiz: QuizPayload,
  color: { base: string; bg: string },
  religion: Religion | null
): HTMLElement {
  const row = el('div', {
    display: 'flex',
    gap: '24px',
    flex: `0 0 ${COLUMNS_HEIGHT}px`,
    height: `${COLUMNS_HEIGHT}px`,
    minHeight: `${COLUMNS_HEIGHT}px`
  });
  row.append(
    buildSharePersonalityPortrait(result.topPersonalityMatch, color),
    buildShareAxesColumn(result, quiz, color, religion)
  );
  return row;
}

/** Largura útil do texto da caixa do retrato: 392px menos a margem de 30px de cada lado. */
const PORTRAIT_TEXT_WIDTH = 332;

const PORTRAIT_NAME_SIZE = 40;
const PORTRAIT_NAME_LINES = 3;

/**
 * O nome sempre no mesmo tamanho, em até três linhas (a foto encolhe para dar lugar). As quebras são calculadas aqui e cada linha
 * é um bloco sem quebra: assim a prévia no DOM e o PNG quebram no mesmo lugar. Só um nome que passasse de três linhas diminuiria.
 */
function buildPortraitName(name: string, ink: string = SHARE_COLORS.papel): HTMLElement {
  let size = PORTRAIT_NAME_SIZE;
  let lines = wrapLines(name, 600, SHARE_FONT_DISPLAY, size, PORTRAIT_TEXT_WIDTH * 0.97);
  while (lines.length > PORTRAIT_NAME_LINES && size > 24) {
    size -= 1;
    lines = wrapLines(name, 600, SHARE_FONT_DISPLAY, size, PORTRAIT_TEXT_WIDTH * 0.97);
  }
  const node = el('div', {
    marginTop: '10px',
    fontFamily: SHARE_FONT_DISPLAY,
    fontWeight: '600',
    fontSize: `${size}px`,
    lineHeight: '1.15',
    letterSpacing: '-1px',
    color: ink
  });
  lines.forEach((line) => node.append(el('div', { whiteSpace: 'nowrap' }, line)));
  return node;
}

const CJK = /[\u3040-\u30ff\u3400-\u9fff]/;

/** Quebra o texto nos espaços e hifens para caber em `width` px. */
function wrapLines(text: string, weight: number, family: string, size: number, width: number): string[] {
  const ctx = document.createElement('canvas').getContext('2d');
  if (!ctx) return [text];
  ctx.font = `${weight} ${size}px ${family}`;
  const lines: string[] = [];
  let line = '';
  // Japonês e chinês não têm espaços: quebra depois do "・" e, se ainda não couber, entre os caracteres.
  const words = text.split(/(?<=[\s・-])/).flatMap((word) =>
    CJK.test(word) && ctx.measureText(word.trimEnd()).width > width ? word.match(/.[ー…）」』、。っゃゅょッャュョァィゥェォ]*/gu) ?? [word] : [word]
  );
  for (const word of words) {
    if (line && ctx.measureText((line + word).trimEnd()).width > width) {
      lines.push(line.trimEnd());
      line = '';
    }
    line += word;
  }
  if (line) lines.push(line.trimEnd());
  return lines;
}

/** A personalidade mais compatível numa moldura escura: a foto em cima e, embaixo, o percentual, o nome e o papel. */
export function buildSharePersonalityPortrait(
  person: Pick<PersonalityMatch, 'name' | 'role' | 'imagePath'> & { compatibility?: number },
  color: { base: string; bg: string },
  theme: CardTheme = DARK_CARD
): HTMLElement {
  const P = theme.ink;
  // Sem moldura: a foto vai até as bordas da caixa e termina reta, encostada no texto.
  const card = shareBox({ flex: '0 0 392px', height: `${COLUMNS_HEIGHT}px`, border: 'none', overflow: 'hidden' }, theme);

  const photo = el('div', {
    flex: '1 1 0',
    minHeight: '0',
    borderRadius: '36px 36px 0 0',
    overflow: 'hidden',
    background: theme === DARK_CARD ? mixHex(color.base, '#000000', 0.6) : theme.box,
    display: 'grid',
    placeItems: 'center',
    fontFamily: SHARE_FONT_DISPLAY,
    fontWeight: '700',
    fontSize: '72px',
    color: rgba(P, 0.7)
  }, personalityInitials(person.name));
  // A foto é desenhada no canvas por cima das iniciais (que só ficam visíveis se ela não carregar).
  photo.dataset.shareImage = 'photofade';
  photo.dataset.shareSrc = resolvePersonalityImageSrc(person.imagePath);
  // A foto se desfaz na cor de onde ela está: a do cartão escuro ou a da caixa clara.
  photo.dataset.shareTint = theme === DARK_CARD ? color.base : theme.box;

  // O rótulo e o papel ficam numa linha: a fonte diminui até caberem na moldura (com folga para a fonte do aparelho).
  const oneLine = (value: string, weight: number, family: string, max: number, spacing = 0): Style => ({
    fontFamily: family,
    fontWeight: String(weight),
    fontSize: `${fitFontPx(value, weight, family, max, 14, PORTRAIT_TEXT_WIDTH * 0.95 - value.length * spacing)}px`,
    whiteSpace: 'nowrap'
  });
  const text = el('div', { flex: '0 0 auto', display: 'flex', flexDirection: 'column', padding: '20px 30px 26px' });
  // Sem porcentagem é o cartão da própria personalidade: só o nome e o papel.
  if (person.compatibility !== undefined) text.append(
    el('div', {
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '700',
      fontSize: '64px',
      lineHeight: '1',
      letterSpacing: '-2px',
      color: color.bg
    }, `${Math.round(clamp(person.compatibility))}%`),
    el('div', {
      ...oneLine(t.shareMostCompatible.toUpperCase(), 600, SHARE_FONT_BODY, TITLE_SIZE, 4),
      marginTop: '10px',
      letterSpacing: '4px',
      lineHeight: '1.3',
      textTransform: 'uppercase',
      color: color.bg
    }, t.shareMostCompatible)
  );
  text.append(
    buildPortraitName(person.name, P),
    el('div', {
      ...oneLine(person.role, 400, SHARE_FONT_BODY, TEXT_SIZE),
      marginTop: '6px',
      lineHeight: '1.35',
      color: rgba(P, 0.82)
    }, person.role)
  );
  card.append(photo, text);

  return card;
}

export function buildShareAxesColumn(
  result: QuizResult,
  quiz: QuizPayload,
  color: { base: string; bg: string },
  religion: Religion | null,
  theme: CardTheme = DARK_CARD,
  title: string = t.shareYourAxes
): HTMLElement {
  const col = el('div', {
    flex: '1 1 auto',
    minWidth: '0',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    padding: '22px 24px 20px',
    borderRadius: '36px',
    background: theme.box,
    border: `2px solid ${theme.border}`
  });
  col.append(shareBoxTitle(title, color.bg));

  const list = el('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: '0',
    flex: '1 1 auto',
    justifyContent: 'space-between'
  });
  const axesById = new Map(quiz.axes.map((axis) => [axis.id, axis]));
  result.axes.forEach((axis) => list.append(buildShareAxisLine(axis, axesById.get(axis.axisId), color, religion, theme)));
  col.append(list);
  return col;
}

function buildShareAxisLine(
  axis: QuizResult['axes'][number],
  definition: QuizPayload['axes'][number] | undefined,
  color: { base: string; bg: string },
  religion: Religion | null,
  theme: CardTheme
): HTMLElement {
  const P = theme.ink;
  const { balanced: isBalanced, side, label: winningPole, percent: winningPct } = shareAxisLeaning(axis);
  const accent = isBalanced
    ? theme.neutral ?? color.bg
    : side === 'right'
      ? definition?.rightColor ?? color.bg
      : definition?.leftColor ?? color.bg;

  const row = el('div', {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    height: '52px'
  });

  const icon = el('span', {
    flex: '0 0 auto',
    width: '44px',
    height: '44px',
    borderRadius: '11px',
    display: 'grid',
    placeItems: 'center',
    color: readableInk(accent),
    background: accent
  });
  icon.append(buildPoleGlyph(axis.axisId, side, religion));

  const mini = el('span', {
    flex: '0 0 90px',
    width: '90px',
    height: '10px',
    borderRadius: '10px',
    overflow: 'hidden',
    background: theme.track
  });
  mini.append(el('i', {
    display: 'block',
    width: `${clamp(winningPct)}%`,
    height: '100%',
    borderRadius: '10px',
    background: accent
  }));

  row.append(
    icon,
    el('span', {
      flex: '1 1 auto',
      minWidth: '0',
      fontFamily: SHARE_FONT_BODY,
      fontWeight: '600',
      fontSize: `${fitFontPx(winningPole, 600, SHARE_FONT_BODY, AXIS_SIZE, 17, AXIS_LABEL_WIDTH)}px`,
      color: P,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }, winningPole),
    mini,
    sharePercent(winningPct, 80, AXIS_SIZE, 700, P)
  );

  return row;
}

/** A porcentagem dos eixos, das personalidades e dos países: mesma fonte, tamanho, peso e cor. */
function sharePercent(value: number, width?: number, size: number = TEXT_SIZE, weight = 600, ink: string = SHARE_COLORS.papel): HTMLElement {
  return el('span', {
    flex: width ? `0 0 ${width}px` : '0 0 auto',
    textAlign: 'right',
    fontFamily: SHARE_FONT_DISPLAY,
    fontWeight: String(weight),
    fontSize: `${size}px`,
    color: ink
  }, `${Math.round(clamp(value))}%`);
}

export function buildPoleGlyph(axisId: string, side: PoleSide, religion: Religion | null): SVGElement {
  // Polo "Religioso" mostra a religião escolhida; sem escolha, a cruz.
  const filled = (axisId === 'religiao' && side === 'right' && religiousPoleIcon(religion)) || FILLED_POLE_ICONS[axisId]?.[side];
  if (filled) {
    const filledSvg = svgEl('svg', { viewBox: filled.viewBox, width: 26, height: 26, fill: 'currentColor', stroke: 'none' });
    filled.paths.forEach((d) => filledSvg.append(svgEl('path', { d, 'fill-rule': filled.fillRule ?? 'evenodd', 'clip-rule': filled.fillRule ?? 'evenodd' })));
    return filledSvg;
  }
  const svg = svgEl('svg', {
    viewBox: '0 0 24 24',
    width: 26,
    height: 26,
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': 2.2,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });
  const paths = sharePoleIconPaths[axisId]?.[side] ?? sharePoleIconPaths.estrutura[side];
  paths.forEach((path) => svg.append(svgEl('path', { d: path })));
  return svg;
}

/** Os três países dos cartões (o do resultado e o de personalidade): as mesmas regras para os dois. */
export function buildShareCountryItems(result: QuizResult): ShareListItem[] {
  return (result.cardCountryMatches ?? result.topCountryMatches ?? []).slice(0, 3).map((country) => {
    // "Portugal (Estado Novo)", "Flórida (Estados Unidos)": o que está entre parênteses vai numa segunda linha, menor.
    const parts = /^(.+?)\s*\((.+)\)$/.exec(country.name);
    return {
      label: parts?.[1] ?? country.name,
      sublabel: parts?.[2],
      pct: country.compatibility,
      avatar: resolveCountryFlagSrc(country.flagPath),
      initials: (LANG === 'hi' || LANG === 'ja' ? Array.from(country.name)[0] : country.name.slice(0, 2)).toUpperCase()
    };
  });
}

/** Parte de baixo: personalidades e países empilhados à esquerda e a bússola política à direita. */
function buildShareBottom(result: QuizResult, color: { base: string; bg: string }): HTMLElement {
  const row = el('div', { display: 'flex', gap: '20px', flex: '1 1 0', minHeight: '0' });
  const position = computeCompass(new Map<string, AxisResult>(result.axes.map((axis) => [axis.axisId, axis])));
  const lists = el('div', {
    // Sem bússola (resultado sem os 12 eixos), as listas ocupam a largura toda.
    flex: position ? `0 0 ${LISTS_WIDTH}px` : '1 1 0',
    minWidth: '0',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  });
  lists.append(
    buildShareListBox(
      t.resultsNavPersonalities,
      result.personalityMatches.slice(1, 4).map((person) => ({
        label: person.name,
        pct: person.compatibility,
        avatar: resolvePersonalityImageSrc(person.imagePath),
        initials: personalityInitials(person.name)
      })),
      color,
      'avatar'
    ),
    buildShareListBox(
      t.resultsNavCountries,
      buildShareCountryItems(result),
      color,
      'flag'
    )
  );
  row.append(lists);
  if (position) row.append(buildShareCompass(position, color));
  return row;
}

export interface ShareListItem {
  label: string;
  sublabel?: string;
  pct: number;
  avatar: string;
  initials: string;
}

export function shareBox(style: Style, theme: CardTheme = DARK_CARD): HTMLElement {
  return el('div', {
    display: 'flex',
    flexDirection: 'column',
    borderRadius: '36px',
    background: theme.box,
    border: `2px solid ${theme.border}`,
    ...style
  });
}

function shareBoxTitle(title: string, color: string): HTMLElement {
  return el('div', {
    fontFamily: SHARE_FONT_BODY,
    fontWeight: '600',
    fontSize: `${fitFontPx(title.toUpperCase(), 600, SHARE_FONT_BODY, TITLE_SIZE, 16, 290)}px`,
    letterSpacing: '4px',
    lineHeight: '1.3',
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
    color
  }, title);
}

export function buildShareListBox(
  title: string,
  items: ShareListItem[],
  color: { base: string; bg: string },
  kind: 'avatar' | 'flag',
  theme: CardTheme = DARK_CARD
): HTMLElement {
  const P = theme.ink;
  const box = shareBox({ flex: '1 1 0', minHeight: '0', minWidth: '0', padding: '22px 22px 18px' }, theme);
  box.append(shareBoxTitle(title, color.bg));
  const list = el('div', { flex: '1 1 auto', display: 'flex', flexDirection: 'column', justifyContent: 'space-around', marginTop: '10px' });

  items.forEach((item) => {
    const line = el('div', { display: 'flex', alignItems: 'center', gap: '14px', flex: `0 0 ${LIST_ROW_HEIGHT}px`, height: `${LIST_ROW_HEIGHT}px` });
    const avatarFrame = el('div', {
      flex: '0 0 auto',
      width: '56px',
      height: kind === 'avatar' ? '56px' : '38px',
      borderRadius: kind === 'avatar' ? '50%' : '9px',
      overflow: 'hidden',
      // No cartão claro o fundo é o da caixa: um fundo escuro vaza pela borda da imagem, como uma moldura.
      background: theme === DARK_CARD ? mixHex(color.base, '#000000', 0.6) : theme.box,
      display: 'grid',
      placeItems: 'center',
      fontFamily: SHARE_FONT_DISPLAY,
      fontWeight: '700',
      fontSize: '18px',
      color: rgba(P, 0.7)
    }, item.initials);
    // A imagem é desenhada no canvas por cima destas iniciais (que só ficam
    // visíveis se a imagem não carregar).
    avatarFrame.dataset.shareImage = kind;
    avatarFrame.dataset.shareSrc = item.avatar;

    const percent = sharePercent(item.pct, undefined, TEXT_SIZE, 600, P);
    // Largura que sobra para o nome: a caixa menos a imagem, os dois espaços e a porcentagem (com folga).
    const nameWidth = LIST_NAME_WIDTH - (Math.round(clamp(item.pct)) >= 100 ? 16 : 0);
    // Com a segunda linha (o país de uma região ou período) o nome tem uma linha; sem ela, até duas.
    const nameSize = fitListName(item.label, nameWidth, item.sublabel ? 1 : 2);
    const text = el('div', { flex: '1 1 auto', minWidth: '0' });
    text.append(
      el('div', {
        fontFamily: SHARE_FONT_BODY,
        fontWeight: '500',
        fontSize: `${nameSize.size}px`,
        lineHeight: '1.18',
        color: P,
        overflowWrap: 'break-word',
        whiteSpace: nameSize.lines === 1 ? 'nowrap' : 'normal'
      }, item.label)
    );
    if (item.sublabel) {
      text.append(el('div', {
        fontFamily: SHARE_FONT_BODY,
        fontSize: `${fitFontPx(item.sublabel, 400, SHARE_FONT_BODY, SMALL_SIZE, 12, nameWidth)}px`,
        lineHeight: '1.25',
        color: P,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }, item.sublabel));
    }

    line.append(avatarFrame, text, percent);
    list.append(line);
  });

  box.append(list);
  return box;
}

const LIST_ROW_HEIGHT = 58;
const LIST_NAME_WIDTH = 234;

/** Quantas linhas o texto ocupa em `width` px, quebrando nos espaços e hifens como o navegador. */
function countLines(ctx: CanvasRenderingContext2D, text: string, width: number): number {
  let lines = 1;
  let line = '';
  for (const word of text.split(/(?<=[\s-])/)) {
    if (line && ctx.measureText((line + word).trimEnd()).width > width) {
      lines += 1;
      line = '';
    }
    line += word;
    // Palavra maior que a linha: o navegador a parte no meio.
    if (ctx.measureText(line.trimEnd()).width > width) lines += Math.ceil(ctx.measureText(line.trimEnd()).width / width) - 1;
  }
  return lines;
}

/** Maior fonte em que o nome de um item da lista cabe: primeiro numa linha, depois em duas. */
function fitListName(text: string, width: number, maxLines: 1 | 2): { size: number; lines: number } {
  const ctx = document.createElement('canvas').getContext('2d');
  if (!ctx) return { size: TEXT_SIZE, lines: maxLines };
  const safe = width * 0.97;
  const linesAt = (size: number) => {
    ctx.font = `500 ${size}px ${SHARE_FONT_BODY}`;
    return countLines(ctx, text, safe);
  };
  // Com a segunda linha embaixo, o nome fica numa linha enquanto a letra for legível (14px).
  for (let size = TEXT_SIZE; size >= (maxLines === 1 ? 14 : 19); size -= 1) {
    if (linesAt(size) === 1) return { size, lines: 1 };
  }
  // Duas linhas: 23px é o maior que cabe na altura do item. Nomes com segunda linha usam fonte menor para caber tudo.
  const largest = maxLines === 2 ? TEXT_SIZE : 15;
  for (let size = largest; size > 11; size -= 1) {
    if (linesAt(size) <= 2) return { size, lines: 2 };
  }
  return { size: 11, lines: 2 };
}

const COMPASS_SIDE = 392;
const COMPASS_MARKER = 42;

/** A bússola política: o mesmo degradê da página (compassBlendCells), a grade, os eixos e o "X" de onde a pessoa está. */
export function buildShareCompass(position: CompassPosition, color: { base: string; bg: string }, side: number = COMPASS_SIDE, theme: CardTheme = DARK_CARD): HTMLElement {
  const box = shareBox({ flex: '1 1 0', minWidth: '0', padding: '22px 22px 18px' }, theme);
  box.append(shareBoxTitle(t.compassTitle, color.bg));

  const chart = el('div', {
    flex: '1 1 auto',
    minHeight: '0',
    display: 'grid',
    gridTemplateColumns: `22px ${side}px 22px`,
    gridTemplateRows: `auto ${side}px auto`,
    gap: '10px 8px',
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    justifyItems: 'center'
  });
  const label = (text: string, column: string, row: string): HTMLElement => {
    const node = el('div', {
      gridColumn: column,
      gridRow: row,
      fontFamily: SHARE_FONT_BODY,
      fontWeight: '600',
      fontSize: `${SMALL_SIZE}px`,
      lineHeight: '1.2',
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
      color: color.bg
    }, text);
    if (row === '2') {
      node.style.setProperty('writing-mode', 'vertical-rl');
      // Em chinês e japonês o ideograma fica em pé: girar 180° o deixaria de cabeça para baixo.
      if (column === '1' && !/^(zh|ja)/.test(t.htmlLang)) node.style.transform = 'rotate(180deg)';
    }
    return node;
  };

  const grid = el('div', { gridColumn: '2', gridRow: '2', position: 'relative', width: `${side}px`, height: `${side}px` });
  const blend = svgEl('svg', {
    viewBox: `0 0 ${COMPASS_CELLS} ${COMPASS_CELLS}`,
    width: side,
    height: side,
    preserveAspectRatio: 'none',
    'shape-rendering': 'crispEdges'
  });
  compassBlendCells().forEach(({ column, row, color: fill }) => blend.append(svgEl('rect', { x: column, y: row, width: 1, height: 1, fill })));
  Object.assign(blend.style, { position: 'absolute', inset: '0', borderRadius: '10px', opacity: '0.92' });
  const gridLine = 'rgba(16, 16, 16, 0.4)';
  // As duas linhas do "+": a cor do espectro do cartão, 50% mais escura.
  const axisInk = mixHex(color.base, '#000000', 0.5);
  const mark = (style: Style) => el('i', { position: 'absolute', display: 'block', ...style });
  const lines = svgEl('svg', { viewBox: `0 0 ${side} ${side}`, width: side, height: side });
  lines.append(svgEl('path', { d: compassGridPath(side), stroke: gridLine, 'stroke-width': 1, fill: 'none' }));
  Object.assign(lines.style, { position: 'absolute', inset: '0' });
  grid.append(
    blend,
    lines,
    mark({ inset: '0', borderRadius: '10px', boxShadow: `inset 0 0 0 1px ${gridLine}` }),
    mark({ left: '-2%', right: '-2%', top: '50%', height: '2px', marginTop: '-1px', background: axisInk }),
    mark({ top: '-2%', bottom: '-2%', left: '50%', width: '2px', marginLeft: '-1px', background: axisInk })
  );

  const marker = mark({
    left: `${Math.max(4, Math.min(96, position.right))}%`,
    top: `${Math.max(4, Math.min(96, 100 - position.authoritarian))}%`,
    width: `${COMPASS_MARKER}px`,
    height: `${COMPASS_MARKER}px`,
    transform: 'translate(-50%, -50%)',
    display: 'grid',
    placeItems: 'center',
    background: color.base,
    border: '2px solid rgba(255, 255, 255, 0.85)',
    borderRadius: '7px',
    boxShadow: '0 6px 14px rgba(0, 0, 0, 0.5)'
  });
  const cross = svgEl('svg', { viewBox: '0 0 24 24', width: 24, height: 24, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3.4, 'stroke-linecap': 'round' });
  cross.append(svgEl('path', { d: 'M6 6l12 12M18 6 6 18' }));
  marker.append(cross);
  grid.append(marker);

  chart.append(
    label(t.compassAuthoritarian, '2', '1'),
    label(t.compassLeft, '1', '2'),
    grid,
    label(t.compassRight, '3', '2'),
    label(t.compassLibertarian, '2', '3')
  );
  box.append(chart);
  return box;
}

/** Lado do QR code no rodapé, em px (o quadrado branco inteiro, com a margem de silêncio). */
export const SHARE_QR_SIZE = 150;

// Altura do retrato e dos eixos; a parte de baixo (listas e bússola) fica com o que sobra até o rodapé.
export const COLUMNS_HEIGHT = 820;
export const LISTS_WIDTH = 420;
// O que sobra para o nome do polo: a coluna dos eixos menos o ícone, a barra, o percentual e os espaços.
const AXIS_LABEL_WIDTH = 226;

/**
 * Rodapé do cartão: a frase em cima e o site embaixo, à esquerda, e o QR code (link do resultado) no canto direito.
 * Sem `qrUrl` volta ao rodapé simples de uma linha. O QR é desenhado no canvas (ver drawQr); aqui fica só a caixa.
 */
export function buildShareFooter(cta: string = t.shareFooterCta, qrUrl?: string, qrSize: number = SHARE_QR_SIZE, theme: ShareTheme = {}): HTMLElement {
  const P = theme.ink ?? SHARE_COLORS.papel;
  const footer = el('div', {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: qrUrl ? '26px' : '30px',
    borderTop: `2px solid ${theme.footerRule ?? rgba(P, 0.25)}`
  });
  const ctaText = el('span', {
    fontFamily: SHARE_FONT_BODY,
    fontWeight: '600',
    fontSize: '30px',
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    lineHeight: '1',
    color: theme.cta ?? rgba(P, 0.9)
  }, cta);
  const urlText = el('span', {
    fontFamily: SHARE_FONT_DISPLAY,
    fontWeight: '700',
    fontSize: '30px',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    lineHeight: '1',
    color: P
  }, t.shareFooterUrl);
  // Seta de "abrir" ao lado do endereço.
  const arrow = svgEl('svg', { viewBox: '0 0 24 24', width: 36, height: 36, fill: 'currentColor', 'aria-hidden': 'true' });
  arrow.append(svgEl('path', { d: 'M6.4 18L5 16.6L14.6 7H6V5h12v12h-2V8.4z' }));
  arrow.style.display = 'block';
  arrow.style.flex = 'none';
  arrow.style.color = P;
  const urlRow = el('span', { display: 'inline-flex', alignItems: 'center', gap: '8px' });
  urlRow.append(urlText, arrow);

  if (!qrUrl) {
    footer.append(ctaText, urlRow);
    return footer;
  }

  // A caixa do QR tem exatamente o tamanho dos seus módulos (inteiros de pixels), para o texto centralizar com ele de verdade.
  const modules = qrModules(qrUrl, 'L').length;
  const side = Math.floor(qrSize / modules) * modules;
  const qr = el('div', { width: `${side}px`, height: `${side}px`, flex: 'none' });
  qr.dataset.shareImage = 'qr';
  qr.dataset.shareSrc = qrUrl;
  // A cor dos módulos (o papel, nos cartões escuros).
  if (theme.qr) qr.dataset.shareTint = theme.qr;
  const text = el('div', {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    gap: '26px'
  });
  text.append(ctaText, urlRow);
  footer.append(text, qr);
  return footer;
}


/*
 * Exportação em camadas.
 *
 * O html-to-image desenha o DOM dentro de um SVG <foreignObject>. No Safari
 * (e em alguns Androids) esse SVG pode "terminar de carregar" antes das
 * imagens internas serem decodificadas, e o PNG sai sem as fotos — de forma
 * intermitente. Por isso as imagens nunca passam pelo html-to-image: ele só
 * renderiza texto, caixas e ícones sobre fundo transparente, e o resto é
 * desenhado aqui no canvas, esperando cada imagem carregar de verdade.
 *
 * Ordem das camadas: fundo → retrato composto → DOM → avatares e bandeiras
 * (estes por último porque ficam dentro de caixas translúcidas).
 */

type ToPng = (node: HTMLElement, options?: Record<string, unknown>) => Promise<string>;
type ShareImageKind =
  | 'portrait' | 'avatar' | 'flag' | 'flagfit' | 'flagcover' | 'flaground' | 'logo' | 'logosmall' | 'logoround' | 'badge' | 'badgesmall' | 'mosaic' | 'photo' | 'photofade' | 'photoleft' | 'phototop' | 'panel' | 'flagunder' | 'artunder' | 'logofit' | 'tint' | 'qr';

interface ShareImageSlot {
  kind: ShareImageKind;
  src: string;
  rect: CanvasRect;
  /** Em 'qr' o `src` é o texto codificado (o link), não uma imagem. */
  /** Só em 'tint': a cor do cartão (a da ideologia), que vira um degradê claro → escuro. */
  tint?: string;
}

type CanvasRect = { x: number; y: number; width: number; height: number };

const IMAGE_TIMEOUT_MS = 8000;

export async function renderSharePng(target: HTMLElement, toPng: ToPng): Promise<string> {
  const slots = collectImageSlots(target);
  // Carrega as imagens em paralelo com o render do DOM.
  const imagesPromise = Promise.all(
    slots.map((slot) => (slot.kind === 'tint' || slot.kind === 'qr' || slot.kind === 'mosaic' || slot.kind === 'panel' ? Promise.resolve(null) : loadImage(slot.src).catch(() => null)))
  );
  // O mosaico da época mais compatível tem 4 imagens: o `src` dele é uma lista JSON de { src, fit }.
  const mosaicsPromise = Promise.all(slots.map((slot) => (slot.kind === 'mosaic' ? loadMosaic(slot.src) : Promise.resolve(null))));

  // Cartões largos (várias colunas lado a lado) dizem a largura em data-share-width; os demais têm a de story.
  const width = Number(target.dataset.shareWidth) || SHARE_WIDTH;
  const height = Number(target.dataset.shareHeight) || SHARE_HEIGHT;
  const domDataUrl = await toPng(target, {
    width,
    height,
    pixelRatio: 1,
    cacheBust: false,
    skipFonts: false
  });
  const [domLayer, images, mosaics] = await Promise.all([loadImage(domDataUrl), imagesPromise, mosaicsPromise]);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas indisponível');
  }

  const base = target.dataset.shareBase ?? '#101010';
  drawBackground(ctx, base, target.dataset.shareCircle ?? base, target.dataset.shareGradient, width, height);

  slots.forEach((slot, index) => {
    if (slot.kind === 'portrait') {
      drawPortrait(ctx, images[index], slot.rect, base);
    } else if (slot.kind === 'phototop') {
      // Embaixo do DOM, só com os cantos de cima arredondados: a etiqueta sobre a foto é texto do cartão.
      ctx.save();
      roundedTopPath(ctx, slot.rect, 36);
      ctx.clip();
      ctx.fillStyle = mixHex(base, '#000000', 0.6);
      ctx.fillRect(slot.rect.x, slot.rect.y, slot.rect.width, slot.rect.height);
      const picture = images[index];
      if (picture) drawCover(ctx, picture, slot.rect, 0.15);
      ctx.restore();
    } else if (slot.kind === 'panel') {
      // A caixa e a bandeira ficam embaixo do DOM, para a etiqueta sobre a bandeira ser texto do cartão.
      ctx.save();
      roundedRectPath(ctx, slot.rect, 36);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = rgba(SHARE_COLORS.papel, 0.14);
      ctx.stroke();
      ctx.restore();
    } else if (slot.kind === 'flagunder') {
      const picture = images[index];
      if (picture) drawFlagCover(ctx, picture, slot.rect);
    } else if (slot.kind === 'artunder') {
      // Arte de ponta a ponta numa caixa de cantos redondos, embaixo do DOM: o título e o degradê sobre ela são do cartão.
      const picture = images[index];
      if (picture) {
        ctx.save();
        roundedRectPath(ctx, slot.rect, slot.rect.width >= SHARE_WIDTH ? 0 : 36);
        ctx.clip();
        drawCover(ctx, picture, slot.rect, 0.5);
        ctx.restore();
      }
    } else if (slot.kind === 'tint') {
      // Fica embaixo do DOM: o texto do cartão é desenhado por cima do degradê.
      drawTintCard(ctx, slot.rect, slot.tint ?? base);
    }
  });

  ctx.drawImage(domLayer, 0, 0, width, height);

  slots.forEach((slot, index) => {
    if (slot.kind === 'qr') {
      drawQr(ctx, slot.src, slot.rect, slot.tint ?? SHARE_COLORS.papel);
      return;
    }
    if (slot.kind === 'mosaic') {
      const mosaic = mosaics[index];
      if (mosaic) drawMosaic(ctx, mosaic, slot.rect);
      return;
    }
    const image = images[index];
    if (!image || slot.kind === 'portrait' || slot.kind === 'phototop' || slot.kind === 'panel' || slot.kind === 'flagunder' || slot.kind === 'artunder' || slot.kind === 'tint') {
      return;
    }
    // Borda em pixel inteiro: uma linha de pixel pela metade sobra como um risco embaixo da foto no cartão claro.
    if (slot.kind === 'photofade') slot.rect.height = Math.round(slot.rect.y + slot.rect.height) - slot.rect.y;
    ctx.save();
    if (slot.kind === 'photo' || slot.kind === 'photofade') {
      // O retrato principal só tem os cantos de cima arredondados (os da caixa); embaixo é reto.
      if (slot.kind === 'photofade') roundedTopPath(ctx, slot.rect, 36);
      else roundedRectPath(ctx, slot.rect, 22);
      ctx.clip();
      drawCover(ctx, image, slot.rect, 0.2);
      if (slot.kind === 'photofade') drawBottomFade(ctx, slot.rect, slot.tint ?? base);
    } else if (slot.kind === 'photoleft') {
      // Foto de ponta a ponta no lado esquerdo de uma linha: só os cantos da esquerda são redondos (os da linha).
      roundedLeftPath(ctx, slot.rect, 28);
      ctx.clip();
      drawCover(ctx, image, slot.rect, 0.2);
    } else if (slot.kind === 'logofit') {
      // O logo inteiro, sem deformar, sobre branco (que cobre a inicial usada quando o logo não carrega).
      const { x, y, width, height } = slot.rect;
      const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
      const logoWidth = image.naturalWidth * scale;
      const logoHeight = image.naturalHeight * scale;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x, y, width, height);
      ctx.drawImage(image, x + (width - logoWidth) / 2, y + (height - logoHeight) / 2, logoWidth, logoHeight);
    } else if (slot.kind === 'flagfit') {
      drawFlagFit(ctx, image, slot.rect);
    } else if (slot.kind === 'flagcover') {
      drawFlagCover(ctx, image, slot.rect);
    } else if (slot.kind === 'logo') {
      drawLogo(ctx, image, slot.rect, 36, 18, true);
    } else if (slot.kind === 'logosmall') {
      drawLogo(ctx, image, slot.rect, 20, 8, false);
    } else if (slot.kind === 'badge') {
      drawBadge(ctx, image, slot.rect, 10, 4, true);
    } else if (slot.kind === 'badgesmall') {
      drawBadge(ctx, image, slot.rect, 6, 2, false);
    } else if (slot.kind === 'flaground') {
      // Bandeira num círculo: cortada do centro, sem o ajuste para o alto que os retratos têm.
      ctx.beginPath();
      ctx.ellipse(slot.rect.x + slot.rect.width / 2, slot.rect.y + slot.rect.height / 2, slot.rect.width / 2, slot.rect.height / 2, 0, 0, Math.PI * 2);
      ctx.clip();
      drawCover(ctx, image, slot.rect, 0.5);
    } else if (slot.kind === 'logoround') {
      drawLogoRound(ctx, image, slot.rect);
    } else if (slot.kind === 'avatar') {
      ctx.beginPath();
      ctx.ellipse(
        slot.rect.x + slot.rect.width / 2,
        slot.rect.y + slot.rect.height / 2,
        slot.rect.width / 2,
        slot.rect.height / 2,
        0,
        0,
        Math.PI * 2
      );
      ctx.clip();
      drawCover(ctx, image, slot.rect, 0.2);
    } else {
      roundedRectPath(ctx, slot.rect, 10);
      ctx.clip();
      drawCover(ctx, image, slot.rect, 0.5);
    }
    ctx.restore();
  });

  return canvas.toDataURL('image/png');
}

// QR code: módulos claros (a cor do papel do cartão) direto sobre o fundo, sem quadro, desenhados no canvas
// (nítidos e sem passar pelo html-to-image). O fundo escuro do cartão faz a margem de silêncio; o leitor lê o código invertido.
function drawQr(ctx: CanvasRenderingContext2D, text: string, rect: CanvasRect, color: string) {
  // Nível L: menos redundância, menos módulos e cada um maior; o cartão é uma imagem limpa, sem risco de sujeira.
  const modules = qrModules(text, 'L');
  const count = modules.length;
  // A medida da caixa vem do DOM e pode chegar como 131.999: sem a folga, o módulo perde 1px e o QR encolhe um quarto.
  const cell = Math.floor((rect.width + 0.5) / count);
  // A caixa já tem o tamanho exato dos módulos; centraliza por segurança se vier maior.
  const offset = rect.x + (rect.width - cell * count) / 2;
  const top = rect.y + (rect.height - cell * count) / 2;
  ctx.save();
  ctx.fillStyle = color;
  modules.forEach((row, y) =>
    row.forEach((dark, x) => {
      if (dark) {
        ctx.fillRect(offset + x * cell, top + y * cell, cell, cell);
      }
    })
  );
  ctx.restore();
}

function collectImageSlots(root: HTMLElement): ShareImageSlot[] {
  const rootRect = root.getBoundingClientRect();
  return Array.from(root.querySelectorAll<HTMLElement>('[data-share-image]'))
    .map((frame): ShareImageSlot | null => {
      const kind = frame.dataset.shareImage as ShareImageKind;
      const src = frame.dataset.shareSrc ?? '';
      const rect = frame.getBoundingClientRect();
      if ((!src && kind !== 'tint' && kind !== 'panel') || rect.width <= 0 || rect.height <= 0) {
        return null;
      }
      return {
        kind,
        src,
        tint: frame.dataset.shareTint,
        rect: {
          x: rect.left - rootRect.left,
          y: rect.top - rootRect.top,
          width: rect.width,
          height: rect.height
        }
      };
    })
    .filter((slot): slot is ShareImageSlot => slot !== null);
}

// Carrega via fetch → blob → objectURL para não depender de cabeçalhos CORS e
// garante que a imagem está decodificada antes de ir para o canvas.
async function loadImage(src: string): Promise<HTMLImageElement> {
  let objectUrl: string | null = null;
  let url = src;
  if (!src.startsWith('data:')) {
    const response = await withTimeout(
      fetch(new URL(src, window.location.href).href, { cache: 'force-cache', credentials: 'same-origin' }),
      IMAGE_TIMEOUT_MS
    );
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    objectUrl = URL.createObjectURL(await response.blob());
    url = objectUrl;
  }
  try {
    const image = new Image();
    await withTimeout(
      new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error('Could not decode image'));
        image.src = url;
      }),
      IMAGE_TIMEOUT_MS
    );
    if (typeof image.decode === 'function') {
      await image.decode().catch(() => undefined);
    }
    return image;
  } finally {
    if (objectUrl) {
      const toRevoke = objectUrl;
      // Revoga depois do desenho: alguns Safaris ainda leem o blob no drawImage.
      window.setTimeout(() => URL.revokeObjectURL(toRevoke), 30000);
    }
  }
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error('timeout')), ms);
    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        window.clearTimeout(timer);
        reject(error);
      }
    );
  });
}

// Fundo da cor da categoria com o círculo claro no canto superior direito.
function drawBackground(ctx: CanvasRenderingContext2D, base: string, circle: string, gradient: string | undefined, width: number, height: number) {
  if (gradient) {
    // "cor1;cor2[;...]": degradê a 160° (cartão de comparação: de uma cor para a da outra pessoa) e círculo translúcido
    // no canto, como no desenho. Em CSS, 160° vai quase para baixo e um pouco para a direita; a linha do degradê
    // atravessa o centro com o comprimento que cobre o cartão inteiro.
    const stops = gradient.split(';');
    const angle = (160 * Math.PI) / 180;
    const dx = Math.sin(angle);
    const dy = -Math.cos(angle);
    const half = (Math.abs(width * dx) + Math.abs(height * dy)) / 2;
    const cx = width / 2;
    const cy = height / 2;
    const fill = ctx.createLinearGradient(cx - dx * half, cy - dy * half, cx + dx * half, cy + dy * half);
    stops.forEach((stop, index) => fill.addColorStop(stops.length === 1 ? 0 : index / (stops.length - 1), stop));
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.beginPath();
    ctx.arc(width - 90, 40, 340, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = circle;
  ctx.beginPath();
  ctx.arc(width, 0, 400, 0, Math.PI * 2);
  ctx.fill();
}

// Cartão de país da comparação: degradê a 150° da cor da ideologia (clareada em 22%) até a cor cheia aos 70%,
// com cantos de 28px. A bandeira (drawFlagFit) e o texto vêm por cima.
function drawTintCard(ctx: CanvasRenderingContext2D, rect: CanvasRect, tint: string) {
  ctx.save();
  roundedRectPath(ctx, rect, 28);
  ctx.clip();
  const angle = (150 * Math.PI) / 180;
  const dx = Math.sin(angle);
  const dy = -Math.cos(angle);
  const half = (Math.abs(rect.width * dx) + Math.abs(rect.height * dy)) / 2;
  const cx = rect.x + rect.width / 2;
  const cy = rect.y + rect.height / 2;
  const gradient = ctx.createLinearGradient(cx - dx * half, cy - dy * half, cx + dx * half, cy + dy * half);
  gradient.addColorStop(0, mixHex(tint, '#FFFFFF', 0.78));
  gradient.addColorStop(0.7, tint);
  gradient.addColorStop(1, tint);
  ctx.fillStyle = gradient;
  ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
  ctx.restore();
}

// Bandeira inteira, sem corte nem zoom: cabe na caixa na proporção dela (3:2, 2:1, quadrada...), centralizada,
// com cantos de 16px e sombra.
function drawFlagFit(ctx: CanvasRenderingContext2D, image: HTMLImageElement, rect: CanvasRect) {
  const scale = Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;
  const fit = { x: rect.x + (rect.width - width) / 2, y: rect.y + (rect.height - height) / 2, width, height };
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  roundedRectPath(ctx, fit, 16);
  ctx.fillStyle = '#000000';
  ctx.fill();
  ctx.restore();
  ctx.save();
  roundedRectPath(ctx, fit, 16);
  ctx.clip();
  ctx.drawImage(image, fit.x, fit.y, fit.width, fit.height);
  ctx.restore();
}

// Bandeira cortada para preencher a moldura (3:2, como na página de resultado), com cantos de 16px e a mesma sombra da bandeira
// inteira: bandeiras de proporções diferentes ficam todas do mesmo tamanho.
function drawFlagCover(ctx: CanvasRenderingContext2D, image: HTMLImageElement, rect: CanvasRect) {
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  roundedRectPath(ctx, rect, 16);
  ctx.fillStyle = '#000000';
  ctx.fill();
  ctx.restore();
  ctx.save();
  roundedRectPath(ctx, rect, 16);
  ctx.clip();
  drawCover(ctx, image, rect, 0.5);
  ctx.restore();
}

// Logo de partido: caixa branca de cantos arredondados com o logo inteiro (sem corte), dentro de uma margem. A versão grande leva sombra.
function drawLogo(ctx: CanvasRenderingContext2D, image: HTMLImageElement, rect: CanvasRect, radius: number, pad: number, shadow: boolean) {
  ctx.save();
  if (shadow) {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
  }
  roundedRectPath(ctx, rect, radius);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();
  const inner = { x: rect.x + pad, y: rect.y + pad, width: rect.width - pad * 2, height: rect.height - pad * 2 };
  const scale = Math.min(inner.width / image.naturalWidth, inner.height / image.naturalHeight);
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;
  ctx.save();
  roundedRectPath(ctx, rect, radius);
  ctx.clip();
  ctx.drawImage(image, inner.x + (inner.width - width) / 2, inner.y + (inner.height - height) / 2, width, height);
  ctx.restore();
}

// Bandeira do país do partido, em selo: moldura branca de `border` px, bandeira cortada para preencher o resto.
function drawBadge(ctx: CanvasRenderingContext2D, image: HTMLImageElement, rect: CanvasRect, radius: number, border: number, shadow: boolean) {
  ctx.save();
  if (shadow) {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
  }
  roundedRectPath(ctx, rect, radius);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();
  const inner = { x: rect.x + border, y: rect.y + border, width: rect.width - border * 2, height: rect.height - border * 2 };
  ctx.save();
  roundedRectPath(ctx, inner, Math.max(0, radius - border));
  ctx.clip();
  drawCover(ctx, image, inner, 0.5);
  ctx.restore();
}

// Logo de partido num círculo branco, inteiro (sem corte), com uma pequena margem.
function drawLogoRound(ctx: CanvasRenderingContext2D, image: HTMLImageElement, rect: CanvasRect) {
  ctx.beginPath();
  ctx.ellipse(rect.x + rect.width / 2, rect.y + rect.height / 2, rect.width / 2, rect.height / 2, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.clip();
  const pad = rect.width * 0.14;
  const scale = Math.min((rect.width - pad * 2) / image.naturalWidth, (rect.height - pad * 2) / image.naturalHeight);
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;
  ctx.drawImage(image, rect.x + (rect.width - width) / 2, rect.y + (rect.height - height) / 2, width, height);
}

interface MosaicCell {
  src: string;
  /** 'cover' preenche a célula (retratos e bandeiras); 'contain' mostra o logo inteiro sobre branco. */
  fit: 'cover' | 'contain';
}

async function loadMosaic(json: string): Promise<{ cell: MosaicCell; image: HTMLImageElement | null }[]> {
  const cells = JSON.parse(json) as MosaicCell[];
  return Promise.all(cells.map(async (cell) => ({ cell, image: await loadImage(cell.src).catch(() => null) })));
}

// Quadrado 2x2 da época mais compatível: até 4 imagens, recortado com cantos de 26px.
function drawMosaic(ctx: CanvasRenderingContext2D, items: { cell: MosaicCell; image: HTMLImageElement | null }[], rect: CanvasRect) {
  ctx.save();
  roundedRectPath(ctx, rect, 26);
  ctx.clip();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
  const width = rect.width / 2;
  const height = rect.height / 2;
  items.slice(0, 4).forEach(({ cell, image }, index) => {
    if (!image) return;
    const slot = { x: rect.x + (index % 2) * width, y: rect.y + Math.floor(index / 2) * height, width, height };
    ctx.save();
    ctx.beginPath();
    ctx.rect(slot.x, slot.y, slot.width, slot.height);
    ctx.clip();
    if (cell.fit === 'contain') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(slot.x, slot.y, slot.width, slot.height);
      const pad = 10;
      const scale = Math.min((slot.width - pad * 2) / image.naturalWidth, (slot.height - pad * 2) / image.naturalHeight);
      const w = image.naturalWidth * scale;
      const h = image.naturalHeight * scale;
      ctx.drawImage(image, slot.x + (slot.width - w) / 2, slot.y + (slot.height - h) / 2, w, h);
    } else {
      drawCover(ctx, image, slot, 0.25);
    }
    ctx.restore();
  });
  ctx.restore();
}

// Esmaecido leve na cor do cartão, subindo da base da foto até um pouco abaixo da metade.
function drawBottomFade(ctx: CanvasRenderingContext2D, rect: CanvasRect, color: string) {
  const gradient = ctx.createLinearGradient(0, rect.y, 0, rect.y + rect.height);
  gradient.addColorStop(0.5, rgba(color, 0));
  gradient.addColorStop(0.78, rgba(color, 0.3));
  // No cartão claro a foto termina exatamente na cor da caixa; com transparência, a borda dela vira uma linha cinza.
  const light = color === LIGHT_CARD.box;
  gradient.addColorStop(1, rgba(color, light ? 1 : 0.75));
  ctx.fillStyle = gradient;
  ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
}

/** Retângulo com só os dois cantos da esquerda arredondados. */
function roundedLeftPath(ctx: CanvasRenderingContext2D, rect: CanvasRect, radius: number) {
  const { x, y, width, height } = rect;
  ctx.beginPath();
  ctx.moveTo(x + width, y);
  ctx.lineTo(x + radius, y);
  ctx.quadraticCurveTo(x, y, x, y + radius);
  ctx.lineTo(x, y + height - radius);
  ctx.quadraticCurveTo(x, y + height, x + radius, y + height);
  ctx.lineTo(x + width, y + height);
  ctx.closePath();
}

/** Retângulo com só os dois cantos de cima arredondados. */
function roundedTopPath(ctx: CanvasRenderingContext2D, rect: CanvasRect, radius: number) {
  const { x, y, width, height } = rect;
  ctx.beginPath();
  ctx.moveTo(x, y + height);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height);
  ctx.closePath();
}

// Retrato: foto com leve contraste, véu da categoria (multiply) e degradê até
// a cor base na parte de baixo, recortado com cantos arredondados.
function drawPortrait(ctx: CanvasRenderingContext2D, image: HTMLImageElement | null, rect: CanvasRect, base: string) {
  const layer = document.createElement('canvas');
  layer.width = Math.round(rect.width);
  layer.height = Math.round(rect.height);
  const lctx = layer.getContext('2d');
  if (!lctx) {
    return;
  }
  const local = { x: 0, y: 0, width: layer.width, height: layer.height };

  lctx.fillStyle = mixHex(base, '#000000', 0.7);
  lctx.fillRect(0, 0, layer.width, layer.height);
  if (image) {
    drawCover(lctx, image, local, 0.15);
    adjustContrastBrightness(lctx, layer.width, layer.height, 1.1, 0.92);
    lctx.save();
    lctx.globalCompositeOperation = 'multiply';
    lctx.globalAlpha = 0.5;
    lctx.fillStyle = base;
    lctx.fillRect(0, 0, layer.width, layer.height);
    lctx.restore();
  }
  const gradient = lctx.createLinearGradient(0, 0, 0, layer.height);
  gradient.addColorStop(0.3, rgba(base, 0));
  gradient.addColorStop(0.58, rgba(base, 0.6));
  gradient.addColorStop(0.86, rgba(base, 0.97));
  gradient.addColorStop(1, rgba(base, 0.97));
  lctx.fillStyle = gradient;
  lctx.fillRect(0, 0, layer.width, layer.height);

  ctx.save();
  roundedRectPath(ctx, rect, 36);
  ctx.clip();
  ctx.drawImage(layer, rect.x, rect.y, rect.width, rect.height);
  ctx.restore();
}

// Equivalente ao filter: contrast() brightness() do CSS, feito em pixels
// porque ctx.filter não existe em Safaris mais antigos.
function adjustContrastBrightness(ctx: CanvasRenderingContext2D, width: number, height: number, contrast: number, brightness: number) {
  try {
    const data = ctx.getImageData(0, 0, width, height);
    const px = data.data;
    for (let i = 0; i < px.length; i += 4) {
      for (let c = 0; c < 3; c += 1) {
        const v = ((px[i + c] / 255 - 0.5) * contrast + 0.5) * brightness * 255;
        px[i + c] = v < 0 ? 0 : v > 255 ? 255 : v;
      }
    }
    ctx.putImageData(data, 0, 0);
  } catch {
    // Canvas contaminado: segue sem o ajuste, a foto ainda aparece.
  }
}

// object-fit: cover, com o ponto vertical de foco em `focusY` (0 = topo).
function drawCover(ctx: CanvasRenderingContext2D, image: HTMLImageElement, rect: CanvasRect, focusY: number) {
  const scale = Math.max(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;
  ctx.drawImage(
    image,
    rect.x + (rect.width - width) / 2,
    rect.y + (rect.height - height) * focusY,
    width,
    height
  );
}

function roundedRectPath(ctx: CanvasRenderingContext2D, rect: CanvasRect, radius: number) {
  const { x, y, width, height } = rect;
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
