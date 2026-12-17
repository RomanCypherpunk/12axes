import { useEffect, useState, type CSSProperties } from 'react';
import { t } from '../../i18n';
import { fetchSharedResult } from '../../services/quizApi';
import type { Axis, QuizResult } from '../../types/quiz';
import { resolveIdeologyColor } from '../../utils/ideologyColors';
import type { LastResult } from '../../utils/lastResult';
import { parseResultLink } from '../../utils/peopleCompare';
import type { Religion } from '../../utils/religion';
import { createSharePng, exportQuizFor } from '../../utils/shareImage';
import { SharePreviewSection } from '../results/SharePreviewSection';
import { ArrowIcon } from './primitives';

interface Props {
  lastResult: LastResult;
  axes: Axis[];
  /** Mostrado se o resultado não puder ser buscado: o exemplo de sempre. */
  fallback: React.ReactNode;
}

/**
 * No lugar do exemplo do herói, para quem já fez o teste neste navegador: a mesma seção do cartão dos resultados, com o link para
 * a página completa. O navegador guarda só o link; o resultado é buscado aqui.
 */
export function HomeLastResult({ lastResult, axes, fallback }: Props) {
  const [loaded, setLoaded] = useState<{ result: QuizResult; religion: Religion | null } | null>(null);
  const [failed, setFailed] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  useEffect(() => {
    let current = true;
    setLoaded(null);
    setFailed(false);
    const saved = parseResultLink(lastResult.url);
    if (!saved.ok) {
      setFailed(true);
      return undefined;
    }
    fetchSharedResult(saved.values, saved.religion)
      .then((result) => current && setLoaded({ result, religion: saved.religion }))
      .catch(() => current && setFailed(true));
    return () => {
      current = false;
    };
  }, [lastResult.url]);

  if (failed) return <>{fallback}</>;

  const share = async () => {
    if (!loaded || isSharing) return;
    setIsSharing(true);
    try {
      const png = await createSharePng(loaded.result, exportQuizFor(null, axes, 'short'), loaded.religion);
      const { downloadAndShare } = await import('../../utils/sectionShareParts');
      await downloadAndShare(png, { filePrefix: t.shareFilePrefix, title: loaded.result.topMatch.name, text: `${loaded.result.topMatch.name} · 12axes.vercel.app` });
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <>
      <p className="e-hero-example-label">{t.lastResultTitle}</p>
      <div className="e-home-last">
        {/* O mesmo botão de compartilhar dos resultados, na cor do espectro da pessoa. */}
        {loaded && (
          <a
            className="e-btn e-btn-share e-home-last-view"
            href={lastResult.url}
            style={{ '--cat': resolveIdeologyColor(loaded.result.topMatch.category, loaded.result.topMatch.ideologyId).base } as CSSProperties}
          >
            {t.doneView} <ArrowIcon />
          </a>
        )}
        {loaded && <SharePreviewSection result={loaded.result} quiz={null} axes={axes} religion={loaded.religion} isSharing={isSharing} onShare={() => void share()} title="" />}
      </div>
    </>
  );
}
