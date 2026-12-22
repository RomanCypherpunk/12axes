import { P } from './premium/premiumText';
import { useEffect, useRef, useState } from 'react';
import { t } from '../../i18n';
import { archetypeNavLabel } from './ArchetypeSection';
import { idealCountryNavLabel } from './IdealCountrySection';
import { LockIcon } from './LockIcon';

const SECTIONS = [
  { id: 'eixos-resultado', label: () => t.resultsNavAxes },
  { id: 'assinatura', label: () => t.resultsNavSignature },
  { id: 'bussola', label: () => t.resultsNavCompass },
  { id: 'valores', label: () => t.resultsNavValues },
  { id: 'arquetipo', label: archetypeNavLabel },
  { id: 'personalidades', label: () => t.resultsNavPersonalities },
  { id: 'areas', label: () => t.resultsNavAreas },
  { id: 'paises', label: () => t.resultsNavCountries },
  { id: 'conflitos', label: () => t.resultsNavConflicts },
  { id: 'mapa', label: () => t.resultsNavMap },
  { id: 'pais-ideal', label: idealCountryNavLabel },
  { id: 'livros', label: () => t.resultsNavBooks },
  { id: 'partidos', label: () => t.resultsNavParties },
  { id: 'eleicoes', label: () => t.resultsNavElections },
  { id: 'espectros', label: () => t.resultsNavSpectra },
  { id: 'ideologias', label: () => t.resultsNavIdeologies }
];

// Com acesso ao relatório pago, o item único "Análise completa" dá lugar às cinco seções dele, na ordem da página.
const PREMIUM_SECTIONS = [
  { id: 'premium-eixos', label: () => t.resultsNavAxisByAxis },
  { id: 'premium-discorda', label: () => t.resultsNavDisagree },
  { id: 'premium-governo', label: () => t.resultsNavGovernment },
  { id: 'premium-areas-paises', label: () => t.resultsNavAreaCountries },
  { id: 'premium-linha-do-tempo', label: () => t.resultsNavTimeline },
  { id: 'premium-paises', label: () => t.resultsNavLiving },
  { id: 'premium-partidos', label: () => P.topPartiesNav }
];

// Fecha o menu: as duas seções de comparação, depois do relatório (ou do convite a ele).
const COMPARE_SECTIONS = [
  { id: 'comparar-pessoa', label: () => t.resultsNavOtherPerson },
  { id: 'comparar', label: () => t.resultsNavCompareAnalysis }
];

// As gavetas do menu: cada uma reúne as seções vizinhas da página. O que é do relatório e da comparação tem a sua.
const GROUPS: { label: () => string; ids: string[] }[] = [
  { label: () => t.resultsNavProfileGroup, ids: ['eixos-resultado', 'assinatura', 'bussola', 'valores', 'arquetipo'] },
  { label: () => t.resultsNavMatchGroup, ids: ['personalidades', 'areas', 'paises', 'conflitos', 'mapa', 'pais-ideal', 'livros'] },
  { label: () => t.resultsNavPartyGroup, ids: ['partidos', 'eleicoes', 'espectros', 'ideologias'] },
  { label: () => t.resultsNavPremiumGroup, ids: PREMIUM_SECTIONS.map(({ id }) => id) },
  { label: () => t.resultsNavCompareGroup, ids: COMPARE_SECTIONS.map(({ id }) => id) }
];

// Sem livros recomendados, sem partidos, sem eleição ativa ou sem os eixos da bússola, a seção não é renderizada: o item some e a numeração se ajusta.
interface ResultsNavProps {
  hasElections?: boolean;
  hasBooks?: boolean;
  hasCompass?: boolean;
  hasParties?: boolean;
  hasValues?: boolean;
  hasArchetype?: boolean;
  hasIdealCountry?: boolean;
  hasConflicts?: boolean;
  /** Com acesso ao relatório pago: lista as seis seções dele (11 a 15) no lugar do item único. */
  premium?: boolean;
  /** Sem acesso: id do convite à compra. O item "Análise completa" aparece apagado (com um cadeado) e leva até ele; null o esconde. */
  premiumTarget?: string | null;
  /** Fora dos resultados (wiki): só estas seções, nesta ordem. */
  only?: string[];
}

type NavItem = { id: string; label: () => string };

