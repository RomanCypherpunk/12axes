// Busca nos perfis do cabeçalho das páginas da wiki: acha ideologias, personalidades, países e partidos de uma vez, como a
// busca da comparação (src/utils/compareSearch.ts), e leva direto à página do perfil.
// O build grava um índice leve por idioma (dist/search-index/<idioma>.json), baixado só quando a pessoa foca a busca.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PATHS = { i: 'ideologies', p: 'personalities', c: 'countries', t: 'parties' };

const TEXT = {
  pt: { placeholder: 'Buscar perfis…', none: 'Nada encontrado', kinds: { i: 'Ideologia', p: 'Personalidade', c: 'País', t: 'Partido' } },
  en: { placeholder: 'Search profiles…', none: 'No results', kinds: { i: 'Ideology', p: 'Personality', c: 'Country', t: 'Party' } },
  es: { placeholder: 'Buscar perfiles…', none: 'Sin resultados', kinds: { i: 'Ideología', p: 'Personalidad', c: 'País', t: 'Partido' } },
  de: { placeholder: 'Profile suchen…', none: 'Keine Treffer', kinds: { i: 'Ideologie', p: 'Persönlichkeit', c: 'Land', t: 'Partei' } },
  it: { placeholder: 'Cerca profili…', none: 'Nessun risultato', kinds: { i: 'Ideologia', p: 'Personalità', c: 'Paese', t: 'Partito' } },
  fr: { placeholder: 'Rechercher un profil…', none: 'Aucun résultat', kinds: { i: 'Idéologie', p: 'Personnalité', c: 'Pays', t: 'Parti' } },
  ru: { placeholder: 'Поиск профилей…', none: 'Ничего не найдено', kinds: { i: 'Идеология', p: 'Личность', c: 'Страна', t: 'Партия' } },
  zh: { placeholder: '搜索档案…', none: '没有结果', kinds: { i: '意识形态', p: '人物', c: '国家', t: '政党' } },
  hi: { placeholder: 'प्रोफ़ाइल खोजें…', none: 'कोई परिणाम नहीं', kinds: { i: 'विचारधारा', p: 'व्यक्तित्व', c: 'देश', t: 'दल' } },
  ja: { placeholder: 'プロフィールを検索…', none: '結果がありません', kinds: { i: 'イデオロギー', p: '人物', c: '国', t: '政党' } }
};

const SEARCH_ICON =
  '<svg class="sh-search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** HTML da caixa de busca (o comportamento vem de SITE_SEARCH_SCRIPT). */
export function searchBox(L) {
  const text = TEXT[L.locale] ?? TEXT.en;
  const config = { url: `/search-index/${L.locale}.json`, prefix: L.s.prefix, paths: PATHS, kinds: text.kinds, none: text.none };
  return `<form class="sh-search" role="search" autocomplete="off" data-search="${esc(JSON.stringify(config))}">${SEARCH_ICON}<input class="sh-search-input" type="text" inputmode="search" enterkeyhint="search" spellcheck="false" placeholder="${esc(text.placeholder)}" aria-label="${esc(text.placeholder)}" aria-autocomplete="list" aria-expanded="false" /><ul class="sh-search-results" role="listbox" hidden></ul></form>`;
}

/** Índice do idioma: [tipo, id, nome, legenda] de cada perfil, para a busca do cabeçalho. */
export function searchIndexRows(catalogs) {
  const rows = [];
  const add = (kind, list, sub) => {
    for (const item of list) rows.push([kind, item.id, item.name, sub(item) ?? '']);
  };
  add('i', catalogs.ideologies, (item) => item.category);
  add('p', catalogs.personalities, (item) => item.role);
  add('c', catalogs.countries, (item) => (item.historical && item.period ? item.period : item.category));
  add('t', catalogs.parties, (item) => item.category);
  return rows;
}

export function writeSearchIndex(dist, locale, catalogs) {
  const dir = join(dist, 'search-index');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, `${locale}.json`), JSON.stringify(searchIndexRows(catalogs)));
}

