import type { ReactNode } from 'react';
import { resolveCountryFlagSrc } from '../../utils/countryFlags';
import { LANG_OPTIONS } from '../editorial/SiteNav';

/** Bandeiras redondas dos lados dos conflitos, no mesmo desenho das do seletor de idioma (viewBox 64, círculo de raio 30). */
export type ConflictFlagId = 'eua' | 'urss' | 'franca-revolucionaria' | 'franca-monarquia' | 'israel' | 'ue' | 'china' | 'ira' | 'russia' | 'taiwan' | 'ucrania' | 'palestina' | 'reino-unido' | 'imperio-alemao' | 'austria-hungria' | 'otomano' | 'alemanha-1939' | 'italia' | 'japao';

const fromLang = (code: string): ReactNode => LANG_OPTIONS.find((option) => option.code === code)?.flag;

/** Recorta no círculo uma bandeira retangular do catálogo, pelo centro. */
const fromCatalog = (countryId: string): ReactNode => (
  <>
    <clipPath id={`conf-${countryId}`}>
      <circle cx="32" cy="32" r="30" />
    </clipPath>
    <image href={resolveCountryFlagSrc(`/countries/flags/${countryId}.png`)} x="2" y="2" width="60" height="60" preserveAspectRatio="xMidYMid slice" clipPath={`url(#conf-${countryId})`} />
  </>
);

const star = (cx: number, cy: number, r: number, fill: string, key?: number) => (
  <path
    key={key}
    fill={fill}
    d={`M${Array.from({ length: 10 }, (_, i) => {
      const angle = -Math.PI / 2 + (i * Math.PI) / 5;
      const radius = i % 2 ? r * 0.42 : r;
      return `${(cx + radius * Math.cos(angle)).toFixed(2)} ${(cy + radius * Math.sin(angle)).toFixed(2)}`;
    }).join('L')}Z`}
  />
);

const fleur = (x: number, y: number) => (
  <path
    fill="#f2c230"
    transform={`translate(${x} ${y})`}
    d="M0-9C3-6 3.5-2 1.200 1.500C3-1.500 7.500-2.500 8 1C8.400 4 5.500 5 4.200 3.600C5 3 5.800 2 4.800 1.500C3.500 1 2 2.500 1.600 4H3V5.800H1.400L2.400 8.500L0 7.500L-2.400 8.500L-1.400 5.800H-3V4H-1.600C-2 2.500-3.500 1-4.800 1.500C-5.800 2-5 3-4.200 3.600C-5.500 5-8.400 4-8 1C-7.500-2.500-3-1.500-1.200 1.500C-3.500-2-3-6 0-9Z"
  />
);

