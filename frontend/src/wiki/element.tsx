// Monta a página da wiki a partir das props (o mesmo no build e na hidratação do navegador).
import { t } from '../i18n';
import type { Axis, QuizResult } from '../types/quiz';
import type { Religion } from '../utils/religion';
import type { Lang } from './engine/result.ts';
import type { WikiFilterAxis, WikiFilterSection } from './WikiFilter';
import { applyPerspective, WIKI_FILTER_TEXT, WIKI_LIST_TEXT, WIKI_TEXT, WIKI_ARCHETYPES_TEXT, WIKI_IDEAL_COUNTRIES_TEXT, WIKI_VALUES_TEXT, type WikiKind } from './strings';
import { WikiValuesIndex, type WikiValueItem } from './WikiValuesIndex';
import { WikiCatalogIndex, type WikiListItem } from './WikiCatalogIndex';
import { WikiArchetypesIndex } from './WikiArchetypesIndex';
import { WikiIdealCountriesIndex } from './WikiIdealCountriesIndex';
import { ARCHETYPES } from '../data/archetypes';
import { IDEAL_COUNTRIES } from '../data/idealCountries';
import { WikiProfilePage, type WikiSubject } from './WikiProfilePage';

export interface ProfileProps {
  kind: 'profile';
  lang: Lang;
  subject: WikiSubject;
  result: QuizResult;
  axes: Axis[];
  religion: Religion | null;
}

export interface IndexProps {
  kind: 'index';
  lang: Lang;
  catalog: WikiKind;
  items: WikiListItem[];
  groups: { id: string; label: string; count: number }[];
  groupColors?: Record<string, string>;
  axes?: WikiFilterAxis[];
  sections?: WikiFilterSection[];
}

export interface ArchetypesProps {
  kind: 'archetypes';
  lang: Lang;
}

export interface IdealCountriesProps {
  kind: 'ideal-countries';
  lang: Lang;
}

export interface ValuesProps {
  kind: 'values';
  lang: Lang;
  items: WikiValueItem[];
  groups: { id: string; label: string; count: number }[];
  axes?: WikiFilterAxis[];
}

export type WikiProps = ProfileProps | IndexProps | ArchetypesProps | IdealCountriesProps | ValuesProps;

export function wikiElement(props: WikiProps) {
  const text = WIKI_TEXT[props.lang];
  if (props.kind === 'index') {
    return <WikiCatalogIndex items={props.items} groups={props.groups} groupColors={props.groupColors} text={text} list={WIKI_LIST_TEXT[props.lang][props.catalog]} axes={props.axes} sections={props.sections} filterText={WIKI_FILTER_TEXT[props.lang]} />;
  }
  if (props.kind === 'values') {
    return <WikiValuesIndex items={props.items} groups={props.groups} text={text} list={WIKI_VALUES_TEXT[props.lang]} axes={props.axes} filterText={WIKI_FILTER_TEXT[props.lang]} />;
  }
  if (props.kind === 'archetypes') {
    const { title, lead } = WIKI_ARCHETYPES_TEXT[props.lang];
    return <WikiArchetypesIndex lang={props.lang} title={title} lead={lead.replace('{n}', String(ARCHETYPES.length))} />;
  }
  if (props.kind === 'ideal-countries') {
    const { title, lead } = WIKI_IDEAL_COUNTRIES_TEXT[props.lang];
    return <WikiIdealCountriesIndex lang={props.lang} title={title} lead={lead.replace('{n}', String(IDEAL_COUNTRIES.length))} />;
  }
  applyPerspective(t, props.lang, props.subject.name, props.subject.kind);
  return <WikiProfilePage subject={props.subject} result={props.result} axes={props.axes} religion={props.religion} text={text} />;
}

