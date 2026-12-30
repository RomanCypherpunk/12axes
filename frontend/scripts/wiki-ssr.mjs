// Páginas da wiki (listas e perfis de personalidades, ideologias, países e partidos) montadas com os componentes da
// página de resultados (src/wiki). O HTML sai pronto no build (para o Google) e é hidratado no navegador pela entrada
// src/wiki/client.tsx.
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { IDEOLOGIES_CSS } from './ideologies-index.mjs';
import { AREA_LABELS, AREA_ORDER, catalogHead } from './personalities-index.mjs';
import { STR as IDEOLOGY_STR } from './ideology-page.mjs';
import { SITE_HEADER_CSS, siteHeader } from './site-header.mjs';
import { SITE_SEARCH_SCRIPT } from './site-search.mjs';
import { resolveIdeologyColor, SPECTRUM_ORDER } from '../src/utils/ideologyColors.ts';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BUNDLE = join(ROOT, 'node_modules/.cache/wiki-ssr/server.mjs');
const CLIENT_ENTRY = 'src/wiki/client.tsx';

/** Estilos da moldura (cabeçalho do site, rodapé e base), tirados do CSS das páginas antigas. */
export const WIKI_SHELL_CSS =
  IDEOLOGIES_CSS.split('\n')
    .filter((line) => /^(:root|\*|html|body|a\{|\.wrap\{|\.skip|\.foot|\.logo)/.test(line))
    .join('\n') +
  // O filtro pega só a primeira linha do bloco :root. Sem fechar aqui, o cabeçalho fica aninhado nele e as regras
  // html[data-quiz-theme="dark"] nunca casam.
  '}\n' +
  SITE_HEADER_CSS;

/** Empacota src/wiki/server.tsx para o Node (uma vez por build). */
export async function buildWikiServer() {
  mkdirSync(dirname(BUNDLE), { recursive: true });
  await build({
    entryPoints: [join(ROOT, 'src/wiki/server.tsx')],
    outfile: BUNDLE,
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node22',
    jsx: 'automatic',
    packages: 'external',
    loader: { '.css': 'empty', '.png': 'empty', '.svg': 'empty' },
    define: { 'import.meta.env': JSON.stringify({ BASE_URL: '/' }) },
    logLevel: 'warning'
  });
}

/** O módulo do servidor com o dicionário de um idioma (um módulo novo por idioma, pela query na URL). */
export async function loadWikiServer(locale) {
  globalThis.__WIKI_LANG = locale;
  return import(`${pathToFileURL(BUNDLE).href}?lang=${locale}`);
}

/** CSS e JS da entrada do navegador: do manifest do Vite no build; no servidor de desenvolvimento, o próprio arquivo. */
export function wikiAssets(dist, dev) {
  if (dev) return { css: [], js: `/${CLIENT_ENTRY}` };
  const manifestPath = join(dist, '.vite/manifest.json');
  if (!existsSync(manifestPath)) throw new Error('wiki: dist/.vite/manifest.json ausente (rode o vite build antes)');
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const entry = manifest[CLIENT_ENTRY];
  if (!entry) throw new Error(`wiki: ${CLIENT_ENTRY} fora do manifest`);
  // O CSS compartilhado com a página de resultados (editorial.css) fica nos pedaços importados, não na própria entrada.
  const css = [];
  const seen = new Set();
  const collect = (key) => {
    if (seen.has(key) || !manifest[key]) return;
    seen.add(key);
    (manifest[key].imports ?? []).forEach(collect);
    (manifest[key].css ?? []).forEach((file) => css.includes(file) || css.push(file));
  };
  collect(CLIENT_ENTRY);
  return { css: css.map((file) => `/${file}`), js: `/${entry.file}` };
}

// Créditos de imagem não aparecem nas páginas da wiki: fora dos dados embutidos, que se repetem em milhares de páginas.
const UNUSED_PROPS = /^(image|flag|logo)(SourceName|SourceUrl|Note)$|^flagKind$/;
const json = (value) => JSON.stringify(value, (key, item) => (UNUSED_PROPS.test(key) ? undefined : item)).replace(/</g, '\\u003c');

function page(L, { site, basePath, title, description, ogType, ogImage, jsonLd, gaSnippet, escapeHtml, body, props, assets, webView, current, search = false }) {
  const head = catalogHead(L, { site, basePath, title, description, ogType, ogImage, css: '/wiki-shell.css', jsonLd, gaSnippet, escapeHtml }).replace(
    '</head>',
    `<script>try{if(localStorage.getItem('12axes:quiz-theme')==='dark')document.documentElement.setAttribute('data-quiz-theme','dark')}catch(e){}</script>
    ${assets.css.map((href) => `<link rel="stylesheet" href="${href}" />`).join('\n    ')}
    <script>window.__WIKI_LANG=${json(L.locale)}</script>
    <script type="module" src="${assets.js}"></script>
  </head>`
  );
  const home = L.s.prefix || '/';
  return `<!doctype html>
<html lang="${L.s.htmlLang}">
  ${head}
  <body>
${siteHeader({ L, basePath, current, webView, themeToggle: true, search })}
<div id="wiki-root">${body}</div>
<script type="application/json" id="wiki-props">${json(props)}</script>
${search ? `<script>${SITE_SEARCH_SCRIPT}</script>` : ''}
<footer class="foot"><div class="wrap"><a class="logo" href="${home}"><b>12</b><span>axes</span></a><p>12axes.vercel.app</p></div></footer>
  </body>
</html>`;
}

// ── Catálogos ───────────────────────────────────────────────────────────────

const COUNTRY_KIND = {
  pt: { current: 'País atual', historical: 'Regime histórico', groups: { current: 'Atuais', region: 'Regiões' } },
  en: { current: 'Present-day country', historical: 'Historical regime', groups: { current: 'Present day', region: 'Regions' } },
  es: { current: 'País actual', historical: 'Régimen histórico', groups: { current: 'Actuales', region: 'Regiones' } },
  de: { current: 'Heutiges Land', historical: 'Historisches Regime', groups: { current: 'Heute', region: 'Regionen' } },
  it: { current: 'Paese attuale', historical: 'Regime storico', groups: { current: 'Attuali', region: 'Regioni' } },
  fr: { current: 'Pays actuel', historical: 'Régime historique', groups: { current: 'Actuels', region: 'Régions' } },
  zh: { current: '现今国家', historical: '历史政权', groups: { current: '现今', region: '地区' } },
  hi: { current: 'मौजूदा देश', historical: 'ऐतिहासिक शासन', groups: { current: 'मौजूदा', region: 'क्षेत्र' } },
  ja: { current: '現在の国', historical: '歴史上の体制', groups: { current: '現在', region: '地域' } },
  ru: { current: 'Современная страна', historical: 'Исторический режим', groups: { current: 'Современные', region: 'Регионы' } }
};

const PLURAL_PATH = { personality: 'personalities', ideology: 'ideologies', country: 'countries', party: 'parties' };
const TITLE = { personality: 'personalityTitle', ideology: 'ideologyTitle', country: 'countryTitle', party: 'partyTitle' };
const NAV = { personality: 'navPersonalities', ideology: 'navIdeologies', country: 'navCountries', party: 'navParties' };
const SCHEMA = { personality: 'Person', ideology: 'Thing', country: 'Country', party: 'Organization' };

/** "Hoje: Itália" nos históricos e o título da lista de históricos nos países atuais. */
const GEO_STR = {
  pt: { today: 'Hoje', past: 'Períodos históricos' },
  en: { today: 'Today', past: 'Historical periods' },
  es: { today: 'Hoy', past: 'Períodos históricos' },
  de: { today: 'Heute', past: 'Historische Epochen' },
  it: { today: 'Oggi', past: 'Periodi storici' },
  ru: { today: 'Сегодня', past: 'Исторические периоды' },
  fr: { today: 'Aujourd’hui', past: 'Périodes historiques' },
  zh: { today: '现为', past: '历史时期' },
  hi: { today: 'आज', past: 'ऐतिहासिक काल' },
  ja: { today: '現在', past: '歴史上の時代' }
};

/** A etiqueta do país: bandeira, nome e link para a página dele. Sem país, etiqueta vazia (filtrada). */
function countryTag(catalogs, id, prefix, lead = '') {
  const country = catalogs.countries.find((c) => c.id === id);
  if (!country) return { label: '' };
  return { label: lead ? `${lead}: ${country.name}` : country.name, flag: country.flagPath, href: `${prefix}/countries/${country.id}` };
}

/** Etiquetas, imagem e textos do cabeçalho de cada catálogo. */
function subjectOf(kind, L, item, catalogs) {
  const prefix = L.s.prefix;
  const base = {
    kind,
    id: item.id,
    name: item.name,
    description: item.description ?? '',
    prefix,
    compareHref: `${prefix}/compare?items=${kind}:${item.id}`,
    quizHref: prefix || '/'
  };
  const credit = (url, name) => (url ? name || L.s.imageSource || '' : '');
  if (kind === 'personality') {
    return {
      ...base,
      tags: [{ label: item.role, solid: true }, countryTag(catalogs, item.countryId, prefix), { label: AREA_LABELS[L.locale][item.category] }, { label: item.lifespan }].filter((tag) => tag.label),
      image: { src: item.imagePath, alt: item.name, fit: 'cover', credit: credit(item.imageSourceUrl, item.imageSourceName), creditUrl: item.imageSourceUrl ?? '' }
    };
  }
  if (kind === 'ideology') {
    const t = IDEOLOGY_STR[L.locale];
    return {
      ...base,
      tags: [{ label: item.category, solid: true }, countryTag(catalogs, item.countryId, prefix)].filter((tag) => tag.label),
      phrase: item.phrase || undefined,
      phraseTitle: t.phraseTitle,
      phraseNote: t.phraseNote(item.name),
      colorCategory: item.category,
      colorIdeologyId: item.id
    };
  }
  if (kind === 'country') {
    const k = COUNTRY_KIND[L.locale];
    const g = GEO_STR[L.locale];
    const collator = new Intl.Collator(L.s.htmlLang);
    // Os regimes históricos do país atual, do mais antigo ao mais novo.
    const past = catalogs.countries
      .filter((c) => c.historical && c.currentCountryId === item.id)
      .sort((a, b) => (startYear(a.period) ?? Infinity) - (startYear(b.period) ?? Infinity) || collator.compare(a.name, b.name));
    return {
      ...base,
      ...(past.length > 0 && { related: { title: g.past, links: past.map((c) => countryTag(catalogs, c.id, prefix)) } }),
      tags: [
        { label: item.category, solid: true },
        { label: item.historical ? k.historical : k.current },
        { label: item.historical ? item.period : '' },
        countryTag(catalogs, item.currentCountryId, prefix, g.today)
      ].filter((tag) => tag.label),
      image: { src: item.flagPath, alt: item.name, fit: 'contain', credit: credit(item.flagSourceUrl, item.flagSourceName), creditUrl: item.flagSourceUrl ?? '' }
    };
  }
  return {
    ...base,
    tags: [{ label: item.category, solid: true }, countryTag(catalogs, item.countryId, prefix), { label: item.historical ? item.period : '' }].filter((tag) => tag.label),
    image: { src: item.logoPath, alt: item.name, fit: 'contain', credit: credit(item.logoSourceUrl, item.logoSourceName), creditUrl: item.logoSourceUrl ?? '' }
  };
}

/** Página de um perfil de qualquer catálogo. */
export function wikiProfilePage(server, catalogs, L, kind, item, ctx) {
  const { site, gaSnippet, escapeHtml, truncate, assets } = ctx;
  const prefix = L.s.prefix;
  const path = PLURAL_PATH[kind];
  const basePath = `/${path}/${item.id}`;
  const subject = subjectOf(kind, L, item, catalogs);
  const result = server.buildProfileResult({ catalog: kind, id: item.id }, catalogs);
  const props = { kind: 'profile', lang: L.locale, subject, result, axes: catalogs.axes, religion: server.iconReligion(item.religions) };
  const description = truncate(item.description ?? '');
  // A foto do cabeçalho (retrato, bandeira ou logo) é declarada como a imagem principal: sem isso o Google pode escolher outra
  // imagem da página, como a arte do arquétipo.
  const picture = subject.image?.src ? new URL(subject.image.src, site).href : null;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '12 Axes', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: L.s[NAV[kind]], item: `${site}${prefix}/${path}` },
        { '@type': 'ListItem', position: 3, name: item.name, item: `${site}${prefix}${basePath}` }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': kind === 'personality' ? 'ProfilePage' : 'WebPage',
      mainEntity: { '@type': SCHEMA[kind], name: item.name, description, ...(picture && { image: picture }) },
      ...(picture && { primaryImageOfPage: { '@type': 'ImageObject', contentUrl: picture, url: picture } }),
      inLanguage: L.s.htmlLang,
      url: `${site}${prefix}${basePath}`
    }
  ];
  const html = page(L, {
    site,
    basePath,
    title: L.s[TITLE[kind]](item.name),
    description,
    ogType: kind === 'personality' ? 'profile' : 'article',
    ogImage: subject.image?.src ?? '/logo.png',
    jsonLd,
    gaSnippet,
    escapeHtml,
    body: server.renderWiki(props),
    props,
    assets,
    webView: `/tree/${path}?id=${item.id}`,
    current: path,
    search: true
  });
  return { basePath, html };
}

