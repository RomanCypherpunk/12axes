import { activeReligion } from '../utils/religionFilter';
import { LANG, t } from '../i18n';
import type {
  ArchetypeQuestion,
  CompareDetail,
  CompareItem,
  CompareProfiles,
  CompareType,
  QuizPayload,
  QuizResult,
  QuizVariant,
  SubmittedAnswer
} from '../types/quiz';
import { serializeCompareItems, type CompareRef } from '../utils/compareUrl';
import { regionParam } from '../utils/region';

const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');

/** Erro HTTP do backend; o status deixa a tela distinguir, por exemplo, um perfil inexistente (404). */
export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function request<T>(path: string, options?: RequestInit, retries = 1): Promise<T> {
  // Content-Type só quando há corpo: num GET ele transforma a chamada entre origens em uma
  // requisição "não simples", e o navegador gasta uma ida e volta extra (preflight OPTIONS).
  const headers = options?.body ? { 'Content-Type': 'application/json', ...options.headers } : options?.headers;
  try {
    const response = await fetch(`${API_URL}${path}`, { ...options, headers });

    if (!response.ok) {
      const message = await response.text();
      throw new ApiError(formatApiError(message, response.status), response.status);
    }

    return response.json() as Promise<T>;
  } catch (err) {
    const isGet = !options?.method || options.method.toUpperCase() === 'GET';
    if (isGet && retries > 0 && err instanceof TypeError) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return request<T>(path, options, retries - 1);
    }
    throw err;
  }
}

function formatApiError(message: string, status: number): string {
  if (!message) {
    return t.errHttp(status);
  }

  try {
    const payload = JSON.parse(message) as { error?: unknown; message?: unknown };
    if (typeof payload.message === 'string' && payload.message.trim()) {
      return payload.message;
    }
    if (typeof payload.error === 'string' && payload.error.trim()) {
      return payload.error;
    }
  } catch {
    // The backend may return plain text for non-Spring errors.
  }

  return message;
}

// O endpoint é cacheado pelo navegador por um dia; `rv` acompanha o formato do payload (2: traz as árvores de
// arquétipo e o quiz curto com 2 perguntas por eixo) para quem já abriu o quiz não ficar com o antigo.
const QUIZ_VERSION = 18;

export function fetchQuiz(variant: QuizVariant = 'short'): Promise<QuizPayload> {
  return request<QuizPayload>(`/api/quiz?variant=${variant}&lang=${LANG}&rv=${QUIZ_VERSION}`);
}

export function submitResults(
  variant: QuizVariant,
  answers: SubmittedAnswer[],
  archetype: Record<string, string> = {},
  religion: string | null = null
): Promise<QuizResult> {
  const religionParam = activeReligion(religion) ? `&religion=${encodeURIComponent(religion!)}` : '';
  return request<QuizResult>(`/api/results?lang=${LANG}${religionParam}${regionParam()}`, {
    method: 'POST',
    body: JSON.stringify({ variant, answers, archetype })
  });
}

// O endpoint é cacheado pelo navegador por um dia; `rv` acompanha o formato da resposta para quem já abriu
// o mesmo link não ficar com uma versão antiga (sem os valores políticos, por exemplo). 3: saiu a lista de áreas de atuação,
// que agora é do Relatório completo.
// 4: os valores políticos viraram oito categorias, com nomes novos.
const SHARED_RESULT_VERSION = 32;

export function fetchSharedResult(leftPercents: number[], religion: string | null = null): Promise<QuizResult> {
  const religionParam = activeReligion(religion) ? `&religion=${encodeURIComponent(religion!)}` : '';
  return request<QuizResult>(`/api/results/by-axes?v=${leftPercents.join(',')}&lang=${LANG}${religionParam}${regionParam()}&rv=${SHARED_RESULT_VERSION}`);
}


export interface CountryScore {
  countryId: string;
  name: string;
  category: string;
  flagPath: string;
  compatibility: number;
  /** A religião escolhida permite o país no top; sem permissão ele só aparece pintado no mapa. */
  inTop: boolean;
  /** Subregião de um país (Texas, Catalunha...): não tem contorno no mapa, só entra no top. */
  region: boolean;
  parentId: string | null;
}

// Cacheado pelo navegador por um dia: `rv` muda quando o formato da resposta muda. 2: bandeira e tipo de regime. 3: `inTop`. 4: subregiões (`region` e `parentId`).
const COUNTRIES_MAP_VERSION = 18;

export function fetchCountriesMap(leftPercents: number[], religion: string | null = null): Promise<CountryScore[]> {
  const religionParam = activeReligion(religion) ? `&religion=${encodeURIComponent(religion!)}` : '';
  return request<CountryScore[]>(`/api/results/countries-map?v=${leftPercents.join(',')}&lang=${LANG}${religionParam}${regionParam()}&rv=${COUNTRIES_MAP_VERSION}`);
}

export interface SpectrumScore {
  category: string;
  compatibility: number;
  ideologyId: string;
  ideologyName: string;
}

export function fetchSpectra(leftPercents: number[], religion: string | null = null): Promise<SpectrumScore[]> {
  const religionParam = activeReligion(religion) ? `&religion=${encodeURIComponent(religion!)}` : '';
  return request<SpectrumScore[]>(`/api/results/spectra?v=${leftPercents.join(',')}&lang=${LANG}${religionParam}${regionParam()}`);
}

// A busca de perfis acha qualquer um do catálogo: o filtro de religião dos rankings não vale aqui, porque quem digita o nome
// de um perfil (Distributismo, que é só para cristãos nos rankings) quer encontrá-lo. `rv` troca a URL em cache de uma hora.
const COMPARE_CATALOG_VERSION = 18;

export function fetchCompareCatalog(_religion: string | null = null): Promise<CompareItem[]> {
  return request<CompareItem[]>(`/api/compare/catalog?lang=${LANG}&rv=${COMPARE_CATALOG_VERSION}`);
}

// `rv` acompanha o formato da resposta: o endpoint é cacheado por uma hora e, sem isso, quem já abriu uma
// comparação ficaria com a resposta antiga (sem `religions`).
const COMPARE_DETAIL_VERSION = 19;

export function fetchCompare(type: CompareType, id: string, leftPercents: number[]): Promise<CompareDetail> {
  const values = leftPercents.map((value) => Math.round(value * 10) / 10).join(',');
  return request<CompareDetail>(
    `/api/compare?type=${type}&id=${encodeURIComponent(id)}&v=${values}&lang=${LANG}&rv=${COMPARE_DETAIL_VERSION}`
  );
}

// `v` acompanha o formato da resposta: o endpoint é cacheado por uma hora e, sem isso, quem já abriu uma
// comparação ficaria com a resposta antiga (sem as ideologias, países e partidos mais próximos).
const COMPARE_PROFILES_VERSION = 18;

export function fetchCompareProfiles(refs: CompareRef[]): Promise<CompareProfiles> {
  return request<CompareProfiles>(
    `/api/compare/profiles?items=${serializeCompareItems(refs)}&lang=${LANG}&v=${COMPARE_PROFILES_VERSION}`
  );
}
