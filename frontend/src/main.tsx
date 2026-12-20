import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { protectTranslatedText } from './utils/translationDom';
import type { TreeKind, TreeLocale } from './tree/data';
import '@fontsource/poppins/latin-300.css';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/sora/latin-400.css';
import '@fontsource/sora/latin-500.css';
import '@fontsource/sora/latin-600.css';
import '@fontsource/sora/latin-700.css';
import '@fontsource/sora/latin-800.css';
// Sora e Poppins não têm cirílico: Manrope e Montserrat (subconjunto cirílico, baixado só quando há letras cirílicas) cobrem o russo.
import '@fontsource/manrope/cyrillic-500.css';
import '@fontsource/manrope/cyrillic-600.css';
import '@fontsource/manrope/cyrillic-700.css';
import '@fontsource/manrope/cyrillic-800.css';
import '@fontsource/montserrat/cyrillic-300.css';
import '@fontsource/montserrat/cyrillic-400.css';
import '@fontsource/montserrat/cyrillic-500.css';
import '@fontsource/montserrat/cyrillic-600.css';
import './styles/tokens.css';
import './styles/app.css';
import './styles/results.css';
import './styles/editorial.css';
import './styles/motion.css';

// Uma tela carregada sob demanda pode não chegar: aba aberta antes de um deploy (o bloco antigo não existe mais) ou CDN e
// hospedagem do HTML fora de sincronia. A página recarrega uma vez, servindo /assets pelo próprio site se a falha foi na CDN.
// Antes, baixa de novo os arquivos JS ignorando o cache: o Cloudflare Pages responde um arquivo que falta com o HTML da
// página e cache de um ano, e sem isso o recarregamento leria a mesma cópia ruim.
window.addEventListener('vite:preloadError', (event) => {
  const KEY = 'chunk-reload-at';
  try {
    const cdnFailed = Boolean((window as { __ASSET_BASE?: string }).__ASSET_BASE) && !sessionStorage.getItem('cdn-down');
    // A trava evita laço se o bloco estiver mesmo quebrado.
    if (!cdnFailed && Date.now() - Number(sessionStorage.getItem(KEY) ?? 0) <= 10_000) return;
    if (cdnFailed) sessionStorage.setItem('cdn-down', '1');
    sessionStorage.setItem(KEY, String(Date.now()));
    event.preventDefault();
    const failed = /https?:\/\/\S+\.js/.exec(String(event.payload?.message))?.[0];
    const loaded = performance.getEntriesByType('resource').map((entry) => entry.name);
    const scripts = new Set([...loaded, failed ?? ''].filter((url) => url.includes('/assets/') && url.endsWith('.js')));
    const refresh = Promise.allSettled([...scripts].map((url) => fetch(url, { cache: 'reload' })));
    // Sem rede o pedido pode demorar: recarrega de qualquer jeito depois de 4 segundos.
    void Promise.race([refresh, new Promise((resolve) => window.setTimeout(resolve, 4000))]).then(() => window.location.reload());
  } catch {
    // sessionStorage indisponível: deixa o erro seguir o fluxo normal.
  }
});

// Visualização em teia dos catálogos: /tree/{ideologies|personalities|countries|parties} (e /en/tree/..., /es/tree/..., /de/tree/..., /it/tree/..., /ru/tree/..., /fr/tree/...).
const TreePage = lazy(() => import('./tree/TreePage'));
const TREE_ROUTE = /^\/(en\/|es\/|de\/|it\/|ru\/|fr\/|zh\/|hi\/)?tree(?:\/(ideologies|personalities|countries|parties))?\/?$/.exec(window.location.pathname);

const root = document.getElementById('root') as HTMLElement;
protectTranslatedText(root);

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <ErrorBoundary>
      {TREE_ROUTE ? (
        <Suspense fallback={null}>
          <TreePage kind={(TREE_ROUTE[2] as TreeKind | undefined) ?? 'ideologies'} locale={TREE_ROUTE[1] ? (TREE_ROUTE[1].slice(0, 2) as TreeLocale) : 'pt'} />
        </Suspense>
      ) : (
        <App />
      )}
    </ErrorBoundary>
  </React.StrictMode>
);
