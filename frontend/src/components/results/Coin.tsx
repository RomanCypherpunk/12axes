import type { ReactNode } from 'react';
import { FILLED_POLE_ICONS } from '../../data/filledPoleIcons';
import { religiousPoleIcon } from '../../data/religionIcons';
import type { Religion } from '../../utils/religion';

export interface CoinStyle {
  viewBox: string;
  /** Ausente nos ícones `religious`, que usam o ícone da religião do usuário. */
  glyph?: ReactNode;
  religious?: boolean;
  /** Lado do ícone na moeda de 72 (padrão 34). Só para desenhos finos que ficam pequenos no tamanho padrão. */
  iconSize?: number;
}

interface CoinProps {
  size?: number;
  /** Religião escolhida pelo usuário: vira o ícone da moeda religiosa (padrão: o ícone do polo Religioso). */
  religion?: Religion | null;
  coin?: CoinStyle;
}

// Cores da moeda: --cat é a cor da família da ideologia do usuário e --cat-bg o pastel dela (definidas no topo do
// resultado e do PDF). A borda é a mesma cor, escurecida. O cinza do Centro é o padrão fora de uma página de resultado.
const FILL = 'var(--cat, #4B5058)';
const BORDER = 'color-mix(in srgb, var(--cat, #4B5058) 55%, #000)';
const INK = 'var(--cat-bg, #DDE0E3)';

// Moeda redonda da bússola: cor da ideologia do usuário, borda fina e ícone preenchido.
export function Coin({ size = 112, religion, coin }: CoinProps) {
  const side = coin?.iconSize ?? 34;
  const faith = coin?.religious ? (religiousPoleIcon(religion) ?? FILLED_POLE_ICONS.religiao.right) : null;
  const icon = faith ? (
    <svg x="19" y="19" width="34" height="34" viewBox={faith.viewBox} style={{ fill: INK }}>
      {faith.paths.map((d) => (
        <path key={d} d={d} fillRule={faith.fillRule ?? 'evenodd'} clipRule={faith.fillRule ?? 'evenodd'} />
      ))}
    </svg>
  ) : coin?.glyph ? (
    <svg x={(72 - side) / 2} y={(72 - side) / 2} width={side} height={side} viewBox={coin.viewBox} style={{ fill: INK }}>
      {coin.glyph}
    </svg>
  ) : null;

  return (
    <svg className="e-vcoin" viewBox="0 0 72 72" width={size} height={size} aria-hidden="true" focusable="false">
      <circle cx="36" cy="36" r="34" style={{ fill: FILL, stroke: BORDER }} strokeWidth="2.5" />
      {icon}
    </svg>
  );
}
