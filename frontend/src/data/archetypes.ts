// Arquétipos políticos (docs/superpowers/specs/2026-12-16-arquetipos-design.md). `centroid` segue a ordem dos eixos de
// utils/archetype.ts; `color` é a cor da arte em public/archetypes/<id>.jpg, escura o bastante para texto branco.

import type { Lang } from '../i18n';

export interface ArchetypeText {
  name: string;
  description: string;
  political: string[];
  social: string[];
  economic: string[];
}

export type ArchetypeLabels = Record<
  | 'title' | 'nav' | 'values' | 'political' | 'social' | 'economic' | 'traits' | 'ally' | 'rival' | 'back' | 'share' | 'filePrefix' | 'shareTitle' | 'approx',
  string
>;

export interface ArchetypeBase {
  id: string;
  color: string;
  centroid: number[];
}

/** O arquétipo com o texto em cada idioma do site. */
export type Archetype = ArchetypeBase & Record<Lang, ArchetypeText>;

export const ARCHETYPE_LABELS: Record<Lang, ArchetypeLabels> = {
  pt: { title: "Seu arquétipo", nav: "Arquétipo", values: "O que valoriza", political: "Politicamente", social: "Socialmente", economic: "Economicamente", traits: "Com traços de", ally: "Aliado", rival: "Adversário", back: "Voltar para", share: "Compartilhar arquétipo", filePrefix: "12axes-arquetipo", shareTitle: "Meu arquétipo político · 12axes.vercel.app", approx: "Arquétipo aproximado" },
  en: { title: "Your archetype", nav: "Archetype", values: "What you value", political: "Politically", social: "Socially", economic: "Economically", traits: "With traits of", ally: "Ally", rival: "Adversary", back: "Back to", share: "Share archetype", filePrefix: "12axes-archetype", shareTitle: "My political archetype · 12axes.vercel.app", approx: "Approximate archetype" },
  es: { title: "Tu arquetipo", nav: "Arquetipo", values: "Lo que valoras", political: "Políticamente", social: "Socialmente", economic: "Económicamente", traits: "Con rasgos de", ally: "Aliado", rival: "Adversario", back: "Volver a", share: "Compartir arquetipo", filePrefix: "12axes-arquetipo", shareTitle: "Mi arquetipo político · 12axes.vercel.app", approx: "Arquetipo aproximado" },
  de: { title: "Dein Archetyp", nav: "Archetyp", values: "Was dir wichtig ist", political: "Politisch", social: "Gesellschaftlich", economic: "Wirtschaftlich", traits: "Mit Zügen von", ally: "Verbündeter", rival: "Gegner", back: "Zurück zu", share: "Archetyp teilen", filePrefix: "12axes-archetyp", shareTitle: "Mein politischer Archetyp · 12axes.vercel.app", approx: "Ungefährer Archetyp" },
  fr: { title: "Ton archétype", nav: "Archétype", values: "Ce que tu défends", political: "Politiquement", social: "Socialement", economic: "Économiquement", traits: "Avec des traits de", ally: "Allié", rival: "Adversaire", back: "Revenir à", share: "Partager l'archétype", filePrefix: "12axes-archetype", shareTitle: "Mon archétype politique · 12axes.vercel.app", approx: "Archétype approximatif" },
  it: { title: "Il tuo archetipo", nav: "Archetipo", values: "A cosa dai valore", political: "Politicamente", social: "Socialmente", economic: "Economicamente", traits: "Con tratti di", ally: "Alleato", rival: "Avversario", back: "Torna a", share: "Condividi archetipo", filePrefix: "12axes-archetipo", shareTitle: "Il mio archetipo politico · 12axes.vercel.app", approx: "Archetipo approssimativo" },
  ru: { title: "Ваш архетип", nav: "Архетип", values: "Что вы цените", political: "Политически", social: "Социально", economic: "Экономически", traits: "С чертами:", ally: "Союзник", rival: "Противник", back: "Вернуться к:", share: "Поделиться архетипом", filePrefix: "12axes-arhetip", shareTitle: "Мой политический архетип · 12axes.vercel.app", approx: "Приблизительный архетип" },
  zh: { title: "你的原型", nav: "原型", values: "你看重什么", political: "政治上", social: "社会上", economic: "经济上", traits: "兼具特质", ally: "盟友", rival: "对手", back: "返回", share: "分享原型", filePrefix: "12axes-archetype", shareTitle: "我的政治原型 · 12axes.vercel.app", approx: "近似原型" },
  hi: { title: "आपका आर्केटाइप", nav: "आर्केटाइप", values: "आप किसे महत्व देते हैं", political: "राजनीतिक रूप से", social: "सामाजिक रूप से", economic: "आर्थिक रूप से", traits: "इनके भी गुण", ally: "सहयोगी", rival: "प्रतिद्वंद्वी", back: "वापस जाएँ", share: "आर्केटाइप साझा करें", filePrefix: "12axes-archetype", shareTitle: "मेरा राजनीतिक आर्केटाइप · 12axes.vercel.app", approx: "अनुमानित आर्केटाइप" },
  ja: { title: "あなたのアーキタイプ", nav: "アーキタイプ", values: "大切にしていること", political: "政治面", social: "社会面", economic: "経済面", traits: "次の特徴も持つ", ally: "盟友", rival: "対抗者", back: "戻る", share: "アーキタイプを共有", filePrefix: "12axes-archetype", shareTitle: "私の政治アーキタイプ · 12axes.vercel.app", approx: "近いアーキタイプ" }
};

