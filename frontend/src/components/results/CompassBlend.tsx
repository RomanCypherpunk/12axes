import type { CSSProperties } from 'react';
import { COMPASS_BLEND_IMAGE } from '../../utils/compassBlendImage';

/** Quadradinhos em degradê da bússola, por cima dos quadrantes e por baixo das linhas, na página e no PDF. */
export function CompassBlend({ className, style }: { className?: string; style?: CSSProperties }) {
  return <img className={className} style={style} src={COMPASS_BLEND_IMAGE} alt="" aria-hidden="true" />;
}
