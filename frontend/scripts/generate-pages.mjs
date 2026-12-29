// Gera páginas estáticas de SEO (ideologias, países, personalidades) em PT, EN, ES, DE, IT, RU e FR
// a partir dos JSONs do backend. Roda após o `vite build` e escreve direto em dist/.
// Fonte estrutural: backend/src/main/resources/data (PT). Textos EN vêm dos
// overlays em data/i18n/<lang>/*.json (chaveados por id; fallback: EN usa PT, ES, DE, IT, RU e FR usam EN).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { availableParallelism } from 'node:os';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { IDEOLOGIES_CSS } from './ideologies-index.mjs';
import { yearText } from './year-text.mjs';
import { SITE_HEADER_CSS } from './site-header.mjs';
import { writeTreeData } from './tree-data.mjs';
import { writeSearchIndex } from './site-search.mjs';
import { personalitiesIndexPage, PERSONALITIES_CSS } from './personalities-index.mjs';
import { PROFILE_CSS } from './personality-page.mjs';
import { buildWikiServer, loadWikiServer, wikiAssets, wikiIndexPage, wikiProfilePage, wikiArchetypesPage, wikiIdealCountriesPage, wikiValuesIndexPage, WIKI_SHELL_CSS } from './wiki-ssr.mjs';
import { COUNTRY_PAGE_CSS } from './country-page.mjs';
import { COUNTRIES_CSS } from './countries-index.mjs';
import { booksIndexPage, BOOKS_CSS } from './books-index.mjs';
import { PARTIES_CSS } from './parties-index.mjs';
import { PARTY_PAGE_CSS } from './party-page.mjs';
import { policyPages, POLICY_CSS } from './policy-pages.mjs';
import { cdnifyHtml, cdnifyShareImage } from './cdn.mjs';
import { APP_DICTIONARY } from './app-strings.mjs';
import { ARCHETYPES } from '../src/data/archetypes.ts';
import { ES } from './locales/es.mjs';
import { DE } from './locales/de.mjs';
import { IT } from './locales/it.mjs';
import { RU } from './locales/ru.mjs';
import { FR } from './locales/fr.mjs';
import { ZH } from './locales/zh.mjs';
import { HI } from './locales/hi.mjs';
import { JA } from './locales/ja.mjs';

// O React só é carregado depois daqui (import dinâmico do servidor da wiki). Em modo de desenvolvimento a renderização
// fica bem mais lenta e o HTML sai igual; atribuição direta porque o vitest repassa NODE_ENV=test para este processo.
process.env.NODE_ENV = 'production';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const DATA_DIR = resolve(ROOT, '../backend/src/main/resources/data');
const CATALOGUE_ONLY = process.argv.includes('--catalogue-only');
// O Cloudflare Pages (que define CF_PAGES) só serve os arquivos que o HTML da Vercel pede a ele. Lá as páginas não são
// geradas: eram quase 90% dos arquivos do deploy, e o plano aceita no máximo 20 mil.
const ASSETS_ONLY = Boolean(process.env.CF_PAGES);
const DIST = join(ROOT, CATALOGUE_ONLY ? 'node_modules/.cache/catalogue-pages' : 'dist');
const SITE = 'https://12axes.vercel.app';
const GOOGLE_ANALYTICS_SNIPPET = `<!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-JF63DF6BNM"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-JF63DF6BNM');
    </script>`;

const readJson = (path) => JSON.parse(readFileSync(join(DATA_DIR, path), 'utf8'));

const baseAxes = readJson('axes.json');
const baseIdeologies = readJson('ideologies.json');
const baseCountries = readJson('countries.json');
const basePersonalities = readJson('personalities.json');
const baseParties = readJson('parties.json');
const baseBooks = readJson('books.json');
const ideologyProfiles = new Map(readJson('ideology-profiles.json').map((p) => [p.ideologyId, p.vector]));
const countryProfiles = new Map(readJson('countries-profiles.json').map((p) => [p.countryId, p.vector]));
const personalityProfiles = new Map(readJson('personality-profiles.json').map((p) => [p.personalityId, p.vector]));
const partyProfiles = new Map(readJson('parties-profiles.json').map((p) => [p.partyId, p.vector]));

function overlay(base, locale, file) {
  if (locale === 'pt') return base;
  const source = locale === 'en' ? base : overlay(base, 'en', file);
  const path = join(DATA_DIR, 'i18n', locale, file);
  if (!existsSync(path)) {
    console.warn(`[i18n] overlay ausente: ${locale}/${file} — usando ${locale === 'en' ? 'PT' : 'EN'}`);
    return source;
  }
  const byId = new Map(JSON.parse(readFileSync(path, 'utf8')).map((item) => [item.id, item]));
  return source.map((item) => {
    const tr = byId.get(item.id);
    if (!tr && locale === 'en') console.warn(`[i18n] sem tradução ${locale}: ${file} → ${item.id} (fallback PT)`);
    return tr ? { ...item, ...tr } : item;
  });
}

