import { useState } from 'react';
import { SharePhoneStage, stageColors, useSharePreview } from '../components/results/SharePhoneStage';
import { resolveIdeologyColor } from '../utils/ideologyColors';
import type { PersonalityCardData } from '../utils/personalityProfileCard';

/** "Cartão de personalidade": o mesmo palco do "Seu cartão de resultado", com o cartão desta pessoa. */
export function PersonalityCardSection({ title, data }: { title: string; data: PersonalityCardData }) {
  const [sharing, setSharing] = useState(false);
  const { ref, status, src } = useSharePreview(
    async () => (await import('../utils/personalityProfileCard')).createPersonalityCardPng(data),
    [data.path, data.label]
  );
  if (status === 'error') return null;
  const color = resolveIdeologyColor(data.result.topMatch.category, data.result.topMatch.ideologyId);
  const share = async () => {
    if (!src || sharing) return;
    setSharing(true);
    try {
      await (await import('../utils/personalityProfileCard')).sharePersonalityCard(src, data);
    } finally {
      setSharing(false);
    }
  };
  return (
    <SharePhoneStage
      id="cartao-personalidade"
      title={title}
      // O cartão é claro: a tela do celular é cor de papel.
      colors={{ ...stageColors(color), screen: '#F4F1E8' }}
      src={src}
      isSharing={sharing}
      onShare={() => void share()}
      sectionRef={ref}
    />
  );
}
