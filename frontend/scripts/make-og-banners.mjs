// Gera os banners de compartilhamento (og:image) por idioma em public/og/<lang>.png, no desenho de public/logo.png:
// fundo de papel, logo, título em quatro linhas (as últimas em verde) e as quatro fotos à direita. As fotos e o logo
// são recortados do próprio logo.png; só o título muda. Rode à mão quando o texto mudar: `node scripts/make-og-banners.mjs`.
import sharp from 'sharp';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fontsource = (pkg, file) => path.join(root, 'node_modules/@fontsource', pkg, 'files', file);
const win = (file) => path.join(process.env.WINDIR ?? 'C:/Windows', 'Fonts', file);

const PAPER = { r: 245, g: 242, b: 232 };
const INK = '#141414';
const GREEN = '#065930';
const W = 1200;
const H = 675;
const TEXT_X = 68;
const TEXT_CENTER_Y = 369;
const TEXT_MAX_WIDTH = 500;
const LINE_SPACING = -35; // Poppins tem entrelinha natural de 1,5em; -0,5em deixa 1,0 (igual ao Canva)
// Espaçamento entre letras em em (negativo = mais junto). No hindi fica 0 para não desfazer as conjunções do devanágari.
const LETTER_SPACING = -0.045; // em (-45 no Canva)

// `green`: quantas linhas finais ficam em verde. `font`: nome da família e arquivo; `size`: tamanho máximo (reduzido se a linha não couber).
const LANGS = {
  en: { lines: ['Do you really', 'know your', 'political', 'ideology?'], green: 2, ...latin() },
  pt: { lines: ['Você realmente', 'conhece sua', 'ideologia', 'política?'], green: 2, ...latin() },
  es: { lines: ['¿Realmente', 'conoces tu', 'ideología', 'política?'], green: 2, ...latin() },
  de: { lines: ['Kennst du', 'wirklich deine', 'politische', 'Ideologie?'], green: 2, ...latin() },
  it: { lines: ['Conosci', 'davvero la tua', 'ideologia', 'politica?'], green: 2, ...latin() },
  fr: { lines: ['Connais-tu', 'vraiment ton', 'idéologie', 'politique ?'], green: 2, ...latin() },
  ru: { lines: ['Вы правда', 'знаете свою', 'политическую', 'идеологию?'], green: 2, font: 'Manrope Bold', fontfile: fontsource('manrope', 'manrope-cyrillic-700-normal.woff'), size: 64 },
  zh: { lines: ['你真的了解', '自己的', '政治意识', '形态吗？'], green: 2, font: 'Microsoft YaHei UI Bold', fontfile: win('msyhbd.ttc'), size: 66 },
  hi: { lines: ['क्या आप सच में', 'अपनी राजनीतिक', 'विचारधारा को', 'जानते हैं?'], green: 2, font: 'Nirmala UI Bold', fontfile: win('NIRMALAB.TTF'), size: 58 },
  ja: { lines: ['あなたは本当に', '自分の政治', 'イデオロギーを', '知っていますか？'], green: 2, font: 'Yu Gothic Bold', fontfile: win('YuGothB.ttc'), size: 60 }
};

function latin() {
  return { font: 'Poppins Medium', fontfile: fontsource('poppins', 'poppins-latin-500-normal.woff'), size: 70 };
}

