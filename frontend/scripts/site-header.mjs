// Cabeçalho único das páginas geradas (catálogos, perfis, livros). Visual em site-header.css, igual à
// home; a teia (src/tree/TreePage.tsx) usa as mesmas classes `sh-*`.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { searchBox } from './site-search.mjs';

export const SITE_HEADER_CSS = readFileSync(fileURLToPath(new URL('./site-header.css', import.meta.url)), 'utf8');

const BURGER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>';
const CARET = '<svg class="sh-caret" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';
// Bandeiras do seletor de idioma (Brasil, EUA, Espanha, Alemanha, Itália, Rússia, França); o mesmo desenho vive em src/components/editorial/SiteNav.tsx.
const FLAG_SVGS = [
  '<svg class="sh-flag sh-flag-br" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path fill="#699635" d="M61.5 26.8C59.1 12.7 46.8 2 32 2S4.9 12.7 2.5 26.8L32 12zm-59 10.4C4.9 51.3 17.2 62 32 62s27.1-10.7 29.5-24.8L32 52z"/><path fill="#ffe62e" d="M32 12L2.5 26.8C2.2 28.5 2 30.2 2 32s.2 3.5.5 5.2L32 52l29.5-14.8c.3-1.7.5-3.4.5-5.2s-.2-3.5-.5-5.2z"/><g fill="#428bc1"><path d="M26 28.4c-3.2 0-6.2.7-8.9 1.9c-.1.6-.1 1.1-.1 1.7c0 8.3 6.7 15 15 15c5.6 0 10.5-3.1 13.1-7.6c-3.7-6.5-10.9-11-19.1-11"/><path d="M46.8 34.4c.1-.8.2-1.6.2-2.4c0-8.3-6.7-15-15-15c-5.9 0-11 3.4-13.5 8.4c2.4-.7 4.9-1.1 7.5-1.1c8.5 0 16 4 20.8 10.1"/></g><g fill="#fff"><path d="M26 24.3c-2.6 0-5.1.4-7.5 1.1c-.7 1.5-1.2 3.1-1.4 4.9c2.7-1.2 5.7-1.9 8.9-1.9c8.2 0 15.4 4.4 19.1 10.9c.9-1.5 1.4-3.2 1.7-4.9C42 28.3 34.5 24.3 26 24.3"/><circle cx="22" cy="32" r="1"/><circle cx="26" cy="38" r="1"/><circle cx="32" cy="38" r="1"/><circle cx="32" cy="42" r="1"/><circle cx="40" cy="38" r="1"/><circle cx="40" cy="42" r="1"/><circle cx="36" cy="40" r="1"/><circle cx="22" cy="36" r="1"/></g></svg>',
  '<svg class="sh-flag sh-flag-us" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path fill="#ed4c5c" d="M48 6.6C43.3 3.7 37.9 2 32 2v4.6z"/><path fill="#fff" d="M32 11.2h21.6C51.9 9.5 50 7.9 48 6.6H32z"/><path fill="#ed4c5c" d="M32 15.8h25.3c-1.1-1.7-2.3-3.2-3.6-4.6H32z"/><path fill="#fff" d="M32 20.4h27.7c-.7-1.6-1.5-3.2-2.4-4.6H32z"/><path fill="#ed4c5c" d="M32 25h29.2c-.4-1.6-.9-3.1-1.5-4.6H32z"/><path fill="#fff" d="M32 29.7h29.9c-.1-1.6-.4-3.1-.7-4.6H32z"/><path fill="#ed4c5c" d="M61.9 29.7H32V32H2c0 .8 0 1.5.1 2.3h59.8c.1-.8.1-1.5.1-2.3s0-1.6-.1-2.3"/><path fill="#fff" d="M2.8 38.9h58.4c.4-1.5.6-3 .7-4.6H2.1c.1 1.5.3 3.1.7 4.6"/><path fill="#ed4c5c" d="M4.3 43.5h55.4c.6-1.5 1.1-3 1.5-4.6H2.8c.4 1.6.9 3.1 1.5 4.6"/><path fill="#fff" d="M6.7 48.1h50.6c.9-1.5 1.7-3 2.4-4.6H4.3c.7 1.6 1.5 3.1 2.4 4.6"/><path fill="#ed4c5c" d="M10.3 52.7h43.4c1.3-1.4 2.6-3 3.6-4.6H6.7c1 1.7 2.3 3.2 3.6 4.6"/><path fill="#fff" d="M15.9 57.3h32.2c2.1-1.3 3.9-2.9 5.6-4.6H10.3c1.7 1.8 3.6 3.3 5.6 4.6"/><path fill="#ed4c5c" d="M32 62c5.9 0 11.4-1.7 16.1-4.7H15.9c4.7 3 10.2 4.7 16.1 4.7"/><path fill="#428bc1" d="M16 6.6c-2.1 1.3-4 2.9-5.7 4.6c-1.4 1.4-2.6 3-3.6 4.6c-.9 1.5-1.8 3-2.4 4.6c-.6 1.5-1.1 3-1.5 4.6c-.4 1.5-.6 3-.7 4.6c-.1.8-.1 1.6-.1 2.4h30V2c-5.9 0-11.3 1.7-16 4.6"/><path fill="#fff" d="m25 3l.5 1.5H27l-1.2 1l.4 1.5l-1.2-.9l-1.2.9l.4-1.5l-1.2-1h1.5zm4 6l.5 1.5H31l-1.2 1l.4 1.5l-1.2-.9l-1.2.9l.4-1.5l-1.2-1h1.5zm-8 0l.5 1.5H23l-1.2 1l.4 1.5l-1.2-.9l-1.2.9l.4-1.5l-1.2-1h1.5zm4 6l.5 1.5H27l-1.2 1l.4 1.5l-1.2-.9l-1.2.9l.4-1.5l-1.2-1h1.5zm-8 0l.5 1.5H19l-1.2 1l.4 1.5l-1.2-.9l-1.2.9l.4-1.5l-1.2-1h1.5zm-8 0l.5 1.5H11l-1.2 1l.4 1.5l-1.2-.9l-1.2.9l.4-1.5l-1.2-1h1.5zm20 6l.5 1.5H31l-1.2 1l.4 1.5l-1.2-.9l-1.2.9l.4-1.5l-1.2-1h1.5zm-8 0l.5 1.5H23l-1.2 1l.4 1.5l-1.2-.9l-1.2.9l.4-1.5l-1.2-1h1.5zm-8 0l.5 1.5H15l-1.2 1l.4 1.5l-1.2-.9l-1.2.9l.4-1.5l-1.2-1h1.5zm12 6l.5 1.5H27l-1.2 1l.4 1.5l-1.2-.9l-1.2.9l.4-1.5l-1.2-1h1.5zm-8 0l.5 1.5H19l-1.2 1l.4 1.5l-1.2-.9l-1.2.9l.4-1.5l-1.2-1h1.5zm-8 0l.5 1.5H11l-1.2 1l.4 1.5l-1.2-.9l-1.2.9l.4-1.5l-1.2-1h1.5zm2.8-14l1.2-.9l1.2.9l-.5-1.5l1.2-1h-1.5L13 9l-.5 1.5h-1.4l1.2.9zm-8 12l1.2-.9l1.2.9l-.5-1.5l1.2-1H5.5L5 21l-.5 1.5h-1c0 .1-.1.2-.1.3l.8.6z"/></svg>',
  '<svg class="sh-flag sh-flag-es" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path fill="#c60b1e" d="M6.6 16A30 30 0 0 1 57.4 16ZM6.6 48A30 30 0 0 0 57.4 48Z"/><path fill="#ffc400" d="M6.6 16H57.4A30 30 0 0 1 57.4 48H6.6A30 30 0 0 1 6.6 16Z"/></svg>',
  '<svg class="sh-flag sh-flag-fr" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path fill="#0055a4" d="M22 3.72A30 30 0 0 0 22 60.28Z"/><path fill="#f4f5f0" d="M22 3.72A30 30 0 0 1 42 3.72V60.28A30 30 0 0 1 22 60.28Z"/><path fill="#ef4135" d="M42 3.72A30 30 0 0 1 42 60.28Z"/></svg>',
  '<svg class="sh-flag sh-flag-ru" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path fill="#f4f5f0" d="M3.72 22A30 30 0 0 1 60.28 22Z"/><path fill="#0039a6" d="M3.72 22H60.28A30 30 0 0 1 60.28 42H3.72A30 30 0 0 1 3.72 22Z"/><path fill="#d52b1e" d="M3.72 42H60.28A30 30 0 0 1 3.72 42Z"/></svg>',
  '<svg class="sh-flag sh-flag-it" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path fill="#009246" d="M22 3.72A30 30 0 0 0 22 60.28Z"/><path fill="#f4f5f0" d="M22 3.72A30 30 0 0 1 42 3.72V60.28A30 30 0 0 1 22 60.28Z"/><path fill="#ce2b37" d="M42 3.72A30 30 0 0 1 42 60.28Z"/></svg>',
  '<svg class="sh-flag sh-flag-de" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path fill="#1f1f1f" d="M3.7 22A30 30 0 0 1 60.3 22Z"/><path fill="#dd0000" d="M3.7 22H60.3A30 30 0 0 1 60.3 42H3.7A30 30 0 0 1 3.7 22Z"/><path fill="#ffce00" d="M3.7 42A30 30 0 0 0 60.3 42Z"/></svg>',
  '<svg class="sh-flag sh-flag-cn" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="30" fill="#de2910"/><path fill="#ffde00" d="M20 13l2.7 8.3h8.7l-7 5.1 2.7 8.3-7.1-5.1-7.1 5.1 2.7-8.3-7-5.1h8.7z"/><circle cx="35" cy="14" r="2.6" fill="#ffde00"/><circle cx="40" cy="21" r="2.6" fill="#ffde00"/><circle cx="40" cy="30" r="2.6" fill="#ffde00"/><circle cx="35" cy="37" r="2.6" fill="#ffde00"/></svg>',
  '<svg class="sh-flag sh-flag-in" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="30" fill="#fff"/><path fill="#ff9933" d="M4.2 21A30 30 0 0 1 59.8 21Z"/><path fill="#138808" d="M4.2 43A30 30 0 0 0 59.8 43Z"/><circle cx="32" cy="32" r="8" fill="none" stroke="#000080" stroke-width="2"/><circle cx="32" cy="32" r="2" fill="#000080"/><path stroke="#000080" stroke-width="1" d="M32 24v16M24 32h16M26.3 26.3l11.4 11.4M37.7 26.3L26.3 37.7"/></svg>',
  '<svg class="sh-flag sh-flag-jp" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="30" fill="#fff"/><circle cx="32" cy="32" r="13" fill="#bc002d"/></svg>'
];
const LANG_OPTIONS = [
  { code: 'pt', prefix: '', hreflang: 'pt-BR', label: 'Português', short: 'PT' },
  { code: 'en', prefix: '/en', hreflang: 'en', label: 'English', short: 'EN' },
  { code: 'es', prefix: '/es', hreflang: 'es', label: 'Español', short: 'ES' },
  { code: 'fr', prefix: '/fr', hreflang: 'fr', label: 'Français', short: 'FR' },
  { code: 'ru', prefix: '/ru', hreflang: 'ru', label: 'Русский', short: 'RU' },
  { code: 'it', prefix: '/it', hreflang: 'it', label: 'Italiano', short: 'IT' },
  { code: 'de', prefix: '/de', hreflang: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'zh', prefix: '/zh', hreflang: 'zh-Hans', label: '中文', short: '中文' },
  { code: 'hi', prefix: '/hi', hreflang: 'hi', label: 'हिन्दी', short: 'HI' },
  { code: 'ja', prefix: '/ja', hreflang: 'ja', label: '日本語', short: 'JA' }
];

