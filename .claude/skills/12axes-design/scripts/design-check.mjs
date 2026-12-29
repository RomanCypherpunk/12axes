// Confere o padrão de design do 12 Axes só no que mudou: o CSS antigo não acusa, o novo precisa seguir.
// Rodar de dentro do repositório:
//   node design-check.mjs                      mudanças ainda não commitadas (compara com HEAD)
//   node design-check.mjs --base origin/main   tudo o que o branch mudou
//   node design-check.mjs --tudo               quanto ainda falta migrar no projeto
// Exceção justificada: comentário /* design: motivo */ na mesma linha.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

let ROOT;
try {
  ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
} catch {
  console.error('Rode de dentro do repositório do 12 Axes.');
  process.exit(2);
}
const args = process.argv.slice(2);

// Cards exportados e PDF têm medidas próprias; tokens.css é onde os valores moram.
const SKIP = /(ShareCard|sectionShareParts|shareImage|fullShare)|styles\/(tokens|report)\.css$|components\/report\/|\.test\.|\/data\/|\/i18n\//;
const WATCH = /^frontend\/(src\/.*\.(css|tsx)|scripts\/.*\.css)$/;

const SIZES = new Set([12, 14, 16, 18, 20, 22, 28, 34, 44, 48, 64]);
const RADII = new Set([0, 8, 14, 24, 999]);
const SPACES = new Set([0, 4, 8, 12, 16, 24, 32, 48, 64, 96]);
const BREAKS = new Set([719, 720, 979, 980, 1259, 1260]);
const COLORS = new Set(
  ('f4f1e8 fbf9f3 ece8dc e2ddcf 101010 5b5a55 102e24 880912 1b4234 dde7e1 bfd1c6 e7a9a4 830214 ecd5d8 035732 d5ece2 4b5058 dde0e3 ' +
    '2d4778 d6e0f2 001743 d5dae6 4b2a63 e2d5ec 946201 f0e4c8 2b2b2b e2dfd8 ebc3c6 f3dedf a8333b e5e0d2 d6e5dc 2f6d52 b4d0c1 ' +
    '121513 1a1e1b 232824 2d332f a9a79c 5fb08e e0626b 287153 348264 1e3329 5a1e23 3d2224 1f3a2e 265442 c0343f 2e8f65 7cc4a5').split(' ')
);

const px = (text) => {
  const match = /^(-?\d*\.?\d+)(px|rem)?$/.exec(text);
  return match ? Number(match[1]) * (match[2] === 'rem' ? 16 : 1) : null;
};
const offScale = (value, scale) => value.split(/[\s/]+/).some((part) => px(part) !== null && !scale.has(px(part)));

