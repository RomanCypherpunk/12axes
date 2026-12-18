import { FULL_SHARE_LABELS } from '../../data/fullShareLabels';
import { LANG, t } from '../../i18n';
import type { Axis, QuizPayload, QuizResult } from '../../types/quiz';
import { resolveIdeologyColor } from '../../utils/ideologyColors';
import type { Religion } from '../../utils/religion';
import { exportQuizFor } from '../../utils/shareImage';
import { stageColors, useSharePreview } from './SharePhoneStage';
import type { CSSProperties, ReactNode } from 'react';

interface FullSharePreviewSectionProps {
  result: QuizResult;
  quiz: QuizPayload | null;
  axes: Axis[];
  religion?: Religion | null;
  isSharing: boolean;
  onShare: () => void;
  /** O botão de compartilhar, embaixo da prévia. */
  footer?: ReactNode;
}

/** Prévia grande do cartão largo "resultado completo" (o do botão de compartilhar), no mesmo palco do cartão de resultado. */
export function FullSharePreviewSection({ result, quiz, axes, religion = null, isSharing, onShare, footer }: FullSharePreviewSectionProps) {
  const { ref, status, src } = useSharePreview(
    async () => (await import('../../utils/fullShareCard')).createFullSharePng(result, exportQuizFor(quiz, axes, 'short'), religion),
    [result, quiz, axes, religion]
  );
  const color = resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId);
  const stage = stageColors(color);
  if (status === 'error') return null;
  return (
    <>
    <section
      className="e-share-preview e-share-stage e-share-wide"
      id="cartao-completo"
      ref={ref}
      style={{ '--stage-from': stage.from, '--stage-mid': stage.mid, '--stage-to': stage.to, '--stage-screen': stage.screen } as CSSProperties}
      data-reveal
    >
      <h2>{FULL_SHARE_LABELS[LANG].section}</h2>
      <button className="e-share-wide-card" type="button" onClick={onShare} disabled={isSharing || !src} aria-label={t.saveOrShare}>
        {src ? <img src={src} alt={t.sharePreviewAlt} draggable={false} /> : <span className="e-share-skeleton" role="status" aria-label={t.sharePreviewLoading} />}
      </button>
    </section>
    {footer && <div className="e-share-wide-foot">{footer}</div>}
    </>
  );
}
