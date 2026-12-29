// Textos do cartão largo "resultado completo" (o botão da página e o nome do arquivo), nos 9 idiomas.
import type { Lang } from '../i18n';

export interface FullShareLabels {
  /** Texto do botão de compartilhar. */
  share: string;
  /** Título da seção com a prévia. */
  section: string;
  /** Início do nome do arquivo baixado. */
  filePrefix: string;
  /** Título da folha de compartilhamento. */
  title: string;
}

export const FULL_SHARE_LABELS: Record<Lang, FullShareLabels> = {
  pt: { section: 'Seu resultado completo', share: 'Compartilhar resultado completo', filePrefix: '12axes-completo', title: 'Meu resultado completo · 12axes.vercel.app' },
  en: { section: 'Your full result', share: 'Share full result', filePrefix: '12axes-full', title: 'My full result · 12axes.vercel.app' },
  es: { section: 'Tu resultado completo', share: 'Compartir resultado completo', filePrefix: '12axes-completo', title: 'Mi resultado completo · 12axes.vercel.app' },
  de: { section: 'Dein gesamtes Ergebnis', share: 'Gesamtes Ergebnis teilen', filePrefix: '12axes-komplett', title: 'Mein gesamtes Ergebnis · 12axes.vercel.app' },
  fr: { section: 'Ton résultat complet', share: 'Partager le résultat complet', filePrefix: '12axes-complet', title: 'Mon résultat complet · 12axes.vercel.app' },
  it: { section: 'Il tuo risultato completo', share: 'Condividi il risultato completo', filePrefix: '12axes-completo', title: 'Il mio risultato completo · 12axes.vercel.app' },
  ru: { section: 'Ваш полный результат', share: 'Поделиться полным результатом', filePrefix: '12axes-polnyj', title: 'Мой полный результат · 12axes.vercel.app' },
  zh: { section: '你的完整结果', share: '分享完整结果', filePrefix: '12axes-full', title: '我的完整结果 · 12axes.vercel.app' },
  hi: { section: 'आपका पूरा परिणाम', share: 'पूरा परिणाम साझा करें', filePrefix: '12axes-full', title: 'मेरा पूरा परिणाम · 12axes.vercel.app' },
  ja: { section: 'あなたの全結果', share: '全結果を共有', filePrefix: '12axes-full', title: '私の全結果 · 12axes.vercel.app' }
};
