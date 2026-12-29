import type { CSSProperties, ReactNode } from 'react';
import { t } from '../../../i18n';
import type { Axis, AxisAnalysis, AxisResult, CountryMatch, Disagreement, PersonalityMatch } from '../../../types/quiz';
import { resolveCountryFlagSrc } from '../../../utils/countryFlags';
import { catStyle, resolveIdeologyColor } from '../../../utils/ideologyColors';
import { personalityInitials, resolvePersonalityImageSrc } from '../../../utils/personalityImage';
import { PoleIcon } from '../../AxisIcon';
import { profileColor } from '../../compare/axisTags';
import { SafeImg } from '../../editorial/primitives';
import { P } from './premiumText';

interface Props {
  analysis: AxisAnalysis[];
  axes: Axis[];
  results: Map<string, AxisResult>;
  /** Traz o nome e a imagem da ideologia, da personalidade e do país mais compatíveis (as etiquetas da barra). */
  disagreements: Disagreement[];
  /** Países e personalidades do relatório: de onde vêm a bandeira e o retrato das marcas. */
  countries: CountryMatch[];
  personalities: PersonalityMatch[];
}

// Toda cor é a do espectro político (categoria) da ideologia mais próxima de cada um: de você, da ideologia, da personalidade e do país.
const colorOf = (category: string | undefined): string => resolveIdeologyColor(category ?? '').base;

const profileOf = (disagreements: Disagreement[], kind: Disagreement['kind']) => disagreements.find((item) => item.kind === kind);

// Posição na trilha: o polo esquerdo fica à esquerda, e quanto maior o % do polo esquerdo, mais perto dele.
const at = (leftPercent: number): CSSProperties => ({ left: `${100 - leftPercent}%` });

/** O que as linhas dos eixos compartilham: as cores do espectro, o perfil de cada marca e o retrato e a bandeira delas. */
export interface AxisContext {
  personality: Disagreement | undefined;
  country: Disagreement | undefined;
  cardStyle: ReturnType<typeof catStyle>;
  youColor: string;
  personalityColor: string;
  countryColor: string;
  personalityFace: ReactNode;
  countryFace: ReactNode;
}

export function axisContext({ disagreements, countries, personalities }: Pick<Props, 'disagreements' | 'countries' | 'personalities'>): AxisContext {
  const ideology = profileOf(disagreements, 'ideology');
  const personality = profileOf(disagreements, 'personality');
  const country = profileOf(disagreements, 'country');

  // O retrato e a bandeira vêm das listas do relatório, achadas pelo id do perfil.
  const personalityMatch = personality && personalities.find((match) => match.personalityId === personality.profileId);
  const countryMatch = country && countries.find((match) => match.countryId === country.profileId);

  return {
    personality,
    country,
    cardStyle: catStyle(ideology?.ideologyCategory ?? ''),
    // "Você" e "Ideologia" têm a cor da categoria da ideologia mais próxima de você; a personalidade e o país, a da ideologia mais próxima deles.
    youColor: colorOf(ideology?.ideologyCategory),
    personalityColor: colorOf(personality?.ideologyCategory),
    countryColor: colorOf(country?.ideologyCategory),
    personalityFace: personality && (
      <SafeImg
        className="e-close-face"
        src={resolvePersonalityImageSrc(personalityMatch?.imagePath)}
        alt={personality.profileName}
        fallback={personalityInitials(personality.profileName)}
      />
    ),
    countryFace: country && (
      <SafeImg className="e-close-face" src={resolveCountryFlagSrc(countryMatch?.flagPath)} alt={country.profileName} fallback={t.flagUnavailable} />
    )
  };
}

interface RowProps {
  item: AxisAnalysis;
  axis: Axis;
  result: AxisResult | undefined;
  ctx: AxisContext;
  /** O que vem depois dos polos: o texto da análise e as respostas que mais pesaram (ou o começo do texto, no convite da compra). */
  children?: ReactNode;
}

