import { t } from '../../i18n';
import type { CountryScore } from '../../services/quizApi';
import { resolveCountryFlagSrc } from '../../utils/countryFlags';
import { mapShades } from '../../utils/countryMap';
import { splitName, topCandidates, topFive, type MapRegionData } from '../../utils/countryMapData';
import { mapSvg } from '../../utils/countryMapSvg';
import type { IdeologyColor } from '../../utils/ideologyColors';
import { Img, PageHeader, SectionHead } from './pdfParts';

const PER_PAGE = 2;

function RegionBlock({ data, color }: { data: MapRegionData<CountryScore>; color: IdeologyColor }) {
  const shades = mapShades(color.base, color.bg);
  const top = topFive(data.region === 'world', topCandidates(data.map, data.scores));
  const best = top[0];
  return (
    <article className="rm">
      <div className="sub-h">
        <span>{t.mapRegions[data.region]}</span>
      </div>
      {best && <p className="intro">
        {(data.region === 'world' ? t.mapLeadWorld : t.mapLead).split(/(\{region\}|\{country\}|\{pct\})/).map((part, index) => {
          if (part === '{region}') return <b key={index}>{t.mapRegions[data.region]}</b>;
          if (part === '{country}') return <b key={index}>{best.name}</b>;
          return part === '{pct}' ? Math.round(best.compatibility) : part;
        })}
      </p>}
      <div className="rm-body">
        <div>
          <div className="rm-map" dangerouslySetInnerHTML={{ __html: mapSvg(data.map, data.scores, data.ranked, shades) }} />
          <div className="rm-legend">
            <span>{t.mapLegendLess}</span>
            {shades.map((shade) => (
              <i key={shade} style={{ background: shade }} />
            ))}
            <span>{t.mapLegendMore}</span>
          </div>
        </div>
        <ol className="rm-rank">
          {top.map((country, index) => (
            <li key={country.countryId} className={index === 0 ? 'is-best' : undefined}>
              <span className="rm-n">{String(index + 1).padStart(2, '0')}</span>
              <Img className="rm-flag" src={resolveCountryFlagSrc(country.flagPath)} name={country.name} />
              <div>
                <b>{splitName(country).main}</b>
                {splitName(country).sub && <small>{splitName(country).sub}</small>}
                <div className="bar">
                  <i style={{ width: `${Math.max(0, Math.min(100, country.compatibility))}%` }} />
                </div>
              </div>
              <strong>{Math.round(country.compatibility)}%</strong>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}

/** O mapa de compatibilidade no PDF: todas as regiões, duas por página. */
export function CountryMapPages({ regions, color, topName }: { regions: MapRegionData<CountryScore>[]; color: IdeologyColor; topName: string }) {
  const pages = Array.from({ length: Math.ceil(regions.length / PER_PAGE) }, (_, page) => regions.slice(page * PER_PAGE, (page + 1) * PER_PAGE));
  return (
    <>
      {pages.map((page, index) => (
        <div className="rp-page" key={page[0].region}>
          <PageHeader topName={topName} />
          <section className="rp-sec">
            {index === 0 && <SectionHead title={t.mapTitle} />}
            {page.map((data) => (
              <RegionBlock key={data.region} data={data} color={color} />
            ))}
          </section>
        </div>
      ))}
    </>
  );
}