/** Eixos do botão "Filtrar", no idioma da página. */
const filterAxes = (catalogs) => catalogs.axes.map((a) => ({ id: a.id, label: a.label, left: a.leftPole, right: a.rightPole }));

/** Um caractere por eixo: 'L' ou 'R' quando pende a um polo (mesmo corte de "equilibrado" do resultado), senão '-'. */
const polesOf = (vector, catalogs) =>
  catalogs.axes.map((axis) => (vector?.[axis.id] === undefined ? '-' : vector[axis.id] >= 57.5 ? 'L' : vector[axis.id] <= 42.5 ? 'R' : '-')).join('');

/** Polos, religião e (nos partidos) época de cada item, e as seções extras do filtro. */
function withFilters(list, kind, L, catalogs, filterText, server) {
  const source = { personality: catalogs.personalities, ideology: catalogs.ideologies, country: catalogs.countries, party: catalogs.parties }[kind];
  const byId = new Map(source.map((entry) => [entry.id, entry]));
  const items = list.items.map((item) => {
    const entry = byId.get(item.id);
    const religions = (entry.religions ?? []).filter((r) => r !== 'only');
    const vector = catalogs.vectors[kind].get(item.id);
    const archetype = server.archetypeIdOf(vector);
    const tags = { religion: religions.length > 0 ? religions : ['none'], ...(archetype ? { archetype: [archetype] } : {}) };
    if (kind === 'party') tags.era = [entry.historical ? 'historical' : 'current'];
    const next = { ...item, poles: polesOf(vector, catalogs), tags };
    // Ideologias universais têm lista vazia (aparecem em todas).
    next.regions = entry.regions ?? [];
    return next;
  });
  // Religião e região ficam em botões ao lado do filtro; o painel guarda só os eixos (e a época dos partidos).
  const sections = [{ id: 'archetype', label: filterText.archetype, options: server.archetypeOptions(L.locale) }];
  if (kind === 'party') {
    sections.push({ id: 'era', label: filterText.era, options: [{ id: 'current', label: filterText.current }, { id: 'historical', label: filterText.historical }] });
  }
  return { ...list, items, sections, axes: filterAxes(catalogs) };
}