const ART: Record<ConflictFlagId, () => ReactNode> = {
  eua: () => fromLang('en'),
  'franca-revolucionaria': () => fromLang('fr'),
  russia: () => fromLang('ru'),
  china: () => fromLang('zh'),
  ucrania: () => (
    <>
      <path fill="#0057b7" d="M2 32a30 30 0 0 1 60 0z" />
      <path fill="#ffd700" d="M2 32h60a30 30 0 0 1-60 0z" />
    </>
  ),
  palestina: () => (
    <>
      <path fill="#151515" d="M4.200 21A30 30 0 0 1 59.800 21z" />
      <path fill="#fff" d="M4.200 21h55.600a30 30 0 0 1 0 22H4.200a30 30 0 0 1 0-22z" />
      <path fill="#007a3d" d="M4.200 43h55.600a30 30 0 0 1-55.600 0z" />
      {/* O triângulo vermelho do lado do mastro. */}
      <path fill="#ce1126" d="M9.200 13.200L36 32L9.200 50.800A30 30 0 0 1 9.200 13.200z" />
    </>
  ),
  'reino-unido': () => (
    <>
      <circle cx="32" cy="32" r="30" fill="#012169" />
      <path stroke="#fff" strokeWidth="11" d="M11 11l42 42M53 11L11 53" />
      <path stroke="#c8102e" strokeWidth="4.500" d="M11 11l42 42M53 11L11 53" />
      <path stroke="#fff" strokeWidth="17" d="M32 2v60M2 32h60" />
      <path stroke="#c8102e" strokeWidth="10" d="M32 2v60M2 32h60" />
    </>
  ),
  'imperio-alemao': () => (
    <>
      <path fill="#151515" d="M4.200 21A30 30 0 0 1 59.800 21z" />
      <path fill="#fff" d="M4.200 21h55.600a30 30 0 0 1 0 22H4.200a30 30 0 0 1 0-22z" />
      <path fill="#d00c33" d="M4.200 43h55.600a30 30 0 0 1-55.600 0z" />
    </>
  ),
  'austria-hungria': () => (
    <>
      {/* A bandeira mercante dual: vermelho-branco-vermelho à esquerda, vermelho-branco-verde à direita. */}
      <path fill="#c8102e" d="M4.200 21A30 30 0 0 1 59.800 21z" />
      <path fill="#fff" d="M4.200 21h55.600a30 30 0 0 1 0 22H4.200a30 30 0 0 1 0-22z" />
      <path fill="#c8102e" d="M4.200 43A30 30 0 0 0 32 62V43z" />
      <path fill="#436f4d" d="M59.800 43A30 30 0 0 1 32 62V43z" />
    </>
  ),
  otomano: () => (
    <>
      <circle cx="32" cy="32" r="30" fill="#e30a17" />
      <path fill="#fff" d="M38.500 20.500A15 15 0 1 0 38.500 43.500A12 12 0 1 1 38.500 20.500z" />
      {star(43, 32, 7, '#fff')}
    </>
  ),
  // As três do Eixo são as mesmas imagens do catálogo de países.
  'alemanha-1939': () => fromCatalog('alemanha-nazista-terceiro-reich'),
  italia: () => fromCatalog('republica-social-italiana'),
  japao: () => fromCatalog('imperio-do-japao'),
  urss: () => (
    <>
      <circle cx="32" cy="32" r="30" fill="#cc0000" />
      {/* Só a foice (lâmina e cabo) e o martelo, centralizados. */}
      <path fill="#ffd700" d="M29 11C43 12 52 22 52 33C52 44 43 52 32 52C27 52 22.500 50.500 19 47.500L24 42.500C26.500 44.500 29 45.500 32 45.500C39.500 45.500 45.500 40 45.500 32.500C45.500 24 39 16 29 11Z" />
      <path fill="none" stroke="#ffd700" strokeWidth="6" strokeLinecap="round" d="M22 45L15 52" />
      <path fill="#ffd700" d="M12 26L24 14L32 14L29.500 19.500L26.500 22.500L48 44L43 49L21.500 27.500L18.500 30.500Z" />
    </>
  ),
  'franca-monarquia': () => (
    <>
      <circle cx="32" cy="32" r="30" fill="#14307a" />
      {fleur(32, 19)}
      {fleur(20, 41)}
      {fleur(44, 41)}
    </>
  ),
  israel: () => (
    <>
      <circle cx="32" cy="32" r="30" fill="#fff" />
      <path fill="#0038b8" d="M7.500 14.500h49l3 5h-55zM4.500 44.500h55l-3 5h-49z" />
      <path fill="none" stroke="#0038b8" strokeWidth="2.400" d="M32 21.500L41 37H23zM32 42.500L23 27h18z" />
    </>
  ),
  ue: () => (
    <>
      <circle cx="32" cy="32" r="30" fill="#003399" />
      {Array.from({ length: 12 }, (_, i) => star(32 + 18 * Math.sin((i * Math.PI) / 6), 32 - 18 * Math.cos((i * Math.PI) / 6), 3.600, '#ffcc00', i))}
    </>
  ),
  ira: () => (
    <>
      <path fill="#239f40" d="M4.200 21A30 30 0 0 1 59.800 21z" />
      <path fill="#fff" d="M4.200 21h55.600a30 30 0 0 1 0 22H4.200a30 30 0 0 1 0-22z" />
      <path fill="#da0000" d="M4.200 43h55.600a30 30 0 0 1-55.600 0z" />
      <path fill="none" stroke="#da0000" strokeWidth="2.200" strokeLinecap="round" d="M32 25v14M28.500 26.500c-4 3-4 9 1 12M35.500 26.500c4 3 4 9-1 12" />
    </>
  ),
  taiwan: () => (
    <>
      <circle cx="32" cy="32" r="30" fill="#e0182d" />
      {/* O cantão azul: o quadrante de cima à esquerda, com o sol de 12 raios. */}
      <path fill="#000095" d="M32 32H2A30 30 0 0 1 32 2z" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} fill="#fff" transform={`rotate(${i * 30} 19 19)`} d="M19 8.500L21 14h-4z" />
      ))}
      <circle cx="19" cy="19" r="4.600" fill="#fff" />
    </>
  )
};

export function ConflictFlags({ flags }: { flags: ConflictFlagId[] }) {
  return (
    <span className="e-conf-flags" aria-hidden="true">
      {flags.map((id) => (
        <svg key={id} viewBox="0 0 64 64" focusable="false">
          {ART[id]()}
        </svg>
      ))}
    </span>
  );
}