const THEME_LABEL = {
  pt: 'Alternar modo escuro', en: 'Toggle dark mode', es: 'Alternar modo oscuro', de: 'Dunkelmodus umschalten', it: 'Attiva/disattiva modalità scura',
  ru: 'Переключить тёмную тему', fr: 'Basculer le mode sombre', zh: '切换深色模式', hi: 'डार्क मोड बदलें', ja: 'ダークモードを切り替え'
};
const THEME_ICONS =
  '<svg class="sh-theme-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3h.393a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 2.992z"/></svg>' +
  '<svg class="sh-theme-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * @param {object} o
 * @param {object} o.L        contexto do idioma (L.s com os rótulos de navegação)
 * @param {string} o.basePath caminho da página sem prefixo de idioma (ex.: /ideologies/anarquismo)
 * @param {string} [o.current] books | archetype | ideal-country | ideologies | personalities | countries | parties
 * @param {string} [o.webView] caminho da teia sem prefixo (ex.: /tree/ideologies?id=anarquismo)
 * @param {boolean} [o.search] caixa de busca nos perfis de todos os catálogos (páginas de perfil da wiki)
 */
export function siteHeader({ L, basePath, current, webView, themeToggle = false, search = false }) {
  const prefix = L.s.prefix;
  const home = prefix || '/';
  const links = [
    ['books', L.s.navBooks],
    ['values', L.s.navValues],
    ['archetype', L.s.navArchetypes],
    ['ideal-country', L.s.navIdealCountry],
    ['ideologies', L.s.navIdeologies],
    ['personalities', L.s.navPersonalities],
    ['countries', L.s.navCountries],
    ['parties', L.s.navParties]
  ]
    .map(([key, label]) => `<a href="${prefix}/${key}"${key === current ? ' aria-current="page"' : ''}>${esc(label)}</a>`)
    .join('') + `<a href="${esc(L.s.compareHref)}">${esc(L.s.navCompare)}</a>`;
  // Seletor compacto: bandeira e sigla do idioma atual com uma seta; a lista abre num <details> (funciona sem JavaScript).
  const currentIndex = Math.max(0, LANG_OPTIONS.findIndex((option) => option.code === L.locale));
  const currentLang = LANG_OPTIONS[currentIndex];
  const langMenu = LANG_OPTIONS.map(
    (option, index) =>
      `<li><a href="${option.prefix}${basePath}" hreflang="${option.hreflang}" lang="${option.code}"${index === currentIndex ? ' aria-current="true"' : ''}>${FLAG_SVGS[index]}${option.label}</a></li>`
  ).join('');
  const langLinks = `<details class="sh-lang"><summary aria-label="${esc(currentLang.label)}" title="${esc(currentLang.label)}">${FLAG_SVGS[currentIndex]}<span class="sh-lang-code">${currentLang.short}</span><span class="sh-lang-name">${esc(currentLang.label)}</span>${CARET}</summary><ul class="sh-lang-menu">${langMenu}</ul></details>`;
  const web = webView ? `<a class="sh-btn sh-btn-ghost" href="${prefix}${webView}">${esc(L.s.navWebView)}</a>` : '';
  const theme = themeToggle ? `<button class="sh-theme" type="button" data-theme-toggle aria-label="${esc(THEME_LABEL[L.locale] ?? THEME_LABEL.en)}" title="${esc(THEME_LABEL[L.locale] ?? THEME_LABEL.en)}">${THEME_ICONS}</button>` : '';
  return `<header class="sh"><div class="sh-wrap">
  <a class="sh-logo" href="${home}" aria-label="12 axes"><b>12</b><span>axes</span></a>
  ${search ? searchBox(L) : ''}
  <nav class="sh-links" aria-label="${esc(L.s.navCatalog)}">${links}</nav>
  <div class="sh-actions">${theme ? `<div class="sh-prefs">${langLinks}${theme}</div>` : langLinks}${web}<a class="sh-btn sh-btn-primary sh-start" href="${home}">${esc(L.s.navStart)} ${ARROW}</a><details class="sh-menu"><summary aria-label="${esc(L.s.navCatalog)}">${BURGER}<span>Menu</span></summary><div class="sh-menu-list">${links}<a class="sh-btn sh-btn-primary" href="${home}">${esc(L.s.navStart)} ${ARROW}</a></div></details></div>
</div></header>`;
}