export const ARCHETYPES: Archetype[] = [
  {
    id: 'embaixador-do-progresso',
    color: '#0E5A4A',
    centroid: [46.9, 79.2, 38.9, 34.1, 30.4, 53.6, 59.8, 57.4, 39.2, 73.8, 70.9, 55.2],
    pt: {
      name: "Embaixador do Progresso",
      description: "Você acredita que sociedades avançam com diálogo, direitos e portas abertas. O mercado gera riqueza, e cabe ao Estado garantir que ela alcance todos.",
      political: ["Democracia", "Diplomacia", "Liberdades civis"],
      social: ["Diversidade", "Laicidade", "Progressismo"],
      economic: ["Mercado regulado", "Bem-estar social", "Comércio aberto"]
    },
    en: {
      name: "Ambassador of Progress",
      description: "You believe societies move forward through dialogue, rights and open doors. Markets create wealth, and the State makes sure it reaches everyone.",
      political: ["Democracy", "Diplomacy", "Civil liberties"],
      social: ["Diversity", "Secularism", "Progressivism"],
      economic: ["Regulated markets", "Social welfare", "Open trade"]
    },
    es: {
      name: "Embajador del Progreso",
      description: "Crees que las sociedades avanzan con diálogo, derechos y puertas abiertas. El mercado genera riqueza, y al Estado le toca que llegue a todos.",
      political: ["Democracia", "Diplomacia", "Libertades civiles"],
      social: ["Diversidad", "Laicidad", "Progresismo"],
      economic: ["Mercado regulado", "Bienestar social", "Comercio abierto"]
    },
    de: {
      name: "Botschafter des Fortschritts",
      description: "Du glaubst, dass Gesellschaften durch Dialog, Rechte und offene Türen vorankommen. Der Markt schafft Wohlstand, und der Staat sorgt dafür, dass er alle erreicht.",
      political: ["Demokratie", "Diplomatie", "Bürgerrechte"],
      social: ["Vielfalt", "Laizität", "Progressivität"],
      economic: ["Regulierter Markt", "Sozialstaat", "Offener Handel"]
    },
    fr: {
      name: "Ambassadeur du Progrès",
      description: "Tu crois que les sociétés avancent par le dialogue, les droits et l'ouverture. Le marché crée la richesse, et l'État veille à ce qu'elle profite à tous.",
      political: ["Démocratie", "Diplomatie", "Libertés civiles"],
      social: ["Diversité", "Laïcité", "Progressisme"],
      economic: ["Marché régulé", "Protection sociale", "Commerce ouvert"]
    },
    it: {
      name: "Ambasciatore del Progresso",
      description: "Credi che le società avanzino con dialogo, diritti e porte aperte. Il mercato crea ricchezza, e allo Stato spetta farla arrivare a tutti.",
      political: ["Democrazia", "Diplomazia", "Libertà civili"],
      social: ["Diversità", "Laicità", "Progressismo"],
      economic: ["Mercato regolato", "Stato sociale", "Commercio aperto"]
    },
    ru: {
      name: "Посол прогресса",
      description: "Вы верите, что общества движутся вперёд благодаря диалогу, правам и открытости. Рынок создаёт богатство, а государство заботится, чтобы оно доходило до всех.",
      political: ["Демократия", "Дипломатия", "Гражданские свободы"],
      social: ["Разнообразие", "Светскость", "Прогрессизм"],
      economic: ["Регулируемый рынок", "Социальное государство", "Открытая торговля"]
    },
    zh: {
      name: "进步使者",
      description: "你相信社会靠对话、权利和开放而进步。市场创造财富，国家则要让财富惠及所有人。",
      political: ["民主", "外交", "公民自由"],
      social: ["多元", "政教分离", "进步主义"],
      economic: ["监管市场", "社会福利", "开放贸易"]
    },
    hi: {
      name: "प्रगति के दूत",
      description: "आप मानते हैं कि समाज संवाद, अधिकारों और खुलेपन से आगे बढ़ते हैं। बाज़ार धन पैदा करता है, और राज्य का काम है कि वह सब तक पहुँचे।",
      political: ["लोकतंत्र", "कूटनीति", "नागरिक स्वतंत्रता"],
      social: ["विविधता", "धर्मनिरपेक्षता", "प्रगतिवाद"],
      economic: ["विनियमित बाज़ार", "सामाजिक कल्याण", "खुला व्यापार"]
    },
    ja: {
      name: "進歩の大使",
      description: "あなたは、社会は対話、権利、開かれた扉によって前進すると考えています。市場は富を生み、それが全員に行き渡るようにするのは国家の役目です。",
      political: ["民主主義", "外交", "市民的自由"],
      social: ["多様性", "政教分離", "進歩主義"],
      economic: ["規制された市場", "社会福祉", "開かれた貿易"]
    }
  },
  {
    id: 'cavaleiro-do-mercado',
    color: '#1F356B',
    centroid: [49.5, 67.2, 48.1, 57.8, 54.1, 36.9, 28.0, 27.2, 31.1, 42.9, 32.6, 69.5],
    pt: {
      name: "Cavaleiro do Mercado",
      description: "Você acredita que prosperidade nasce do trabalho, da propriedade e da livre iniciativa. Mudanças são bem-vindas quando não jogam fora o que já funciona.",
      political: ["Instituições", "Democracia representativa", "Segurança"],
      social: ["Família", "Mérito", "Responsabilidade"],
      economic: ["Livre mercado", "Propriedade privada", "Inovação"]
    },
    en: {
      name: "Knight of the Market",
      description: "You believe prosperity comes from work, property and free enterprise. Change is welcome as long as it keeps what already works.",
      political: ["Institutions", "Representative democracy", "Security"],
      social: ["Family", "Merit", "Responsibility"],
      economic: ["Free market", "Private property", "Innovation"]
    },
    es: {
      name: "Caballero del Mercado",
      description: "Crees que la prosperidad nace del trabajo, la propiedad y la libre iniciativa. Los cambios son bienvenidos si no tiran lo que ya funciona.",
      political: ["Instituciones", "Democracia representativa", "Seguridad"],
      social: ["Familia", "Mérito", "Responsabilidad"],
      economic: ["Libre mercado", "Propiedad privada", "Innovación"]
    },
    de: {
      name: "Ritter des Marktes",
      description: "Du glaubst, dass Wohlstand aus Arbeit, Eigentum und freiem Unternehmertum entsteht. Wandel ist willkommen, solange er Bewährtes nicht über Bord wirft.",
      political: ["Institutionen", "Repräsentative Demokratie", "Sicherheit"],
      social: ["Familie", "Leistung", "Verantwortung"],
      economic: ["Freie Marktwirtschaft", "Privateigentum", "Innovation"]
    },
    fr: {
      name: "Chevalier du Marché",
      description: "Tu crois que la prospérité naît du travail, de la propriété et de la libre entreprise. Le changement est bienvenu s'il préserve ce qui fonctionne.",
      political: ["Institutions", "Démocratie représentative", "Sécurité"],
      social: ["Famille", "Mérite", "Responsabilité"],
      economic: ["Libre marché", "Propriété privée", "Innovation"]
    },
    it: {
      name: "Cavaliere del Mercato",
      description: "Credi che la prosperità nasca dal lavoro, dalla proprietà e dalla libera iniziativa. I cambiamenti sono benvenuti se non buttano via ciò che funziona.",
      political: ["Istituzioni", "Democrazia rappresentativa", "Sicurezza"],
      social: ["Famiglia", "Merito", "Responsabilità"],
      economic: ["Libero mercato", "Proprietà privata", "Innovazione"]
    },
    ru: {
      name: "Рыцарь рынка",
      description: "Вы верите, что благополучие рождается из труда, собственности и свободного предпринимательства. Перемены хороши, если не ломают то, что уже работает.",
      political: ["Институты", "Представительная демократия", "Безопасность"],
      social: ["Семья", "Заслуги", "Ответственность"],
      economic: ["Свободный рынок", "Частная собственность", "Инновации"]
    },
    zh: {
      name: "市场骑士",
      description: "你相信繁荣来自劳动、财产和自由经营。只要不抛弃行之有效的东西，变革就值得欢迎。",
      political: ["制度", "代议民主", "安全"],
      social: ["家庭", "功绩", "责任"],
      economic: ["自由市场", "私有财产", "创新"]
    },
    hi: {
      name: "बाज़ार के योद्धा",
      description: "आप मानते हैं कि समृद्धि मेहनत, संपत्ति और स्वतंत्र उद्यम से आती है। बदलाव अच्छा है, बशर्ते वह काम करती चीज़ों को न फेंके।",
      political: ["संस्थाएँ", "प्रतिनिधि लोकतंत्र", "सुरक्षा"],
      social: ["परिवार", "योग्यता", "ज़िम्मेदारी"],
      economic: ["मुक्त बाज़ार", "निजी संपत्ति", "नवाचार"]
    },
    ja: {
      name: "市場の騎士",
      description: "あなたは、繁栄は労働、財産、自由な企業活動から生まれると考えています。うまくいっているものを保つかぎり、変化は歓迎です。",
      political: ["制度", "代表民主制", "治安"],
      social: ["家族", "実力", "責任"],
      economic: ["自由市場", "私有財産", "イノベーション"]
    }
  },
  {
    id: 'regente-nacional',
    color: '#0B1740',
    centroid: [12.3, 14.0, 85.9, 79.2, 80.6, 23.7, 49.4, 72.4, 77.3, 18.4, 13.5, 48.5],
    pt: {
      name: "Regente Nacional",
      description: "Você acredita que uma nação precisa de comando firme, unidade e memória. A ordem e a identidade coletiva vêm antes das disputas entre interesses.",
      political: ["Autoridade", "Estado unitário", "Defesa forte"],
      social: ["Tradição", "Fé", "Identidade nacional"],
      economic: ["Economia dirigida", "Protecionismo", "Autossuficiência"]
    },
    en: {
      name: "National Regent",
      description: "You believe a nation needs firm command, unity and memory. Order and shared identity come before the quarrels of competing interests.",
      political: ["Authority", "Unitary state", "Strong defence"],
      social: ["Tradition", "Faith", "National identity"],
      economic: ["Directed economy", "Protectionism", "Self-sufficiency"]
    },
    es: {
      name: "Regente Nacional",
      description: "Crees que una nación necesita mando firme, unidad y memoria. El orden y la identidad colectiva van antes que las disputas entre intereses.",
      political: ["Autoridad", "Estado unitario", "Defensa fuerte"],
      social: ["Tradición", "Fe", "Identidad nacional"],
      economic: ["Economía dirigida", "Proteccionismo", "Autosuficiencia"]
    },
    de: {
      name: "Nationaler Regent",
      description: "Du glaubst, dass eine Nation feste Führung, Einheit und Erinnerung braucht. Ordnung und gemeinsame Identität stehen über dem Streit der Interessen.",
      political: ["Autorität", "Einheitsstaat", "Starke Verteidigung"],
      social: ["Tradition", "Glaube", "Nationale Identität"],
      economic: ["Gelenkte Wirtschaft", "Protektionismus", "Selbstversorgung"]
    },
    fr: {
      name: "Régent National",
      description: "Tu crois qu'une nation a besoin d'un commandement ferme, d'unité et de mémoire. L'ordre et l'identité commune passent avant les querelles d'intérêts.",
      political: ["Autorité", "État unitaire", "Défense forte"],
      social: ["Tradition", "Foi", "Identité nationale"],
      economic: ["Économie dirigée", "Protectionnisme", "Autosuffisance"]
    },
    it: {
      name: "Reggente Nazionale",
      description: "Credi che una nazione abbia bisogno di guida ferma, unità e memoria. Ordine e identità comune vengono prima delle dispute fra interessi.",
      political: ["Autorità", "Stato unitario", "Difesa forte"],
      social: ["Tradizione", "Fede", "Identità nazionale"],
      economic: ["Economia diretta", "Protezionismo", "Autosufficienza"]
    },
    ru: {
      name: "Национальный регент",
      description: "Вы верите, что нации нужны твёрдая власть, единство и память. Порядок и общая идентичность важнее споров между интересами.",
      political: ["Власть", "Унитарное государство", "Сильная оборона"],
      social: ["Традиция", "Вера", "Национальная идентичность"],
      economic: ["Направляемая экономика", "Протекционизм", "Самообеспечение"]
    },
    zh: {
      name: "国家摄政",
      description: "你相信国家需要坚定的领导、团结和记忆。秩序与共同认同高于利益之争。",
      political: ["权威", "单一制国家", "强大国防"],
      social: ["传统", "信仰", "民族认同"],
      economic: ["统制经济", "保护主义", "自给自足"]
    },
    hi: {
      name: "राष्ट्रीय संरक्षक-शासक",
      description: "आप मानते हैं कि राष्ट्र को दृढ़ नेतृत्व, एकता और स्मृति चाहिए। व्यवस्था और साझा पहचान हितों के झगड़ों से ऊपर हैं।",
      political: ["सत्ता", "एकात्मक राज्य", "मज़बूत रक्षा"],
      social: ["परंपरा", "आस्था", "राष्ट्रीय पहचान"],
      economic: ["निर्देशित अर्थव्यवस्था", "संरक्षणवाद", "आत्मनिर्भरता"]
    },
    ja: {
      name: "国家の摂政",
      description: "あなたは、国には確かな指揮、結束、記憶が必要だと考えています。秩序と共通のアイデンティティは、利害の争いより優先されます。",
      political: ["権威", "単一国家", "強い国防"],
      social: ["伝統", "信仰", "国民意識"],
      economic: ["指導された経済", "保護主義", "自給自足"]
    }
  },
  {
    id: 'pacificador-social',
    color: '#3F5775',
    centroid: [47.2, 75.9, 48.6, 44.2, 34.0, 58.6, 63.1, 66.3, 58.4, 29.1, 28.2, 47.8],
    pt: {
      name: "Pacificador Social",
      description: "Você acredita que a política deve unir em vez de dividir. Fé, comunidade e cuidado com quem precisa andam juntos, sempre pela via democrática.",
      political: ["Democracia", "Cooperação", "Paz"],
      social: ["Comunidade", "Fé", "Solidariedade"],
      economic: ["Justiça social", "Direitos trabalhistas", "Equilíbrio"]
    },
    en: {
      name: "Social Peacemaker",
      description: "You believe politics should unite rather than divide. Faith, community and care for those in need go together, always by democratic means.",
      political: ["Democracy", "Cooperation", "Peace"],
      social: ["Community", "Faith", "Solidarity"],
      economic: ["Social justice", "Labour rights", "Balance"]
    },
    es: {
      name: "Pacificador Social",
      description: "Crees que la política debe unir en vez de dividir. Fe, comunidad y cuidado de quien lo necesita van juntos, siempre por la vía democrática.",
      political: ["Democracia", "Cooperación", "Paz"],
      social: ["Comunidad", "Fe", "Solidaridad"],
      economic: ["Justicia social", "Derechos laborales", "Equilibrio"]
    },
    de: {
      name: "Sozialer Friedensstifter",
      description: "Du glaubst, dass Politik verbinden statt spalten soll. Glaube, Gemeinschaft und Fürsorge gehören zusammen, stets auf demokratischem Weg.",
      political: ["Demokratie", "Kooperation", "Frieden"],
      social: ["Gemeinschaft", "Glaube", "Solidarität"],
      economic: ["Soziale Gerechtigkeit", "Arbeitnehmerrechte", "Ausgleich"]
    },
    fr: {
      name: "Pacificateur Social",
      description: "Tu crois que la politique doit unir plutôt que diviser. Foi, communauté et souci des plus fragiles vont ensemble, toujours par la voie démocratique.",
      political: ["Démocratie", "Coopération", "Paix"],
      social: ["Communauté", "Foi", "Solidarité"],
      economic: ["Justice sociale", "Droits du travail", "Équilibre"]
    },
    it: {
      name: "Pacificatore Sociale",
      description: "Credi che la politica debba unire invece di dividere. Fede, comunità e cura di chi ha bisogno vanno insieme, sempre per via democratica.",
      political: ["Democrazia", "Cooperazione", "Pace"],
      social: ["Comunità", "Fede", "Solidarietà"],
      economic: ["Giustizia sociale", "Diritti del lavoro", "Equilibrio"]
    },
    ru: {
      name: "Социальный миротворец",
      description: "Вы верите, что политика должна объединять, а не разделять. Вера, община и забота о нуждающихся идут вместе — всегда демократическим путём.",
      political: ["Демократия", "Сотрудничество", "Мир"],
      social: ["Община", "Вера", "Солидарность"],
      economic: ["Социальная справедливость", "Трудовые права", "Равновесие"]
    },
    zh: {
      name: "社会和平使者",
      description: "你相信政治应当团结而非分裂。信仰、社区与扶助弱者并行不悖，并始终经由民主途径。",
      political: ["民主", "合作", "和平"],
      social: ["社区", "信仰", "团结互助"],
      economic: ["社会正义", "劳动权益", "均衡"]
    },
    hi: {
      name: "सामाजिक शांतिदूत",
      description: "आप मानते हैं कि राजनीति को बाँटने के बजाय जोड़ना चाहिए। आस्था, समुदाय और ज़रूरतमंदों की देखभाल साथ चलती है, हमेशा लोकतांत्रिक रास्ते से।",
      political: ["लोकतंत्र", "सहयोग", "शांति"],
      social: ["समुदाय", "आस्था", "एकजुटता"],
      economic: ["सामाजिक न्याय", "श्रम अधिकार", "संतुलन"]
    },
    ja: {
      name: "社会の調停者",
      description: "あなたは、政治は分断ではなく結束のためにあると考えています。信仰、共同体、困っている人への配慮は、常に民主的な手段とともに歩みます。",
      political: ["民主主義", "協力", "平和"],
      social: ["共同体", "信仰", "連帯"],
      economic: ["社会正義", "労働者の権利", "均衡"]
    }
  },
  {
    id: 'guardiao-da-tradicao',
    color: '#10294A',
    centroid: [42.1, 37.7, 58.7, 71.7, 70.8, 41.4, 36.0, 41.8, 66.0, 16.8, 18.2, 48.7],
    pt: {
      name: "Guardião da Tradição",
      description: "Você acredita que há coisas que não se negociam: família, fé e pátria. Protegê-las é o primeiro dever de quem governa.",
      political: ["Segurança", "Soberania", "Fronteiras"],
      social: ["Família", "Religião", "Costumes"],
      economic: ["Produção nacional", "Iniciativa privada", "Proteção ao produtor"]
    },
    en: {
      name: "Guardian of Tradition",
      description: "You believe some things are not up for negotiation: family, faith and country. Protecting them is the first duty of those who govern.",
      political: ["Security", "Sovereignty", "Borders"],
      social: ["Family", "Religion", "Customs"],
      economic: ["Domestic production", "Private enterprise", "Producer protection"]
    },
    es: {
      name: "Guardián de la Tradición",
      description: "Crees que hay cosas que no se negocian: familia, fe y patria. Protegerlas es el primer deber de quien gobierna.",
      political: ["Seguridad", "Soberanía", "Fronteras"],
      social: ["Familia", "Religión", "Costumbres"],
      economic: ["Producción nacional", "Iniciativa privada", "Protección al productor"]
    },
    de: {
      name: "Hüter der Tradition",
      description: "Du glaubst, dass manches nicht verhandelbar ist: Familie, Glaube und Heimat. Sie zu schützen ist die erste Pflicht jeder Regierung.",
      political: ["Sicherheit", "Souveränität", "Grenzen"],
      social: ["Familie", "Religion", "Bräuche"],
      economic: ["Heimische Produktion", "Privatinitiative", "Schutz der Erzeuger"]
    },
    fr: {
      name: "Gardien de la Tradition",
      description: "Tu crois que certaines choses ne se négocient pas : la famille, la foi et la patrie. Les protéger est le premier devoir de qui gouverne.",
      political: ["Sécurité", "Souveraineté", "Frontières"],
      social: ["Famille", "Religion", "Coutumes"],
      economic: ["Production nationale", "Initiative privée", "Protection des producteurs"]
    },
    it: {
      name: "Custode della Tradizione",
      description: "Credi che ci siano cose non negoziabili: famiglia, fede e patria. Proteggerle è il primo dovere di chi governa.",
      political: ["Sicurezza", "Sovranità", "Confini"],
      social: ["Famiglia", "Religione", "Costumi"],
      economic: ["Produzione nazionale", "Iniziativa privata", "Tutela dei produttori"]
    },
    ru: {
      name: "Страж традиции",
      description: "Вы верите, что есть вещи, о которых не торгуются: семья, вера и родина. Защищать их — первый долг власти.",
      political: ["Безопасность", "Суверенитет", "Границы"],
      social: ["Семья", "Религия", "Обычаи"],
      economic: ["Отечественное производство", "Частная инициатива", "Защита производителей"]
    },
    zh: {
      name: "传统守护者",
      description: "你相信有些东西不容谈判：家庭、信仰与祖国。守护它们是执政者的首要职责。",
      political: ["安全", "主权", "边界"],
      social: ["家庭", "宗教", "习俗"],
      economic: ["本国生产", "民营经济", "保护生产者"]
    },
    hi: {
      name: "परंपरा के प्रहरी",
      description: "आप मानते हैं कि कुछ चीज़ों पर समझौता नहीं होता: परिवार, आस्था और देश। उनकी रक्षा शासन का पहला कर्तव्य है।",
      political: ["सुरक्षा", "संप्रभुता", "सीमाएँ"],
      social: ["परिवार", "धर्म", "रीति-रिवाज"],
      economic: ["स्वदेशी उत्पादन", "निजी पहल", "उत्पादक संरक्षण"]
    },
    ja: {
      name: "伝統の守護者",
      description: "あなたは、家族、信仰、祖国のように、譲れないものがあると考えています。それを守ることが統治する者の第一の務めです。",
      political: ["治安", "主権", "国境"],
      social: ["家族", "宗教", "慣習"],
      economic: ["国内生産", "民間企業", "生産者の保護"]
    }
  },
  {
    id: 'arquiteto-da-nacao',
    color: '#4A2A63',
    centroid: [17.7, 41.5, 74.3, 71.2, 54.2, 45.8, 69.3, 84.0, 77.4, 41.2, 23.3, 65.8],
    pt: {
      name: "Arquiteto da Nação",
      description: "Você acredita que um país forte se constrói com planejamento, indústria e direitos para quem trabalha. A soberania vem antes dos interesses de fora.",
      political: ["Estado forte", "Soberania", "Unidade nacional"],
      social: ["Direitos trabalhistas", "Identidade nacional", "Ordem"],
      economic: ["Industrialização", "Protecionismo", "Planejamento"]
    },
    en: {
      name: "Architect of the Nation",
      description: "You believe a strong country is built with planning, industry and rights for working people. Sovereignty comes before outside interests.",
      political: ["Strong state", "Sovereignty", "National unity"],
      social: ["Labour rights", "National identity", "Order"],
      economic: ["Industrialisation", "Protectionism", "Planning"]
    },
    es: {
      name: "Arquitecto de la Nación",
      description: "Crees que un país fuerte se construye con planificación, industria y derechos para quien trabaja. La soberanía va antes que los intereses de fuera.",
      political: ["Estado fuerte", "Soberanía", "Unidad nacional"],
      social: ["Derechos laborales", "Identidad nacional", "Orden"],
      economic: ["Industrialización", "Proteccionismo", "Planificación"]
    },
    de: {
      name: "Baumeister der Nation",
      description: "Du glaubst, dass ein starkes Land mit Planung, Industrie und Rechten für Arbeitende gebaut wird. Souveränität geht vor fremden Interessen.",
      political: ["Starker Staat", "Souveränität", "Nationale Einheit"],
      social: ["Arbeitnehmerrechte", "Nationale Identität", "Ordnung"],
      economic: ["Industrialisierung", "Protektionismus", "Planung"]
    },
    fr: {
      name: "Architecte de la Nation",
      description: "Tu crois qu'un pays fort se construit avec la planification, l'industrie et des droits pour les travailleurs. La souveraineté passe avant les intérêts étrangers.",
      political: ["État fort", "Souveraineté", "Unité nationale"],
      social: ["Droits du travail", "Identité nationale", "Ordre"],
      economic: ["Industrialisation", "Protectionnisme", "Planification"]
    },
    it: {
      name: "Architetto della Nazione",
      description: "Credi che un paese forte si costruisca con pianificazione, industria e diritti per chi lavora. La sovranità viene prima degli interessi esterni.",
      political: ["Stato forte", "Sovranità", "Unità nazionale"],
      social: ["Diritti del lavoro", "Identità nazionale", "Ordine"],
      economic: ["Industrializzazione", "Protezionismo", "Pianificazione"]
    },
    ru: {
      name: "Зодчий нации",
      description: "Вы верите, что сильная страна строится планированием, промышленностью и правами трудящихся. Суверенитет важнее чужих интересов.",
      political: ["Сильное государство", "Суверенитет", "Национальное единство"],
      social: ["Трудовые права", "Национальная идентичность", "Порядок"],
      economic: ["Индустриализация", "Протекционизм", "Планирование"]
    },
    zh: {
      name: "国家建筑师",
      description: "你相信强国要靠规划、工业和劳动者权利来建设。主权高于外部利益。",
      political: ["强大国家", "主权", "国家统一"],
      social: ["劳动权益", "民族认同", "秩序"],
      economic: ["工业化", "保护主义", "经济规划"]
    },
    hi: {
      name: "राष्ट्र के निर्माता",
      description: "आप मानते हैं कि मज़बूत देश योजना, उद्योग और कामगारों के अधिकारों से बनता है। संप्रभुता बाहरी हितों से पहले है।",
      political: ["मज़बूत राज्य", "संप्रभुता", "राष्ट्रीय एकता"],
      social: ["श्रम अधिकार", "राष्ट्रीय पहचान", "व्यवस्था"],
      economic: ["औद्योगीकरण", "संरक्षणवाद", "आर्थिक योजना"]
    },
    ja: {
      name: "国家の建築家",
      description: "あなたは、強い国は計画、産業、働く人の権利によって築かれると考えています。主権は外国の利害より優先されます。",
      political: ["強い国家", "主権", "国民の結束"],
      social: ["労働者の権利", "国民意識", "秩序"],
      economic: ["工業化", "保護主義", "経済計画"]
    }
  },
  {
    id: 'rebelde-das-comunas',
    color: '#262626',
    centroid: [87.8, 85.6, 14.3, 12.8, 13.6, 79.8, 83.4, 66.7, 55.0, 85.1, 82.4, 40.3],
    pt: {
      name: "Rebelde das Comunas",
      description: "Você acredita que ninguém precisa de chefes para viver em comum. Comunidades livres decidem melhor que qualquer poder distante.",
      political: ["Autogestão", "Descentralização", "Pacifismo"],
      social: ["Liberdade", "Igualdade", "Diversidade"],
      economic: ["Propriedade coletiva", "Cooperação", "Apoio mútuo"]
    },
    en: {
      name: "Rebel of the Communes",
      description: "You believe no one needs bosses to live together. Free communities decide better than any distant power.",
      political: ["Self-management", "Decentralisation", "Pacifism"],
      social: ["Freedom", "Equality", "Diversity"],
      economic: ["Collective property", "Cooperation", "Mutual aid"]
    },
    es: {
      name: "Rebelde de las Comunas",
      description: "Crees que nadie necesita jefes para vivir en común. Las comunidades libres deciden mejor que cualquier poder lejano.",
      political: ["Autogestión", "Descentralización", "Pacifismo"],
      social: ["Libertad", "Igualdad", "Diversidad"],
      economic: ["Propiedad colectiva", "Cooperación", "Apoyo mutuo"]
    },
    de: {
      name: "Rebell der Kommunen",
      description: "Du glaubst, dass niemand Chefs braucht, um zusammenzuleben. Freie Gemeinschaften entscheiden besser als jede ferne Macht.",
      political: ["Selbstverwaltung", "Dezentralisierung", "Pazifismus"],
      social: ["Freiheit", "Gleichheit", "Vielfalt"],
      economic: ["Gemeineigentum", "Kooperation", "Gegenseitige Hilfe"]
    },
    fr: {
      name: "Rebelle des Communes",
      description: "Tu crois que personne n'a besoin de chefs pour vivre ensemble. Des communautés libres décident mieux que n'importe quel pouvoir lointain.",
      political: ["Autogestion", "Décentralisation", "Pacifisme"],
      social: ["Liberté", "Égalité", "Diversité"],
      economic: ["Propriété collective", "Coopération", "Entraide"]
    },
    it: {
      name: "Ribelle delle Comuni",
      description: "Credi che nessuno abbia bisogno di capi per vivere insieme. Le comunità libere decidono meglio di qualsiasi potere lontano.",
      political: ["Autogestione", "Decentramento", "Pacifismo"],
      social: ["Libertà", "Uguaglianza", "Diversità"],
      economic: ["Proprietà collettiva", "Cooperazione", "Mutuo aiuto"]
    },
    ru: {
      name: "Бунтарь коммун",
      description: "Вы верите, что людям не нужны начальники, чтобы жить вместе. Свободные общины решают лучше любой далёкой власти.",
      political: ["Самоуправление", "Децентрализация", "Пацифизм"],
      social: ["Свобода", "Равенство", "Разнообразие"],
      economic: ["Коллективная собственность", "Кооперация", "Взаимопомощь"]
    },
    zh: {
      name: "公社叛逆者",
      description: "你相信人们无需头领也能共同生活。自由的社区比任何遥远的权力更会做决定。",
      political: ["自治管理", "去中心化", "和平主义"],
      social: ["自由", "平等", "多元"],
      economic: ["集体所有", "合作", "互助"]
    },
    hi: {
      name: "कम्यून के विद्रोही",
      description: "आप मानते हैं कि साथ जीने के लिए किसी मालिक की ज़रूरत नहीं। स्वतंत्र समुदाय किसी भी दूर की सत्ता से बेहतर निर्णय लेते हैं।",
      political: ["स्वशासन", "विकेंद्रीकरण", "शांतिवाद"],
      social: ["स्वतंत्रता", "समानता", "विविधता"],
      economic: ["सामूहिक संपत्ति", "सहकारिता", "परस्पर सहायता"]
    },
    ja: {
      name: "コミューンの反逆者",
      description: "あなたは、共に生きるのに上役は要らないと考えています。自由な共同体は、遠くのどんな権力よりもよい決定を下します。",
      political: ["自主管理", "分権", "平和主義"],
      social: ["自由", "平等", "多様性"],
      economic: ["集団所有", "協力", "相互扶助"]
    }
  },
  {
    id: 'guerreiro-da-revolucao',
    color: '#8E0E11',
    centroid: [27.6, 63.3, 50.6, 22.4, 42.5, 70.1, 86.9, 80.1, 45.1, 90.4, 72.5, 67.3],
    pt: {
      name: "Guerreiro da Revolução",
      description: "Você acredita que a história muda quando quem trabalha se organiza. A igualdade exige transformar a economia, não apenas corrigi-la.",
      political: ["Poder popular", "Internacionalismo", "Organização"],
      social: ["Igualdade", "Laicidade", "Progresso"],
      economic: ["Propriedade coletiva", "Planejamento", "Fim da exploração"]
    },
    en: {
      name: "Warrior of the Revolution",
      description: "You believe history changes when working people organise. Equality requires transforming the economy, not just patching it.",
      political: ["People's power", "Internationalism", "Organisation"],
      social: ["Equality", "Secularism", "Progress"],
      economic: ["Collective property", "Planning", "End of exploitation"]
    },
    es: {
      name: "Guerrero de la Revolución",
      description: "Crees que la historia cambia cuando quienes trabajan se organizan. La igualdad exige transformar la economía, no solo corregirla.",
      political: ["Poder popular", "Internacionalismo", "Organización"],
      social: ["Igualdad", "Laicidad", "Progreso"],
      economic: ["Propiedad colectiva", "Planificación", "Fin de la explotación"]
    },
    de: {
      name: "Krieger der Revolution",
      description: "Du glaubst, dass sich Geschichte ändert, wenn sich die Arbeitenden organisieren. Gleichheit verlangt, die Wirtschaft umzugestalten, nicht nur zu korrigieren.",
      political: ["Volksmacht", "Internationalismus", "Organisation"],
      social: ["Gleichheit", "Laizität", "Fortschritt"],
      economic: ["Gemeineigentum", "Planung", "Ende der Ausbeutung"]
    },
    fr: {
      name: "Guerrier de la Révolution",
      description: "Tu crois que l'histoire change quand les travailleurs s'organisent. L'égalité exige de transformer l'économie, pas seulement de la corriger.",
      political: ["Pouvoir populaire", "Internationalisme", "Organisation"],
      social: ["Égalité", "Laïcité", "Progrès"],
      economic: ["Propriété collective", "Planification", "Fin de l'exploitation"]
    },
    it: {
      name: "Guerriero della Rivoluzione",
      description: "Credi che la storia cambi quando chi lavora si organizza. L'uguaglianza richiede di trasformare l'economia, non solo di correggerla.",
      political: ["Potere popolare", "Internazionalismo", "Organizzazione"],
      social: ["Uguaglianza", "Laicità", "Progresso"],
      economic: ["Proprietà collettiva", "Pianificazione", "Fine dello sfruttamento"]
    },
    ru: {
      name: "Воин революции",
      description: "Вы верите, что история меняется, когда трудящиеся объединяются. Равенство требует преобразовать экономику, а не просто подправить её.",
      political: ["Народная власть", "Интернационализм", "Организация"],
      social: ["Равенство", "Светскость", "Прогресс"],
      economic: ["Коллективная собственность", "Планирование", "Конец эксплуатации"]
    },
    zh: {
      name: "革命战士",
      description: "你相信当劳动者组织起来，历史就会改变。平等需要改造经济，而不只是修补。",
      political: ["人民权力", "国际主义", "组织"],
      social: ["平等", "政教分离", "进步"],
      economic: ["集体所有", "经济规划", "终结剥削"]
    },
    hi: {
      name: "क्रांति के सेनानी",
      description: "आप मानते हैं कि जब कामगार संगठित होते हैं तो इतिहास बदलता है। समानता के लिए अर्थव्यवस्था को बदलना होगा, सिर्फ़ सुधारना नहीं।",
      political: ["जन-शक्ति", "अंतरराष्ट्रीयतावाद", "संगठन"],
      social: ["समानता", "धर्मनिरपेक्षता", "प्रगति"],
      economic: ["सामूहिक संपत्ति", "आर्थिक योजना", "शोषण का अंत"]
    },
    ja: {
      name: "革命の戦士",
      description: "あなたは、働く人が組織されると歴史が動くと考えています。平等には、経済の手直しではなく変革が必要です。",
      political: ["人民権力", "国際主義", "組織化"],
      social: ["平等", "政教分離", "進歩"],
      economic: ["集団所有", "経済計画", "搾取の廃止"]
    }
  },
  {
    id: 'capitao-da-liberdade',
    color: '#7A4A05',
    centroid: [83.7, 67.7, 15.7, 41.4, 26.0, 67.9, 10.7, 8.3, 11.5, 60.6, 45.5, 74.5],
    pt: {
      name: "Capitão da Liberdade",
      description: "Você acredita que cada pessoa é dona da própria vida. Quanto menos o poder manda, mais as pessoas criam, trocam e prosperam.",
      political: ["Estado mínimo", "Descentralização", "Não agressão"],
      social: ["Liberdade individual", "Autonomia", "Escolha"],
      economic: ["Livre mercado", "Propriedade privada", "Livre comércio"]
    },
    en: {
      name: "Captain of Liberty",
      description: "You believe each person owns their own life. The less power commands, the more people create, trade and prosper.",
      political: ["Minimal state", "Decentralisation", "Non-aggression"],
      social: ["Individual liberty", "Autonomy", "Choice"],
      economic: ["Free market", "Private property", "Free trade"]
    },
    es: {
      name: "Capitán de la Libertad",
      description: "Crees que cada persona es dueña de su vida. Cuanto menos manda el poder, más crea, intercambia y prospera la gente.",
      political: ["Estado mínimo", "Descentralización", "No agresión"],
      social: ["Libertad individual", "Autonomía", "Elección"],
      economic: ["Libre mercado", "Propiedad privada", "Libre comercio"]
    },
    de: {
      name: "Kapitän der Freiheit",
      description: "Du glaubst, dass jeder Mensch über sein eigenes Leben bestimmt. Je weniger die Macht befiehlt, desto mehr wird geschaffen, getauscht und gewonnen.",
      political: ["Minimalstaat", "Dezentralisierung", "Nichtaggression"],
      social: ["Individuelle Freiheit", "Autonomie", "Wahlfreiheit"],
      economic: ["Freier Markt", "Privateigentum", "Freihandel"]
    },
    fr: {
      name: "Capitaine de la Liberté",
      description: "Tu crois que chacun est maître de sa vie. Moins le pouvoir commande, plus les gens créent, échangent et prospèrent.",
      political: ["État minimal", "Décentralisation", "Non-agression"],
      social: ["Liberté individuelle", "Autonomie", "Choix"],
      economic: ["Libre marché", "Propriété privée", "Libre-échange"]
    },
    it: {
      name: "Capitano della Libertà",
      description: "Credi che ogni persona sia padrona della propria vita. Meno comanda il potere, più le persone creano, scambiano e prosperano.",
      political: ["Stato minimo", "Decentramento", "Non aggressione"],
      social: ["Libertà individuale", "Autonomia", "Scelta"],
      economic: ["Libero mercato", "Proprietà privata", "Libero scambio"]
    },
    ru: {
      name: "Капитан свободы",
      description: "Вы верите, что каждый хозяин своей жизни. Чем меньше командует власть, тем больше люди создают, обменивают и преуспевают.",
      political: ["Минимальное государство", "Децентрализация", "Неагрессия"],
      social: ["Личная свобода", "Автономия", "Выбор"],
      economic: ["Свободный рынок", "Частная собственность", "Свободная торговля"]
    },
    zh: {
      name: "自由船长",
      description: "你相信每个人都是自己生活的主人。权力管得越少，人们就越能创造、交换和繁荣。",
      political: ["最小国家", "去中心化", "互不侵犯"],
      social: ["个人自由", "自主", "选择"],
      economic: ["自由市场", "私有财产", "自由贸易"]
    },
    hi: {
      name: "स्वतंत्रता के कप्तान",
      description: "आप मानते हैं कि हर व्यक्ति अपने जीवन का मालिक है। सत्ता जितना कम हुक्म देती है, लोग उतना ही रचते, लेन-देन करते और फलते हैं।",
      political: ["न्यूनतम राज्य", "विकेंद्रीकरण", "अनाक्रमण"],
      social: ["व्यक्तिगत स्वतंत्रता", "स्वायत्तता", "चयन"],
      economic: ["मुक्त बाज़ार", "निजी संपत्ति", "मुक्त व्यापार"]
    },
    ja: {
      name: "自由の船長",
      description: "あなたは、一人ひとりが自分の人生の持ち主だと考えています。権力の指図が少ないほど、人は創造し、取引し、豊かになります。",
      political: ["最小国家", "分権", "非侵害"],
      social: ["個人の自由", "自律", "選択"],
      economic: ["自由市場", "私有財産", "自由貿易"]
    }
  },
  {
    id: 'mandarim-reformador',
    color: '#0D4B48',
    centroid: [21.5, 18.5, 80.1, 66.4, 58.4, 45.3, 49.2, 61.9, 39.2, 70.0, 33.8, 69.7],
    pt: {
      name: "Mandarim Reformador",
      description: "Você acredita que governar é entregar resultado. Um Estado competente e disciplinado, aberto à técnica e ao comércio, transforma um país.",
      political: ["Meritocracia", "Ordem", "Estabilidade"],
      social: ["Disciplina", "Laicidade", "Dever coletivo"],
      economic: ["Desenvolvimento", "Abertura guiada", "Tecnologia"]
    },
    en: {
      name: "Reforming Mandarin",
      description: "You believe governing means delivering results. A capable, disciplined State, open to expertise and trade, transforms a country.",
      political: ["Meritocracy", "Order", "Stability"],
      social: ["Discipline", "Secularism", "Collective duty"],
      economic: ["Development", "Guided opening", "Technology"]
    },
    es: {
      name: "Mandarín Reformador",
      description: "Crees que gobernar es dar resultados. Un Estado competente y disciplinado, abierto a la técnica y al comercio, transforma un país.",
      political: ["Meritocracia", "Orden", "Estabilidad"],
      social: ["Disciplina", "Laicidad", "Deber colectivo"],
      economic: ["Desarrollo", "Apertura guiada", "Tecnología"]
    },
    de: {
      name: "Reformmandarin",
      description: "Du glaubst, dass Regieren heißt, Ergebnisse zu liefern. Ein fähiger, disziplinierter Staat, offen für Technik und Handel, verwandelt ein Land.",
      political: ["Leistungsprinzip", "Ordnung", "Stabilität"],
      social: ["Disziplin", "Laizität", "Gemeinschaftspflicht"],
      economic: ["Entwicklung", "Gelenkte Öffnung", "Technologie"]
    },
    fr: {
      name: "Mandarin Réformateur",
      description: "Tu crois que gouverner, c'est obtenir des résultats. Un État compétent et discipliné, ouvert à la technique et au commerce, transforme un pays.",
      political: ["Méritocratie", "Ordre", "Stabilité"],
      social: ["Discipline", "Laïcité", "Devoir collectif"],
      economic: ["Développement", "Ouverture guidée", "Technologie"]
    },
    it: {
      name: "Mandarino Riformatore",
      description: "Credi che governare significhi portare risultati. Uno Stato competente e disciplinato, aperto alla tecnica e al commercio, trasforma un paese.",
      political: ["Meritocrazia", "Ordine", "Stabilità"],
      social: ["Disciplina", "Laicità", "Dovere collettivo"],
      economic: ["Sviluppo", "Apertura guidata", "Tecnologia"]
    },
    ru: {
      name: "Мандарин-реформатор",
      description: "Вы верите, что править — значит давать результат. Умелое и дисциплинированное государство, открытое технике и торговле, преображает страну.",
      political: ["Меритократия", "Порядок", "Стабильность"],
      social: ["Дисциплина", "Светскость", "Долг перед обществом"],
      economic: ["Развитие", "Управляемое открытие", "Технологии"]
    },
    zh: {
      name: "革新官僚",
      description: "你相信治理就是拿出成果。一个能干而有纪律、向技术与贸易开放的国家，能够改变一国。",
      political: ["任人唯贤", "秩序", "稳定"],
      social: ["纪律", "政教分离", "集体责任"],
      economic: ["发展", "有序开放", "科技"]
    },
    hi: {
      name: "सुधारक अधिकारी",
      description: "आप मानते हैं कि शासन का अर्थ नतीजे देना है। तकनीक और व्यापार के लिए खुला, सक्षम और अनुशासित राज्य देश को बदल देता है।",
      political: ["योग्यतातंत्र", "व्यवस्था", "स्थिरता"],
      social: ["अनुशासन", "धर्मनिरपेक्षता", "सामूहिक कर्तव्य"],
      economic: ["विकास", "निर्देशित खुलापन", "प्रौद्योगिकी"]
    },
    ja: {
      name: "改革の官僚",
      description: "あなたは、統治とは成果を出すことだと考えています。有能で規律ある国家は、専門知識と貿易に開かれることで国を変えます。",
      political: ["能力主義", "秩序", "安定"],
      social: ["規律", "政教分離", "集団への義務"],
      economic: ["開発", "管理された開放", "技術"]
    }
  },
  {
    id: 'comissario-vermelho',
    color: '#5E0A10',
    centroid: [8.1, 15.6, 91.8, 64.4, 79.1, 29.0, 89.9, 92.5, 88.1, 92.6, 38.1, 58.9],
    pt: {
      name: "Comissário Vermelho",
      description: "Você acredita que a igualdade precisa de um poder capaz de impô-la. Partido, plano e disciplina conduzem a construção de uma nova sociedade.",
      political: ["Partido dirigente", "Centralização", "Defesa forte"],
      social: ["Disciplina", "Laicidade", "Coletivo"],
      economic: ["Economia planificada", "Estatização", "Indústria pesada"]
    },
    en: {
      name: "Red Commissar",
      description: "You believe equality needs a power able to enforce it. Party, plan and discipline lead the building of a new society.",
      political: ["Leading party", "Centralisation", "Strong defence"],
      social: ["Discipline", "Secularism", "The collective"],
      economic: ["Planned economy", "Nationalisation", "Heavy industry"]
    },
    es: {
      name: "Comisario Rojo",
      description: "Crees que la igualdad necesita un poder capaz de imponerla. Partido, plan y disciplina guían la construcción de una nueva sociedad.",
      political: ["Partido dirigente", "Centralización", "Defensa fuerte"],
      social: ["Disciplina", "Laicidad", "Colectivo"],
      economic: ["Economía planificada", "Estatización", "Industria pesada"]
    },
    de: {
      name: "Roter Kommissar",
      description: "Du glaubst, dass Gleichheit eine Macht braucht, die sie durchsetzen kann. Partei, Plan und Disziplin führen zum Aufbau einer neuen Gesellschaft.",
      political: ["Führende Partei", "Zentralisierung", "Starke Verteidigung"],
      social: ["Disziplin", "Laizität", "Kollektiv"],
      economic: ["Planwirtschaft", "Verstaatlichung", "Schwerindustrie"]
    },
    fr: {
      name: "Commissaire Rouge",
      description: "Tu crois que l'égalité a besoin d'un pouvoir capable de l'imposer. Parti, plan et discipline conduisent à bâtir une société nouvelle.",
      political: ["Parti dirigeant", "Centralisation", "Défense forte"],
      social: ["Discipline", "Laïcité", "Collectif"],
      economic: ["Économie planifiée", "Nationalisation", "Industrie lourde"]
    },
    it: {
      name: "Commissario Rosso",
      description: "Credi che l'uguaglianza abbia bisogno di un potere capace di imporla. Partito, piano e disciplina guidano la costruzione di una nuova società.",
      political: ["Partito guida", "Centralizzazione", "Difesa forte"],
      social: ["Disciplina", "Laicità", "Collettivo"],
      economic: ["Economia pianificata", "Statalizzazione", "Industria pesante"]
    },
    ru: {
      name: "Красный комиссар",
      description: "Вы верите, что равенству нужна власть, способная его утвердить. Партия, план и дисциплина ведут к построению нового общества.",
      political: ["Руководящая партия", "Централизация", "Сильная оборона"],
      social: ["Дисциплина", "Светскость", "Коллектив"],
      economic: ["Плановая экономика", "Огосударствление", "Тяжёлая промышленность"]
    },
    zh: {
      name: "红色政委",
      description: "你相信平等需要有能力推行它的权力。党、计划与纪律引领新社会的建设。",
      political: ["党的领导", "中央集权", "强大国防"],
      social: ["纪律", "政教分离", "集体"],
      economic: ["计划经济", "国有化", "重工业"]
    },
    hi: {
      name: "लाल कमिसार",
      description: "आप मानते हैं कि समानता को लागू करने में सक्षम सत्ता चाहिए। पार्टी, योजना और अनुशासन नए समाज का निर्माण करते हैं।",
      political: ["अग्रणी पार्टी", "केंद्रीकरण", "मज़बूत रक्षा"],
      social: ["अनुशासन", "धर्मनिरपेक्षता", "सामूहिकता"],
      economic: ["नियोजित अर्थव्यवस्था", "राष्ट्रीयकरण", "भारी उद्योग"]
    },
    ja: {
      name: "赤い委員",
      description: "あなたは、平等にはそれを実現できる権力が必要だと考えています。党、計画、規律が新しい社会の建設を導きます。",
      political: ["指導政党", "中央集権", "強い国防"],
      social: ["規律", "政教分離", "集団"],
      economic: ["計画経済", "国有化", "重工業"]
    }
  },
  {
    id: 'protetor-da-terra',
    color: '#4A4710',
    centroid: [86.7, 77.8, 21.2, 53.4, 18.0, 80.7, 56.3, 39.0, 64.2, 47.5, 30.8, 24.5],
    pt: {
      name: "Protetor da Terra",
      description: "Você acredita que a boa vida é simples, próxima e enraizada. Desconfia de tudo que cresce demais: o Estado, a indústria e a máquina.",
      political: ["Poder local", "Paz", "Autonomia"],
      social: ["Comunidade", "Raízes", "Natureza"],
      economic: ["Pequena propriedade", "Produção local", "Suficiência"]
    },
    en: {
      name: "Protector of the Land",
      description: "You believe the good life is simple, close to home and rooted. You distrust anything that grows too big: the State, industry and the machine.",
      political: ["Local power", "Peace", "Autonomy"],
      social: ["Community", "Roots", "Nature"],
      economic: ["Smallholding", "Local production", "Sufficiency"]
    },
    es: {
      name: "Protector de la Tierra",
      description: "Crees que la buena vida es sencilla, cercana y arraigada. Desconfías de todo lo que crece demasiado: el Estado, la industria y la máquina.",
      political: ["Poder local", "Paz", "Autonomía"],
      social: ["Comunidad", "Raíces", "Naturaleza"],
      economic: ["Pequeña propiedad", "Producción local", "Suficiencia"]
    },
    de: {
      name: "Beschützer der Erde",
      description: "Du glaubst, dass das gute Leben einfach, nah und verwurzelt ist. Du misstraust allem, was zu groß wird: Staat, Industrie und Maschine.",
      political: ["Lokale Macht", "Frieden", "Autonomie"],
      social: ["Gemeinschaft", "Wurzeln", "Natur"],
      economic: ["Kleineigentum", "Regionale Produktion", "Genügsamkeit"]
    },
    fr: {
      name: "Protecteur de la Terre",
      description: "Tu crois que la bonne vie est simple, proche et enracinée. Tu te méfies de tout ce qui grandit trop : l'État, l'industrie et la machine.",
      political: ["Pouvoir local", "Paix", "Autonomie"],
      social: ["Communauté", "Racines", "Nature"],
      economic: ["Petite propriété", "Production locale", "Sobriété"]
    },
    it: {
      name: "Protettore della Terra",
      description: "Credi che la vita buona sia semplice, vicina e radicata. Diffidi di tutto ciò che cresce troppo: lo Stato, l'industria e la macchina.",
      political: ["Potere locale", "Pace", "Autonomia"],
      social: ["Comunità", "Radici", "Natura"],
      economic: ["Piccola proprietà", "Produzione locale", "Sobrietà"]
    },
    ru: {
      name: "Хранитель земли",
      description: "Вы верите, что хорошая жизнь проста, близка и укоренена. Вы не доверяете всему, что разрастается: государству, промышленности и машине.",
      political: ["Местная власть", "Мир", "Автономия"],
      social: ["Община", "Корни", "Природа"],
      economic: ["Малая собственность", "Местное производство", "Достаточность"]
    },
    zh: {
      name: "大地守护者",
      description: "你相信美好生活是简朴、亲近而扎根的。你警惕一切过度膨胀之物：国家、工业与机器。",
      political: ["地方自主", "和平", "自治"],
      social: ["社区", "根脉", "自然"],
      economic: ["小产权", "本地生产", "知足"]
    },
    hi: {
      name: "धरती के रक्षक",
      description: "आप मानते हैं कि अच्छा जीवन सादा, पास का और जड़ों से जुड़ा होता है। आप हर बहुत बड़ी होती चीज़ पर शक करते हैं: राज्य, उद्योग और मशीन।",
      political: ["स्थानीय सत्ता", "शांति", "स्वायत्तता"],
      social: ["समुदाय", "जड़ें", "प्रकृति"],
      economic: ["छोटी संपत्ति", "स्थानीय उत्पादन", "संतोष"]
    },
    ja: {
      name: "大地の守り人",
      description: "あなたは、よい暮らしとは簡素で、身近で、根のあるものだと考えています。国家、産業、機械など、大きくなりすぎるものは何であれ信用しません。",
      political: ["地域の力", "平和", "自律"],
      social: ["共同体", "ルーツ", "自然"],
      economic: ["小規模所有", "地域生産", "足るを知る"]
    }
  },
  {
    id: 'monarca-das-maquinas',
    color: '#1C1A14',
    centroid: [76.9, 16.4, 47.2, 68.4, 66.2, 54.7, 16.1, 22.3, 23.5, 64.2, 42.0, 84.9],
    pt: {
      name: "Monarca das Máquinas",
      description: "Você acredita que o voto não é a melhor forma de governar. Prefere comando eficiente, competição entre jurisdições e tecnologia sem freios.",
      political: ["Comando executivo", "Cidades autônomas", "Eficiência"],
      social: ["Hierarquia", "Competência", "Ruptura"],
      economic: ["Capitalismo", "Desregulação", "Aceleração tecnológica"]
    },
    en: {
      name: "Monarch of the Machines",
      description: "You believe voting is not the best way to govern. You prefer efficient command, competition between jurisdictions and unrestrained technology.",
      political: ["Executive command", "Autonomous cities", "Efficiency"],
      social: ["Hierarchy", "Competence", "Disruption"],
      economic: ["Capitalism", "Deregulation", "Technological acceleration"]
    },
    es: {
      name: "Monarca de las Máquinas",
      description: "Crees que el voto no es la mejor forma de gobernar. Prefieres mando eficiente, competencia entre jurisdicciones y tecnología sin frenos.",
      political: ["Mando ejecutivo", "Ciudades autónomas", "Eficiencia"],
      social: ["Jerarquía", "Competencia", "Ruptura"],
      economic: ["Capitalismo", "Desregulación", "Aceleración tecnológica"]
    },
    de: {
      name: "Monarch der Maschinen",
      description: "Du glaubst, dass Wählen nicht die beste Art zu regieren ist. Du bevorzugst effiziente Führung, Wettbewerb der Rechtsräume und ungebremste Technik.",
      political: ["Exekutivführung", "Autonome Städte", "Effizienz"],
      social: ["Hierarchie", "Kompetenz", "Umbruch"],
      economic: ["Kapitalismus", "Deregulierung", "Technikbeschleunigung"]
    },
    fr: {
      name: "Monarque des Machines",
      description: "Tu crois que le vote n'est pas la meilleure façon de gouverner. Tu préfères un commandement efficace, la concurrence entre juridictions et une technologie sans frein.",
      political: ["Commandement exécutif", "Villes autonomes", "Efficacité"],
      social: ["Hiérarchie", "Compétence", "Rupture"],
      economic: ["Capitalisme", "Dérégulation", "Accélération technologique"]
    },
    it: {
      name: "Monarca delle Macchine",
      description: "Credi che il voto non sia il modo migliore di governare. Preferisci un comando efficiente, la concorrenza fra giurisdizioni e una tecnologia senza freni.",
      political: ["Comando esecutivo", "Città autonome", "Efficienza"],
      social: ["Gerarchia", "Competenza", "Rottura"],
      economic: ["Capitalismo", "Deregolamentazione", "Accelerazione tecnologica"]
    },
    ru: {
      name: "Монарх машин",
      description: "Вы верите, что голосование — не лучший способ управлять. Вы предпочитаете эффективное командование, конкуренцию юрисдикций и технологии без тормозов.",
      political: ["Исполнительная власть", "Автономные города", "Эффективность"],
      social: ["Иерархия", "Компетентность", "Перелом"],
      economic: ["Капитализм", "Дерегулирование", "Технологическое ускорение"]
    },
    zh: {
      name: "机器君主",
      description: "你相信投票并非最好的治理方式。你偏好高效的指挥、辖区之间的竞争和不设限的技术。",
      political: ["行政主导", "自治城市", "效率"],
      social: ["等级", "能力", "颠覆"],
      economic: ["资本主义", "放松管制", "技术加速"]
    },
    hi: {
      name: "मशीनों के सम्राट",
      description: "आप मानते हैं कि मतदान शासन का सबसे अच्छा तरीका नहीं है। आप कुशल कमान, क्षेत्राधिकारों की होड़ और बेलगाम तकनीक पसंद करते हैं।",
      political: ["कार्यकारी कमान", "स्वायत्त नगर", "दक्षता"],
      social: ["पदानुक्रम", "क्षमता", "आमूल बदलाव"],
      economic: ["पूँजीवाद", "विनियमन-मुक्ति", "तकनीकी त्वरण"]
    },
    ja: {
      name: "機械の君主",
      description: "あなたは、投票は最良の統治方法ではないと考えています。効率的な指揮、統治領域どうしの競争、制限のない技術を好みます。",
      political: ["強い執行権", "自治都市", "効率"],
      social: ["階層", "能力", "破壊的革新"],
      economic: ["資本主義", "規制撤廃", "技術の加速"]
    }
  },
  {
    id: 'conciliador',
    color: '#3F4348',
    centroid: [44.5, 75.0, 47.5, 45.0, 37.1, 54.1, 56.2, 50.0, 43.7, 55.0, 52.5, 56.0],
    pt: {
      name: "Conciliador",
      description: "Você acredita que quase todo lado tem uma parte da razão. Prefere o acordo ao confronto e julga cada ideia pelo que ela entrega, não pela bandeira.",
      political: ["Democracia", "Diálogo", "Instituições"],
      social: ["Moderação", "Tolerância", "Convivência"],
      economic: ["Economia mista", "Responsabilidade fiscal", "Pragmatismo"]
    },
    en: {
      name: "Conciliator",
      description: "You believe almost every side is partly right. You prefer agreement to confrontation and judge each idea by what it delivers, not by its banner.",
      political: ["Democracy", "Dialogue", "Institutions"],
      social: ["Moderation", "Tolerance", "Coexistence"],
      economic: ["Mixed economy", "Fiscal responsibility", "Pragmatism"]
    },
    es: {
      name: "Conciliador",
      description: "Crees que casi todos los bandos tienen parte de razón. Prefieres el acuerdo al enfrentamiento y juzgas cada idea por lo que logra, no por su bandera.",
      political: ["Democracia", "Diálogo", "Instituciones"],
      social: ["Moderación", "Tolerancia", "Convivencia"],
      economic: ["Economía mixta", "Responsabilidad fiscal", "Pragmatismo"]
    },
    de: {
      name: "Vermittler",
      description: "Du glaubst, dass fast jede Seite teilweise recht hat. Du ziehst Einigung der Konfrontation vor und beurteilst Ideen nach ihrem Ergebnis, nicht nach ihrer Fahne.",
      political: ["Demokratie", "Dialog", "Institutionen"],
      social: ["Mäßigung", "Toleranz", "Zusammenleben"],
      economic: ["Gemischte Wirtschaft", "Solide Finanzen", "Pragmatismus"]
    },
    fr: {
      name: "Conciliateur",
      description: "Tu crois que presque chaque camp a en partie raison. Tu préfères l'accord à l'affrontement et juges chaque idée à ses résultats, pas à son drapeau.",
      political: ["Démocratie", "Dialogue", "Institutions"],
      social: ["Modération", "Tolérance", "Coexistence"],
      economic: ["Économie mixte", "Rigueur budgétaire", "Pragmatisme"]
    },
    it: {
      name: "Conciliatore",
      description: "Credi che quasi ogni parte abbia un pezzo di ragione. Preferisci l'accordo allo scontro e giudichi ogni idea da ciò che ottiene, non dalla bandiera.",
      political: ["Democrazia", "Dialogo", "Istituzioni"],
      social: ["Moderazione", "Tolleranza", "Convivenza"],
      economic: ["Economia mista", "Rigore di bilancio", "Pragmatismo"]
    },
    ru: {
      name: "Примиритель",
      description: "Вы верите, что почти у каждой стороны есть своя правда. Вы предпочитаете согласие конфронтации и судите идеи по результату, а не по знамени.",
      political: ["Демократия", "Диалог", "Институты"],
      social: ["Умеренность", "Терпимость", "Сосуществование"],
      economic: ["Смешанная экономика", "Бюджетная ответственность", "Прагматизм"]
    },
    zh: {
      name: "调和者",
      description: "你相信几乎每一方都有几分道理。你宁要共识不要对抗，评判主张看成效而非旗号。",
      political: ["民主", "对话", "制度"],
      social: ["温和", "宽容", "共处"],
      economic: ["混合经济", "财政责任", "务实"]
    },
    hi: {
      name: "मध्यस्थ",
      description: "आप मानते हैं कि लगभग हर पक्ष में कुछ सच है। आप टकराव से ज़्यादा सहमति चाहते हैं और हर विचार को उसके झंडे से नहीं, नतीजे से परखते हैं।",
      political: ["लोकतंत्र", "संवाद", "संस्थाएँ"],
      social: ["संयम", "सहिष्णुता", "सह-अस्तित्व"],
      economic: ["मिश्रित अर्थव्यवस्था", "वित्तीय ज़िम्मेदारी", "व्यावहारिकता"]
    },
    ja: {
      name: "調整者",
      description: "あなたは、ほとんどの陣営に一理あると考えています。対立より合意を好み、どの考えも旗印ではなく成果で判断します。",
      political: ["民主主義", "対話", "制度"],
      social: ["穏健", "寛容", "共存"],
      economic: ["混合経済", "財政規律", "実利主義"]
    }
  },
  {
    id: 'tribuno-da-igualdade',
    color: '#8E1A55',
    centroid: [40.0, 78.0, 42.0, 25.0, 38.0, 50.0, 75.0, 63.0, 40.0, 82.0, 77.0, 72.0],
    pt: {
      name: "Tribuno da Igualdade",
      description: "Você acredita que a democracia só se completa quando todos têm condições de participar. Reformas podem mudar vidas sem precisar romper as regras.",
      political: ["Democracia", "Reformas", "Liberdades civis"],
      social: ["Igualdade", "Laicidade", "Diversidade"],
      economic: ["Serviços públicos", "Redistribuição", "Inovação"]
    },
    en: {
      name: "Tribune of Equality",
      description: "You believe democracy is only complete when everyone has the means to take part. Reforms can change lives without breaking the rules.",
      political: ["Democracy", "Reform", "Civil liberties"],
      social: ["Equality", "Secularism", "Diversity"],
      economic: ["Public services", "Redistribution", "Innovation"]
    },
    es: {
      name: "Tribuno de la Igualdad",
      description: "Crees que la democracia solo está completa cuando todos tienen medios para participar. Las reformas pueden cambiar vidas sin romper las reglas.",
      political: ["Democracia", "Reformas", "Libertades civiles"],
      social: ["Igualdad", "Laicidad", "Diversidad"],
      economic: ["Servicios públicos", "Redistribución", "Innovación"]
    },
    de: {
      name: "Tribun der Gleichheit",
      description: "Du glaubst, dass Demokratie erst vollständig ist, wenn alle die Mittel zur Teilhabe haben. Reformen können Leben verändern, ohne die Regeln zu brechen.",
      political: ["Demokratie", "Reformen", "Bürgerrechte"],
      social: ["Gleichheit", "Laizität", "Vielfalt"],
      economic: ["Öffentliche Dienste", "Umverteilung", "Innovation"]
    },
    fr: {
      name: "Tribun de l’Égalité",
      description: "Tu crois que la démocratie n’est complète que lorsque chacun a les moyens d’y participer. Les réformes peuvent changer des vies sans briser les règles.",
      political: ["Démocratie", "Réformes", "Libertés civiles"],
      social: ["Égalité", "Laïcité", "Diversité"],
      economic: ["Services publics", "Redistribution", "Innovation"]
    },
    it: {
      name: "Tribuno dell’Uguaglianza",
      description: "Credi che la democrazia sia completa solo quando tutti hanno i mezzi per partecipare. Le riforme possono cambiare la vita senza rompere le regole.",
      political: ["Democrazia", "Riforme", "Libertà civili"],
      social: ["Uguaglianza", "Laicità", "Diversità"],
      economic: ["Servizi pubblici", "Redistribuzione", "Innovazione"]
    },
    ru: {
      name: "Трибун равенства",
      description: "Вы верите, что демократия полна лишь тогда, когда у каждого есть возможность участвовать. Реформы способны менять жизнь, не ломая правил.",
      political: ["Демократия", "Реформы", "Гражданские свободы"],
      social: ["Равенство", "Светскость", "Разнообразие"],
      economic: ["Общественные услуги", "Перераспределение", "Инновации"]
    },
    zh: {
      name: "平等护民官",
      description: "你相信只有当人人都有条件参与时，民主才算完整。改革无需打破规则，也能改变人生。",
      political: ["民主", "改革", "公民自由"],
      social: ["平等", "政教分离", "多元"],
      economic: ["公共服务", "再分配", "创新"]
    },
    hi: {
      name: "समानता के प्रवक्ता",
      description: "आप मानते हैं कि लोकतंत्र तभी पूरा होता है जब हर किसी के पास भागीदारी के साधन हों। सुधार नियम तोड़े बिना भी जीवन बदल सकते हैं।",
      political: ["लोकतंत्र", "सुधार", "नागरिक स्वतंत्रता"],
      social: ["समानता", "धर्मनिरपेक्षता", "विविधता"],
      economic: ["सार्वजनिक सेवाएँ", "पुनर्वितरण", "नवाचार"]
    },
    ja: {
      name: "平等の護民官",
      description: "あなたは、全員が参加する手段を持って初めて民主主義は完成すると考えています。ルールを壊さなくても、改革は人々の暮らしを変えられます。",
      political: ["民主主義", "改革", "市民的自由"],
      social: ["平等", "政教分離", "多様性"],
      economic: ["公共サービス", "再分配", "イノベーション"]
    }
  },
  {
    id: 'sentinela-da-fe',
    color: '#4E2E16',
    centroid: [61.7, 28.0, 66.1, 75.9, 68.1, 39.5, 58.7, 64.8, 79.9, 12.4, 13.3, 21.7],
    pt: {
      name: "Sentinela da Fé",
      description: "Você acredita que um povo sem fé e sem raízes se perde. O que é sagrado vem antes do lucro e da novidade.",
      political: ["Autoridade", "Soberania", "Identidade"],
      social: ["Religião", "Família", "Tradição"],
      economic: ["Proteção local", "Vida no campo", "Limites ao mercado"]
    },
    en: {
      name: "Sentinel of Faith",
      description: "You believe a people without faith and roots loses its way. What is sacred comes before profit and novelty.",
      political: ["Authority", "Sovereignty", "Identity"],
      social: ["Religion", "Family", "Tradition"],
      economic: ["Local protection", "Rural life", "Limits on markets"]
    },
    es: {
      name: "Centinela de la Fe",
      description: "Crees que un pueblo sin fe ni raíces se pierde. Lo sagrado está antes que el lucro y la novedad.",
      political: ["Autoridad", "Soberanía", "Identidad"],
      social: ["Religión", "Familia", "Tradición"],
      economic: ["Protección local", "Vida rural", "Límites al mercado"]
    },
    de: {
      name: "Wächter des Glaubens",
      description: "Du glaubst, dass ein Volk ohne Glauben und Wurzeln sich verliert. Das Heilige steht über Profit und Neuem.",
      political: ["Autorität", "Souveränität", "Identität"],
      social: ["Religion", "Familie", "Tradition"],
      economic: ["Schutz des Lokalen", "Landleben", "Grenzen für den Markt"]
    },
    fr: {
      name: "Sentinelle de la Foi",
      description: "Tu crois qu’un peuple sans foi ni racines se perd. Le sacré passe avant le profit et la nouveauté.",
      political: ["Autorité", "Souveraineté", "Identité"],
      social: ["Religion", "Famille", "Tradition"],
      economic: ["Protection locale", "Vie rurale", "Limites au marché"]
    },
    it: {
      name: "Sentinella della Fede",
      description: "Credi che un popolo senza fede e senza radici si perda. Ciò che è sacro viene prima del profitto e della novità.",
      political: ["Autorità", "Sovranità", "Identità"],
      social: ["Religione", "Famiglia", "Tradizione"],
      economic: ["Tutela del locale", "Vita rurale", "Limiti al mercato"]
    },
    ru: {
      name: "Страж веры",
      description: "Вы верите, что народ без веры и корней теряет путь. Священное важнее прибыли и новизны.",
      political: ["Авторитет", "Суверенитет", "Идентичность"],
      social: ["Религия", "Семья", "Традиция"],
      economic: ["Защита местного", "Сельская жизнь", "Пределы рынка"]
    },
    zh: {
      name: "信仰守望者",
      description: "你相信没有信仰和根基的民族会迷失方向。神圣之物高于利润和新潮。",
      political: ["权威", "主权", "认同"],
      social: ["宗教", "家庭", "传统"],
      economic: ["保护本土", "乡村生活", "限制市场"]
    },
    hi: {
      name: "आस्था के प्रहरी",
      description: "आप मानते हैं कि आस्था और जड़ों के बिना लोग भटक जाते हैं। पवित्र का स्थान मुनाफ़े और नएपन से पहले है।",
      political: ["अधिकार", "संप्रभुता", "पहचान"],
      social: ["धर्म", "परिवार", "परंपरा"],
      economic: ["स्थानीय संरक्षण", "ग्रामीण जीवन", "बाज़ार पर सीमाएँ"]
    },
    ja: {
      name: "信仰の番人",
      description: "あなたは、信仰とルーツを失った民は道を見失うと考えています。聖なるものは、利益や目新しさより大切です。",
      political: ["権威", "主権", "アイデンティティ"],
      social: ["宗教", "家族", "伝統"],
      economic: ["地域の保護", "農村の暮らし", "市場への制限"]
    }
  },
  {
    id: 'marechal-do-povo',
    color: '#8F3308',
    centroid: [16.0, 33.2, 76.9, 39.8, 41.5, 58.6, 84.8, 87.5, 77.6, 80.6, 61.8, 49.4],
    pt: {
      name: "Marechal do Povo",
      description: "Você acredita que um povo só se liberta com um comando firme e um projeto comum. A unidade vem primeiro, e o resto depois.",
      political: ["Liderança forte", "Soberania", "Mobilização"],
      social: ["Coletivo", "Disciplina", "Laicidade"],
      economic: ["Estatização", "Planejamento", "Autossuficiência"]
    },
    en: {
      name: "Marshal of the People",
      description: "You believe a people only frees itself with firm command and a shared project. Unity comes first, everything else after.",
      political: ["Strong leadership", "Sovereignty", "Mobilization"],
      social: ["Collective", "Discipline", "Secularism"],
      economic: ["Nationalization", "Planning", "Self-sufficiency"]
    },
    es: {
      name: "Mariscal del Pueblo",
      description: "Crees que un pueblo solo se libera con un mando firme y un proyecto común. La unidad va primero, y lo demás después.",
      political: ["Liderazgo fuerte", "Soberanía", "Movilización"],
      social: ["Colectivo", "Disciplina", "Laicidad"],
      economic: ["Estatización", "Planificación", "Autosuficiencia"]
    },
    de: {
      name: "Marschall des Volkes",
      description: "Du glaubst, dass ein Volk sich nur mit fester Führung und einem gemeinsamen Projekt befreit. Zuerst kommt die Einheit, dann alles andere.",
      political: ["Starke Führung", "Souveränität", "Mobilisierung"],
      social: ["Kollektiv", "Disziplin", "Laizität"],
      economic: ["Verstaatlichung", "Planung", "Selbstversorgung"]
    },
    fr: {
      name: "Maréchal du Peuple",
      description: "Tu crois qu’un peuple ne se libère qu’avec un commandement ferme et un projet commun. L’unité d’abord, le reste ensuite.",
      political: ["Direction forte", "Souveraineté", "Mobilisation"],
      social: ["Collectif", "Discipline", "Laïcité"],
      economic: ["Nationalisation", "Planification", "Autosuffisance"]
    },
    it: {
      name: "Maresciallo del Popolo",
      description: "Credi che un popolo si liberi solo con un comando saldo e un progetto comune. Prima viene l’unità, poi tutto il resto.",
      political: ["Guida forte", "Sovranità", "Mobilitazione"],
      social: ["Collettivo", "Disciplina", "Laicità"],
      economic: ["Statalizzazione", "Pianificazione", "Autosufficienza"]
    },
    ru: {
      name: "Маршал народа",
      description: "Вы верите, что народ освобождается лишь под твёрдым руководством и с общим проектом. Сначала единство, потом всё остальное.",
      political: ["Сильное руководство", "Суверенитет", "Мобилизация"],
      social: ["Коллектив", "Дисциплина", "Светскость"],
      economic: ["Национализация", "Планирование", "Самообеспечение"]
    },
    zh: {
      name: "人民元帅",
      description: "你相信一个民族只有依靠坚定的领导和共同的目标才能获得解放。团结第一，其余次之。",
      political: ["强力领导", "主权", "动员"],
      social: ["集体", "纪律", "政教分离"],
      economic: ["国有化", "计划经济", "自给自足"]
    },
    hi: {
      name: "जनता के सेनानायक",
      description: "आप मानते हैं कि मज़बूत नेतृत्व और साझा लक्ष्य से ही कोई जनता मुक्त होती है। पहले एकता, बाकी सब बाद में।",
      political: ["मज़बूत नेतृत्व", "संप्रभुता", "लामबंदी"],
      social: ["सामूहिकता", "अनुशासन", "धर्मनिरपेक्षता"],
      economic: ["राष्ट्रीयकरण", "योजना", "आत्मनिर्भरता"]
    },
    ja: {
      name: "人民の元帥",
      description: "あなたは、民は確かな指揮と共通の目標があって初めて自らを解放できると考えています。まず結束、ほかはすべてその後です。",
      political: ["強い指導力", "主権", "動員"],
      social: ["集団", "規律", "政教分離"],
      economic: ["国有化", "経済計画", "自給自足"]
    }
  }
];

