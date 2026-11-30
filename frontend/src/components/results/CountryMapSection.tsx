import { useEffect, useState, type ReactNode } from 'react';
import { LANG, t } from '../../i18n';
import { fetchCountriesMap, type CountryScore } from '../../services/quizApi';
import type { AxisResult } from '../../types/quiz';
import { resolveCountryFlagSrc } from '../../utils/countryFlags';
import MEMBERS from '../../data/map/members.json';
import { homeRegion, mapLevel, mapShades } from '../../utils/countryMap';
import { loadMap, MAP_REGIONS, rankRegion, type MapData, type MapRegion, type MapShape } from '../../utils/countryMapData';
import type { IdeologyColor } from '../../utils/ideologyColors';
import { SafeImg } from '../editorial/primitives';
import { Tabs } from './parts';

// Em "pt" puro o navegador usa o português europeu (Gronelândia).
const territoryNames = new Intl.DisplayNames([LANG === 'pt' ? 'pt-BR' : LANG], { type: 'region', style: 'short' });
const territoryName = (shape: MapShape) => (shape.code ? (territoryNames.of(shape.code) ?? shape.name) : shape.name);

/** Mapa dos resultados: cada país atual pintado pela compatibilidade, na cor do espectro do usuário. */
interface CountryMapSectionProps {
  results: AxisResult[];
  color: IdeologyColor;
  /** Avisa qual região está aberta (o cartão de compartilhamento é o dela). */
  onRegionChange?: (region: MapRegion) => void;
  /** O que aparece embaixo da seção (o botão de compartilhar o cartão do mapa). */
  footer?: ReactNode;
}

export function CountryMapSection({ results, color, onRegionChange, footer }: CountryMapSectionProps) {
  const [chosen, setRegion] = useState<MapRegion | null>(null);
  const [map, setMap] = useState<MapData | null>(null);
  const [scores, setScores] = useState<Map<string, CountryScore> | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const vector = results.map((axis) => axis.leftPercent).join(',');
  // A aba que já vem aberta é a do país mais compatível; depois vale a que a pessoa escolher. A ordem das abas não muda.
  const home: MapRegion | null = scores ? (homeRegion<MapRegion>([...scores.values()], MEMBERS) ?? MAP_REGIONS[0]) : null;
  const region = chosen ?? home;

  useEffect(() => {
    let alive = true;
    fetchCountriesMap(vector.split(',').map(Number))
      .then((list) => alive && setScores(new Map(list.map((country) => [country.countryId, country]))))
      // Sem o mapa a página segue inteira: a seção só não aparece.
      .catch(() => alive && setScores(null));
    return () => {
      alive = false;
    };
  }, [vector]);

  useEffect(() => {
    if (!region) return;
    onRegionChange?.(region);
    let alive = true;
    loadMap(region)
      .then((data) => {
        if (!alive) return;
        setMap(data);
        setSelected(null);
      })
      .catch(() => alive && setMap(null));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region]);

  if (!map || !scores || !region) return null;

  const ranked = rankRegion(map, scores);
  const best = ranked[0];
  if (!best) return null;
  const worst = ranked[ranked.length - 1];
  const shades = mapShades(color.base, color.bg);
  const label = (shape: MapShape) => {
    const score = shape.id ? scores.get(shape.id) : undefined;
    return score ? `${score.name}: ${Math.round(score.compatibility)}%` : `${territoryName(shape)}: ${t.mapNoProfile}`;
  };
  // Sem nada escolhido, o contorno fica no país mais compatível da região.
  const picked = map.shapes.find((shape) => (selected ? shape.name === selected : shape.id === best.countryId));
  // O contornado vai por último para o traço não ficar embaixo dos vizinhos.
  const shapes = [...map.shapes].sort((a, b) => Number(a === picked) - Number(b === picked));

  return (
    <section className="e-panel e-map" id="mapa" data-reveal>
      <h2>{t.mapTitle}</h2>
      <Tabs
        label={t.mapTitle}
        value={region}
        onChange={setRegion}
        options={MAP_REGIONS.map((value) => ({ value, label: t.mapRegions[value] }))}
      />
      <p className="e-map-lead">
        {t.mapLead.split(/(\{region\}|\{country\}|\{pct\})/).map((part, index) => {
          if (part === '{region}') return <b key={index}>{t.mapRegions[region]}</b>;
          if (part === '{country}') return <b key={index}>{best.name}</b>;
          return part === '{pct}' ? Math.round(best.compatibility) : part;
        })}
      </p>
      <div className="e-map-body">
        <div>
          <svg className="e-map-svg" viewBox={map.viewBox} role="img" aria-label={`${t.mapTitle}: ${t.mapRegions[region]}`} onMouseLeave={() => setSelected(null)}>
            {shapes.map((shape) => {
              const score = shape.id ? scores.get(shape.id) : undefined;
              const classes = [score ? '' : 'is-empty', shape === picked ? 'is-picked' : ''].filter(Boolean).join(' ');
              return (
                <path
                  key={shape.name}
                  d={shape.d}
                  fill={score ? shades[mapLevel(score.compatibility, worst.compatibility, best.compatibility)] : '#fff'}
                  className={classes || undefined}
                  onMouseEnter={() => setSelected(shape.name)}
                  onClick={() => setSelected(shape.name)}
                >
                  <title>{label(shape)}</title>
                </path>
              );
            })}
          </svg>
          <div className="e-map-legend">
            <span>{t.mapLegendLess}</span>
            {shades.map((shade) => (
              <i key={shade} style={{ background: shade }} />
            ))}
            <span>{t.mapLegendMore}</span>
          </div>
          <p className="e-map-picked" aria-live="polite">
            {selected && picked ? label(picked) : ''}
          </p>
        </div>
        <ol className="e-rank">
          {ranked.slice(0, 5).map((country, index) => {
            const pick = () => setSelected(map.shapes.find((item) => item.id === country.countryId)?.name ?? null);
            return (
              <li
                key={country.countryId}
                className={index === 0 ? 'e-rk is-best' : 'e-rk'}
                onMouseEnter={pick}
                onMouseLeave={() => setSelected(null)}
                onClick={pick}
              >
                <span className="e-rk-n">{String(index + 1).padStart(2, '0')}</span>
                <SafeImg className="e-rk-flag" src={resolveCountryFlagSrc(country.flagPath)} alt="" fallback="" />
                <div className="e-rk-i">
                  <b>{country.name}</b>
                  <div className="e-bar">
                    <i style={{ width: `${Math.max(0, Math.min(100, country.compatibility))}%` }} />
                  </div>
                </div>
                <span className="e-pctc">{Math.round(country.compatibility)}%</span>
              </li>
            );
          })}
        </ol>
      </div>
      {footer}
    </section>
  );
}
