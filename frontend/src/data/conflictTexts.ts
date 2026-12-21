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
    title: 'Conflitos geopolíticos', balanced: 'Dividido', share: 'Compartilhar conflitos',
    conflicts: { 'guerra-fria': ['Guerra Fria', 'URSS', 'EUA'], 'revolucao-francesa': ['Revolução Francesa', 'Revolucionários', 'Monarquistas'], 'ordem-mundial': ['Ordem mundial', 'Multipolar', 'Ocidente'], 'taiwan-china': ['China x Taiwan', 'China', 'Taiwan'], 'primeira-guerra': ['Primeira Guerra Mundial', 'Entente', 'Potências Centrais'], 'segunda-guerra': ['Segunda Guerra Mundial', 'Aliados', 'Eixo'] }
  },
  en: {
    title: 'Geopolitical conflicts', balanced: 'Split', share: 'Share conflicts',
    conflicts: { 'guerra-fria': ['Cold War', 'USSR', 'USA'], 'revolucao-francesa': ['French Revolution', 'Revolutionaries', 'Monarchists'], 'ordem-mundial': ['World order', 'Multipolar', 'West'], 'taiwan-china': ['China vs Taiwan', 'China', 'Taiwan'], 'primeira-guerra': ['First World War', 'Entente', 'Central Powers'], 'segunda-guerra': ['Second World War', 'Allies', 'Axis'] }
  },
  es: {
    title: 'Conflictos geopolíticos', balanced: 'Dividido', share: 'Compartir conflictos',
    conflicts: { 'guerra-fria': ['Guerra Fría', 'URSS', 'EE. UU.'], 'revolucao-francesa': ['Revolución francesa', 'Revolucionarios', 'Monárquicos'], 'ordem-mundial': ['Orden mundial', 'Multipolar', 'Occidente'], 'taiwan-china': ['China vs. Taiwán', 'China', 'Taiwán'], 'primeira-guerra': ['Primera Guerra Mundial', 'Entente', 'Potencias Centrales'], 'segunda-guerra': ['Segunda Guerra Mundial', 'Aliados', 'Eje'] }
  },
  de: {
    title: 'Geopolitische Konflikte', balanced: 'Geteilt', share: 'Konflikte teilen',
    conflicts: { 'guerra-fria': ['Kalter Krieg', 'UdSSR', 'USA'], 'revolucao-francesa': ['Französische Revolution', 'Revolutionäre', 'Monarchisten'], 'ordem-mundial': ['Weltordnung', 'Multipolar', 'Westen'], 'taiwan-china': ['China vs. Taiwan', 'China', 'Taiwan'], 'primeira-guerra': ['Erster Weltkrieg', 'Entente', 'Mittelmächte'], 'segunda-guerra': ['Zweiter Weltkrieg', 'Alliierte', 'Achse'] }
  },
  it: {
    title: 'Conflitti geopolitici', balanced: 'Diviso', share: 'Condividi i conflitti',
    conflicts: { 'guerra-fria': ['Guerra fredda', 'URSS', 'USA'], 'revolucao-francesa': ['Rivoluzione francese', 'Rivoluzionari', 'Monarchici'], 'ordem-mundial': ['Ordine mondiale', 'Multipolare', 'Occidente'], 'taiwan-china': ['Cina vs Taiwan', 'Cina', 'Taiwan'], 'primeira-guerra': ['Prima guerra mondiale', 'Intesa', 'Imperi centrali'], 'segunda-guerra': ['Seconda guerra mondiale', 'Alleati', 'Asse'] }
  },
  fr: {
    title: 'Conflits géopolitiques', balanced: 'Partagé', share: 'Partager les conflits',
    conflicts: { 'guerra-fria': ['Guerre froide', 'URSS', 'États-Unis'], 'revolucao-francesa': ['Révolution française', 'Révolutionnaires', 'Monarchistes'], 'ordem-mundial': ['Ordre mondial', 'Multipolaire', 'Occident'], 'taiwan-china': ['Chine contre Taïwan', 'Chine', 'Taïwan'], 'primeira-guerra': ['Première Guerre mondiale', 'Entente', 'Empires centraux'], 'segunda-guerra': ['Seconde Guerre mondiale', 'Alliés', 'Axe'] }
  },
  ru: {
    title: 'Геополитические конфликты', balanced: 'Поровну', share: 'Поделиться конфликтами',
    conflicts: { 'guerra-fria': ['Холодная война', 'СССР', 'США'], 'revolucao-francesa': ['Французская революция', 'Революционеры', 'Монархисты'], 'ordem-mundial': ['Мировой порядок', 'Многополярный', 'Запад'], 'taiwan-china': ['Китай и Тайвань', 'Китай', 'Тайвань'], 'primeira-guerra': ['Первая мировая война', 'Антанта', 'Центральные державы'], 'segunda-guerra': ['Вторая мировая война', 'Союзники', 'Ось'] }
  },
  zh: {
    title: '地缘政治冲突', balanced: '势均力敌', share: '分享冲突',
    conflicts: { 'guerra-fria': ['冷战', '苏联', '美国'], 'revolucao-francesa': ['法国大革命', '革命派', '保王派'], 'ordem-mundial': ['世界秩序', '多极阵营', '西方'], 'taiwan-china': ['两岸问题', '中国大陆', '台湾'], 'primeira-guerra': ['第一次世界大战', '协约国', '同盟国'], 'segunda-guerra': ['第二次世界大战', '盟军', '轴心国'] }
  },
  hi: {
    title: 'भू-राजनीतिक संघर्ष', balanced: 'बँटा हुआ', share: 'संघर्ष साझा करें',
    conflicts: { 'guerra-fria': ['शीत युद्ध', 'सोवियत संघ', 'अमेरिका'], 'revolucao-francesa': ['फ़्रांसीसी क्रांति', 'क्रांतिकारी', 'राजतंत्रवादी'], 'ordem-mundial': ['विश्व व्यवस्था', 'बहुध्रुवीय', 'पश्चिम'], 'taiwan-china': ['चीन बनाम ताइवान', 'चीन', 'ताइवान'], 'primeira-guerra': ['प्रथम विश्व युद्ध', 'एंटांट', 'केंद्रीय शक्तियाँ'], 'segunda-guerra': ['द्वितीय विश्व युद्ध', 'मित्र राष्ट्र', 'धुरी राष्ट्र'] }
  }
};
