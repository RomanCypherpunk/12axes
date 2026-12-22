// Entrada do navegador das páginas da wiki: hidrata o HTML gerado no build com os mesmos componentes e props, para
// abas, fichas e o índice "Nesta página" funcionarem como nos resultados. O idioma vem de window.__WIKI_LANG, definido
// na página antes deste script.
import { hydrateRoot } from 'react-dom/client';
import '../fonts';
import '../styles/tokens.css';
import '../styles/editorial.css';
import '../styles/wiki.css';
import '../styles/archetype.css';
import { wikiElement, type WikiProps } from './element';

const root = document.getElementById('wiki-root');
const data = document.getElementById('wiki-props');
if (root && data?.textContent) {
  hydrateRoot(root, wikiElement(JSON.parse(data.textContent) as WikiProps));
}

// Botão do modo escuro no cabeçalho gerado (fora do React): guarda a escolha na mesma chave do quiz e dos resultados.
document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  const html = document.documentElement;
  const next = html.getAttribute('data-quiz-theme') === 'dark' ? 'light' : 'dark';
  if (next === 'dark') html.setAttribute('data-quiz-theme', 'dark');
  else html.removeAttribute('data-quiz-theme');
  try {
    window.localStorage.setItem('12axes:quiz-theme', next);
  } catch {
    // Armazenamento bloqueado: a escolha vale só nesta página.
  }
});