/** A descrição de um perfil do catálogo (wiki), em terceira pessoa: "Fulano tende a acreditar que...". */
const THIRD: Record<Lang, [you: string, third: string]> = {
  pt: ["Você acredita que ", "{name} tende a acreditar que "],
  en: ["You believe ", "{name} tends to believe "],
  es: ["Crees que ", "{name} tiende a creer que "],
  de: ["Du glaubst, dass ", "{name} neigt zu der Überzeugung, dass "],
  fr: ["Tu crois qu", "{name} tend à croire qu"],
  it: ["Credi che ", "{name} tende a credere che "],
  ru: ["Вы верите, что ", "{name}, как правило, считает, что "],
  zh: ["你相信", "{name}倾向于认为"],
  hi: ["आप मानते हैं कि ", "{name} का मानना है कि "],
  ja: ["あなた", "{name}"]
};
// Só estes três falavam direto com a pessoa também na segunda frase. Em português os verbos já servem.
const THIRD_REST: Partial<Record<Lang, Record<string, string>>> = {
  en: { "protetor-da-terra": "Anything that grows too big is met with distrust: the State, industry and the machine.", "monarca-das-maquinas": "The preference is for efficient command, competition between jurisdictions and unrestrained technology.", "conciliador": "Agreement comes before confrontation, and each idea is judged by what it delivers, not by its banner." },
  es: { "protetor-da-terra": "Desconfía de todo lo que crece demasiado: el Estado, la industria y la máquina.", "monarca-das-maquinas": "Prefiere mando eficiente, competencia entre jurisdicciones y tecnología sin frenos.", "conciliador": "Prefiere el acuerdo al enfrentamiento y juzga cada idea por lo que logra, no por su bandera." },
  de: { "protetor-da-terra": "Misstrauen gilt allem, was zu groß wird: Staat, Industrie und Maschine.", "monarca-das-maquinas": "Vorzug haben effiziente Führung, Wettbewerb der Rechtsräume und ungebremste Technik.", "conciliador": "Einigung geht vor Konfrontation, und Ideen zählen nach ihrem Ergebnis, nicht nach ihrer Fahne." },
  fr: { "protetor-da-terra": "La méfiance vise tout ce qui grandit trop : l’État, l’industrie et la machine.", "monarca-das-maquinas": "La préférence va à un commandement efficace, à la concurrence entre juridictions et à une technologie sans frein.", "conciliador": "L’accord passe avant l’affrontement, et chaque idée se juge à ses résultats, pas à son drapeau." },
  it: { "protetor-da-terra": "Diffida di tutto ciò che cresce troppo: lo Stato, l’industria e la macchina.", "monarca-das-maquinas": "Preferisce un comando efficiente, la concorrenza fra giurisdizioni e una tecnologia senza freni.", "conciliador": "Preferisce l’accordo allo scontro e giudica ogni idea da ciò che ottiene, non dalla bandiera." },
  ru: { "protetor-da-terra": "Недоверие вызывает всё, что разрастается: государство, промышленность и машина.", "monarca-das-maquinas": "Предпочтение отдаётся эффективному командованию, конкуренции юрисдикций и технологиям без тормозов.", "conciliador": "Согласие здесь важнее конфронтации, а идеи оцениваются по результату, а не по знамени." },
  zh: { "protetor-da-terra": "对一切过度膨胀之物保持警惕：国家、工业与机器。", "monarca-das-maquinas": "偏好高效的指挥、辖区之间的竞争和不设限的技术。", "conciliador": "宁要共识不要对抗，评判主张看成效而非旗号。" },
  hi: { "protetor-da-terra": "हर बहुत बड़ी होती चीज़ पर शक रहता है: राज्य, उद्योग और मशीन।", "monarca-das-maquinas": "पसंद है कुशल कमान, क्षेत्राधिकारों की होड़ और बेलगाम तकनीक।", "conciliador": "टकराव से ज़्यादा सहमति प्रिय है और हर विचार को उसके झंडे से नहीं, नतीजे से परखा जाता है।" }
};

export function describeInThird(archetype: Archetype, lang: Lang, name: string): string {
  const [you, third] = THIRD[lang];
  let text = archetype[lang].description;
  const rest = THIRD_REST[lang]?.[archetype.id];
  if (rest) {
    const end = text.search(/[.。।]/) + 1;
    text = text.slice(0, end) + (lang === 'zh' || lang === 'ja' ? '' : ' ') + rest;
  }
  return text.replace(you, () => third.replace('{name}', () => name));
}
