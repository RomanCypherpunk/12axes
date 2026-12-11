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

// Se uma tela carregada sob demanda não chega da CDN (a CDN e a hospedagem do HTML fora de sincronia depois de um deploy), a
// página recarrega uma vez servindo /assets pelo próprio site, em vez de ficar na tela de erro.
window.addEventListener('vite:preloadError', (event) => {
  try {
    if (!(window as { __ASSET_BASE?: string }).__ASSET_BASE || sessionStorage.getItem('cdn-down')) return;
    sessionStorage.setItem('cdn-down', '1');
    event.preventDefault();
    window.location.reload();
  } catch {
    // sem sessionStorage: segue o erro normal
  }
});

// Depois de um deploy, uma aba aberta pede blocos com hash antigo que não existem mais.
// Recarrega uma vez para pegar a versão nova; a trava evita laço se o bloco estiver mesmo quebrado.
window.addEventListener('vite:preloadError', (event) => {
  const KEY = 'chunk-reload-at';
  try {
    const last = Number(window.sessionStorage.getItem(KEY) ?? 0);
    if (Date.now() - last > 10_000) {
      event.preventDefault();
      window.sessionStorage.setItem(KEY, String(Date.now()));
      window.location.reload();
    }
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