const STR = {
  pt: {
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    prefix: '',
    home: 'Início',
    navBooks: 'Livros',
    navArchetypes: 'Arquétipos',
    navIdealCountry: 'País ideal',
    navValues: 'Valores',
    navIdeologies: 'Ideologias',
    navCountries: 'Países',
    navCompare: 'Comparar',
    compareHref: '/compare',
    navPersonalities: 'Personalidades',
    navParties: 'Partidos',
    navWebView: 'Visualização em teia',
    navStart: 'Começar',
    navCatalog: 'Catálogo',
    takeTheTest: 'Fazer o teste',
    axesTitle: 'Perfil nos 12 eixos',
    ctaTitle: 'E você, onde está no espectro político?',
    ctaText: 'Responda ao quiz e descubra suas compatibilidades com ideologias, países e personalidades nos 12 eixos.',
    currentCountry: 'País atual',
    historicalRegime: (period) => `Regime histórico${period ? ` · ${period}` : ''}`,
    flagAlt: (name) => `Bandeira: ${name}`,
    imageSource: 'Fonte da imagem',
    homeAria: '12 Axes — página inicial',
    balanced: 'Equilibrado',
    intensity: ['Equilibrado', 'Inclinado', 'Forte', 'Muito forte'],
    subjectPrefix: (name, kind) => (kind === 'ideology' ? `o ${name}` : name),
    ideologyTitle: (name) => `${name} — o que é e posição nos 12 eixos políticos | 12 Axes`,
    countryTitle: (name) => `${name} — perfil político nos 12 eixos | 12 Axes`,
    personalityTitle: (name) => `${name} — posição política nos 12 eixos | 12 Axes`,
    partyTitle: (name) => `${name} — perfil político nos 12 eixos | 12 Axes`,
    partyHeadline: (name) => `${name} — perfil político nos 12 eixos`,
    ideologyHeadline: (name) => `${name} — posição política nos 12 eixos`,
    countryHeadline: (name) => `${name} — perfil político nos 12 eixos`,
    ideologiesIndexTitle: (n) => `Ideologias políticas: lista completa com ${n} correntes | 12 Axes`,
    ideologiesIndexDesc: (n) => `Lista completa de ${n} ideologias políticas, do comunismo ao libertarianismo, com posição em 12 eixos. Descubra a sua no teste político 12 Axes, grátis e rápido.`,
    ideologiesIndexHeading: 'Ideologias políticas',
    countriesIndexTitle: (n) => `Perfis políticos de ${n} países e regimes históricos | 12 Axes`,
    countriesIndexDesc: (n) => `Compare o perfil político de ${n} países e regimes históricos em 12 eixos. Descubra qual país é compatível com você no teste político 12 Axes, grátis.`,
    countriesIndexHeading: 'Países e regimes',
    personalitiesIndexTitle: (n) => `${n} personalidades políticas e suas posições | 12 Axes`,
    personalitiesIndexDesc: (n) => `Veja a posição política de ${n} personalidades em 12 eixos. Descubra qual personalidade é compatível com você no teste político 12 Axes, grátis e rápido.`,
    personalitiesIndexHeading: 'Personalidades políticas',
    partiesIndexTitle: (n) => `${n} partidos, movimentos e organizações políticas e suas posições | 12 Axes`,
    partiesIndexDesc: (n) => `Compare o perfil de ${n} partidos, movimentos, casas dinásticas e organizações em 12 eixos, com o país associado a cada um. Descubra qual combina com você no teste político 12 Axes, grátis.`,
    partiesIndexHeading: 'Partidos e organizações',
    booksIndexTitle: (n) => `Livros políticos e filosóficos: ${n} obras essenciais | 12 Axes`,
    booksIndexDesc: (n) => `Biblioteca com ${n} obras fundamentais de política, filosofia e economia escritas pelas personalidades mapeadas no 12 Axes, com perfil em 12 eixos.`,
    booksIndexHeading: 'Livros e autores políticos'
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    prefix: '/en',
    home: 'Home',
    navBooks: 'Books',
    navArchetypes: 'Archetypes',
    navIdealCountry: 'Ideal country',
    navValues: 'Values',
    navIdeologies: 'Ideologies',
    navCountries: 'Countries',
    navCompare: 'Compare',
    compareHref: '/en/compare',
    navPersonalities: 'Personalities',
    navParties: 'Parties',
    navWebView: 'Web view',
    navStart: 'Start',
    navCatalog: 'Catalog',
    takeTheTest: 'Take the test',
    axesTitle: 'Profile across the 12 axes',
    ctaTitle: 'Where do you stand on the political spectrum?',
    ctaText: 'Take the quiz and discover your compatibility with ideologies, countries, and personalities across the 12 axes.',
    currentCountry: 'Modern country',
    historicalRegime: (period) => `Historical regime${period ? ` · ${period}` : ''}`,
    flagAlt: (name) => `Flag: ${name}`,
    imageSource: 'Image source',
    homeAria: '12 Axes — home page',
    balanced: 'Balanced',
    intensity: ['Balanced', 'Leaning', 'Strong', 'Very strong'],
    subjectPrefix: (name) => name,
    ideologyTitle: (name) => `${name} — what it is and its position on the 12 political axes | 12 Axes`,
    countryTitle: (name) => `${name} — political profile across the 12 axes | 12 Axes`,
    personalityTitle: (name) => `${name} — political position on the 12 axes | 12 Axes`,
    partyTitle: (name) => `${name} — political profile across the 12 axes | 12 Axes`,
    partyHeadline: (name) => `${name} — political profile across the 12 axes`,
    ideologyHeadline: (name) => `${name} — political position on the 12 axes`,
    countryHeadline: (name) => `${name} — political profile across the 12 axes`,
    ideologiesIndexTitle: (n) => `Political ideologies: full list of ${n} currents | 12 Axes`,
    ideologiesIndexDesc: (n) => `Full list of ${n} political ideologies, from communism to libertarianism, with positions on 12 axes. Find yours with the free, fast 12 Axes political test.`,
    ideologiesIndexHeading: 'Political ideologies',
    countriesIndexTitle: (n) => `Political profiles of ${n} countries and historical regimes | 12 Axes`,
    countriesIndexDesc: (n) => `Compare the political profile of ${n} countries and historical regimes across 12 axes. Find which country is compatible with you in the free 12 Axes political test.`,
    countriesIndexHeading: 'Countries and regimes',
    personalitiesIndexTitle: (n) => `${n} political personalities and their positions | 12 Axes`,
    personalitiesIndexDesc: (n) => `See the political position of ${n} personalities across 12 axes. Find which political figure is compatible with you in the free, fast 12 Axes political test.`,
    personalitiesIndexHeading: 'Political personalities',
    partiesIndexTitle: (n) => `${n} political parties, movements and organizations and their positions | 12 Axes`,
    partiesIndexDesc: (n) => `Compare the profile of ${n} parties, movements, dynastic houses and organizations across 12 axes, with the country tied to each. Find which one matches you in the free 12 Axes political test.`,
    partiesIndexHeading: 'Parties and organizations',
    booksIndexTitle: (n) => `Political and philosophical books: ${n} essential works | 12 Axes`,
    booksIndexDesc: (n) => `Library of ${n} foundational works in politics, philosophy, and economics written by figures mapped across the 12 Axes, with 12-axis profiles.`,
    booksIndexHeading: 'Political books and authors'
  }
};

