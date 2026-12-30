import { useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react';
import { t } from '../../i18n';
import type { Axis, CompareProfile } from '../../types/quiz';
import { PoleIcon } from '../AxisIcon';
import { firstName } from '../../utils/peopleCompare';
import { colorOf } from './profileColors';

// Mesma regra do resultado: perto do centro o eixo é equilibrado e não pende para polo nenhum.
const BALANCED_DISTANCE = 7.5;

// Etiquetas mais próximas que isto (em pontos do eixo) viram uma só: "Vocês" (as duas pessoas) ou o grupo todo.
const MERGE_DISTANCE = 12;
// A etiqueta é larga: perto das pontas ela encosta na borda em vez de sair da trilha.
const clampTag = (percent: number): number => Math.max(5, Math.min(95, percent));

// Respiro entre duas etiquetas vizinhas e quanto elas podem passar das pontas da trilha (a margem lateral dela), em px.
const TAG_GAP = 4;
const TRACK_BLEED = 14;
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Centros das etiquetas (em ordem, da esquerda para a direita) afastados o bastante para nenhuma cobrir a outra nem sair
 * dos limites. Quem já tem espaço fica onde está.
 */
export function spreadTags(centers: number[], widths: number[], min: number, max: number, gap = TAG_GAP): number[] {
  const spread = [...centers];
  for (let i = 0; i < spread.length; i++) {
    const floor = i === 0 ? min + widths[i] / 2 : spread[i - 1] + (widths[i - 1] + widths[i]) / 2 + gap;
    spread[i] = Math.max(spread[i], floor);
  }
  for (let i = spread.length - 1; i >= 0; i--) {
    const ceiling = i === spread.length - 1 ? max - widths[i] / 2 : spread[i + 1] - (widths[i + 1] + widths[i]) / 2 - gap;
    spread[i] = Math.min(spread[i], ceiling);
  }
  return spread;
}

/** Valor de um perfil no eixo (% do polo esquerdo); 50 quando o vetor não traz o eixo. */
export const valueOf = (profile: CompareProfile, axisId: string): number => profile.vector[axisId] ?? 50;

/** "62% Descentralização" para quem pende a um polo; "Equilibrado" perto do centro. */
export function reading(axis: Axis, value: number): string {
  if (Math.abs(value - 50) < BALANCED_DISTANCE) return `${t.comparePageBalanced} (${Math.round(value)}% ${axis.leftPole})`;
  return value > 50 ? `${Math.round(value)}% ${axis.leftPole}` : `${Math.round(100 - value)}% ${axis.rightPole}`;
}

export function profileColor(color: string): CSSProperties {
  return { '--pc': color } as CSSProperties;
}

/** Texto da etiqueta: o primeiro nome de uma pessoa; o nome inteiro de um perfil de catálogo quando é curto. */
function tagLabel(profile: CompareProfile): string {
  const name = profile.item.name;
  return profile.item.initials || name.length > 14 ? firstName(name) : name;
}

/**
 * Etiquetas com o nome (ou "Vocês" quando as duas ficam juntas), no lugar dos rostos.
 * A cor é a da ideologia mais próxima da pessoa, a mesma das iniciais no cartão dela, ou a do espectro do perfil de catálogo.
 */
/**
 * Agrupa os perfis cujo valor fica a menos de MERGE_DISTANCE do primeiro do grupo (do menor para o maior valor).
 * Devolve os índices de cada grupo; quem ficou sozinho é um grupo de um.
 */
export function clusterIndexes(values: number[]): number[][] {
  const order = values.map((_, index) => index).sort((x, y) => values[x] - values[y]);
  const groups: number[][] = [];
  for (const index of order) {
    const group = groups[groups.length - 1];
    if (group && values[index] - values[group[0]] < MERGE_DISTANCE) group.push(index);
    else groups.push([index]);
  }
  return groups;
}

/** Rótulo do grupo junto: "Vocês dois" só quando são exatamente duas pessoas; com mais gente, "Vocês" (o idioma não conta quantos). */
function groupLabel(profiles: CompareProfile[], members: number[]): string {
  const people = members.every((index) => profiles[index].item.initials);
  if (members.length === 2 && profiles.length === 2) return people ? t.peopleBoth : t.compareBoth;
  return people ? t.peopleGroup : t.compareGroup;
}

/**
 * Etiquetas com o nome (ou "Vocês" quando duas ou mais ficam juntas), no lugar dos rostos.
 * A cor é a da ideologia mais próxima da pessoa, a mesma das iniciais no cartão dela, ou a do espectro do perfil de catálogo.
 */
export function AxisTags({ axis, profiles }: { axis: Axis; profiles: CompareProfile[] }) {
  const values = profiles.map((profile) => valueOf(profile, axis.id));
  const percent = (value: number): number => Math.round(Math.max(value, 100 - value));
  const anchor = useRef<HTMLElement>(null);

  // A largura de cada etiqueta só existe na tela: depois de desenhar, as que se cobrem são empurradas para o lado.
  useBrowserLayoutEffect(() => {
    const track = anchor.current?.parentElement;
    if (!track) return;
    const fit = () => {
      const tags = Array.from(track.querySelectorAll<HTMLElement>('.e-cp-tag'));
      tags.forEach((tag) => (tag.style.marginLeft = ''));
      tags.sort((a, b) => a.offsetLeft - b.offsetLeft);
      const centers = tags.map((tag) => tag.offsetLeft);
      const widths = tags.map((tag) => tag.offsetWidth);
      spreadTags(centers, widths, -TRACK_BLEED, track.clientWidth + TRACK_BLEED).forEach((center, index) => {
        if (center !== centers[index]) tags[index].style.marginLeft = `${center - centers[index]}px`;
      });
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(track);
    void document.fonts?.ready.then(fit);
    return () => observer.disconnect();
  });

  return (
    <>
      <i ref={anchor} hidden />
      {clusterIndexes(values).map((members) => {
        if (members.length > 1) {
          const middle = members.reduce((sum, index) => sum + values[index], 0) / members.length;
          const tip = members.map((index) => `${profiles[index].item.name} · ${percent(values[index])}%`).join(' / ');
          return (
            <span key={members.join('-')} className="e-cp-pin e-cp-tag is-both" tabIndex={0} data-tip={tip} style={{ left: `${clampTag(100 - middle)}%`, zIndex: 1 }}>
              {groupLabel(profiles, members)}
            </span>
          );
        }
        const index = members[0];
        const profile = profiles[index];
        return (
          <span
            key={`${profile.item.type}:${profile.item.id}`}
            className="e-cp-pin e-cp-tag"
            tabIndex={0}
            data-tip={`${profile.item.name} · ${percent(values[index])}%`}
            style={{ ...profileColor(colorOf(profile, index)), left: `${clampTag(100 - values[index])}%`, zIndex: index + 1 }}
          >
            {tagLabel(profile)}
          </span>
        );
      })}
    </>
  );
}

/** Os 12 eixos com as etiquetas dos perfis na trilha e os polos com ícone embaixo (o mesmo desenho da comparação entre pessoas). */
export function AxisTagList({ axes, profiles }: { axes: Axis[]; profiles: CompareProfile[] }) {
  return (
    <ul className="e-cp-axes">
      {axes.map((axis) => {
        const readings = profiles.map((profile) => `${profile.item.name} ${reading(axis, valueOf(profile, axis.id))}`);
        return (
          <li key={axis.id} className="e-cp-axis" style={{ '--al': axis.leftColor, '--ar': axis.rightColor } as CSSProperties}>
            <div className="e-axis-row-head">
              <h3>{axis.label}</h3>
            </div>
            <div className="e-cp-track" role="img" aria-label={t.comparePageAxisAria(axis.label, readings.join(', '))}>
              <span className="e-amid" />
              <AxisTags axis={axis} profiles={profiles} />
            </div>
            <div className="e-axis-poles">
              <div className="e-pole e-left e-win">
                <PoleIcon axisId={axis.id} side="left" className="e-ico" />
                <b>{axis.leftPole}</b>
              </div>
              <div className="e-pole e-right e-win">
                <b>{axis.rightPole}</b>
                <PoleIcon axisId={axis.id} side="right" className="e-ico" />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