/** O libvips só abre fontes TTF/OTF: converte um .woff (WOFF 1, tabelas com zlib) do @fontsource para um TTF temporário. */
function woffToTtf(file) {
  const out = path.join(os.tmpdir(), `${path.basename(file, '.woff')}.ttf`);
  if (existsSync(out)) return out;
  const buf = readFileSync(file);
  const flavor = buf.readUInt32BE(4);
  const count = buf.readUInt16BE(12);
  const tables = [];
  for (let i = 0; i < count; i++) {
    const at = 44 + i * 20;
    const [tag, offset, compLength, origLength, checksum] = [buf.toString('latin1', at, at + 4), buf.readUInt32BE(at + 4), buf.readUInt32BE(at + 8), buf.readUInt32BE(at + 12), buf.readUInt32BE(at + 16)];
    const data = buf.subarray(offset, offset + compLength);
    tables.push({ tag, checksum, data: compLength < origLength ? zlib.inflateSync(data) : data });
  }
  const header = Buffer.alloc(12 + count * 16);
  header.writeUInt32BE(flavor, 0);
  header.writeUInt16BE(count, 4);
  const pow = 2 ** Math.floor(Math.log2(count));
  header.writeUInt16BE(pow * 16, 6);
  header.writeUInt16BE(Math.log2(pow), 8);
  header.writeUInt16BE(count * 16 - pow * 16, 10);
  let offset = header.length;
  const parts = [header];
  tables.forEach((table, i) => {
    const at = 12 + i * 16;
    header.write(table.tag, at, 'latin1');
    header.writeUInt32BE(table.checksum, at + 4);
    header.writeUInt32BE(offset, at + 8);
    header.writeUInt32BE(table.data.length, at + 12);
    const padded = Buffer.concat([table.data, Buffer.alloc((4 - (table.data.length % 4)) % 4)]);
    parts.push(padded);
    offset += padded.length;
  });
  writeFileSync(out, Buffer.concat(parts));
  return out;
}

const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

async function title(lang) {
  const { lines, green, font, size } = LANGS[lang];
  const fontFile = LANGS[lang].fontfile.endsWith('.woff') ? woffToTtf(LANGS[lang].fontfile) : LANGS[lang].fontfile;
  if (!existsSync(fontFile)) throw new Error(`Fonte não encontrada: ${fontFile}`);
  // O maior tamanho (até `size`) em que a linha mais larga cabe.
  for (let px = size; px >= 30; px -= 2) {
    const markup = lines.map((line, i) => `<span foreground="${i >= lines.length - green ? GREEN : INK}"${lang === 'hi' ? '' : ` letter_spacing="${Math.round(LETTER_SPACING * px * 1024)}"`}>${esc(line)}</span>`).join('\n');
    const image = await sharp({ text: { text: markup, rgba: true, font: `${font} ${px}`, fontfile: fontFile, dpi: 72, spacing: Math.round(LINE_SPACING * (LANGS[lang].font.startsWith("Poppins") ? px / 70 : 0)), align: 'left' } }).png().toBuffer({ resolveWithObject: true });
    if (image.info.width <= TEXT_MAX_WIDTH) return image;
  }
  throw new Error(`Título largo demais: ${lang}`);
}

const source = path.join(root, 'public/logo.png');
const raw = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const differs = (x, y) => {
  const i = (y * raw.info.width + x) * 4;
  return Math.abs(raw.data[i] - PAPER.r) + Math.abs(raw.data[i + 1] - PAPER.g) + Math.abs(raw.data[i + 2] - PAPER.b) > 24;
};
function bbox(x0, y0, x1, y1) {
  let minX = x1, minY = y1, maxX = x0, maxY = y0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (differs(x, y)) { minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y); }
  return { left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
}
const tiles = bbox(560, 0, W, H);
const logo = bbox(40, 140, 400, 215);
const tilesImage = await sharp(source).extract(tiles).toBuffer();
const logoImage = await sharp(source).extract(logo).toBuffer();

mkdirSync(path.join(root, 'public/og'), { recursive: true });
for (const lang of Object.keys(LANGS)) {
  const text = await title(lang);
  const top = Math.round(TEXT_CENTER_Y - text.info.height / 2);
  await sharp({ create: { width: W, height: H, channels: 3, background: PAPER } })
    .composite([
      { input: tilesImage, left: tiles.left, top: tiles.top },
      { input: logoImage, left: logo.left, top: logo.top },
      { input: text.data, left: TEXT_X, top }
    ])
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, 'public/og', `${lang}.png`));
  console.log(lang, `${text.info.width}x${text.info.height}`, 'top', top);
}
console.log('tiles', tiles, 'logo', logo);