STR.es = { ...STR.en, ...ES.site };
STR.de = { ...STR.en, ...DE.site };
STR.it = { ...STR.en, ...IT.site };
STR.ru = { ...STR.en, ...RU.site };
STR.fr = { ...STR.en, ...FR.site };
STR.zh = { ...STR.en, ...ZH.site };
STR.hi = { ...STR.en, ...HI.site };
STR.ja = { ...STR.en, ...JA.site };

const ALL_LOCALES = ['pt', 'en', 'es', 'de', 'it', 'ru', 'fr', 'zh', 'hi', 'ja'];
// `--locales=pt,en` gera só esses idiomas (o servidor de desenvolvimento pede só o que a página aberta usa).
const LOCALES_ARG = process.argv.find((arg) => arg.startsWith('--locales='));
const LOCALES = LOCALES_ARG ? ALL_LOCALES.filter((l) => LOCALES_ARG.slice(10).split(',').includes(l)) : ALL_LOCALES;
// `--only=id,id` gera só esses perfis (as listas continuam completas); usado pelo teste de navegação.
const ONLY_ARG = process.argv.find((arg) => arg.startsWith('--only='));
const ONLY = ONLY_ARG ? new Set(ONLY_ARG.slice(7).split(',')) : null;
const wanted = (list) => (ONLY ? list.filter((item) => ONLY.has(item.id)) : list);

function groupBy(list, keyFn) {
  const map = new Map();
  for (const item of list) {
    const key = keyFn(item);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(item);
  }
  return map;
}

const escapeHtml = (value = '') =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

function truncate(text, max = 158) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

// ── Páginas de índice ───────────────────────────────────────────────────────
function buildIndexes(L) {
  const p = L.s.prefix;
  const n = { i: L.ideologies.length, c: L.countries.length, p: L.personalities.length, b: L.books.length, pa: L.parties.length };

  return [
    booksIndexPage(L, {
      locale: L.locale,
      site: SITE,
      gaSnippet: GOOGLE_ANALYTICS_SNIPPET,
      escapeHtml,
      profiles: personalityProfiles,
      title: L.s.booksIndexTitle(n.b),
      description: L.s.booksIndexDesc(n.b)
    })
  ];
}

// ── Montagem por locale ─────────────────────────────────────────────────────
function buildLocaleContext(locale) {
  const ideologies = overlay(baseIdeologies, locale, 'ideologies.json');
  const countries = overlay(baseCountries, locale, 'countries.json')
    .map((c) => ({ ...c, period: yearText(c.period, locale) }));
  const personalities = overlay(basePersonalities, locale, 'personalities.json')
    .map((p) => ({ ...p, lifespan: yearText(p.lifespan, locale) }));
  const parties = overlay(baseParties, locale, 'parties.json')
    .map((p) => ({ ...p, period: yearText(p.period, locale) }));
  const books = baseBooks.map((b) => ({
    ...b,
    title: (b.title && (b.title[locale] || b.title.en || b.title.pt)) || '',
    searchTitle: (b.title && (locale === 'pt' ? b.title.pt : b.title.en || b.title.pt)) || '',
    url: (b.url && (b.url[locale] || b.url.en || b.url.pt)) || ''
  }));
  // A busca de livros fora do português é na Amazon americana, com o autor em inglês.
  const englishNames = new Map(overlay(basePersonalities, 'en', 'personalities.json').map((p) => [p.id, p.name]));
  return {
    locale,
    s: STR[locale],
    storeAuthorName: (author) => (locale !== 'pt' && locale !== 'en' ? englishNames.get(author.id) ?? author.name : author.name),
    axes: overlay(baseAxes, locale, 'axes.json'),
    ideologies,
    countries,
    personalities,
    parties,
    // Tipo canônico (valor fechado em PT) de cada perfil: o overlay EN traduz o rótulo da categoria.
    partyKindById: new Map(baseParties.map((p) => [p.id, p.category])),
    books,
    countryById: new Map(countries.map((c) => [c.id, c])),
    personalityById: new Map(personalities.map((p) => [p.id, p])),
    ideologiesByCountry: groupBy(ideologies, (i) => i.countryId),
    ideologiesByPersonality: groupBy(ideologies, (i) => i.personalityId)
  };
}