/** Uma linha do eixo: o nível, a trilha com as marcas (país, personalidade e você), os polos e o que vier em `children`. */
export function AxisRowView({ item, axis, ctx, children }: RowProps) {
  const { personality, country } = ctx;
  // Como nos 12 eixos: a barra sai do centro na cor do polo que venceu (cinza no equilíbrio).
  const youAt = 100 - item.userLeftPercent;
  const accent = item.side === 'left' ? axis.leftColor : item.side === 'right' ? axis.rightColor : 'var(--texto-suave)';
  const readings = [
    `${P.positions.you} ${Math.round(item.userLeftPercent)}%`,
    item.personalityLeftPercent !== null && personality ? `${personality.profileName} ${Math.round(item.personalityLeftPercent)}%` : null,
    item.countryLeftPercent !== null && country ? `${country.profileName} ${Math.round(item.countryLeftPercent)}%` : null
  ].filter(Boolean);

  return (
    <li className="e-cp-axis e-prem-axis" style={{ ...ctx.cardStyle, '--al': axis.leftColor, '--ar': axis.rightColor, '--ac': accent } as CSSProperties}>
      <div className="e-axis-row-head e-prem-axis-head">
        <h3>
          {axis.label} · {P.levelLabels[item.level]}
        </h3>
        <span className="e-axis-value">
          <strong>{Math.round(Math.max(item.userLeftPercent, 100 - item.userLeftPercent))}%</strong>
        </span>
      </div>

      <div className="e-atrack e-prem-track" role="img" aria-label={`${axis.label}: ${readings.join(', ')}`}>
        <i className="e-afill" style={{ left: `${Math.min(youAt, 50)}%`, width: `${Math.abs(youAt - 50)}%` }} />
        <span className="e-amid" />
        {item.countryLeftPercent !== null && country && (
          <span
            className="e-cp-pin"
            tabIndex={0}
            data-tip={`${country.profileName} · ${Math.round(Math.max(item.countryLeftPercent, 100 - item.countryLeftPercent))}%`}
            style={{ ...profileColor(ctx.countryColor), ...at(item.countryLeftPercent), zIndex: 3 }}
          >
            {ctx.countryFace}
          </span>
        )}
        {item.personalityLeftPercent !== null && personality && (
          <span
            className="e-cp-pin"
            tabIndex={0}
            data-tip={`${personality.profileName} · ${Math.round(Math.max(item.personalityLeftPercent, 100 - item.personalityLeftPercent))}%`}
            style={{ ...profileColor(ctx.personalityColor), ...at(item.personalityLeftPercent), zIndex: 4 }}
          >
            {ctx.personalityFace}
          </span>
        )}
        <span className="e-adot" title={`${P.positions.you} · ${Math.round(Math.max(item.userLeftPercent, 100 - item.userLeftPercent))}%`} style={{ left: `${youAt}%` }} />
      </div>

      <div className="e-axis-poles">
        <div className={item.side === 'left' ? 'e-pole e-left e-win' : 'e-pole e-left'}>
          <PoleIcon axisId={axis.id} side="left" className="e-ico" />
          <b>{axis.leftPole}</b>
        </div>
        <div className={item.side === 'right' ? 'e-pole e-right e-win' : 'e-pole e-right'}>
          <b>{axis.rightPole}</b>
          <PoleIcon axisId={axis.id} side="right" className="e-ico" />
        </div>
      </div>

      {children}
    </li>
  );
}

export function AxisAnalysisPanel({ analysis, axes, results, disagreements, countries, personalities }: Props) {
  const ctx = axisContext({ disagreements, countries, personalities });
  const axisById = new Map(axes.map((axis) => [axis.id, axis]));

  return (
    <section className="e-panel e-prem" id="premium-eixos">
      <h2>{P.axisTitle}</h2>

      <ol className="e-cp-axes e-prem-axes">
        {analysis.map((item) => {
          const axis = axisById.get(item.axisId);
          if (!axis) return null;

          return (
            <AxisRowView key={item.axisId} item={item} axis={axis} result={results.get(item.axisId)} ctx={ctx}>
              {(item.text || item.pros || item.cons) && (
                <details className="e-axis-drawer">
                  <summary>{P.axisDetails}</summary>
                  {item.text && (
                    <figure className="e-phrase">
                      <blockquote>{item.text}</blockquote>
                    </figure>
                  )}

                  {item.pros && (
                    <figure className="e-phrase">
                      <blockquote>{item.pros}</blockquote>
                    </figure>
                  )}

                  {item.cons && (
                    <figure className="e-phrase">
                      <blockquote>{item.cons}</blockquote>
                    </figure>
                  )}
                </details>
              )}
            </AxisRowView>
          );
        })}
      </ol>
    </section>
  );
}
