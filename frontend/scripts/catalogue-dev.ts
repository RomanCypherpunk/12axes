import { execFile } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import { promisify } from 'node:util';
import type { Plugin } from 'vite';

const run = promisify(execFile);
// O gerador importa módulos .ts; antes do Node 22.18 isso só funciona com a flag (nas versões novas ela não faz nada).
const STRIP_TYPES = '--experimental-strip-types';

// Catalogue pages are generated HTML, so Vite's SPA fallback cannot render them.
// `only` limita os perfis gerados (as listas continuam completas); o teste de navegação não precisa de todos.
export function catalogueDevPlugin({ only }: { only?: string[] } = {}): Plugin {
  return {
    name: 'catalogue-pages-dev',
    apply: 'serve',
    configureServer(server) {
      const root = server.config.root;
      const scripts = join(root, 'scripts');
      const data = resolve(root, '../backend/src/main/resources/data');
      const output = join(root, 'node_modules/.cache/catalogue-pages');
      // Uma geração por idioma, só do que a página pedida usa (gerar os 7 idiomas leva minutos).
      const generations = new Map<string, Promise<unknown>>();

      server.watcher.add([scripts, data]);
      server.watcher.on('all', (_event, path) => {
        if (path.startsWith(scripts + sep) || path.startsWith(data + sep)) {
          generations.clear();
          server.ws.send({ type: 'full-reload' });
        }
      });

      server.middlewares.use(async (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return next();
        const path = (req.url ?? '/').split('?')[0].replace(/\/+$/, '');
        const catalogue = /^\/(?:en\/|es\/|de\/|it\/|ru\/|fr\/|zh\/|hi\/|ja\/)?(?:ideologies|personalities|countries|parties|books|values|livros|report|terms|privacy|refund)(?:\/[a-z0-9-]+)?(?:\.html)?$/.test(path);
        const stylesheet = /^\/(?:ideologies|personalities|countries|parties|profile|books|policy|wiki-shell)\.css$/.test(path);
        const treeData = /^\/tree-data\/(?:pt|en|es|de|it|ru|fr|zh|hi|ja)-(?:ideologies|personalities|countries|parties)\.json$/.test(path);
        const searchIndex = /^\/search-index\/(?:pt|en|es|de|it|ru|fr|zh|hi|ja)\.json$/.test(path);
        if (!catalogue && !stylesheet && !treeData && !searchIndex) return next();

        try {
          const locale = /^\/search-index\/(\w+)\.json$/.exec(path)?.[1] ?? /^\/(en|es|de|it|ru|fr|zh|hi|ja)(?:\/|$)/.exec(path)?.[1] ?? 'pt';
          if (!generations.has(locale)) {
            generations.set(locale, run(process.execPath, [STRIP_TYPES, join(scripts, 'generate-pages.mjs'), '--catalogue-only', `--locales=${locale}`, ...(only ? [`--only=${only.join(',')}`] : [])]));
          }
          await generations.get(locale);
          const file = stylesheet || treeData || searchIndex || path.endsWith('.html') ? path : `${path}.html`;
          const content = await readFile(join(output, file));
          res.setHeader('Content-Type', stylesheet ? 'text/css; charset=utf-8' : treeData || searchIndex ? 'application/json; charset=utf-8' : 'text/html; charset=utf-8');
          res.setHeader('Cache-Control', 'no-cache');
          const body = stylesheet || treeData || searchIndex ? content : await server.transformIndexHtml(path, content.toString());
          res.end(req.method === 'HEAD' ? undefined : body);
        } catch (error) {
          if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
            res.statusCode = 404;
            res.end('Catalogue page not found');
          } else {
            generations.clear();
            next(error);
          }
        }
      });
    }
  };
}