/** Itens e filtros da lista de cada catálogo. */
/** Os tipos da lista de partidos, na ordem da navegação: o rótulo do catálogo e o plural dele. */
const PARTY_GROUPS = {
  pt: [['Partido', 'Partidos'], ['Movimento', 'Movimentos'], ['Organização armada', 'Organizações armadas'], ['Casa dinástica', 'Casas dinásticas']],
  en: [['Party', 'Parties'], ['Movement', 'Movements'], ['Armed organization', 'Armed organizations'], ['Dynastic house', 'Dynastic houses']],
  es: [['Partido', 'Partidos'], ['Movimiento', 'Movimientos'], ['Organización armada', 'Organizaciones armadas'], ['Casa dinástica', 'Casas dinásticas']],
  de: [['Partei', 'Parteien'], ['Bewegung', 'Bewegungen'], ['Bewaffnete Organisation', 'Bewaffnete Organisationen'], ['Dynastisches Herrscherhaus', 'Dynastische Herrscherhäuser']],
  it: [['Partito', 'Partiti'], ['Movimento', 'Movimenti'], ['Organizzazione armata', 'Organizzazioni armate'], ['Casa dinastica', 'Case dinastiche']],
  fr: [['Parti', 'Partis'], ['Mouvement', 'Mouvements'], ['Organisation armée', 'Organisations armées'], ['Maison dynastique', 'Maisons dynastiques']],
  ru: [['Партия', 'Партии'], ['Движение', 'Движения'], ['Вооруженная организация', 'Вооруженные организации'], ['Династический дом', 'Династические дома']],
  zh: [['政党', '政党'], ['运动', '运动'], ['武装组织', '武装组织'], ['王朝家族', '王朝家族']],
  hi: [['दल', 'दल'], ['आंदोलन', 'आंदोलन'], ['सशस्त्र संगठन', 'सशस्त्र संगठन'], ['राजवंश', 'राजवंश']],
  ja: [['政党', '政党'], ['運動', '運動'], ['武装組織', '武装組織'], ['王朝', '王朝']]
};

