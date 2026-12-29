// Quantas ideologias há em cada espectro e três exemplos conhecidos, por idioma, para a seção "espectro" da home.
// Lê o catálogo do backend e gera src/data/spectrumCatalog.json. Roda junto com `npm run compass`.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = resolve(ROOT, '../backend/src/main/resources/data');
const read = (file) => JSON.parse(readFileSync(join(DATA, file), 'utf8'));

// Id do espectro na home -> categoria no catálogo e os exemplos mostrados.
const SPECTRUM = {
  'left-radical': ['Esquerda Radical', ['marxismo-leninismo', 'comunismo-maoista', 'socialismo-stalinista']],
  left: ['Esquerda', ['social-democracia', 'socialismo-democratico', 'trabalhismo']],
  center: ['Centro', ['liberalismo-social', 'democracia-crista', 'ordoliberalismo']],
  right: ['Direita', ['conservadorismo', 'liberalismo', 'nacionalismo']],
  'right-extreme': ['Extrema Direita', ['reacionarismo', 'monarquismo-absoluto', 'alt-right']],
  'third-position': ['Terceira Posição', ['fascismo', 'integralismo-brasileiro', 'corporativismo']],
  libertarian: ['Libertário', ['libertarianismo', 'anarcocapitalismo', 'minarquismo']],
  anarchist: ['Anarquismo', ['anarcocomunismo', 'anarcossindicalismo', 'mutualismo']]
};

const catalog = read('ideologies.json');
const names = { pt: new Map(catalog.map((item) => [item.id, item.name])) };
for (const lang of ['en', 'es', 'de', 'it', 'ru', 'fr', 'zh', 'hi', 'ja']) {
  const file = `i18n/${lang}/ideologies.json`;
  if (existsSync(join(DATA, file))) {
    names[lang] = new Map(read(file).map((item) => [item.id, item.name]));
  }
}

const output = {};
for (const [key, [category, examples]] of Object.entries(SPECTRUM)) {
  for (const id of examples) {
    if (catalog.find((item) => item.id === id)?.category !== category) {
      throw new Error(`spectrum-catalog: ${id} não está em ${category}`);
    }
  }
  output[key] = {
    count: catalog.filter((item) => item.category === category).length,
    examples: Object.fromEntries(Object.entries(names).map(([lang, map]) => [lang, examples.map((id) => map.get(id) ?? names.en.get(id))]))
  };
}
writeFileSync(join(ROOT, 'src/data/spectrumCatalog.json'), `${JSON.stringify(output)}\n`);