function writePage(prefix, { basePath, html }) {
  const file = join(DIST, `${(prefix + basePath).replace(/^\//, '')}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, cdnifyHtml(html));
  return prefix + basePath;
}

// ── Homes /en, /es, /de e /br ─────────────────────────────────────────────────────────
// dist/en.html: cópia do index compilado com todo o SEO trocado para inglês
// (título, description, OG, JSON-LD) e canonical próprio — é o que o Google
// mostra para quem busca em inglês. dist/br.html: cópia fiel do index (o
// canonical continua apontando para /, então não cria conteúdo duplicado);
// o idioma forçado em ambos vem do caminho, resolvido pelo app.
function replaceBetween(html, startMarker, endMarker, replacement) {
  const start = html.indexOf(startMarker);
  const end = html.indexOf(endMarker, start);
  if (start === -1 || end === -1) {
    throw new Error(`Marcador não encontrado no index.html: ${startMarker} … ${endMarker}`);
  }
  return html.slice(0, start) + replacement + html.slice(end);
}

const HOME_EN = {
  copyright: '© 2026 12 Axes. All rights reserved',
  title: "Free Political Test: What's Your Political Ideology? | 12 Axes",
  description: 'The free, fast and accurate 12 Axes political test. Find your ideology, country and political figure match across 12 axes, with a political compass.',
  keywords: 'political test, free political test, what is my political ideology, which political ideology am I, political ideology quiz, political quiz, ideology test, political ideology, find your ideology, find your compatible ideology, find your compatible country, find your compatible political figure, political spectrum, political compass, political coordinates, political compass test, 12 axes, 12 axes political test, 12axes, 12 axes quiz, left, right, center, liberalism, conservatism, progressivism, libertarianism, socialism, capitalism',
  languageName: 'English',
  ogLocale: 'en_US',
  ogDescription: 'A complete, free political quiz: find your political ideology, compatible country and political figure across 12 axes, with a political compass and full spectrum.',
  twitterDescription: 'A free, fast political test: find your ideology, country and political figure match across 12 axes, with a political compass.',
  ogImageAlt: '12 Axes logo — a 12-axis political test',
  alternateName: ['12 Axes Political Quiz', '12 Axes Ideology Test', '12 Axes Political Test', '12 Axes Political Compass', '12 Axes Quiz'],
  appDescription: 'A free, fast and complete political test and ideology quiz that maps your position across 12 axes and shows your compatible ideology, country and political figure, with a political compass and spectrum.',
  featureList: [
      'Free political test with 36, 60 or 240 questions',
      'Result across 12 political axes',
      'Compatible political ideology',
      'Compatible country and historical regime',
      'Compatible political figure',
      'Political compass with socialism × capitalism and authority × liberty',
      'Anonymous, no sign-up'
  ],
  about: [
      'Political structure',
      'Democratic representation',
      'Elections',
      'Monarchy',
      'Civil liberties',
      'Immigration',
      'Diplomacy',
      'Intervention',
      'Economic policy',
      'Capitalism',
      'Socialism',
      'Free markets',
      'International trade',
      'Religion in politics',
      'Morality',
      'Technology',
      'Liberalism',
      'Conservatism',
      'Progressivism',
      'Libertarianism'
  ],
  faq: [
      ['Is the test reliable?', 'The 12 Axes political test is reliable as a tool for reading and comparing political positions. It uses questions spread across 12 axes to reduce single-topic bias, but it does not replace study, debate, or academic analysis.'],
      ['How long does it take?', 'The short version takes about 5 minutes. The full version takes roughly 9 minutes. The extreme version, with 240 questions, can take about 30 minutes.'],
      ['Can I retake it?', 'Yes. You can retake the political quiz as many times as you like, including choosing another depth to compare whether your result changes.'],
      ['Is there a right answer?', 'There is no right answer. The ideology test measures preferences about democracy, monarchy, federalism, immigration, religion in politics, economic policy, international trade, liberalism, conservatism, progressivism, and other topics.'],
      ['How does the algorithm calculate?', 'Each answer adds points to a specific pole. The algorithm calculates percentages per axis, compares your ideological vector with the profiles of political currents, countries, and personalities, and returns the highest compatibilities.'],
      ['Does the result change?', 'It can change if your opinions change, if you answer with more nuance, or if you take a longer version. The extreme version tends to reduce fluctuations by using more questions.'],
      ['Is the test scientific?', '12 Axes is not a clinically validated scientific instrument. It is an educational political test, inspired by political spectrum models and ideology quizzes, useful for reflection and comparison.'],
      ['Can I share it?', 'Yes. When you finish, you can share your result to discuss political ideology, the political spectrum, left, right, center, and the 12 axes with other people.'],
      ['Does the test collect data?', 'The test is anonymous and requires no sign-up. Answers are used to calculate the result at quiz time, without asking for your name, email, or personal identification.'],
      ['Can I take it on my phone?', 'Yes. The interface was designed for mobile and desktop, so you can take the political test in your smartphone browser.'],
      ['What is 12 Axes?', '12 Axes is a free political test that measures your position across 12 axes (state structure, representation, liberties, immigration, diplomacy, intervention, economy, economic control, trade, religion, morals and technology) and shows your compatible political ideology, country and political figure.'],
      ['Does 12 Axes have a political compass?', 'Yes. At the end of the result there is a two-axis political compass, socialism × capitalism and authority × liberty, with a progressivism × traditionalism bar. It summarizes your 12 axes visually, but it does not replace the full analysis.'],
      ['How do I find my compatible political ideology?', 'Take the political quiz, with 36, 60 or 240 questions. The result shows the ideologies most compatible with your answers, with the compatibility percentage and the position of each one across the 12 axes.'],
      ['Can I find out which country or political figure matches me?', 'Yes. Besides ideology, the result compares your profile with current countries, historical regimes and political figures, showing the most compatible and the furthest from you.'],
      ['How many questions does the political quiz have?', 'There are three versions: quick, with 36 questions, full, with 60, and extreme, with 240. All cover the same 12 axes; the more questions, the more precise the result tends to be.']
  ]
};

// Cópia do index compilado com todo o SEO trocado para o idioma (título, description, OG, JSON-LD) e canonical próprio.
function homeVariant(index, locale, c) {
  const url = `https://12axes.vercel.app/${locale}`;
  const attr = (text) => String(text).replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  const seoBlock = `<!-- Primary SEO -->
    <title>${c.title}</title>
    <meta
      name="description"
      content="${attr(c.description)}"
    />
    <meta
      name="keywords"
      content="${attr(c.keywords)}"
    />
    <meta name="author" content="12 Axes" />
    <meta name="copyright" content="${attr(c.copyright)}" />
    <meta name="application-name" content="12 Axes" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="language" content="${c.languageName}" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="pt-BR" href="https://12axes.vercel.app/" />
    <link rel="alternate" hreflang="en" href="https://12axes.vercel.app/en" />
    <link rel="alternate" hreflang="es" href="https://12axes.vercel.app/es" />
    <link rel="alternate" hreflang="de" href="https://12axes.vercel.app/de" />
    <link rel="alternate" hreflang="it" href="https://12axes.vercel.app/it" />
    <link rel="alternate" hreflang="ru" href="https://12axes.vercel.app/ru" />
    <link rel="alternate" hreflang="fr" href="https://12axes.vercel.app/fr" />
    <link rel="alternate" hreflang="zh-Hans" href="https://12axes.vercel.app/zh" />
    <link rel="alternate" hreflang="hi" href="https://12axes.vercel.app/hi" />
    <link rel="alternate" hreflang="ja" href="https://12axes.vercel.app/ja" />
    <link rel="alternate" hreflang="x-default" href="https://12axes.vercel.app/en" />

    `;

  const ogBlock = `<!-- Open Graph -->
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="12 Axes" />
    <meta property="og:locale" content="${c.ogLocale}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${attr(c.title)}" />
    <meta
      property="og:description"
      content="${attr(c.ogDescription)}"
    />
    <meta property="og:image" content="https://12axes.vercel.app/og/${locale}.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="675" />
    <meta property="og:image:alt" content="${attr(c.ogImageAlt)}" />

    `;

  const twitterBlock = `<!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${attr(c.title)}" />
    <meta
      name="twitter:description"
      content="${attr(c.twitterDescription)}"
    />
    <meta name="twitter:image" content="https://12axes.vercel.app/og/${locale}.png" />

    `;

  const webApp = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: '12 Axes',
    alternateName: c.alternateName,
    url,
    description: c.appDescription,
    applicationCategory: 'EducationApplication',
    operatingSystem: 'Web',
    inLanguage: locale,
    isAccessibleForFree: true,
    copyrightYear: 2026,
    copyrightHolder: { '@type': 'Organization', name: '12 Axes', url: 'https://12axes.vercel.app/' },
    license: 'https://github.com/RomanCypherpunk/12axes/blob/main/LICENSE',
    image: `https://12axes.vercel.app/og/${locale}.png`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    keywords: c.keywords,
    featureList: c.featureList,
    about: c.about
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.faq.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer }
    }))
  };

  const webSite = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: '12 Axes',
    alternateName: ['12 Eixos', '12axes', '12 Axes Political Test'],
    url,
    inLanguage: [locale, ...['pt-BR', 'en', 'es', 'de', 'it', 'ru', 'fr', 'zh', 'hi', 'ja'].filter((l) => l !== locale)]
  };

  const jsonLdBlocks = [JSON.stringify(webApp), JSON.stringify(faqLd), JSON.stringify(webSite)];

  let html = index.replace('<html lang="pt-BR">', `<html lang="${locale}">`);
  html = replaceBetween(html, '<!-- Primary SEO -->', '<!-- Icons -->', seoBlock);
  html = replaceBetween(html, '<!-- Open Graph -->', '<!-- Twitter -->', ogBlock);
  html = replaceBetween(html, '<!-- Twitter -->', '<style>', twitterBlock);
  // Troca apenas o conteúdo dos três blocos ld+json (WebApplication, FAQ e WebSite),
  // preservando os scripts do app que o Vite injeta no <head>.
  let ldIndex = 0;
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, (block) =>
    ldIndex < jsonLdBlocks.length
      ? `<script type="application/ld+json">${jsonLdBlocks[ldIndex++]}</script>`
      : block
  );
  if (ldIndex !== jsonLdBlocks.length) {
    throw new Error(`Esperava 3 blocos ld+json no index.html, encontrei ${ldIndex}`);
  }
  return html;
}

