import { useId, useState, type CSSProperties, type ReactNode } from 'react';
import type { IdealCountry } from '../../data/idealCountries';
import { LANG, t, type Lang } from '../../i18n';
import { IDEAL_COUNTRY_LABELS, localizeIdealCountry } from '../../data/idealCountryTexts';
import { TINT_BY_SPECTRUM, tintFilter } from '../../utils/colorTint';
import '../../styles/archetype.css';

export const IDEAL_COUNTRY_TITLE = IDEAL_COUNTRY_LABELS[LANG].title;
export const idealCountryNavLabel = () => IDEAL_COUNTRY_LABELS[LANG].nav;

/** O cartão do país ideal: arte à esquerda, nome e texto à direita. No computador o nome fica acima do texto, na coluna da direita,
 * e o rodapé (botão de compartilhar) dentro do cartão; no celular o nome vai sobre a arte e, com `collapsible`, o texto fica atrás
 * de um "+". Usado nos resultados, nas páginas da wiki e no modal de /ideal-country. */
export function IdealCountryCard({
  country,
  lang = LANG,
  description,
  titleId,
  collapsible = true,
  footer,
  artFilter
}: {
  country: IdealCountry;
  lang?: Lang;
  description?: string;
  titleId?: string;
  collapsible?: boolean;
  footer?: ReactNode;
  /** Filtro CSS que gira o tom da arte até a cor do espectro. */
  artFilter?: string;
}) {
  const [open, setOpen] = useState(false);
  const moreId = useId();
  const localized = localizeIdealCountry(country, lang);

  return (
    <div className="e-arch-card e-ideal-card">
      <div className="e-arch-art">
        <img src={`/ideal-countries/${localized.id}.jpg`} alt="" width={640} height={640} loading="lazy" style={artFilter ? { filter: artFilter } : undefined} />
        <h3 className="e-ideal-art-title" id={titleId}>
          {localized.name}
        </h3>
      </div>
      <div className="e-arch-body">
        <h3 className="e-ideal-body-title">{localized.name}</h3>
        {collapsible && (
          <button type="button" className="e-arch-toggle" aria-expanded={open} aria-controls={moreId} onClick={() => setOpen(!open)}>
            {t.knowMoreAbout(localized.name)}
          </button>
        )}
        <div id={moreId} className={collapsible && !open ? 'e-arch-more is-closed' : 'e-arch-more'}>
          <p className="e-arch-desc">{description ?? localized.description}</p>
        </div>
        {footer && <div className="e-ideal-share-in">{footer}</div>}
      </div>
    </div>
  );
}

/** "Seu país ideal": o cartão do país que mais combina com os 12 eixos, no mesmo desenho do arquétipo. Nas páginas da wiki, `title` e
 * `description` trocam o texto para falar do perfil ("País ideal aproximado"). */
export function IdealCountrySection({
  country: base,
  footer,
  tint,
  title = IDEAL_COUNTRY_TITLE,
  description
}: {
  country: IdealCountry;
  footer?: ReactNode;
  tint?: string;
  title?: string;
  description?: string;
}) {
  const country = localizeIdealCountry(base, LANG);
  const color = TINT_BY_SPECTRUM && tint ? tint : country.color;
  const artFilter = TINT_BY_SPECTRUM && tint ? tintFilter(country.hue, tint) : undefined;

  return (
    <section className="e-arch" id="pais-ideal" data-reveal style={{ '--arch': color } as CSSProperties}>
      <h2>{title}</h2>
      <IdealCountryCard country={base} description={description} footer={footer} artFilter={artFilter} />
      {footer && <div className="e-ideal-share-out">{footer}</div>}
    </section>
  );
}
