import { describe, expect, it } from 'vitest';
import { langForcedByPath, langSwitchPath } from './index';

describe('idioma pelo caminho', () => {
  it('a comparação segue o catálogo: /compare em português e /en/compare em inglês', () => {
    expect(langForcedByPath('/compare')).toBe('pt');
    expect(langForcedByPath('/en/compare')).toBe('en');
    expect(langForcedByPath('/en/compare/')).toBe('en');
    expect(langForcedByPath('/compare.html')).toBe('pt');
  });

  it('home em /en e /br continua forçada; o resto não', () => {
    expect(langForcedByPath('/en')).toBe('en');
    expect(langForcedByPath('/br')).toBe('pt');
    expect(langForcedByPath('/')).toBeNull();
    expect(langForcedByPath('/results')).toBeNull();
  });

  it('espanhol: /es e /es/compare forçam o idioma e o seletor troca as rotas', () => {
    expect(langForcedByPath('/es')).toBe('es');
    expect(langForcedByPath('/es/compare')).toBe('es');
    expect(langSwitchPath('/es/compare', 'pt')).toBe('/compare');
    expect(langSwitchPath('/compare', 'es')).toBe('/es/compare');
    expect(langSwitchPath('/es', 'en')).toBe('/en');
    expect(langSwitchPath('/es', 'pt')).toBe('/br');
    expect(langSwitchPath('/en', 'es')).toBe('/es');
  });

  it('alemão: /de e /de/compare forçam o idioma e o seletor troca as rotas', () => {
    expect(langForcedByPath('/de')).toBe('de');
    expect(langForcedByPath('/de/compare/')).toBe('de');
    expect(langSwitchPath('/de/compare', 'pt')).toBe('/compare');
    expect(langSwitchPath('/compare', 'de')).toBe('/de/compare');
    expect(langSwitchPath('/es/compare', 'de')).toBe('/de/compare');
    expect(langSwitchPath('/de', 'es')).toBe('/es');
    expect(langSwitchPath('/de', 'pt')).toBe('/br');
    expect(langSwitchPath('/en', 'de')).toBe('/de');
    expect(langForcedByPath('/deutsch')).toBeNull();
  });

  it('italiano: /it e /it/compare forçam o idioma e o seletor troca as rotas', () => {
    expect(langForcedByPath('/it')).toBe('it');
    expect(langForcedByPath('/it/compare/')).toBe('it');
    expect(langSwitchPath('/it/compare', 'pt')).toBe('/compare');
    expect(langSwitchPath('/compare', 'it')).toBe('/it/compare');
    expect(langSwitchPath('/de/compare', 'it')).toBe('/it/compare');
    expect(langSwitchPath('/it', 'de')).toBe('/de');
    expect(langSwitchPath('/it', 'pt')).toBe('/br');
    expect(langForcedByPath('/italiano')).toBeNull();
  });

  it('russo: /ru e /ru/compare forçam o idioma e o seletor troca as rotas', () => {
    expect(langForcedByPath('/ru')).toBe('ru');
    expect(langForcedByPath('/ru/compare/')).toBe('ru');
    expect(langSwitchPath('/ru/compare', 'pt')).toBe('/compare');
    expect(langSwitchPath('/compare', 'ru')).toBe('/ru/compare');
    expect(langSwitchPath('/it/compare', 'ru')).toBe('/ru/compare');
    expect(langSwitchPath('/ru', 'de')).toBe('/de');
    expect(langSwitchPath('/ru', 'pt')).toBe('/br');
    expect(langForcedByPath('/russo')).toBeNull();
  });

  it('francês: /fr e /fr/compare forçam o idioma e o seletor troca as rotas', () => {
    expect(langForcedByPath('/fr')).toBe('fr');
    expect(langForcedByPath('/fr/compare/')).toBe('fr');
    expect(langSwitchPath('/fr/compare', 'pt')).toBe('/compare');
    expect(langSwitchPath('/compare', 'fr')).toBe('/fr/compare');
    expect(langSwitchPath('/ru/compare', 'fr')).toBe('/fr/compare');
    expect(langSwitchPath('/fr', 'de')).toBe('/de');
    expect(langSwitchPath('/fr', 'pt')).toBe('/br');
    expect(langForcedByPath('/francais')).toBeNull();
  });

  it('chinês: /zh e /zh/compare forçam o idioma e o seletor troca as rotas', () => {
    expect(langForcedByPath('/zh')).toBe('zh');
    expect(langForcedByPath('/zh/compare/')).toBe('zh');
    expect(langSwitchPath('/zh/compare', 'pt')).toBe('/compare');
    expect(langSwitchPath('/compare', 'zh')).toBe('/zh/compare');
    expect(langSwitchPath('/zh', 'de')).toBe('/de');
    expect(langSwitchPath('/zh', 'pt')).toBe('/br');
    expect(langForcedByPath('/zhongwen')).toBeNull();
  });

  it('hindi: /hi e /hi/compare forçam o idioma e o seletor troca as rotas', () => {
    expect(langForcedByPath('/hi')).toBe('hi');
    expect(langForcedByPath('/hi/compare/')).toBe('hi');
    expect(langSwitchPath('/hi/compare', 'pt')).toBe('/compare');
    expect(langSwitchPath('/compare', 'hi')).toBe('/hi/compare');
    expect(langSwitchPath('/hi', 'de')).toBe('/de');
    expect(langSwitchPath('/hi', 'pt')).toBe('/br');
    expect(langForcedByPath('/hindi')).toBeNull();
  });

  it('japonês: /ja e /ja/compare forçam o idioma e o seletor troca as rotas', () => {
    expect(langForcedByPath('/ja')).toBe('ja');
    expect(langForcedByPath('/ja/compare/')).toBe('ja');
    expect(langSwitchPath('/ja/compare', 'pt')).toBe('/compare');
    expect(langSwitchPath('/compare', 'ja')).toBe('/ja/compare');
    expect(langSwitchPath('/ja', 'de')).toBe('/de');
    expect(langSwitchPath('/ja', 'pt')).toBe('/br');
    expect(langForcedByPath('/japanese')).toBeNull();
  });

  it('o toggle troca entre /compare e /en/compare', () => {
    expect(langSwitchPath('/compare', 'en')).toBe('/en/compare');
    expect(langSwitchPath('/en/compare/', 'pt')).toBe('/compare');
    expect(langSwitchPath('/en', 'pt')).toBe('/br');
    expect(langSwitchPath('/br', 'en')).toBe('/en');
    expect(langSwitchPath('/results', 'en')).toBeNull();
  });
});
