import { useEffect, useRef } from 'react';

/**
 * A barra do topo (fora de quem usa) veste a cor de um cabeçalho de fora a fora enquanto ele está atrás dela; ao rolar, volta
 * ao normal. Devolve a referência que vai no cabeçalho.
 */
export function useTintedNav(selector: string, color: string) {
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(selector);
    if (!nav) return undefined;
    nav.style.setProperty('--hero', color);
    const update = () => nav.classList.toggle('is-tinted', (hero.current?.getBoundingClientRect().bottom ?? 0) > nav.offsetHeight);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      nav.classList.remove('is-tinted');
      nav.style.removeProperty('--hero');
    };
  }, [selector, color]);
  return hero;
}
