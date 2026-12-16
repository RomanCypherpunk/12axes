import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { WIKI_LIST_TEXT, WIKI_TEXT } from './strings';
import { filterItems, WikiCatalogIndex, type WikiListItem } from './WikiCatalogIndex';

const people: WikiListItem[] = Array.from({ length: 30 }, (_, index) => ({
  id: `p${index}`,
  name: index === 7 ? 'Abraham Lincoln' : `Pessoa ${index}`,
  subtitle: index === 7 ? '16º Presidente dos EUA' : 'Cargo',
  group: index % 2 ? 'politico' : 'filosofo',
  groupLabel: index % 2 ? 'Política' : 'Filosofia',
  image: '/personalities/portraits/x.jpg',
  href: `/personalities/p${index}`
}));
const groups = [
  { id: 'politico', label: 'Política', count: 15 },
  { id: 'filosofo', label: 'Filosofia', count: 15 }
];

describe('WikiCatalogIndex', () => {
  it('HTML inicial com 24 caixas, a contagem e sem a etiqueta de catálogo', () => {
    const html = renderToStaticMarkup(<WikiCatalogIndex items={people} groups={groups} text={WIKI_TEXT.pt} list={WIKI_LIST_TEXT.pt.personality} />);
    expect(html.match(/class="e-dim-row"/g)).toHaveLength(24);
    expect(html).toContain('Mostrando 24 de 30');
    expect(html).toContain('href="/personalities/p0"');
    expect(html).not.toContain('Catálogo');
  });

  it('região e religião: universais aparecem em qualquer região, "global" mostra tudo', () => {
    const items: WikiListItem[] = [
      { ...people[0], id: 'br', regions: ['latam'], tags: { religion: ['catholic'] } },
      { ...people[1], id: 'us', regions: ['europe'], tags: { religion: ['protestant', 'catholic'] } },
      { ...people[2], id: 'uni', regions: [], tags: { religion: ['none'] } }
    ];
    const ids = (region: 'latam' | 'europe' | 'asia' | 'global', religion: string | null) => filterItems(items, null, '', undefined, { region, religion }).map((i) => i.id);
    expect(ids('global', null)).toEqual(['br', 'us', 'uni']);
    expect(ids('latam', null)).toEqual(['br', 'uni']);
    expect(ids('asia', null)).toEqual(['uni']);
    expect(ids('global', 'catholic')).toEqual(['br', 'us']);
    expect(ids('europe', 'catholic')).toEqual(['us']);
    expect(ids('global', 'none')).toEqual(['uni']);
  });

  it('arquétipo: o filtro do funil mostra só os itens do arquétipo escolhido', () => {
    const items: WikiListItem[] = [
      { ...people[0], id: 'a', tags: { archetype: ['regente-nacional'] } },
      { ...people[1], id: 'b', tags: { archetype: ['tribuno-da-igualdade'] } },
      { ...people[2], id: 'c', tags: { archetype: ['regente-nacional'] } }
    ];
    const only = (...chosen: string[]) => filterItems(items, null, '', { poles: {}, extra: { archetype: chosen } }).map((i) => i.id);
    expect(only('regente-nacional')).toEqual(['a', 'c']);
    expect(only('regente-nacional', 'tribuno-da-igualdade')).toEqual(['a', 'b', 'c']);
    expect(only()).toEqual(['a', 'b', 'c']);
  });

  it('ideologias sem imagem viram o cartão colorido com o espectro', () => {
    const html = renderToStaticMarkup(
      <WikiCatalogIndex
        items={[{ id: 'marxismo-leninismo', name: 'Marxismo-Leninismo', subtitle: '', group: 'esq', groupLabel: 'Esquerda Radical', category: 'Esquerda Radical', href: '/ideologies/marxismo-leninismo' }]}
        groups={[]}
        text={WIKI_TEXT.pt}
        list={WIKI_LIST_TEXT.pt.ideology}
      />
    );
    expect(html).toContain('class="e-ocard e-wiki-ocard"');
    expect(html).toContain('>Esquerda Radical</span>');
  });

  it('filtro por grupo e busca sem acento', () => {
    expect(filterItems(people, 'filosofo', '')).toHaveLength(15);
    expect(filterItems(people, null, 'LINCÓLN').map((p) => p.name)).toEqual(['Abraham Lincoln']);
    expect(filterItems(people, null, 'presidente').map((p) => p.id)).toEqual(['p7']);
    expect(filterItems(people, 'filosofo', 'lincoln')).toHaveLength(0);
  });
});

describe('filtro por polo, religião e época', () => {
  const items: WikiListItem[] = [
    { ...people[0], id: 'a', poles: 'LR-', tags: { religion: ['catholic'] } },
    { ...people[1], id: 'b', poles: 'LL-', tags: { religion: ['none'] } }
  ];
  const ids = (poles: Record<number, 'L' | 'R'>, extra: Record<string, string[]> = {}) => filterItems(items, null, '', { poles, extra }).map((item) => item.id);

  it('soma os eixos e aceita qualquer opção marcada da mesma seção', () => {
    expect(ids({ 0: 'L' })).toEqual(['a', 'b']);
    expect(ids({ 0: 'L', 1: 'R' })).toEqual(['a']);
    expect(ids({ 2: 'L' })).toEqual([]);
    expect(ids({}, { religion: ['catholic', 'none'] })).toEqual(['a', 'b']);
    expect(ids({}, { religion: ['none'] })).toEqual(['b']);
  });
});
