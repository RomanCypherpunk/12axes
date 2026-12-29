import { describe, expect, it } from 'vitest';
import { WIKI_SHELL_CSS } from './wiki-ssr.mjs';

describe('CSS da moldura da wiki', () => {
  it('fecha todos os blocos, senão o resto fica aninhado e o tema escuro não vale', () => {
    const css = WIKI_SHELL_CSS.replace(/\/\*[\s\S]*?\*\//g, '');
    let depth = 0;
    for (const char of css) {
      if (char === '{') depth += 1;
      if (char === '}') depth -= 1;
      expect(depth).toBeGreaterThanOrEqual(0);
    }
    expect(depth).toBe(0);
    expect(css).toMatch(/\}\s*\.sh\{/);
  });
});