/** As eras da linha do tempo (as mesmas de EraResolver, no backend): o regime histórico entra pelo primeiro ano do período. */
const ERAS = [['antiguidade', 476], ['medieval', 1500], ['moderna', 1800], ['xix', 1900], ['xx', 2000], ['xxi', Infinity]];
const BC = /a\.\s?C\.|BC\b|v\. Chr\.|av\. J\.-C\.|до н\. э\.|公元前|ई\.पू\.|前(?=\d)/g;
const AD = /d\.\s?C\.|AD\b|n\. Chr\.|apr\. J\.-C\.|(?<!до )н\. э\.|公元(?!前)|ई\.(?!पू)|後(?=\d)/g;
export function eraOfPeriod(period) {
  const year = startYear(period);
  return year === null ? 'xxi' : ERAS.find(([, end]) => year < end)[0];
}

/** Primeiro ano do período (negativo se a.C.); null sem ano. */
function startYear(period) {
  const text = (period ?? '').replace(AD, 'd.C.').replace(BC, 'a.C.');
  // Período inteiro a.C. quando só a ponta final traz a marca ("509–27 a.C.").
  const allBc = text.includes('a.C.') && !text.includes('d.C.');
  const part = text.split('–').find((piece) => /\d/.test(piece));
  if (!part) return null;
  const value = Number(part.match(/\d+/)[0]);
  return allBc || part.includes('a.C.') ? -value : value;
}

