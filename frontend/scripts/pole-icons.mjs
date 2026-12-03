// Ícones de polo preenchidos, lidos direto de src/data/filledPoleIcons.ts (a
// mesma fonte do PoleIcon da home/resultado), para as páginas estáticas não
// manterem uma cópia própria.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '../src/data/filledPoleIcons.ts'), 'utf8');
const literal = source.slice(source.indexOf('= {', source.indexOf('FILLED_POLE_ICONS')) + 2, source.lastIndexOf('};') + 1);
const FILLED = new Function(`return (${literal});`)();

const symbolId = (axisId, side) => `pi-${axisId}-${side === 'left' ? 'l' : 'r'}`;

// Sprite com os 24 ícones, inserido uma vez por página; cada uso é um <use>.
export function poleSprite(axes) {
  const symbols = axes
    .flatMap((axis) => ['left', 'right'].map((side) => {
      const icon = FILLED[axis.id]?.[side];
      if (!icon) throw new Error(`pole-icons: ícone ausente para ${axis.id}/${side}`);
      const rule = icon.fillRule ?? 'evenodd';
      const paths = icon.paths.map((d) => `<path d="${d}" fill-rule="${rule}" clip-rule="${rule}"/>`).join('');
      return `<symbol id="${symbolId(axis.id, side)}" viewBox="${icon.viewBox}">${paths}</symbol>`;
    }))
    .join('');
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${symbols}</svg>`;
}

export function poleUse(axisId, side, attrs = '') {
  return `<svg${attrs}><use href="#${symbolId(axisId, side)}"/></svg>`;
}

// Ícones das religiões (src/data/religionIcons.ts, a mesma fonte do resultado).
// Só entram nas páginas dos perfis com uma religião marcada, inline no polo
// "Religioso"; o sprite continua com a cruz padrão, sem inchar as outras páginas.
const religionSource = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '../src/data/religionIcons.ts'), 'utf8');
const religionLiteral = religionSource
  .slice(religionSource.indexOf('= {', religionSource.indexOf('RELIGION_ICONS')) + 2, religionSource.indexOf('};') + 1)
  .replace('FILLED_POLE_ICONS.religiao.left!', 'FILLED_POLE_ICONS.religiao.left');
const RELIGION_ICONS = new Function('FILLED_POLE_ICONS', `return (${religionLiteral});`)(FILLED);

// Religião que define o ícone do perfil: a única religião selecionável marcada; sem nenhuma
// selecionável, mas marcado "other" (espiritismo, siquismo, xintoísmo...), vale o ícone de
// "outra religião" (a mesma regra do resultado). Com duas ou mais religiões diferentes, ou
// sem marcação, fica a cruz padrão.
const SELECTABLE_RELIGIONS = ['catholic', 'protestant', 'orthodox', 'sunni', 'shia', 'judaism', 'buddhism', 'hinduism'];
const ISLAMIC_BRANCHES = ['sunni', 'shia'];

export function profileReligion(religions) {
  const picked = (religions ?? []).filter((r) => SELECTABLE_RELIGIONS.includes(r));
  if (picked.length === 1) return picked[0];
  // Perfil islâmico sem vertente (sunita e xiita juntos): o crescente.
  if (picked.length > 1 && picked.every((r) => ISLAMIC_BRANCHES.includes(r))) return 'islam';
  return picked.length === 0 && (religions ?? []).includes('other') ? 'other' : null;
}

export function religionPoleUse(religion, attrs = '') {
  const icon = RELIGION_ICONS[religion];
  const rule = icon.fillRule ?? 'evenodd';
  const paths = icon.paths.map((d) => `<path d="${d}" fill-rule="${rule}" clip-rule="${rule}"/>`).join('');
  return `<svg${attrs} viewBox="${icon.viewBox}">${paths}</svg>`;
}
