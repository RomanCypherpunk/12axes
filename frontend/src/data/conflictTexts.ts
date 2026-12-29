// Textos da seção "Conflitos geopolíticos", nos 9 idiomas. A barra mostra afinidade de valores, não a opinião sobre o conflito. Os ids são os de backend/.../data/conflicts.json.
import type { Lang } from '../i18n';

export type ConflictId = 'guerra-fria' | 'revolucao-francesa' | 'ordem-mundial' | 'taiwan-china' | 'primeira-guerra' | 'segunda-guerra';

export interface ConflictTexts {
  title: string;
  balanced: string;
  /** O botão que gera o cartão da seção. */
  share: string;
  /** Por conflito: nome, lado esquerdo, lado direito. */
  conflicts: Record<ConflictId, [string, string, string]>;
}

export const CONFLICT_TEXTS: Record<Lang, ConflictTexts> = {
  pt: {
    title: 'Conflitos geopolíticos', balanced: 'Nenhum', share: 'Compartilhar conflitos',
    conflicts: { 'guerra-fria': ['Guerra Fria', 'URSS', 'EUA'], 'revolucao-francesa': ['Revolução Francesa', 'Revolucionários', 'Monarquistas'], 'ordem-mundial': ['Ordem mundial', 'Multipolar', 'Ocidente'], 'taiwan-china': ['China x Taiwan', 'China', 'Taiwan'], 'primeira-guerra': ['1ª Guerra Mundial', 'Entente', 'Centrais'], 'segunda-guerra': ['2ª Guerra Mundial', 'Aliados', 'Eixo'] }
  },
  en: {
    title: 'Geopolitical conflicts', balanced: 'Neither', share: 'Share conflicts',
    conflicts: { 'guerra-fria': ['Cold War', 'USSR', 'USA'], 'revolucao-francesa': ['French Revolution', 'Revolutionaries', 'Monarchists'], 'ordem-mundial': ['World order', 'Multipolar', 'West'], 'taiwan-china': ['China vs Taiwan', 'China', 'Taiwan'], 'primeira-guerra': ['World War I', 'Entente', 'Central'], 'segunda-guerra': ['World War II', 'Allies', 'Axis'] }
  },
  es: {
    title: 'Conflictos geopolíticos', balanced: 'Ninguno', share: 'Compartir conflictos',
    conflicts: { 'guerra-fria': ['Guerra Fría', 'URSS', 'EE. UU.'], 'revolucao-francesa': ['Revolución francesa', 'Revolucionarios', 'Monárquicos'], 'ordem-mundial': ['Orden mundial', 'Multipolar', 'Occidente'], 'taiwan-china': ['China vs. Taiwán', 'China', 'Taiwán'], 'primeira-guerra': ['1.ª Guerra Mundial', 'Entente', 'Centrales'], 'segunda-guerra': ['2.ª Guerra Mundial', 'Aliados', 'Eje'] }
  },
  de: {
    title: 'Geopolitische Konflikte', balanced: 'Keine', share: 'Konflikte teilen',
    conflicts: { 'guerra-fria': ['Kalter Krieg', 'UdSSR', 'USA'], 'revolucao-francesa': ['Französische Revolution', 'Revolutionäre', 'Monarchisten'], 'ordem-mundial': ['Weltordnung', 'Multipolar', 'Westen'], 'taiwan-china': ['China vs. Taiwan', 'China', 'Taiwan'], 'primeira-guerra': ['1. Weltkrieg', 'Entente', 'Mittelmächte'], 'segunda-guerra': ['2. Weltkrieg', 'Alliierte', 'Achse'] }
  },
  it: {
    title: 'Conflitti geopolitici', balanced: 'Nessuno', share: 'Condividi i conflitti',
    conflicts: { 'guerra-fria': ['Guerra fredda', 'URSS', 'USA'], 'revolucao-francesa': ['Rivoluzione francese', 'Rivoluzionari', 'Monarchici'], 'ordem-mundial': ['Ordine mondiale', 'Multipolare', 'Occidente'], 'taiwan-china': ['Cina vs Taiwan', 'Cina', 'Taiwan'], 'primeira-guerra': ['1ª guerra mondiale', 'Intesa', 'Centrali'], 'segunda-guerra': ['2ª guerra mondiale', 'Alleati', 'Asse'] }
  },
  fr: {
    title: 'Conflits géopolitiques', balanced: 'Aucun', share: 'Partager les conflits',
    conflicts: { 'guerra-fria': ['Guerre froide', 'URSS', 'États-Unis'], 'revolucao-francesa': ['Révolution française', 'Révolutionnaires', 'Monarchistes'], 'ordem-mundial': ['Ordre mondial', 'Multipolaire', 'Occident'], 'taiwan-china': ['Chine contre Taïwan', 'Chine', 'Taïwan'], 'primeira-guerra': ['1re Guerre mondiale', 'Entente', 'Centraux'], 'segunda-guerra': ['2de Guerre mondiale', 'Alliés', 'Axe'] }
  },
  ru: {
    title: 'Геополитические конфликты', balanced: 'Никто', share: 'Поделиться конфликтами',
    conflicts: { 'guerra-fria': ['Холодная война', 'СССР', 'США'], 'revolucao-francesa': ['Французская революция', 'Революционеры', 'Монархисты'], 'ordem-mundial': ['Мировой порядок', 'Многополярный', 'Запад'], 'taiwan-china': ['Китай и Тайвань', 'Китай', 'Тайвань'], 'primeira-guerra': ['1-я мировая война', 'Антанта', 'Центральные'], 'segunda-guerra': ['2-я мировая война', 'Союзники', 'Ось'] }
  },
  zh: {
    title: '地缘政治冲突', balanced: '无', share: '分享冲突',
    conflicts: { 'guerra-fria': ['冷战', '苏联', '美国'], 'revolucao-francesa': ['法国大革命', '革命派', '保王派'], 'ordem-mundial': ['世界秩序', '多极阵营', '西方'], 'taiwan-china': ['两岸问题', '中国大陆', '台湾'], 'primeira-guerra': ['一战', '协约国', '同盟国'], 'segunda-guerra': ['二战', '盟军', '轴心国'] }
  },
  hi: {
    title: 'भू-राजनीतिक संघर्ष', balanced: 'कोई नहीं', share: 'संघर्ष साझा करें',
    conflicts: { 'guerra-fria': ['शीत युद्ध', 'सोवियत संघ', 'अमेरिका'], 'revolucao-francesa': ['फ़्रांसीसी क्रांति', 'क्रांतिकारी', 'राजतंत्रवादी'], 'ordem-mundial': ['विश्व व्यवस्था', 'बहुध्रुवीय', 'पश्चिम'], 'taiwan-china': ['चीन बनाम ताइवान', 'चीन', 'ताइवान'], 'primeira-guerra': ['प्रथम विश्व युद्ध', 'एंटांट', 'केंद्रीय'], 'segunda-guerra': ['द्वितीय विश्व युद्ध', 'मित्र राष्ट्र', 'धुरी राष्ट्र'] }
  },
  ja: {
    title: '地政学上の対立', balanced: 'どちらでもない', share: '対立を共有',
    conflicts: { 'guerra-fria': ['冷戦', 'ソ連', 'アメリカ'], 'revolucao-francesa': ['フランス革命', '革命派', '王党派'], 'ordem-mundial': ['世界秩序', '多極', '西側'], 'taiwan-china': ['中国と台湾', '中国', '台湾'], 'primeira-guerra': ['第一次世界大戦', '協商国', '同盟国'], 'segunda-guerra': ['第二次世界大戦', '連合国', '枢軸国'] }
  }
};
