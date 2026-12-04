import { useCallback, useSyncExternalStore } from 'react';

// Formato de resposta do quiz: uma barra contínua de 0 a 100 (padrão) ou os cinco botões.
export type AnswerMode = 'buttons' | 'slider';

const STORAGE_KEY = '12axes-answer-mode';
// Mesmo corte do restante do app: até 760px é celular.
const DESKTOP_QUERY = '(min-width: 761px)';

export function parseAnswerMode(raw: string | null): AnswerMode {
  return raw === 'buttons' ? 'buttons' : 'slider';
}

const listeners = new Set<() => void>();

function readPreferred(): AnswerMode {
  try {
    return parseAnswerMode(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return 'slider';
  }
}

function subscribePreferred(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

function subscribeDesktop(listener: () => void): () => void {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
}

export function useAnswerMode(): { mode: AnswerMode; isDesktop: boolean; setMode: (mode: AnswerMode) => void } {
  const preferred = useSyncExternalStore(subscribePreferred, readPreferred, () => 'slider' as AnswerMode);
  const isDesktop = useSyncExternalStore(subscribeDesktop, () => window.matchMedia(DESKTOP_QUERY).matches, () => false);
  const setMode = useCallback((mode: AnswerMode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // localStorage indisponível: a escolha vale só até recarregar.
    }
    listeners.forEach((listener) => listener());
  }, []);
  return { mode: preferred, isDesktop, setMode };
}
