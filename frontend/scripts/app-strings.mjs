// Textos do app reaproveitados pelas páginas estáticas, lidos direto de
// src/i18n/pt.ts e en.ts (explicação de cada eixo, usada no helper "?" das barras),
// para não manter uma cópia própria.
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Normaliza CRLF: num checkout no Windows o arquivo vem com \r\n e os marcadores abaixo não casariam.
const read = (file) =>
  readFileSync(join(dirname(fileURLToPath(import.meta.url)), '../src/i18n', file), 'utf8').replace(/\r\n/g, '\n');

// Cada dicionário (pt.ts e en.ts) tem um bloco `axisExplanations: { ... }` com entradas `id: 'texto'`.
function explanationBlock(file) {
  const source = read(file);
  const marker = 'axisExplanations: {\n';
  const start = source.indexOf(marker);
  if (start === -1) throw new Error(`app-strings: bloco axisExplanations não encontrado em ${file}`);
  const end = source.indexOf('\n  },', start);
  const body = source.slice(start + marker.length, end);
  const entries = {};
  for (const m of body.matchAll(/(\w+):\s*'((?:[^'\\]|\\.)*)'/g)) entries[m[1]] = m[2].replace(/\\'/g, "'");
  return entries;
}

// Dicionário inteiro de um idioma: o .ts é transpilado em memória (só tem `import type`, que some) e importado. Funciona em
// qualquer versão do Node, sem depender de suporte nativo a TypeScript.
async function loadDictionary(file, exportName) {
  const { outputText } = ts.transpileModule(read(file), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } });
  const module = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
  return module[exportName];
}

const enDictionary = await loadDictionary('en.ts', 'en');
/** Textos do app por idioma; o que faltar em es/de vem do inglês (como no app). */
export const APP_DICTIONARY = {
  pt: await loadDictionary('pt.ts', 'pt'),
  en: enDictionary,
  es: { ...enDictionary, ...(await loadDictionary('es.ts', 'es')) },
  de: { ...enDictionary, ...(await loadDictionary('de.ts', 'de')) },
  it: { ...enDictionary, ...(await loadDictionary('it.ts', 'it')) },
  ru: { ...enDictionary, ...(await loadDictionary('ru.ts', 'ru')) },
  fr: { ...enDictionary, ...(await loadDictionary('fr.ts', 'fr')) },
  zh: { ...enDictionary, ...(await loadDictionary('zh.ts', 'zh')) },
  hi: { ...enDictionary, ...(await loadDictionary('hi.ts', 'hi')) },
  ja: { ...enDictionary, ...(await loadDictionary('ja.ts', 'ja')) }
};

const en = explanationBlock('en.ts');
export const AXIS_EXPLANATIONS = {
  pt: explanationBlock('pt.ts'),
  en,
  es: { ...en, ...explanationBlock('es.ts') },
  de: { ...en, ...explanationBlock('de.ts') },
  it: { ...en, ...explanationBlock('it.ts') },
  ru: { ...en, ...explanationBlock('ru.ts') },
  fr: { ...en, ...explanationBlock('fr.ts') },
  zh: { ...en, ...explanationBlock('zh.ts') },
  hi: { ...en, ...explanationBlock('hi.ts') },
  ja: { ...en, ...explanationBlock('ja.ts') }
};