function listOf(kind, L, catalogs, server) {
  const prefix = L.s.prefix;
  const collator = new Intl.Collator(L.s.htmlLang);
  const byName = (a, b) => collator.compare(a.name, b.name);
  const href = (item) => `${prefix}/${PLURAL_PATH[kind]}/${item.id}`;
  if (kind === 'personality') {
    const labels = AREA_LABELS[L.locale];
    const unmapped = catalogs.personalities.filter((p) => !AREA_ORDER.includes(p.category));
    if (unmapped.length > 0) throw new Error(`personalities: área desconhecida: ${unmapped.map((p) => `${p.id} (${p.category})`).join(', ')}`);
    const items = [...catalogs.personalities].sort(byName).map((p) => ({
      id: p.id,
      name: p.name,
      subtitle: p.role ?? '',
      country: catalogs.countries.find((c) => c.id === p.countryId)?.name ?? '',
      countryFlag: catalogs.countries.find((c) => c.id === p.countryId)?.flagPath ?? '',
      group: p.category,
      groupLabel: labels[p.category] ?? '',
      href: href(p),
      image: p.imagePath ?? '',
      imageShape: 'round'
    }));
    const groups = AREA_ORDER.map((id) => ({ id, label: labels[id], count: items.filter((i) => i.group === id).length })).filter((g) => g.count > 0);
    return { items, groups };
  }
  if (kind === 'ideology') {
    const items = [...catalogs.ideologies].sort(byName).map((i) => ({
      id: i.id,
      name: i.name,
      subtitle: i.category,
      group: resolveIdeologyColor(i.category).key,
      groupLabel: i.category,
      category: i.category,
      href: href(i)
    }));
    const groups = SPECTRUM_ORDER.map((color) => {
      const inGroup = items.filter((i) => i.group === color.key);
      return { id: color.key, label: inGroup[0]?.groupLabel ?? color.key, count: inGroup.length };
    }).filter((g) => g.count > 0);
    const groupColors = Object.fromEntries(SPECTRUM_ORDER.map((color) => [color.key, color.base]));
    return { items, groups, groupColors };
  }
  if (kind === 'country') {
    const k = COUNTRY_KIND[L.locale];
    // Como os grupos aparecem na lista: os regimes do passado por era, depois os países de hoje e as subregiões (Texas, Catalunha...).
    const labels = { ...server.eraNames(), ...k.groups };
    const items = [...catalogs.countries].sort(byName).map((c) => {
      const group = c.historical ? eraOfPeriod(c.period) : c.region ? 'region' : 'current';
      return {
        id: c.id,
        name: c.name,
        subtitle: [c.category, c.historical ? c.period : ''].filter(Boolean).join(' · '),
        group,
        groupLabel: labels[group],
        caption: c.historical ? c.period : '',
        // Só para a busca: digitar o país atual acha os históricos e as regiões dele.
        country: catalogs.countries.find((other) => other.id === c.currentCountryId)?.name ?? '',
        href: href(c),
        image: c.flagPath ?? '',
        imageShape: 'flag'
      };
    });
    const groups = [...ERAS.map(([id]) => id), 'current', 'region']
      .map((id) => ({ id, label: labels[id], count: items.filter((i) => i.group === id).length }))
      .filter((g) => g.count > 0);
    return { items, groups };
  }
  const countryName = new Map(catalogs.countries.map((c) => [c.id, c.name]));
  const countries = new Map(catalogs.countries.map((c) => [c.id, c]));
  const types = PARTY_GROUPS[L.locale];
  const unknown = catalogs.parties.filter((p) => !types.some(([type]) => type === p.category));
  if (unknown.length > 0) throw new Error(`parties: tipo desconhecido: ${unknown.map((p) => `${p.id} (${p.category})`).join(', ')}`);
  const items = [...catalogs.parties].sort(byName).map((p) => ({
    id: p.id,
    name: p.name,
    subtitle: [countryName.get(p.countryId), p.historical ? p.period : ''].filter(Boolean).join(' · '),
    country: countryName.get(p.countryId) ?? '',
    countryFlag: countries.get(p.countryId)?.flagPath ?? '',
    // O período; quem ainda existe e não tem um mostra "Atual".
    caption: p.period || server.WIKI_FILTER_TEXT[L.locale].current,
    group: p.category,
    groupLabel: p.category,
    href: href(p),
    image: p.logoPath ?? '',
    imageShape: 'logo'
  }));
  const groups = types.map(([id, label]) => ({ id, label, count: items.filter((i) => i.group === id).length })).filter((g) => g.count > 0);
  return { items, groups };
}