// ── Conteúdo da home no HTML ─────────────────────────────────────────────────────
// A home é desenhada pelo app, então o HTML chegava ao Google com `#root` vazio. Aqui o mesmo texto da home (título, resumo,
// como funciona, os 12 eixos, o que você descobre e as perguntas frequentes) entra dentro de `#root`, no idioma da página.
// O app o substitui ao carregar, então quem usa o site não vê diferença; quem lê só o HTML (buscadores) tem o texto.
const SEO_HOME_START = '<!--seo-home-->';
const SEO_HOME_END = '<!--/seo-home-->';
const SEO_HOME_CSS =
  '.seo-home{max-width:760px;margin:0 auto;padding:32px 20px 64px;font-family:Poppins,system-ui,sans-serif;color:#101010;line-height:1.6}' +
  '.seo-home h1{font-size:2.2rem;line-height:1.15;margin:.3em 0}.seo-home h2{font-size:1.4rem;margin:1.8em 0 .4em}.seo-home h3{font-size:1.05rem;margin:1.2em 0 .2em}' +
  '.seo-home nav a{margin-right:14px;color:#5B5A55}.seo-home p,.seo-home li{margin:.4em 0}';

function seoHomeContent(locale) {
  const d = APP_DICTIONARY[locale];
  const L = STR[locale];
  const e = escapeHtml;
  const prefix = L.prefix;
  const nav = [
    ['books', L.navBooks],
    ['values', L.navValues],
    ['archetype', L.navArchetypes],
    ['ideal-country', L.navIdealCountry],
    ['ideologies', L.navIdeologies],
    ['personalities', L.navPersonalities],
    ['countries', L.navCountries],
    ['parties', L.navParties]
  ]
    .map(([key, label]) => `<a href="${prefix}/${key}">${e(label)}</a>`)
    .join('') + `<a href="${e(L.compareHref)}">${e(L.navCompare)}</a>`;
  // Mesma ordem e mesmo conteúdo da home do app (components/editorial/HomeScreen.tsx).
  const spectrumCatalog = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '../src/data/spectrumCatalog.json'), 'utf8'));
  const list = new Intl.ListFormat(locale, { type: 'conjunction' });
  const statements = d.howDemo.statements.map((text) => `<li>${e(text)}</li>`).join('');
  const axes = Object.entries(d.homeAxes)
    .map(([id, axis]) => `<h3>${e(axis.label)}: ${e(axis.leftPole)} · ${e(axis.rightPole)}</h3><p>${e(d.axisExplanations[id] ?? '')}</p>`)
    .join('');
  const spectrum = d.spectrumItems
    .map((item) => {
      const data = spectrumCatalog[item.id];
      const examples = data ? `<p>${e(d.spectrumCatalog(data.count, list.format(data.examples[locale] ?? data.examples.en)))}</p>` : '';
      return `<h3>${e(item.label)}</h3><p>${e(item.description)}</p>${examples}`;
    })
    .join('');
  const archetypes = ARCHETYPES.map((archetype) => {
    const text = archetype[locale];
    return `<li><a href="${prefix}/archetype#${archetype.id}">${e(text.name)}</a>: ${e(text.description)}</li>`;
  }).join('');
  const faq = d.faqItems.map((item) => `<h3>${e(item.question)}</h3><p>${e(item.answer)}</p>`).join('');
  const versions = ['short', 'extended', 'extreme']
    .map((key) => d.formats[key])
    .map((format) => `<li><strong>${e(format.questionCount)}</strong> (${e(format.duration)}): ${e(format.description)}</li>`)
    .join('');
  return `${SEO_HOME_START}<style>${SEO_HOME_CSS}</style><main class="seo-home">
<nav aria-label="${e(L.navCatalog)}">${nav}</nav>
<h1>${e(d.h1Pre)}${e(d.h1Em)}${e(d.h1Post)}</h1>
<p>${e(d.introLead)}</p>
<h2>${e(d.discoveryTitle)}</h2><p>${e(d.discoveryLead)}</p><p>${e(d.homeExampleNote)}</p>
<h2>${e(d.howTitle)}</h2><p>${e(d.howLead)}</p><ul>${statements}</ul>
<h2>${e(d.axesGuideTitle)}</h2><p>${e(d.axesGuideLead)}</p>${axes}
<h2>${e(d.spectrumTitle)}</h2><p>${e(d.spectrumLead)}</p>${spectrum}
<h2>${e(d.homeArchetypesTitle(ARCHETYPES.length))}</h2><ul>${archetypes}</ul>
<h2>${e(d.faqTitle)}</h2><p>${e(d.faqLead)}</p>${faq}
<h2>${e(d.versionsTitle)}</h2><p>${e(d.versionsLead)}</p><ul>${versions}</ul>
</main>${SEO_HOME_END}`;
}