// Mesma normalização e mesma ordem de acertos de compareSearch.ts: nome exato, começa com a busca, cada palavra começa uma
// palavra do nome, a busca aparece dentro do nome; em cada grupo, os nomes mais curtos primeiro.
export const SITE_SEARCH_SCRIPT = String.raw`(function(){
var box=document.querySelector('.sh-search');if(!box)return;
var input=box.querySelector('input'),list=box.querySelector('ul'),cfg=JSON.parse(box.getAttribute('data-search')),items=null,pending=null,shown=[],active=-1;
var FOLD={'ł':'l','ø':'o','đ':'d','ı':'i','æ':'ae','œ':'oe','ß':'ss'};
function norm(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').toLowerCase().replace(/[łøđıæœß]/g,function(c){return FOLD[c]}).replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
function keys(s){var w=norm(s).split(' ').filter(Boolean);return{w:w,c:w.join('')}}
function tier(q,n){if(n.c===q.c)return 0;if(n.c.indexOf(q.c)===0)return 1;if(q.w.every(function(x){return n.w.some(function(y){return y.indexOf(x)===0})}))return 2;if(n.c.indexOf(q.c)>-1)return 3;return -1}
function load(){if(items)return Promise.resolve();if(!pending)pending=fetch(cfg.url).then(function(r){return r.json()}).then(function(d){items=d.map(function(r){return{k:r[0],id:r[1],name:r[2],sub:r[3],key:keys(r[2])}})}).catch(function(){pending=null});return pending}
function find(text){var q=keys(text);if(!q.c||!items)return[];var out=[];items.forEach(function(it,i){var t=tier(q,it.key);if(t>=0)out.push({it:it,t:t,l:it.key.c.length,o:i})});out.sort(function(a,b){return a.t-b.t||a.l-b.l||a.o-b.o});return out.slice(0,8).map(function(x){return x.it})}
function href(it){return cfg.prefix+'/'+cfg.paths[it.k]+'/'+it.id}
function close(){list.hidden=true;input.setAttribute('aria-expanded','false');active=-1}
function mark(){var rows=list.children;for(var i=0;i<rows.length;i++){rows[i].classList.toggle('is-active',i===active);rows[i].setAttribute('aria-selected',i===active?'true':'false')}if(active>=0&&rows[active])rows[active].scrollIntoView({block:'nearest'})}
function update(){var text=input.value;if(!keys(text).c||!items){close();return}shown=find(text);list.textContent='';active=-1;
if(!shown.length){var none=document.createElement('li');none.className='sh-search-none';none.textContent=cfg.none;list.appendChild(none)}
shown.forEach(function(it){var li=document.createElement('li');li.setAttribute('role','option');var a=document.createElement('a');a.href=href(it);var kind=document.createElement('span');kind.className='sh-search-kind sh-search-kind-'+it.k;kind.textContent=cfg.kinds[it.k];var name=document.createElement('span');name.className='sh-search-name';name.textContent=it.name;a.appendChild(kind);a.appendChild(name);if(it.sub){var sub=document.createElement('span');sub.className='sh-search-sub';sub.textContent=it.sub;a.appendChild(sub)}li.appendChild(a);list.appendChild(li)});
list.hidden=false;input.setAttribute('aria-expanded','true')}
input.addEventListener('focus',function(){load().then(update)});
input.addEventListener('input',function(){load().then(update)});
input.addEventListener('keydown',function(e){
if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(list.hidden||!shown.length)return;e.preventDefault();active=(active+(e.key==='ArrowDown'?1:-1)+shown.length)%shown.length;mark()}
else if(e.key==='Enter'){e.preventDefault();var pick=shown[active>=0?active:0];if(pick&&!list.hidden)location.href=href(pick)}
else if(e.key==='Escape'){if(!list.hidden)close();else input.blur()}});
box.addEventListener('submit',function(e){e.preventDefault()});
document.addEventListener('click',function(e){if(!box.contains(e.target))close()});
})();
`;