const RULES = [
  [/font-size:\s*([^;}]+)/g, (v) => (/^clamp/.test(v) ? true : offScale(v, SIZES)), 'tamanho de fonte fora da escala; use --t-*'],
  [/border(?:-\w+){0,2}-radius:\s*([^;}]+)/g, (v) => offScale(v, RADII), 'canto fora da lista; use --r-p, --r-m, --r-g ou --r-pilula'],
  [/(?<![-\w])gap:\s*([^;}]+)/g, (v) => offScale(v, SPACES), 'espaço fora da lista; use --e-*'],
  [/box-shadow:\s*([^;}]+)/g, (v) => !/^(none|inherit|var\(--(flutua|objeto)\)|0 0 0 \d)/.test(v), 'sombra só com --flutua ou --objeto'],
  [/text-transform:\s*(uppercase)/g, () => true, 'maiúsculas por CSS não são usadas na interface'],
  [/letter-spacing:\s*([^;}]+)/g, (v) => parseFloat(v) > 0, 'espaçamento positivo entre letras não é usado'],
  [/((?:linear|radial|conic)-gradient)\(/g, () => true, 'degradê só na bússola; use cor sólida'],
  [/(backdrop-filter):\s*(?!none)/g, () => true, 'vidro fosco não é usado'],
  [/border-(?:left|right|top):\s*([^;}]+)/g, (v) => px(v.split(' ')[0]) > 2, 'faixa colorida na borda não é usada'],
  [/@media[^{]*?width:\s*(\d+px)/g, (v) => !BREAKS.has(px(v)), 'quebra de tela fora de 720, 980 e 1260'],
  [/(?<=:[^;{}]*)#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b(?=[^{}]*[;}])/gi, (v) => !COLORS.has(v.toLowerCase()), 'cor fora da paleta; use as variáveis de tokens.css']
];

/** Violações de um texto: [{ line, value, message }]. */
function scan(text) {
  const clean = text.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '));
  const found = [];
  const raw = text.split('\n');
  for (const [pattern, broken, message] of RULES) {
    for (const match of clean.matchAll(pattern)) {
      const value = match[1].replace(/\s*!important/, '').trim();
      const line = clean.slice(0, match.index).split('\n').length;
      if (broken(value) && !raw[line - 1].includes('/* design:')) found.push({ line, value, message });
    }
  }
  return found.sort((a, b) => a.line - b.line);
}

const git = (...params) => execFileSync('git', ['-C', ROOT, ...params], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] });
const watched = (file) => WATCH.test(file) && !SKIP.test(file);
const read = (file) => {
  try {
    return readFileSync(resolve(ROOT, file), 'utf8');
  } catch {
    return '';
  }
};
const before = (base, file) => {
  try {
    return git('show', `${base}:${file}`);
  } catch {
    return '';
  }
};

/** O que o arquivo tem a mais do que tinha na versão de comparação: mover ou reaproveitar uma linha antiga não acusa. */
function added(file, base) {
  const old = new Map();
  for (const item of scan(before(base, file))) {
    const key = `${item.message}|${item.value}`;
    old.set(key, (old.get(key) ?? 0) + 1);
  }
  const oldLines = new Set(before(base, file).split('\n').map((line) => line.trim()));
  const text = read(file);
  const lines = text.split('\n');
  const items = scan(text);
  const total = new Map();
  for (const item of items) {
    const key = `${item.message}|${item.value}`;
    total.set(key, (total.get(key) ?? 0) + 1);
  }
  return items.filter((item) => {
    const key = `${item.message}|${item.value}`;
    return total.get(key) > (old.get(key) ?? 0) && !oldLines.has(lines[item.line - 1].trim());
  });
}

const print = (file, items) => {
  console.log(file);
  for (const item of items.slice(0, 25)) console.log(`  linha ${item.line}: ${item.value}  ${item.message}`);
  if (items.length > 25) console.log(`  e mais ${items.length - 25}`);
};

if (args.includes('--tudo')) {
  const totals = new Map();
  let sum = 0;
  for (const file of git('ls-files', 'frontend').split('\n').filter(watched)) {
    for (const item of scan(read(file))) {
      totals.set(item.message, (totals.get(item.message) ?? 0) + 1);
      sum += 1;
    }
  }
  for (const [message, count] of [...totals].sort((a, b) => b[1] - a[1])) console.log(String(count).padStart(5), message);
  console.log(String(sum).padStart(5), 'no total');
  process.exit(0);
}

const baseArg = args.indexOf('--base');
const base = baseArg >= 0 ? git('merge-base', args[baseArg + 1], 'HEAD').trim() : 'HEAD';
const files = [...new Set([...git('diff', '--name-only', base).split('\n'), ...git('ls-files', '--others', '--exclude-standard').split('\n')])].filter(watched);
let failed = 0;
for (const file of files) {
  const items = added(file, base);
  if (items.length) print(file, items);
  failed += items.length;
}
console.log(failed ? `\n${failed} fora do padrão. Regras em references/padrao-de-design.md.` : `Design conferido: ${files.length} arquivo(s) alterado(s), nada fora do padrão.`);
process.exit(failed ? 1 : 0);