export function ResultsNav({ hasElections = false, hasBooks = true, hasCompass = true, hasParties = true, hasValues = true, hasArchetype = false, hasIdealCountry = false, hasConflicts = false, premium = false, premiumTarget = null, only }: ResultsNavProps) {
  const base: NavItem[] = only
    ? only.flatMap((id) => SECTIONS.filter((section) => section.id === id))
    : SECTIONS.filter(
    ({ id }) => (id !== 'eleicoes' || hasElections) && (id !== 'livros' || hasBooks) && (id !== 'bussola' || hasCompass) && (id !== 'partidos' || hasParties) && (id !== 'valores' || hasValues) && (id !== 'arquetipo' || hasArchetype) && (id !== 'pais-ideal' || hasIdealCountry) && (id !== 'conflitos' || hasConflicts)
  );
  const locked: NavItem[] = !premium && premiumTarget !== null ? [{ id: premiumTarget, label: () => t.resultsNavReport }] : [];
  const compare: NavItem[] = only ? [] : COMPARE_SECTIONS;
  const sections: NavItem[] = [...base, ...(premium ? PREMIUM_SECTIONS.filter(({ id }) => id !== 'premium-partidos' || hasParties) : locked), ...compare];
  const [active, setActive] = useState(SECTIONS[0].id);
  const navRef = useRef<HTMLElement>(null);
  const ids = sections.map(({ id }) => id);
  const idsKey = ids.join(',');

  // A seção ativa é a última cujo topo já passou de 40% da altura da janela. Lê o DOM a cada rolagem (e não observa elementos
  // fixos) porque as seções do relatório pago só aparecem depois que ele carrega, e porque seções muito altas não "entram" de novo.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const list = idsKey.split(',');
      let current = list[0];
      let lastPresent = list[0];
      for (const id of list) {
        const element = document.getElementById(id);
        if (!element) continue;
        lastPresent = id;
        if (element.getBoundingClientRect().top <= line) current = id;
      }
      // No fim da página a última seção pode nunca chegar à linha: vale a última que existe.
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = lastPresent;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    // O relatório pago monta suas seções depois do carregamento, sem rolagem: reavalia uma vez quando elas chegam.
    const late = window.setTimeout(update, 1500);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.clearTimeout(late);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [idsKey]);

  // Lista mais alta que a janela: mantém o item ativo à vista dentro do próprio menu (sem rolar a página).
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector<HTMLElement>('a.e-on');
    if (!nav || !link) return;
    const top = link.offsetTop - nav.offsetTop;
    if (top < nav.scrollTop + 40) nav.scrollTop = Math.max(0, top - 40);
    else if (top + link.offsetHeight > nav.scrollTop + nav.clientHeight - 16) nav.scrollTop = top + link.offsetHeight - nav.clientHeight + 16;
  }, [active]);

  const link = ({ id, label }: NavItem) => {
    const isLocked = !premium && id === premiumTarget;
    return (
      <div key={id} className="e-toc-row">
        <a href={`#${id}`} className={[active === id ? 'e-on' : '', isLocked ? 'e-toc-locked' : ''].filter(Boolean).join(' ') || undefined} aria-current={active === id ? 'location' : undefined}>
          {label()}
          {isLocked && <LockIcon className="e-toc-lock" />}
        </a>
      </div>
    );
  };

  // Na wiki (`only`) a lista é curta e fica corrida. Nos resultados, o convite ao relatório entra na gaveta dele.
  const groups = only
    ? []
    : GROUPS.map(({ label, ids: groupIds }) => ({
        label,
        items: sections.filter(({ id }) => groupIds.includes(id) || (id === premiumTarget && !premium && groupIds[0] === PREMIUM_SECTIONS[0].id))
      })).filter(({ items }) => items.length > 0);

  const position = Math.max(ids.indexOf(active), 0) + 1;

  return (
    <nav ref={navRef} className="e-panel e-toc e-toc-premium" aria-label={t.navOnThisPage}>
      <p className="e-toc-title">
        {t.navOnThisPage}
        {!only && <span aria-hidden="true">{position} / {sections.length}</span>}
      </p>
      {!only && (
        <div className="e-toc-progress" aria-hidden="true">
          <i style={{ width: `${(position / sections.length) * 100}%` }} />
        </div>
      )}
      {only
        ? sections.map(link)
        : groups.map(({ label, items }) => {
            const open = items.some(({ id }) => id === active);
            return (
              <div key={items[0].id} className={open ? 'e-toc-drawer e-open' : 'e-toc-drawer'}>
                <a className="e-toc-head" href={`#${items[0].id}`} aria-expanded={open}>
                  {label()}
                  {!premium && items[0].id === premiumTarget ? <LockIcon className="e-toc-lock" /> : <span aria-hidden="true">{items.length}</span>}
                </a>
                <div className="e-toc-body">
                  <div>{items.map(link)}</div>
                </div>
              </div>
            );
          })}
    </nav>
  );
}
