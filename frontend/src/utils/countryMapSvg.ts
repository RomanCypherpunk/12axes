// O desenho de uma região como texto SVG, para o cartão de compartilhamento e o PDF.
import type { CountryScore } from '../services/quizApi';
import { mapLevel } from './countryMap';
import { topCandidates, topFive, type MapData } from './countryMapData';
import { SHARE_COLORS } from './shareCard';

const INK = SHARE_COLORS.tinta;

/** A caixa justa em volta dos contornos (são só comandos absolutos "x,y"): sem as margens da página, o mapa fica maior. */
function tightViewBox(map: MapData): string {
  let [left, top, right, bottom] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const shape of map.shapes) {
    for (const [, x, y] of shape.d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)) {
      left = Math.min(left, Number(x));
      right = Math.max(right, Number(x));
      top = Math.min(top, Number(y));
      bottom = Math.max(bottom, Number(y));
    }
  }
  return Number.isFinite(left) ? `${left - 2} ${top - 2} ${right - left + 4} ${bottom - top + 4}` : map.viewBox;
}

/** O desenho da região: cada país no tom do seu lugar entre o menos e o mais compatível dela, o primeiro contornado. */
export function mapSvg(map: MapData, scores: Map<string, CountryScore>, ranked: CountryScore[], shades: string[]): string {
  // O contorno vai no primeiro do top; os tons consideram todos os países pintados.
  // Uma subregião no topo não tem contorno: o contorno vai para o primeiro país do top.
  const best = topFive(Boolean(map.cropped), topCandidates(map, scores)).find((country) => !country.region);
  const strongest = ranked[0];
  const worst = ranked[ranked.length - 1];
  // O contornado vai por último para o traço não ficar embaixo dos vizinhos.
  const shapes = [...map.shapes].sort((a, b) => Number(a.id === best?.countryId) - Number(b.id === best?.countryId));
  const paths = shapes.map((shape) => {
    const score = shape.id ? scores.get(shape.id) : undefined;
    const fill = score ? shades[mapLevel(score.compatibility, worst.compatibility, strongest.compatibility)] : '#FFFFFF';
    // No mapa-múndi o traço branco é mais fino para não apagar os países pequenos.
    const border = map.cropped ? 0.4 : 0.8;
    const stroke = shape.id === best?.countryId ? `stroke="${INK}" stroke-width="2"` : `stroke="${score ? '#FFFFFF' : '#CFCABD'}" stroke-width="${border}"`;
    return `<path d="${shape.d}" fill="${fill}" ${stroke} stroke-linejoin="round"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${map.cropped ? map.viewBox : tightViewBox(map)}" preserveAspectRatio="xMidYMid meet" width="100%" height="100%" style="display:block">${paths.join('')}</svg>`;
}