/** Valores políticos no idioma da página (texto vazio ou ausente cai no inglês, como o backend), por categoria. */
function valuesList(L, catalogs) {
  const pick = (id, field, fallback) =>
    L.locale === 'pt' ? fallback : catalogs.valueText?.get(id)?.[field] || catalogs.valueEnglish.get(id)?.[field] || fallback;
  const collator = new Intl.Collator(L.s.htmlLang);
  const groups = [];
  const items = [];
  for (const category of catalogs.valueCategories) {
    const label = pick(category.id, 'label', category.label);
    groups.push({ id: category.id, label, count: category.values.length });
    const values = category.values
      .map((value) => ({
        id: value.id,
        name: pick(value.id, 'name', value.name),
        description: pick(value.id, 'description', value.description),
        neutral: Boolean(value.neutral),
        categoryId: category.id,
        poles: polesOf(value.profile, catalogs),
        categoryLabel: label
      }))
      .sort((x, y) => collator.compare(x.name, y.name));
    items.push(...values);
  }
  return { items, groups };
}

/** Página /values: todos os valores políticos, no mesmo layout das listas da wiki. */
export function wikiValuesIndexPage(server, catalogs, L, ctx) {
  const { site, gaSnippet, escapeHtml, assets } = ctx;
  const prefix = L.s.prefix;
  const text = server.WIKI_VALUES_TEXT[L.locale];
  const { items, groups } = valuesList(L, catalogs);
  const title = text.pageTitle(items.length, groups.length);
  const description = text.pageDescription(items.length, groups.length);
  const props = { kind: 'values', lang: L.locale, items, groups, axes: filterAxes(catalogs) };
  const basePath = '/values';
  const jsonLd = [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description, inLanguage: L.s.htmlLang, url: `${site}${prefix}${basePath}`, numberOfItems: items.length }];
  const html = page(L, { site, basePath, title, description, ogType: 'website', ogImage: '/logo.png', jsonLd, gaSnippet, escapeHtml, body: server.renderWiki(props), props, assets, current: 'values' });
  return { basePath, html };
}