/** Coloca o conteúdo da home dentro de `#root` (trocando o que já estiver entre os marcadores, se rodar de novo). */
function withSeoHome(html, locale) {
  const clean = stripSeoHome(html);
  if (!clean.includes('<div id="root"></div>')) throw new Error('index.html sem <div id="root"></div>');
  return clean.replace('<div id="root"></div>', `<div id="root">${seoHomeContent(locale)}</div>`);
}

function stripSeoHome(html) {
  return html.replace(new RegExp(`${SEO_HOME_START}[\\s\\S]*?${SEO_HOME_END}`), '');
}

function buildHomeVariants() {
  // O index que o Vite gerou, sem o conteúdo da home (os outros arquivos derivam dele); a home em português entra por último.
  const index = stripSeoHome(readFileSync(join(DIST, 'index.html'), 'utf8'));
  const portugueseHome = withSeoHome(index, 'pt');
  writeFileSync(join(DIST, 'index.html'), portugueseHome);
  writeFileSync(join(DIST, 'br.html'), portugueseHome);

  // Rotas do app servidas como arquivos físicos (via cleanUrls), sem depender
  // do rewrite de SPA. results.html fica sem canonical/hreflang para que cada
  // URL de resultado compartilhado possa ser indexada individualmente.
  writeFileSync(join(DIST, '240questions.html'), index);
  const results = index
    .replace(/^\s*<link rel="canonical"[^\n]*\n/m, '')
    .replace(/^\s*<link rel="alternate" hreflang=[^\n]*\n/gm, '');
  writeFileSync(join(DIST, 'results.html'), results);
  // /r é o link curto de resultado (QR code do cartão): mesma página, também sem canonical.
  writeFileSync(join(DIST, 'r.html'), results);

  writeFileSync(join(DIST, 'en.html'), cdnifyShareImage(withSeoHome(homeVariant(index, 'en', HOME_EN), 'en')));
  writeFileSync(join(DIST, 'es.html'), cdnifyShareImage(withSeoHome(homeVariant(index, 'es', ES.home), 'es')));
  writeFileSync(join(DIST, 'de.html'), cdnifyShareImage(withSeoHome(homeVariant(index, 'de', DE.home), 'de')));
  writeFileSync(join(DIST, 'it.html'), cdnifyShareImage(withSeoHome(homeVariant(index, 'it', IT.home), 'it')));
  writeFileSync(join(DIST, 'ru.html'), cdnifyShareImage(withSeoHome(homeVariant(index, 'ru', RU.home), 'ru')));
  writeFileSync(join(DIST, 'fr.html'), cdnifyShareImage(withSeoHome(homeVariant(index, 'fr', FR.home), 'fr')));
  writeFileSync(join(DIST, 'zh.html'), cdnifyShareImage(withSeoHome(homeVariant(index, 'zh', ZH.home), 'zh')));
  writeFileSync(join(DIST, 'hi.html'), cdnifyShareImage(withSeoHome(homeVariant(index, 'hi', HI.home), 'hi')));
  writeFileSync(join(DIST, 'ja.html'), cdnifyShareImage(withSeoHome(homeVariant(index, 'ja', JA.home), 'ja')));
}

