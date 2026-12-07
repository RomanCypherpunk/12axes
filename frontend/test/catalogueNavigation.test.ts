import { get } from 'node:http';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createServer, type ViteDevServer } from 'vite';
import { catalogueDevPlugin } from '../scripts/catalogue-dev';

// node:http em vez de fetch: o fetch desiste depois de 5 minutos sem cabeçalhos, e a geração a frio passa disso em
// máquinas mais lentas.
const warmUp = (url: string) =>
  new Promise<number>((done, fail) => {
    get(url, (response) => {
      response.resume().on('end', () => done(response.statusCode ?? 0)).on('error', fail);
    }).on('error', fail);
  });

describe('local catalogue navigation', () => {
  let server: ViteDevServer;
  let base: string;

  beforeAll(async () => {
    server = await createServer({
      configFile: false,
      root: fileURLToPath(new URL('..', import.meta.url)),
      // Só o perfil que os testes abrem: gerar todos levava mais de um minuto, e o build já gera o catálogo inteiro.
      plugins: [catalogueDevPlugin({ only: ['donald-trump'] })],
      server: { host: '127.0.0.1', port: 0 }
    });
    await server.listen();
    base = server.resolvedUrls!.local[0];

    // The first request of each language generates its lists; allow extra time on CI runners.
    expect(await warmUp(`${base}ideologies`)).toBe(200);
    // The English pages are generated separately; warming them here keeps the first test below from paying for a cold start.
    expect(await warmUp(`${base}en/ideologies`)).toBe(200);
  }, 1_200_000);

  afterAll(async () => { await server?.close(); });

  it.each(['ideologies', 'personalities', 'countries'])('serves %s in both languages instead of the quiz homepage', async (catalogue) => {
    for (const prefix of ['', 'en/']) {
      const response = await fetch(`${base}${prefix}${catalogue}`);
      const html = await response.text();
      expect(response.status).toBe(200);
      expect(html).toContain('aria-current="page"');
      expect(html).not.toContain('/src/main.tsx');
      expect(html).toContain(`/${prefix}${catalogue}/`);
    }
  }, 120_000);

  it('serves books catalogue in both languages instead of the quiz homepage', async () => {
    for (const prefix of ['', 'en/']) {
      const response = await fetch(`${base}${prefix}books`);
      const html = await response.text();
      expect(response.status).toBe(200);
      expect(html).toContain('aria-current="page"');
      expect(html).not.toContain('/src/main.tsx');
      expect(html).toContain(`/${prefix}books`);
    }
  }, 120_000);

  it('serves detail pages, clean URL aliases and generated styles', async () => {
    for (const path of ['en/personalities/donald-trump', 'personalities.html', 'livros.html', 'books.css', 'en/countries/?search=test', 'profile.css']) {
      const response = await fetch(base + path);
      expect(response.status).toBe(200);
      expect(await response.text()).not.toContain('/src/main.tsx');
    }
    expect((await fetch(base + 'profile.css')).headers.get('content-type')).toContain('text/css');
    expect((await fetch(base + 'books.css')).headers.get('content-type')).toContain('text/css');
  }, 120_000);

  it('keeps the quiz homepage and returns 404 for missing catalogue entries', async () => {
    expect(await (await fetch(base)).text()).toContain('/src/main.tsx');
    expect((await fetch(base + 'en/personalities/nonexistent-profile')).status).toBe(404);
  });
});