/** Página /archetype: os arquétipos em blocos. */
export function wikiArchetypesPage(server, L, ctx) {
  const { site, gaSnippet, escapeHtml, assets } = ctx;
  const prefix = L.s.prefix;
  const text = server.WIKI_ARCHETYPES_TEXT[L.locale];
  const props = { kind: 'archetypes', lang: L.locale };
  const body = server.renderWiki(props);
  const count = (body.match(/aria-haspopup="dialog"/g) ?? []).length;
  const title = text.pageTitle.replace('{n}', count);
  const description = text.pageDescription.replace('{n}', count);
  const basePath = '/archetype';
  const jsonLd = [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description, inLanguage: L.s.htmlLang, url: `${site}${prefix}${basePath}`, numberOfItems: count }];
  const html = page(L, { site, basePath, title, description, ogType: 'website', ogImage: '/logo.png', jsonLd, gaSnippet, escapeHtml, body, props, assets, current: 'archetype' });
  return { basePath, html };
}

/** Página /ideal-country: os países ideais em blocos. */
export function wikiIdealCountriesPage(server, L, ctx) {
  const { site, gaSnippet, escapeHtml, assets } = ctx;
  const prefix = L.s.prefix;
  const text = server.WIKI_IDEAL_COUNTRIES_TEXT[L.locale];
  const props = { kind: 'ideal-countries', lang: L.locale };
  const body = server.renderWiki(props);
  const count = (body.match(/aria-haspopup="dialog"/g) ?? []).length;
  const title = text.pageTitle.replace('{n}', count);
  const description = text.pageDescription.replace('{n}', count);
  const basePath = '/ideal-country';
  const jsonLd = [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description, inLanguage: L.s.htmlLang, url: `${site}${prefix}${basePath}`, numberOfItems: count }];
  const html = page(L, { site, basePath, title, description, ogType: 'website', ogImage: '/logo.png', jsonLd, gaSnippet, escapeHtml, body, props, assets, current: 'ideal-country' });
  return { basePath, html };
}

/** Lista de um catálogo (/personalities, /ideologies, /countries, /parties). */
export function wikiIndexPage(server, catalogs, L, kind, ctx) {
  const { site, gaSnippet, escapeHtml, title, description, assets } = ctx;
  const prefix = L.s.prefix;
  const path = PLURAL_PATH[kind];
  const { items, groups, groupColors, sections, axes } = withFilters(listOf(kind, L, catalogs, server), kind, L, catalogs, server.WIKI_FILTER_TEXT[L.locale], server);
  const props = { kind: 'index', lang: L.locale, catalog: kind, items, groups, groupColors, sections, axes };
  const basePath = `/${path}`;
  const jsonLd = [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description, inLanguage: L.s.htmlLang, url: `${site}${prefix}${basePath}` }];
  const html = page(L, {
    site,
    basePath,
    title,
    description,
    ogType: 'website',
    ogImage: '/logo.png',
    jsonLd,
    gaSnippet,
    escapeHtml,
    body: server.renderWiki(props),
    props,
    assets,
    webView: `/tree/${path}`,
    current: path
  });
  return { basePath, html };
}
