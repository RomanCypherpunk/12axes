import { useCallback } from 'react';
import { t } from '../../i18n';
import { findArchetypes } from '../../utils/archetype';
import type { Axis, QuizPayload, QuizResult } from '../../types/quiz';
import { resolveIdeologyColor } from '../../utils/ideologyColors';
import { createSharePng, exportQuizFor } from '../../utils/shareImage';
import type { Religion } from '../../utils/religion';
import { SharePhoneStage, stageColors, useSharePreview } from './SharePhoneStage';

interface SharePreviewSectionProps {
  result: QuizResult;
  quiz: QuizPayload | null;
  axes: Axis[];
  religion?: Religion | null;
  isSharing: boolean;
  onShare: () => void;
  /** Título da seção; vazio o omite (a home põe o rótulo dela por cima). */
  title?: string;
}

/**
 * Prévia do cartão de compartilhamento do resultado (o mesmo cartão do botão "Compartilhar resultado"),
 * gerada só quando a seção está perto de aparecer na tela.
 */
export function SharePreviewSection({ result, quiz, axes, religion = null, isSharing, onShare, title = t.sharePreviewTitle }: SharePreviewSectionProps) {
  const { ref, status, src } = useSharePreview(() => createSharePng(result, exportQuizFor(quiz, axes, 'short'), religion), [result, quiz, axes, religion]);

  // O celular mostra a carta do arquétipo; o cartão do resultado fica à frente.
  const archetype = useSharePreview(
    async () => (await import('../../utils/archetypeShareCard')).createArchetypeSharePng(result, await exportQuizFor(quiz, axes, 'short'), religion),
    [result, quiz, axes, religion]
  );
  const setRefs = useCallback(
    (node: HTMLElement | null) => {
      ref(node);
      archetype.ref(node);
    },
    [ref, archetype.ref]
  );

  // A tela do celular acompanha a cor da carta que está nele.
  const stage = stageColors(resolveIdeologyColor(result.topMatch.category, result.topMatch.ideologyId));
  const screen = findArchetypes(new Map(result.axes.map((axis) => [axis.axisId, axis])))?.[0].color ?? stage.screen;

  if (status === 'error') {
    return null;
  }
  return (
    <SharePhoneStage
      id="compartilhar"
      title={title}
      colors={{ ...stage, screen }}
      src={src}
      phoneSrc={archetype.src}
      isSharing={isSharing}
      onShare={onShare}
      sectionRef={setRefs}
    />
  );
}