// ── Páginas de um idioma ──────────────────────────────────────────────────────
// Personalidades: páginas montadas com os componentes da página de resultados (scripts/wiki-ssr.mjs, src/wiki).
async function renderLocale(locale, WIKI_ASSETS) {
  const L = buildLocaleContext(locale);
  const wikiServer = await loadWikiServer(locale);
  const wikiCatalogs = wikiServer.loadCatalogs(DATA_DIR, locale);
  const wikiCtx = { site: SITE, gaSnippet: GOOGLE_ANALYTICS_SNIPPET, escapeHtml, truncate, assets: WIKI_ASSETS };
  const profileCtx = {
    locale,
    site: SITE,
    gaSnippet: GOOGLE_ANALYTICS_SNIPPET,
    escapeHtml,
    truncate,
    profiles: { ideology: ideologyProfiles, country: countryProfiles, personality: personalityProfiles, party: partyProfiles }
  };
  // Cada página é gravada assim que fica pronta: juntar as de um idioma inteiro antes estourava a memória da thread.
  const written = [];
  const write = (page) => written.push(writePage(L.s.prefix, page));
  // Índice da busca do cabeçalho dos perfis (todos os catálogos, nomes no idioma da página).
  writeSearchIndex(DIST, locale, wikiCatalogs);
  buildIndexes(L).forEach(write);
  policyPages(L, { site: SITE, gaSnippet: GOOGLE_ANALYTICS_SNIPPET, escapeHtml }).forEach(write);
  // Listas e perfis: componentes da página de resultados (scripts/wiki-ssr.mjs, src/wiki).
  write(wikiValuesIndexPage(wikiServer, wikiCatalogs, L, wikiCtx));
  write(wikiArchetypesPage(wikiServer, L, wikiCtx));
  write(wikiIdealCountriesPage(wikiServer, L, wikiCtx));
  write(wikiIndexPage(wikiServer, wikiCatalogs, L, 'ideology', { ...wikiCtx, title: L.s.ideologiesIndexTitle(L.ideologies.length), description: L.s.ideologiesIndexDesc(L.ideologies.length) }));
  write(wikiIndexPage(wikiServer, wikiCatalogs, L, 'country', { ...wikiCtx, title: L.s.countriesIndexTitle(L.countries.length), description: L.s.countriesIndexDesc(L.countries.length) }));
  write(wikiIndexPage(wikiServer, wikiCatalogs, L, 'personality', { ...wikiCtx, title: L.s.personalitiesIndexTitle(L.personalities.length), description: L.s.personalitiesIndexDesc(L.personalities.length) }));
  write(wikiIndexPage(wikiServer, wikiCatalogs, L, 'party', { ...wikiCtx, title: L.s.partiesIndexTitle(L.parties.length), description: L.s.partiesIndexDesc(L.parties.length) }));
  for (const i of wanted(wikiCatalogs.ideologies)) write(wikiProfilePage(wikiServer, wikiCatalogs, L, 'ideology', i, wikiCtx));
  for (const c of wanted(wikiCatalogs.countries)) write(wikiProfilePage(wikiServer, wikiCatalogs, L, 'country', c, wikiCtx));
  for (const p of wanted(wikiCatalogs.personalities)) write(wikiProfilePage(wikiServer, wikiCatalogs, L, 'personality', p, wikiCtx));
  for (const p of wanted(wikiCatalogs.parties)) write(wikiProfilePage(wikiServer, wikiCatalogs, L, 'party', p, wikiCtx));
  return written;
}

/** Um idioma numa thread própria (este mesmo arquivo, que lá só renderiza o idioma pedido). */
const MAX_WORKERS = 4;

function renderInWorker(locale, assets) {
  return new Promise((done, fail) => {
    const worker = new Worker(new URL(import.meta.url), { argv: process.argv.slice(2), workerData: { locale, assets } });
    worker.once('message', done);
    worker.once('error', fail);
    worker.once('exit', (code) => code !== 0 && fail(new Error(`generate-pages: o idioma ${locale} saiu com código ${code}`)));
  });
}

/** Caminhos de todas as páginas escritas, na ordem de LOCALES (é a ordem do sitemap). */
async function renderAll(assets) {
  if (LOCALES.length === 1) return renderLocale(LOCALES[0], assets);
  const results = new Array(LOCALES.length);
  let next = 0;
  const drain = async () => {
    while (next < LOCALES.length) {
      const i = next++;
      results[i] = await renderInWorker(LOCALES[i], assets);
    }
  };
  // No máximo 4 idiomas ao mesmo tempo: cada thread carrega os catálogos inteiros, e na Vercel (8 GB) mais que isso arrisca falta de memória.
  const threads = Math.min(availableParallelism(), MAX_WORKERS, LOCALES.length);
  await Promise.all(Array.from({ length: threads }, drain));
  return results.flat();
}

async function main() {
  let allPaths = [];
  if (!ASSETS_ONLY) {
    // O pacote do servidor é escrito uma vez, antes das threads que o importam.
    await buildWikiServer();
    allPaths = await renderAll(wikiAssets(DIST, CATALOGUE_ONLY));
    if (!CATALOGUE_ONLY) buildHomeVariants();
  }

  writeFileSync(join(DIST, 'ideologies.css'), IDEOLOGIES_CSS + SITE_HEADER_CSS);
  writeFileSync(join(DIST, 'personalities.css'), PERSONALITIES_CSS + SITE_HEADER_CSS);
  writeFileSync(join(DIST, 'wiki-shell.css'), WIKI_SHELL_CSS);
  writeFileSync(join(DIST, 'profile.css'), PROFILE_CSS + COUNTRY_PAGE_CSS + PARTY_PAGE_CSS + SITE_HEADER_CSS);
  writeFileSync(join(DIST, 'countries.css'), COUNTRIES_CSS + SITE_HEADER_CSS);
  writeFileSync(join(DIST, 'parties.css'), PARTIES_CSS + SITE_HEADER_CSS);
  writeFileSync(join(DIST, 'books.css'), BOOKS_CSS + SITE_HEADER_CSS);
  writeFileSync(join(DIST, 'policy.css'), POLICY_CSS + SITE_HEADER_CSS);

  // Dados prontos da visualização em teia (/tree/*): similaridade, layout e vizinhos calculados aqui, não no navegador.
  const treeFiles = writeTreeData(DATA_DIR, DIST);

  if (ASSETS_ONLY) {
    console.log(`CF_PAGES: sem páginas HTML; gravados o CSS do catálogo e ${treeFiles} arquivos de tree-data em dist/`);
    return;
  }

  const booksPtPath = join(DIST, 'books.html');
  if (existsSync(booksPtPath)) {
    writeFileSync(join(DIST, 'livros.html'), readFileSync(booksPtPath, 'utf8'));
  }

  const today = new Date().toISOString().slice(0, 10);
  const sitemapUrls = ['/', '/en', '/es', '/de', '/it', '/ru', '/fr', '/zh', '/hi', '/ja', ...allPaths]
    .map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  writeFileSync(
    join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`
  );

  writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\n# As artes de arquétipo e de país ideal ilustram várias páginas: fora da busca de imagens, para a foto do perfil ser a escolhida.\nUser-agent: Googlebot-Image\nAllow: /\nDisallow: /archetypes/\nDisallow: /ideal-countries/\n\nSitemap: ${SITE}/sitemap.xml\n`);

  console.log(`Geradas ${allPaths.length} páginas (${LOCALES.join(', ')}) + sitemap.xml + robots.txt + ideologies.css + personalities.css + profile.css + countries.css + parties.css + books.css + ${treeFiles} arquivos de tree-data em dist/`);
}

if (isMainThread) await main();
else parentPort.postMessage(await renderLocale(workerData.locale, workerData.assets));
