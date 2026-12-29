// Textos da wiki. As seções vêm da página de resultados, que fala com "você"; aqui elas passam a falar do perfil
// (terceira pessoa), sobrescrevendo só as chaves que mudam. O resto do dicionário continua o dos resultados.
// A distinção compara o perfil com o próprio catálogo dele, então as frases citam o catálogo certo.

import type { Strings } from '../i18n';

export type WikiLang = 'pt' | 'en' | 'es' | 'de' | 'it' | 'fr' | 'ru' | 'zh' | 'hi' | 'ja';
export type WikiKind = 'personality' | 'ideology' | 'country' | 'party';

const pct = (value: number): number => Math.round(value);
const low = (text: string): string => text.toLowerCase();

/** Como cada idioma se refere a um catálogo nas frases da distinção. */
interface Noun {
  /** "personalidades", no plural, para "Só 3 de 741 personalidades". */
  plural: string;
  /** "das personalidades", para "84% das personalidades". */
  of: string;
  /** "Nenhuma personalidade". */
  none: string;
  /** Rótulo da mediana na régua. */
  median: string;
  /** Concordância de "Seuls/Seules" (francês). */
  only?: string;
}

const NOUNS: Record<WikiLang, Record<WikiKind, Noun>> = {
  pt: {
    personality: { plural: 'personalidades', of: 'das personalidades', none: 'Nenhuma personalidade', median: 'Mediana das personalidades' },
    ideology: { plural: 'ideologias', of: 'das ideologias', none: 'Nenhuma ideologia', median: 'Mediana das ideologias' },
    country: { plural: 'países', of: 'dos países', none: 'Nenhum país', median: 'Mediana dos países' },
    party: { plural: 'partidos', of: 'dos partidos', none: 'Nenhum partido', median: 'Mediana dos partidos' }
  },
  en: {
    personality: { plural: 'figures', of: 'of the figures', none: 'No figure', median: 'Figure median' },
    ideology: { plural: 'ideologies', of: 'of the ideologies', none: 'No ideology', median: 'Ideology median' },
    country: { plural: 'countries', of: 'of the countries', none: 'No country', median: 'Country median' },
    party: { plural: 'parties', of: 'of the parties', none: 'No party', median: 'Party median' }
  },
  es: {
    personality: { plural: 'personalidades', of: 'de las personalidades', none: 'Ninguna personalidad', median: 'Mediana de las personalidades' },
    ideology: { plural: 'ideologías', of: 'de las ideologías', none: 'Ninguna ideología', median: 'Mediana de las ideologías' },
    country: { plural: 'países', of: 'de los países', none: 'Ningún país', median: 'Mediana de los países' },
    party: { plural: 'partidos', of: 'de los partidos', none: 'Ningún partido', median: 'Mediana de los partidos' }
  },
  de: {
    personality: { plural: 'Persönlichkeiten', of: 'der Persönlichkeiten', none: 'Keine Persönlichkeit', median: 'Median der Persönlichkeiten' },
    ideology: { plural: 'Ideologien', of: 'der Ideologien', none: 'Keine Ideologie', median: 'Median der Ideologien' },
    country: { plural: 'Länder', of: 'der Länder', none: 'Kein Land', median: 'Median der Länder' },
    party: { plural: 'Parteien', of: 'der Parteien', none: 'Keine Partei', median: 'Median der Parteien' }
  },
  it: {
    personality: { plural: 'personalità', of: 'delle personalità', none: 'Nessuna personalità', median: 'Mediana delle personalità' },
    ideology: { plural: 'ideologie', of: 'delle ideologie', none: 'Nessuna ideologia', median: 'Mediana delle ideologie' },
    country: { plural: 'paesi', of: 'dei paesi', none: 'Nessun paese', median: 'Mediana dei paesi' },
    party: { plural: 'partiti', of: 'dei partiti', none: 'Nessun partito', median: 'Mediana dei partiti' }
  },
  fr: {
    personality: { plural: 'personnalités', of: 'des personnalités', none: 'Aucune personnalité', median: 'Médiane des personnalités', only: 'Seules' },
    ideology: { plural: 'idéologies', of: 'des idéologies', none: 'Aucune idéologie', median: 'Médiane des idéologies', only: 'Seules' },
    country: { plural: 'pays', of: 'des pays', none: 'Aucun pays', median: 'Médiane des pays', only: 'Seuls' },
    party: { plural: 'partis', of: 'des partis', none: 'Aucun parti', median: 'Médiane des partis', only: 'Seuls' }
  },
  ru: {
    personality: { plural: 'личностей', of: 'личностей', none: 'Ни одна личность', median: 'Медиана личностей' },
    ideology: { plural: 'идеологий', of: 'идеологий', none: 'Ни одна идеология', median: 'Медиана идеологий' },
    country: { plural: 'стран', of: 'стран', none: 'Ни одна страна', median: 'Медиана стран' },
    party: { plural: 'партий', of: 'партий', none: 'Ни одна партия', median: 'Медиана партий' }
  },
  zh: {
    personality: { plural: '人物', of: '的人物', none: '没有任何人物', median: '人物中位数' },
    ideology: { plural: '意识形态', of: '的意识形态', none: '没有任何意识形态', median: '意识形态中位数' },
    country: { plural: '国家', of: '的国家', none: '没有任何国家', median: '国家中位数' },
    party: { plural: '政党', of: '的政党', none: '没有任何政党', median: '政党中位数' }
  },
  hi: {
    personality: { plural: 'व्यक्तित्व', of: 'व्यक्तित्वों', none: 'कोई भी व्यक्तित्व', median: 'व्यक्तित्वों की माध्यिका' },
    ideology: { plural: 'विचारधाराएँ', of: 'विचारधाराओं', none: 'कोई भी विचारधारा', median: 'विचारधाराओं की माध्यिका' },
    country: { plural: 'देश', of: 'देशों', none: 'कोई भी देश', median: 'देशों की माध्यिका' },
    party: { plural: 'दल', of: 'दलों', none: 'कोई भी दल', median: 'दलों की माध्यिका' }
  },
  ja: {
    personality: { plural: '人物', of: 'の人物', none: 'どの人物も', median: '人物の中央値' },
    ideology: { plural: 'イデオロギー', of: 'のイデオロギー', none: 'どのイデオロギーも', median: 'イデオロギーの中央値' },
    country: { plural: '国', of: 'の国', none: 'どの国も', median: '国の中央値' },
    party: { plural: '政党', of: 'の政党', none: 'どの政党も', median: '政党の中央値' }
  }
};

type Perspective = (n: string, k: Noun) => Partial<Strings>;

const PERSPECTIVE: Record<WikiLang, Perspective> = {
  pt: (n, k) => ({
    areasGeneralTitle: 'Compatibilidade geral',
    resultsNavAreas: 'Compatibilidade',
    axesSectionTitle: 'Perfil nos 12 eixos',
    signatureTitle: `O que distingue ${n}`,
    signatureUnusualLabel: 'Posição mais incomum',
    signatureCommonLabel: 'Posição mais comum',
    signatureMedian: k.median,
    signatureUnusualLead: (pole, percent) => `${n} puxa mais para ${low(pole)} que ${pct(percent)}% ${k.of} do catálogo.`,
    signatureUnusualLeadMax: (pole) => `${k.none} do catálogo puxa tanto para ${low(pole)} quanto ${n}.`,
    signatureUnusualLeadBalanced: (axis, pole, percent) =>
      `A posição de ${n} em ${axis} é de meio-termo. Mesmo assim, fica mais para ${low(pole)} que ${pct(percent)}% ${k.of} do catálogo.`,
    signatureCommonNote: (pole) => `Aqui ${n} está em terreno comum: não puxa para ${low(pole)} nem para o polo oposto.`,
    signatureCommonNoteBalanced: (axis) => `${n} fica no centro em ${axis}, e o catálogo também. É onde o perfil menos se distingue.`,
    signatureYou: n,
    signatureBigCap: (pole) => `${k.of} puxam menos que ${n} para ${low(pole)}.`,
    tensionLabel: 'Tensão interna',
    tensionUnique: `${k.none} do catálogo junta essas duas posições.`,
    tensionRareShort: (count, total) => `Só ${count} de ${total} ${k.plural} juntam essas duas posições.`,
    tensionSentence: (count, a, b) => `Apenas ${count} ${k.plural} juntam ${a} e ${b}: um traço incomum de ${n}.`,
    tensionSentenceUnique: (a, b) => `${k.none} do catálogo junta ${a} e ${b}: um traço único de ${n}.`,
    signatureCommonLead: (axis) => `A posição de ${n} em ${axis} é praticamente a mediana do catálogo.`,
    closenessYou: n,
    countriesSectionTitle: 'Países mais próximos',
    personalitiesSectionTitle: 'Personalidades mais próximas',
    partiesSectionTitle: 'Partidos mais próximos',
  }),
  en: (n, k) => ({
    areasGeneralTitle: 'Overall compatibility',
    resultsNavAreas: 'Compatibility',
    axesSectionTitle: 'Profile on the 12 axes',
    signatureTitle: `What sets ${n} apart`,
    signatureUnusualLabel: 'Most unusual position',
    signatureCommonLabel: 'Most typical position',
    signatureMedian: k.median,
    signatureUnusualLead: (pole, percent) => `${n} leans further toward ${low(pole)} than ${pct(percent)}% ${k.of} in the catalog.`,
    signatureUnusualLeadMax: (pole) => `${k.none} in the catalog leans as far toward ${low(pole)} as ${n}.`,
    signatureUnusualLeadBalanced: (axis, pole, percent) =>
      `${n}'s position on ${axis} is middle of the road. Even so, it sits further toward ${low(pole)} than ${pct(percent)}% ${k.of} in the catalog.`,
    signatureCommonNote: (pole) => `This is common ground: ${n} leans neither toward ${low(pole)} nor to the opposite pole.`,
    signatureCommonNoteBalanced: (axis) => `${n} sits at the centre on ${axis}, and so does the catalog. This is where the profile stands out least.`,
    signatureYou: n,
    signatureBigCap: (pole) => `${k.of} lean less toward ${low(pole)} than ${n}.`,
    tensionLabel: 'Internal tension',
    tensionUnique: `${k.none} in the catalog holds both of these positions.`,
    tensionRareShort: (count, total) => `Only ${count} of ${total} ${k.plural} hold both of these positions.`,
    tensionSentence: (count, a, b) => `Only ${count} ${k.plural} hold both ${a} and ${b}: an unusual trait of ${n}.`,
    tensionSentenceUnique: (a, b) => `${k.none} in the catalog holds both ${a} and ${b}: a unique trait of ${n}.`,
    signatureCommonLead: (axis) => `${n}'s position on ${axis} sits almost exactly at the catalog median.`,
    closenessYou: n,
    countriesSectionTitle: 'Closest countries',
    personalitiesSectionTitle: 'Closest figures',
    partiesSectionTitle: 'Closest parties',
  }),
  es: (n, k) => ({
    areasGeneralTitle: 'Compatibilidad general',
    resultsNavAreas: 'Compatibilidad',
    axesSectionTitle: 'Perfil en los 12 ejes',
    signatureTitle: `Lo que distingue a ${n}`,
    signatureUnusualLabel: 'Posición más inusual',
    signatureCommonLabel: 'Posición más común',
    signatureMedian: k.median,
    signatureUnusualLead: (pole, percent) => `${n} tira más hacia ${low(pole)} que el ${pct(percent)}% ${k.of} del catálogo.`,
    signatureUnusualLeadMax: (pole) => `${k.none} del catálogo tira tanto hacia ${low(pole)} como ${n}.`,
    signatureUnusualLeadBalanced: (axis, pole, percent) =>
      `La posición de ${n} en ${axis} es intermedia. Aun así, queda más hacia ${low(pole)} que el ${pct(percent)}% ${k.of} del catálogo.`,
    signatureCommonNote: (pole) => `Aquí ${n} está en terreno común: no tira hacia ${low(pole)} ni hacia el polo opuesto.`,
    signatureCommonNoteBalanced: (axis) => `${n} queda en el centro en ${axis}, y el catálogo también. Es donde el perfil menos se distingue.`,
    signatureYou: n,
    signatureBigCap: (pole) => `${k.of} tiran menos que ${n} hacia ${low(pole)}.`,
    tensionLabel: 'Tensión interna',
    tensionUnique: `${k.none} del catálogo mantiene ambas posiciones.`,
    tensionRareShort: (count, total) => `Solo ${count} de ${total} ${k.plural} mantienen ambas posiciones.`,
    tensionSentence: (count, a, b) => `Solo ${count} ${k.plural} unen ${a} y ${b}: un rasgo poco común de ${n}.`,
    tensionSentenceUnique: (a, b) => `${k.none} del catálogo une ${a} y ${b}: un rasgo único de ${n}.`,
    signatureCommonLead: (axis) => `La posición de ${n} en ${axis} está casi exactamente en la mediana del catálogo.`,
    closenessYou: n,
    countriesSectionTitle: 'Países más cercanos',
    personalitiesSectionTitle: 'Personalidades más cercanas',
    partiesSectionTitle: 'Partidos más cercanos',
  }),
  de: (n, k) => ({
    areasGeneralTitle: 'Gesamtübereinstimmung',
    resultsNavAreas: 'Übereinstimmung',
    axesSectionTitle: 'Profil auf den 12 Achsen',
    signatureTitle: `Was ${n} auszeichnet`,
    signatureUnusualLabel: 'Ungewöhnlichste Position',
    signatureCommonLabel: 'Typischste Position',
    signatureMedian: k.median,
    signatureUnusualLead: (pole, percent) => `${n} neigt stärker zu ${pole} als ${pct(percent)} % ${k.of} im Katalog.`,
    signatureUnusualLeadMax: (pole) => `${k.none} im Katalog neigt so stark zu ${pole} wie ${n}.`,
    signatureUnusualLeadBalanced: (axis, pole, percent) =>
      `Bei ${axis} liegt ${n} in der Mitte. Trotzdem steht die Position näher an ${pole} als ${pct(percent)} % ${k.of} im Katalog.`,
    signatureCommonNote: (pole) => `Hier ist ${n} auf gemeinsamem Boden: weder zu ${pole} noch zum Gegenpol geneigt.`,
    signatureCommonNoteBalanced: (axis) => `${n} liegt bei ${axis} in der Mitte, wie auch der Katalog. Hier hebt sich das Profil am wenigsten ab.`,
    signatureYou: n,
    signatureBigCap: (pole) => `${k.of} neigen weniger zu ${pole} als ${n}.`,
    tensionLabel: 'Innere Spannung',
    tensionUnique: `${k.none} im Katalog vertritt beide dieser Positionen.`,
    tensionRareShort: (count, total) => `Nur ${count} von ${total} ${k.plural} vertreten beide dieser Positionen.`,
    tensionSentence: (count, a, b) => `Nur ${count} ${k.plural} vereinen ${a} und ${b}: ein ungewöhnlicher Zug von ${n}.`,
    tensionSentenceUnique: (a, b) => `${k.none} im Katalog vereint ${a} und ${b}: ein einzigartiger Zug von ${n}.`,
    signatureCommonLead: (axis) => `Die Position von ${n} bei ${axis} liegt fast genau beim Median des Katalogs.`,
    closenessYou: n,
    countriesSectionTitle: 'Nächste Länder',
    personalitiesSectionTitle: 'Nächste Persönlichkeiten',
    partiesSectionTitle: 'Nächste Parteien',
  }),
  it: (n, k) => ({
    areasGeneralTitle: 'Compatibilità generale',
    resultsNavAreas: 'Compatibilità',
    axesSectionTitle: 'Profilo sui 12 assi',
    signatureTitle: `Cosa distingue ${n}`,
    signatureUnusualLabel: 'Posizione più insolita',
    signatureCommonLabel: 'Posizione più comune',
    signatureMedian: k.median,
    signatureUnusualLead: (pole, percent) => `${n} tende verso ${low(pole)} più del ${pct(percent)}% ${k.of} del catalogo.`,
    signatureUnusualLeadMax: (pole) => `${k.none} del catalogo tende verso ${low(pole)} quanto ${n}.`,
    signatureUnusualLeadBalanced: (axis, pole, percent) =>
      `La posizione di ${n} su ${axis} è intermedia. Anche così, è più verso ${low(pole)} del ${pct(percent)}% ${k.of} del catalogo.`,
    signatureCommonNote: (pole) => `Qui ${n} è su un terreno comune: non tende verso ${low(pole)} né verso il polo opposto.`,
    signatureCommonNoteBalanced: (axis) => `${n} sta al centro su ${axis}, e così il catalogo. È dove il profilo si distingue meno.`,
    signatureYou: n,
    signatureBigCap: (pole) => `${k.of} tendono verso ${low(pole)} meno di ${n}.`,
    tensionLabel: 'Tensione interna',
    tensionUnique: `${k.none} del catalogo sostiene entrambe queste posizioni.`,
    tensionRareShort: (count, total) => `Solo ${count} ${k.plural} su ${total} sostengono entrambe queste posizioni.`,
    tensionSentence: (count, a, b) => `Solo ${count} ${k.plural} uniscono ${a} e ${b}: un tratto insolito di ${n}.`,
    tensionSentenceUnique: (a, b) => `${k.none} del catalogo unisce ${a} e ${b}: un tratto unico di ${n}.`,
    signatureCommonLead: (axis) => `La posizione di ${n} sull'asse ${axis} si colloca quasi esattamente sulla mediana del catalogo.`,
    closenessYou: n,
    countriesSectionTitle: 'Paesi più vicini',
    personalitiesSectionTitle: 'Personalità più vicine',
    partiesSectionTitle: 'Partiti più vicini',
  }),
  fr: (n, k) => ({
    areasGeneralTitle: 'Compatibilité générale',
    resultsNavAreas: 'Compatibilité',
    axesSectionTitle: 'Profil sur les 12 axes',
    signatureTitle: `Ce qui distingue ${n}`,
    signatureUnusualLabel: 'Position la plus inhabituelle',
    signatureCommonLabel: 'Position la plus courante',
    signatureMedian: k.median,
    signatureUnusualLead: (pole, percent) => `${n} penche davantage vers ${low(pole)} que ${pct(percent)} % ${k.of} du catalogue.`,
    signatureUnusualLeadMax: (pole) => `${k.none} du catalogue ne penche autant vers ${low(pole)} que ${n}.`,
    signatureUnusualLeadBalanced: (axis, pole, percent) =>
      `Sur ${axis}, la position de ${n} est médiane. Elle reste malgré tout plus proche de ${low(pole)} que ${pct(percent)} % ${k.of} du catalogue.`,
    signatureCommonNote: (pole) => `Ici, ${n} est en terrain commun : ni vers ${low(pole)} ni vers le pôle opposé.`,
    signatureCommonNoteBalanced: (axis) => `${n} se situe au centre sur ${axis}, comme le catalogue. C’est là que le profil se distingue le moins.`,
    signatureYou: n,
    signatureBigCap: (pole) => `${k.of} penchent moins que ${n} vers ${low(pole)}.`,
    tensionLabel: 'Tension interne',
    tensionUnique: `${k.none} du catalogue ne tient ces deux positions.`,
    tensionRareShort: (count, total) => `${k.only ?? 'Seuls'} ${count} ${k.plural} sur ${total} tiennent ces deux positions.`,
    tensionSentence: (count, a, b) => `${k.only ?? 'Seuls'} ${count} ${k.plural} associent ${a} et ${b} : un trait inhabituel de ${n}.`,
    tensionSentenceUnique: (a, b) => `${k.none} du catalogue n’associe ${a} et ${b} : un trait unique de ${n}.`,
    signatureCommonLead: (axis) => `La position de ${n} sur ${axis} se situe presque exactement à la médiane du catalogue.`,
    closenessYou: n,
    countriesSectionTitle: 'Pays les plus proches',
    personalitiesSectionTitle: 'Personnalités les plus proches',
    partiesSectionTitle: 'Partis les plus proches',
  }),
  ru: (n, k) => ({
    areasGeneralTitle: 'Общая совместимость',
    resultsNavAreas: 'Совместимость',
    axesSectionTitle: 'Профиль по 12 осям',
    signatureTitle: `Чем выделяется ${n}`,
    signatureUnusualLabel: 'Самая необычная позиция',
    signatureCommonLabel: 'Самая типичная позиция',
    signatureMedian: k.median,
    signatureUnusualLead: (pole, percent) => `${n}: сильнее тяготеет к полюсу «${low(pole)}», чем ${pct(percent)}% ${k.of} каталога.`,
    signatureUnusualLeadMax: (pole) => `${k.none} каталога не тяготеет к полюсу «${low(pole)}» так сильно. ${n} — дальше всех.`,
    signatureUnusualLeadBalanced: (axis, pole, percent) =>
      `${n}: по оси «${axis}» позиция срединная. И всё же она ближе к полюсу «${low(pole)}», чем у ${pct(percent)}% ${k.of} каталога.`,
    signatureCommonNote: (pole) => `${n}: здесь общая почва — ни к полюсу «${low(pole)}», ни к противоположному.`,
    signatureCommonNoteBalanced: (axis) => `${n}: в центре по оси «${axis}», как и каталог. Здесь профиль выделяется меньше всего.`,
    signatureYou: n,
    signatureBigCap: (pole) => `${k.of} тяготеют к полюсу «${low(pole)}» слабее.`,
    tensionLabel: 'Внутреннее противоречие',
    tensionUnique: `${k.none} каталога не разделяет обе эти позиции.`,
    tensionRareShort: (count, total) => `Обе эти позиции разделяют лишь ${count} из ${total} ${k.plural}.`,
    tensionSentence: (count, a, b) => `Сочетание «${a}» и «${b}» есть лишь у ${count} ${k.plural}: необычная черта ${n}.`,
    tensionSentenceUnique: (a, b) => `Сочетания «${a}» и «${b}» нет ни у одного профиля каталога: уникальная черта ${n}.`,
    signatureCommonLead: (axis) => `Позиция ${n} по оси «${axis}» находится почти точно на медиане каталога.`,
    closenessYou: n,
    countriesSectionTitle: 'Ближайшие страны',
    personalitiesSectionTitle: 'Ближайшие личности',
    partiesSectionTitle: 'Ближайшие партии',
  }),
  zh: (n, k) => ({
    areasGeneralTitle: '总体匹配',
    resultsNavAreas: '匹配度',
    axesSectionTitle: '12轴画像',
    signatureTitle: `${n}的独特之处`,
    signatureUnusualLabel: '最少见的立场',
    signatureCommonLabel: '最常见的立场',
    signatureMedian: k.median,
    signatureUnusualLead: (pole, percent) => `在偏向${pole}这一点上，${n}超过了资料库中${pct(percent)}%${k.of}。`,
    signatureUnusualLeadMax: (pole) => `资料库中${k.none}像${n}这样偏向${pole}。`,
    signatureUnusualLeadBalanced: (axis, pole, percent) =>
      `在“${axis}”上，${n}的立场居中。即便如此，偏向${pole}的程度仍超过资料库中${pct(percent)}%${k.of}。`,
    signatureCommonNote: (pole) => `在这里，${n}处于共识地带：既不偏向${pole}，也不偏向另一极。`,
    signatureCommonNoteBalanced: (axis) => `${n}在“${axis}”上居中，资料库整体也是如此。这是画像中最不突出的地方。`,
    signatureYou: n,
    signatureBigCap: (pole) => `${k.of}偏向${pole}的程度不及${n}。`,
    tensionLabel: '内在张力',
    tensionUnique: `资料库中${k.none}同时持有这两种立场。`,
    tensionRareShort: (count, total) => `${total}个${k.plural}中只有${count}个同时持有这两种立场。`,
    tensionSentence: (count, a, b) => `只有${count}个${k.plural}同时具备“${a}”和“${b}”：这是${n}的不常见特点。`,
    tensionSentenceUnique: (a, b) => `资料库中没有任何${k.plural}同时具备“${a}”和“${b}”：这是${n}独有的特点。`,
    signatureCommonLead: (axis) => `${n}在“${axis}”上的位置几乎正好等于资料库的中位数。`,
    closenessYou: n,
    countriesSectionTitle: '最接近的国家',
    personalitiesSectionTitle: '最接近的人物',
    partiesSectionTitle: '最接近的政党',
  }),
  hi: (n, k) => ({
    areasGeneralTitle: 'कुल अनुकूलता',
    resultsNavAreas: 'अनुकूलता',
    axesSectionTitle: '12 अक्षों पर प्रोफ़ाइल',
    signatureTitle: `${n} को क्या अलग करता है`,
    signatureUnusualLabel: 'सबसे अनोखा रुख़',
    signatureCommonLabel: 'सबसे आम रुख़',
    signatureMedian: k.median,
    signatureUnusualLead: (pole, percent) => `सूची के ${pct(percent)}% ${k.of} से अधिक ${n} का झुकाव ${pole} की ओर है।`,
    signatureUnusualLeadMax: (pole) => `सूची में ${k.none} का झुकाव ${pole} की ओर ${n} जितना नहीं है।`,
    signatureUnusualLeadBalanced: (axis, pole, percent) =>
      `${axis} पर ${n} का रुख़ बीच का है। फिर भी यह सूची के ${pct(percent)}% ${k.of} से ज़्यादा ${pole} की ओर है।`,
    signatureCommonNote: (pole) => `यहाँ ${n} साझा ज़मीन पर है: झुकाव न ${pole} की ओर, न विपरीत ध्रुव की ओर।`,
    signatureCommonNoteBalanced: (axis) => `${axis} पर ${n} भी बीच में है और सूची भी। यहाँ प्रोफ़ाइल सबसे कम अलग दिखती है।`,
    signatureYou: n,
    signatureBigCap: (pole) => `${k.of} का झुकाव ${pole} की ओर ${n} से कम है।`,
    tensionLabel: 'भीतरी तनाव',
    tensionUnique: `सूची में ${k.none} में ये दोनों रुख़ एक साथ नहीं मिलते।`,
    tensionRareShort: (count, total) => `${total} में से सिर्फ़ ${count} ${k.plural} में ये दोनों रुख़ मिलते हैं।`,
    tensionSentence: (count, a, b) => `सिर्फ़ ${count} ${k.plural} ${a} और ${b} दोनों रखते हैं: ${n} की एक असामान्य विशेषता।`,
    tensionSentenceUnique: (a, b) => `${k.none} ${a} और ${b} दोनों नहीं रखता: ${n} की एक अनोखी विशेषता।`,
    signatureCommonLead: (axis) => `${axis} पर ${n} का रुख़ लगभग ठीक सूची की माध्यिका पर है।`,
    closenessYou: n,
    countriesSectionTitle: 'सबसे क़रीबी देश',
    personalitiesSectionTitle: 'सबसे क़रीबी व्यक्तित्व',
    partiesSectionTitle: 'सबसे क़रीबी दल',
  }),
  ja: (n, k) => ({
    areasGeneralTitle: '総合の一致度',
    resultsNavAreas: '一致度',
    axesSectionTitle: '12軸のプロフィール',
    signatureTitle: `${n}を特徴づけるもの`,
    signatureUnusualLabel: '最も珍しい立場',
    signatureCommonLabel: '最も一般的な立場',
    signatureMedian: k.median,
    signatureUnusualLead: (pole, percent) => `${n}は、カタログ内${k.of}の${pct(percent)}%より「${pole}」寄りです。`,
    signatureUnusualLeadMax: (pole) => `カタログ内の${k.none}、${n}ほど「${pole}」寄りではありません。`,
    signatureUnusualLeadBalanced: (axis, pole, percent) =>
      `「${axis}」での${n}の立場は中間です。それでもカタログ内${k.of}の${pct(percent)}%より「${pole}」寄りです。`,
    signatureCommonNote: (pole) => `ここで${n}は多数派と同じ位置にいます。「${pole}」にも反対の極にも傾いていません。`,
    signatureCommonNoteBalanced: (axis) => `${n}は「${axis}」で中央にあり、カタログ全体も同様です。最も目立たない部分です。`,
    signatureYou: n,
    signatureBigCap: (pole) => `${k.of}は、${n}ほど「${pole}」寄りではありません。`,
    tensionLabel: '内なる緊張',
    tensionUnique: `カタログに、この2つの立場を併せ持つ${k.plural}はありません。`,
    tensionRareShort: (count, total) => `この2つを併せ持つ${k.plural}は${total}件中${count}件だけです。`,
    tensionSentence: (count, a, b) => `「${a}」と「${b}」を併せ持つ${k.plural}は${count}件だけです。${n}の珍しい特徴です。`,
    tensionSentenceUnique: (a, b) => `カタログに「${a}」と「${b}」を併せ持つ${k.plural}はありません。${n}だけの特徴です。`,
    signatureCommonLead: (axis) => `「${axis}」での${n}の位置は、カタログの中央値とほぼ同じです。`,
    closenessYou: n,
    countriesSectionTitle: '最も近い国',
    personalitiesSectionTitle: '最も近い人物',
    partiesSectionTitle: '最も近い政党',
  })
};

// Fichas da bússola: todas começam com "você tende" (ou equivalente); a abertura passa a ser o nome do perfil.
const TENDS: Record<WikiLang, [RegExp, (name: string) => string]> = {
  pt: [/^Você tende/, (n) => `${n} tende`],
  en: [/^You tend/, (n) => `${n} tends`],
  es: [/^Tiendes/, (n) => `${n} tiende`],
  de: [/^Du neigst dazu/, (n) => `${n} neigt dazu`],
  it: [/^Tendi/, (n) => `${n} tende`],
  fr: [/^Vous tendez/, (n) => `${n} tend`],
  ru: [/^Вы склонны/, (n) => `${n}: склонность`],
  zh: [/^你倾向于/, (n) => `${n}倾向于`],
  hi: [/^आपका झुकाव/, (n) => `${n} का झुकाव`],
  ja: [/^あなたは/, (n) => `${n}は`]
};

type CompassTexts = Pick<Strings, 'compassSpectrumDescriptions' | 'compassEconomicDescriptions' | 'compassSocialDescriptions'>;
// Os textos originais, guardados na primeira chamada: cada página do build troca o nome a partir deles, não do anterior.
let original: CompassTexts | null = null;

function rename<T extends Record<string, string>>(texts: T, lang: WikiLang, name: string): T {
  const [pattern, replacement] = TENDS[lang];
  return Object.fromEntries(Object.entries(texts).map(([key, text]) => [key, text.replace(pattern, replacement(name))])) as T;
}

/** Troca, no dicionário dos resultados, os textos em segunda pessoa pelos do perfil. Chamar antes de renderizar. */
export function applyPerspective(t: Strings, lang: WikiLang, name: string, kind: WikiKind = 'personality'): void {
  original ??= {
    compassSpectrumDescriptions: { ...t.compassSpectrumDescriptions },
    compassEconomicDescriptions: { ...t.compassEconomicDescriptions },
    compassSocialDescriptions: { ...t.compassSocialDescriptions }
  };
  Object.assign(t, PERSPECTIVE[lang](name, NOUNS[lang][kind]), {
    compassSpectrumDescriptions: rename(original.compassSpectrumDescriptions, lang, name),
    compassEconomicDescriptions: rename(original.compassEconomicDescriptions, lang, name),
    compassSocialDescriptions: rename(original.compassSocialDescriptions, lang, name)
  });
}

export interface WikiText {
  nearestSpectrum: string;
  nearestIdeology: string;
  nearestPerson: string;
  nearestCountry: string;
  compare: string;
  /** Só aparece para quem já fez o teste neste navegador. */
  compareYou: string;
  /** A seção do cartão de compartilhamento (só nas personalidades), o rótulo dele e o título da caixa dos eixos. */
  cardSection: string;
  cardLabel: string;
  cardAxes: string;
  cardIdeology: string;
  ctaTitle: string;
  ctaText: (name: string) => string;
  ctaButton: string;
  all: string;
  showing: (shown: number, total: number) => string;
  more: string;
}

export const WIKI_TEXT: Record<WikiLang, WikiText> = {
  pt: {
    cardSection: 'Cartão de personalidade',
    cardLabel: 'Personalidade',
    cardIdeology: 'Ideologia aproximada',
    cardAxes: '12 eixos',
    nearestSpectrum: 'Espectro mais próximo', nearestIdeology: 'Ideologia mais próxima', nearestPerson: 'Personalidade mais próxima',
    nearestCountry: 'País mais próximo', compare: 'Comparar com outro perfil', compareYou: 'Comparar com seu resultado', ctaTitle: 'E você, com quem se parece?',
    ctaText: (n) => `Responda ao quiz e veja sua compatibilidade com ${n}, ideologias, países e personalidades nos 12 eixos.`,
    ctaButton: 'Fazer o teste', all: 'Todos', showing: (s, t) => `Mostrando ${s} de ${t}`, more: 'Mostrar mais'
  },
  en: {
    cardSection: 'Personality card',
    cardLabel: 'Personality',
    cardIdeology: 'Approximate ideology',
    cardAxes: '12 axes',
    nearestSpectrum: 'Closest spectrum', nearestIdeology: 'Closest ideology', nearestPerson: 'Closest figure',
    nearestCountry: 'Closest country', compare: 'Compare with another profile', compareYou: 'Compare with your result', ctaTitle: 'And you, who are you like?',
    ctaText: (n) => `Take the quiz and see how you match ${n}, ideologies, countries and figures on the 12 axes.`,
    ctaButton: 'Take the test', all: 'All', showing: (s, t) => `Showing ${s} of ${t}`, more: 'Show more'
  },
  es: {
    cardSection: 'Tarjeta de personalidad',
    cardLabel: 'Personalidad',
    cardIdeology: 'Ideología aproximada',
    cardAxes: '12 ejes',
    nearestSpectrum: 'Espectro más cercano', nearestIdeology: 'Ideología más cercana', nearestPerson: 'Personalidad más cercana',
    nearestCountry: 'País más cercano', compare: 'Comparar con otro perfil', compareYou: 'Comparar con tu resultado', ctaTitle: 'Y tú, ¿a quién te pareces?',
    ctaText: (n) => `Responde el test y ve tu compatibilidad con ${n}, ideologías, países y personalidades en los 12 ejes.`,
    ctaButton: 'Hacer el test', all: 'Todos', showing: (s, t) => `Mostrando ${s} de ${t}`, more: 'Mostrar más'
  },
  de: {
    cardSection: 'Persönlichkeitskarte',
    cardLabel: 'Persönlichkeit',
    cardIdeology: 'Ungefähre Ideologie',
    cardAxes: '12 Achsen',
    nearestSpectrum: 'Nächstes Spektrum', nearestIdeology: 'Nächste Ideologie', nearestPerson: 'Nächste Persönlichkeit',
    nearestCountry: 'Nächstes Land', compare: 'Mit anderem Profil vergleichen', compareYou: 'Mit deinem Ergebnis vergleichen', ctaTitle: 'Und wem ähnelst du?',
    ctaText: (n) => `Mach das Quiz und sieh deine Übereinstimmung mit ${n}, Ideologien, Ländern und Persönlichkeiten auf den 12 Achsen.`,
    ctaButton: 'Zum Test', all: 'Alle', showing: (s, t) => `${s} von ${t}`, more: 'Mehr anzeigen'
  },
  it: {
    cardSection: 'Scheda della personalità',
    cardLabel: 'Personalità',
    cardIdeology: 'Ideologia approssimativa',
    cardAxes: '12 assi',
    nearestSpectrum: 'Spettro più vicino', nearestIdeology: 'Ideologia più vicina', nearestPerson: 'Personalità più vicina',
    nearestCountry: 'Paese più vicino', compare: 'Confronta con un altro profilo', compareYou: 'Confronta con il tuo risultato', ctaTitle: 'E tu, a chi somigli?',
    ctaText: (n) => `Fai il quiz e scopri la tua compatibilità con ${n}, ideologie, paesi e personalità sui 12 assi.`,
    ctaButton: 'Fai il test', all: 'Tutti', showing: (s, t) => `${s} di ${t}`, more: 'Mostra altri'
  },
  fr: {
    cardSection: 'Carte de la personnalité',
    cardLabel: 'Personnalité',
    cardIdeology: 'Idéologie approximative',
    cardAxes: '12 axes',
    nearestSpectrum: 'Spectre le plus proche', nearestIdeology: 'Idéologie la plus proche', nearestPerson: 'Personnalité la plus proche',
    nearestCountry: 'Pays le plus proche', compare: 'Comparer avec un autre profil', compareYou: 'Comparer avec votre résultat', ctaTitle: 'Et vous, à qui ressemblez-vous ?',
    ctaText: (n) => `Répondez au quiz et voyez votre compatibilité avec ${n}, des idéologies, des pays et des personnalités sur les 12 axes.`,
    ctaButton: 'Faire le test', all: 'Tous', showing: (s, t) => `${s} sur ${t}`, more: 'Afficher plus'
  },
  ru: {
    cardSection: 'Карточка личности',
    cardLabel: 'Личность',
    cardIdeology: 'Примерная идеология',
    cardAxes: '12 осей',
    nearestSpectrum: 'Ближайший спектр', nearestIdeology: 'Ближайшая идеология', nearestPerson: 'Ближайшая личность',
    nearestCountry: 'Ближайшая страна', compare: 'Сравнить с другим профилем', compareYou: 'Сравнить с вашим результатом', ctaTitle: 'А на кого похожи вы?',
    ctaText: (n) => `Пройдите тест и узнайте свою совместимость: ${n}, идеологии, страны и личности по 12 осям.`,
    ctaButton: 'Пройти тест', all: 'Все', showing: (s, t) => `Показано ${s} из ${t}`, more: 'Показать ещё'
  },
  zh: {
    cardSection: '人物卡片',
    cardLabel: '人物',
    cardIdeology: '近似意识形态',
    cardAxes: '12 个坐标轴',
    nearestSpectrum: '最接近的光谱', nearestIdeology: '最接近的意识形态', nearestPerson: '最接近的人物',
    nearestCountry: '最接近的国家', compare: '与其他档案对比', compareYou: '与你的结果对比', ctaTitle: '那你和谁相像？',
    ctaText: (n) => `做个测试，看看你在12条轴上与${n}以及各种意识形态、国家和人物的匹配度。`,
    ctaButton: '开始测试', all: '全部', showing: (s, t) => `显示${s} / ${t}`, more: '显示更多'
  },
  hi: {
    cardSection: 'व्यक्तित्व कार्ड',
    cardLabel: 'व्यक्तित्व',
    cardIdeology: 'अनुमानित विचारधारा',
    cardAxes: '12 अक्ष',
    nearestSpectrum: 'सबसे क़रीबी स्पेक्ट्रम', nearestIdeology: 'सबसे क़रीबी विचारधारा', nearestPerson: 'सबसे क़रीबी व्यक्तित्व',
    nearestCountry: 'सबसे क़रीबी देश', compare: 'किसी अन्य प्रोफ़ाइल से तुलना करें', compareYou: 'अपने नतीजे से तुलना करें', ctaTitle: 'और आप किससे मिलते हैं?',
    ctaText: (n) => `प्रश्नोत्तरी दें और 12 अक्षों पर ${n}, विचारधाराओं, देशों और व्यक्तित्वों से अपनी अनुकूलता देखें।`,
    ctaButton: 'टेस्ट दें', all: 'सभी', showing: (s, t) => `${t} में से ${s} दिख रहे हैं`, more: 'और दिखाएँ'
  },
  ja: {
    cardSection: '人物カード',
    cardLabel: '人物',
    cardIdeology: '近いイデオロギー',
    cardAxes: '12の軸',
    nearestSpectrum: '最も近いスペクトラム', nearestIdeology: '最も近いイデオロギー', nearestPerson: '最も近い人物',
    nearestCountry: '最も近い国', compare: '他のプロフィールと比較', compareYou: '自分の結果と比較', ctaTitle: 'あなたは誰に似ている？',
    ctaText: (n) => `診断を受けて、12の軸で${n}やさまざまなイデオロギー、国、人物との一致度を確かめましょう。`,
    ctaButton: '診断を始める', all: 'すべて', showing: (s, t) => `${t}件中${s}件を表示`, more: 'もっと見る'
  }
};

/** Textos de cada lista (título, linha de abertura, busca, título do painel e lista vazia). */
export interface WikiListText {
  title: string;
  lead: (count: number) => string;
  search: string;
  panel: string;
  empty: string;
}

export const WIKI_LIST_TEXT: Record<WikiLang, Record<WikiKind, WikiListText>> = {
  pt: {
    personality: { title: 'Personalidades políticas', lead: (c) => `${c} líderes, pensadores e ativistas, cada um com perfil completo nos 12 eixos.`, search: 'Buscar nome ou cargo', panel: 'Todas as personalidades', empty: 'Nenhuma personalidade encontrada.' },
    ideology: { title: 'Ideologias políticas', lead: (c) => `${c} correntes políticas, cada uma com perfil completo nos 12 eixos.`, search: 'Buscar ideologia', panel: 'Todas as ideologias', empty: 'Nenhuma ideologia encontrada.' },
    country: { title: 'Países e regimes', lead: (c) => `${c} países, regiões e regimes históricos, cada um com perfil completo nos 12 eixos.`, search: 'Buscar país ou regime', panel: 'Todos os países', empty: 'Nenhum país encontrado.' },
    party: { title: 'Partidos e organizações', lead: (c) => `${c} partidos, movimentos e organizações, cada um com perfil completo nos 12 eixos.`, search: 'Buscar partido ou país', panel: 'Todos os partidos', empty: 'Nenhum partido encontrado.' }
  },
  en: {
    personality: { title: 'Political figures', lead: (c) => `${c} leaders, thinkers and activists, each with a full profile on the 12 axes.`, search: 'Search name or role', panel: 'All figures', empty: 'No figure found.' },
    ideology: { title: 'Political ideologies', lead: (c) => `${c} political currents, each with a full profile on the 12 axes.`, search: 'Search ideology', panel: 'All ideologies', empty: 'No ideology found.' },
    country: { title: 'Countries and regimes', lead: (c) => `${c} countries, regions and historical regimes, each with a full profile on the 12 axes.`, search: 'Search country or regime', panel: 'All countries', empty: 'No country found.' },
    party: { title: 'Parties and organizations', lead: (c) => `${c} parties, movements and organizations, each with a full profile on the 12 axes.`, search: 'Search party or country', panel: 'All parties', empty: 'No party found.' }
  },
  es: {
    personality: { title: 'Personalidades políticas', lead: (c) => `${c} líderes, pensadores y activistas, cada uno con perfil completo en los 12 ejes.`, search: 'Buscar nombre o cargo', panel: 'Todas las personalidades', empty: 'No se encontró ninguna personalidad.' },
    ideology: { title: 'Ideologías políticas', lead: (c) => `${c} corrientes políticas, cada una con perfil completo en los 12 ejes.`, search: 'Buscar ideología', panel: 'Todas las ideologías', empty: 'No se encontró ninguna ideología.' },
    country: { title: 'Países y regímenes', lead: (c) => `${c} países, regiones y regímenes históricos, cada uno con perfil completo en los 12 ejes.`, search: 'Buscar país o régimen', panel: 'Todos los países', empty: 'No se encontró ningún país.' },
    party: { title: 'Partidos y organizaciones', lead: (c) => `${c} partidos, movimientos y organizaciones, cada uno con perfil completo en los 12 ejes.`, search: 'Buscar partido o país', panel: 'Todos los partidos', empty: 'No se encontró ningún partido.' }
  },
  de: {
    personality: { title: 'Politische Persönlichkeiten', lead: (c) => `${c} Anführer, Denker und Aktivisten, jeweils mit vollständigem Profil auf den 12 Achsen.`, search: 'Name oder Amt suchen', panel: 'Alle Persönlichkeiten', empty: 'Keine Persönlichkeit gefunden.' },
    ideology: { title: 'Politische Ideologien', lead: (c) => `${c} politische Strömungen, jeweils mit vollständigem Profil auf den 12 Achsen.`, search: 'Ideologie suchen', panel: 'Alle Ideologien', empty: 'Keine Ideologie gefunden.' },
    country: { title: 'Länder und Regime', lead: (c) => `${c} Länder, Regionen und historische Regime, jeweils mit vollständigem Profil auf den 12 Achsen.`, search: 'Land oder Regime suchen', panel: 'Alle Länder', empty: 'Kein Land gefunden.' },
    party: { title: 'Parteien und Organisationen', lead: (c) => `${c} Parteien, Bewegungen und Organisationen, jeweils mit vollständigem Profil auf den 12 Achsen.`, search: 'Partei oder Land suchen', panel: 'Alle Parteien', empty: 'Keine Partei gefunden.' }
  },
  it: {
    personality: { title: 'Personalità politiche', lead: (c) => `${c} leader, pensatori e attivisti, ciascuno con profilo completo sui 12 assi.`, search: 'Cerca nome o carica', panel: 'Tutte le personalità', empty: 'Nessuna personalità trovata.' },
    ideology: { title: 'Ideologie politiche', lead: (c) => `${c} correnti politiche, ciascuna con profilo completo sui 12 assi.`, search: 'Cerca ideologia', panel: 'Tutte le ideologie', empty: 'Nessuna ideologia trovata.' },
    country: { title: 'Paesi e regimi', lead: (c) => `${c} paesi, regioni e regimi storici, ciascuno con profilo completo sui 12 assi.`, search: 'Cerca paese o regime', panel: 'Tutti i paesi', empty: 'Nessun paese trovato.' },
    party: { title: 'Partiti e organizzazioni', lead: (c) => `${c} partiti, movimenti e organizzazioni, ciascuno con profilo completo sui 12 assi.`, search: 'Cerca partito o paese', panel: 'Tutti i partiti', empty: 'Nessun partito trovato.' }
  },
  fr: {
    personality: { title: 'Personnalités politiques', lead: (c) => `${c} dirigeants, penseurs et militants, chacun avec un profil complet sur les 12 axes.`, search: 'Chercher un nom ou une fonction', panel: 'Toutes les personnalités', empty: 'Aucune personnalité trouvée.' },
    ideology: { title: 'Idéologies politiques', lead: (c) => `${c} courants politiques, chacun avec un profil complet sur les 12 axes.`, search: 'Chercher une idéologie', panel: 'Toutes les idéologies', empty: 'Aucune idéologie trouvée.' },
    country: { title: 'Pays et régimes', lead: (c) => `${c} pays, régions et régimes historiques, chacun avec un profil complet sur les 12 axes.`, search: 'Chercher un pays ou un régime', panel: 'Tous les pays', empty: 'Aucun pays trouvé.' },
    party: { title: 'Partis et organisations', lead: (c) => `${c} partis, mouvements et organisations, chacun avec un profil complet sur les 12 axes.`, search: 'Chercher un parti ou un pays', panel: 'Tous les partis', empty: 'Aucun parti trouvé.' }
  },
  ru: {
    personality: { title: 'Политические личности', lead: (c) => `${c} лидеров, мыслителей и активистов, у каждого полный профиль по 12 осям.`, search: 'Искать имя или должность', panel: 'Все личности', empty: 'Ничего не найдено.' },
    ideology: { title: 'Политические идеологии', lead: (c) => `${c} политических течений, у каждого полный профиль по 12 осям.`, search: 'Искать идеологию', panel: 'Все идеологии', empty: 'Ничего не найдено.' },
    country: { title: 'Страны и режимы', lead: (c) => `${c} стран, регионов и исторических режимов, у каждого полный профиль по 12 осям.`, search: 'Искать страну или режим', panel: 'Все страны', empty: 'Ничего не найдено.' },
    party: { title: 'Партии и организации', lead: (c) => `${c} партий, движений и организаций, у каждой полный профиль по 12 осям.`, search: 'Искать партию или страну', panel: 'Все партии', empty: 'Ничего не найдено.' }
  },
  zh: {
    personality: { title: '政治人物', lead: (c) => `${c}位领导人、思想家和活动家，每个都有完整的12轴画像。`, search: '搜索姓名或身份', panel: '全部人物', empty: '没有找到人物。' },
    ideology: { title: '政治意识形态', lead: (c) => `${c}个政治流派，每个都有完整的12轴画像。`, search: '搜索意识形态', panel: '全部意识形态', empty: '没有找到意识形态。' },
    country: { title: '国家与政权', lead: (c) => `${c}个国家、地区和历史政权，每个都有完整的12轴画像。`, search: '搜索国家或政权', panel: '全部国家', empty: '没有找到国家。' },
    party: { title: '政党与组织', lead: (c) => `${c}个政党、运动和组织，每个都有完整的12轴画像。`, search: '搜索政党或国家', panel: '全部政党', empty: '没有找到政党。' }
  },
  hi: {
    personality: { title: 'राजनीतिक व्यक्तित्व', lead: (c) => `${c} नेता, विचारक और कार्यकर्ता, हर एक की 12 अक्षों पर पूरी प्रोफ़ाइल।`, search: 'नाम या पद खोजें', panel: 'सभी व्यक्तित्व', empty: 'कोई व्यक्तित्व नहीं मिला।' },
    ideology: { title: 'राजनीतिक विचारधाराएँ', lead: (c) => `${c} राजनीतिक धाराएँ, हर एक की 12 अक्षों पर पूरी प्रोफ़ाइल।`, search: 'विचारधारा खोजें', panel: 'सभी विचारधाराएँ', empty: 'कोई विचारधारा नहीं मिली।' },
    country: { title: 'देश और शासन', lead: (c) => `${c} देश, क्षेत्र और ऐतिहासिक शासन, हर एक की 12 अक्षों पर पूरी प्रोफ़ाइल।`, search: 'देश या शासन खोजें', panel: 'सभी देश', empty: 'कोई देश नहीं मिला।' },
    party: { title: 'दल और संगठन', lead: (c) => `${c} दल, आंदोलन और संगठन, हर एक की 12 अक्षों पर पूरी प्रोफ़ाइल।`, search: 'दल या देश खोजें', panel: 'सभी दल', empty: 'कोई दल नहीं मिला।' }
  },
  ja: {
    personality: { title: '政治的人物', lead: (c) => `${c}人の指導者、思想家、活動家。全員に12軸の完全なプロフィールがあります。`, search: '名前や肩書きで検索', panel: 'すべての人物', empty: '人物が見つかりません。' },
    ideology: { title: '政治イデオロギー', lead: (c) => `${c}の政治思想。すべてに12軸の完全なプロフィールがあります。`, search: 'イデオロギーを検索', panel: 'すべてのイデオロギー', empty: 'イデオロギーが見つかりません。' },
    country: { title: '国と体制', lead: (c) => `${c}の国、地域、歴史上の体制。すべてに12軸の完全なプロフィールがあります。`, search: '国や体制を検索', panel: 'すべての国', empty: '国が見つかりません。' },
    party: { title: '政党と組織', lead: (c) => `${c}の政党、運動、組織。すべてに12軸の完全なプロフィールがあります。`, search: '政党や国を検索', panel: 'すべての政党', empty: '政党が見つかりません。' }
  }
};

/** Textos da página /archetype; `{n}` é o número de arquétipos. */
export const WIKI_ARCHETYPES_TEXT: Record<WikiLang, { title: string; lead: string; pageTitle: string; pageDescription: string }> = {
  pt: { title: "Arquétipos políticos", lead: "Os {n} arquétipos que o resultado pode apontar para você. Clique em um para ver o que ele valoriza.", pageTitle: "Arquétipos políticos: os {n} perfis do 12 Axes | 12 Axes", pageDescription: "Conheça os {n} arquétipos políticos do 12 Axes e o que cada um valoriza na política, na sociedade e na economia. Descubra o seu no teste grátis." },
  en: { title: "Political archetypes", lead: "The {n} archetypes your result can point to. Click one to see what it values.", pageTitle: "Political archetypes: the {n} profiles of 12 Axes | 12 Axes", pageDescription: "Meet the {n} political archetypes of 12 Axes and what each one values in politics, society and the economy. Find yours in the free test." },
  es: { title: "Arquetipos políticos", lead: "Los {n} arquetipos a los que puede apuntar tu resultado. Haz clic en uno para ver lo que valora.", pageTitle: "Arquetipos políticos: los {n} perfiles de 12 Axes | 12 Axes", pageDescription: "Conoce los {n} arquetipos políticos de 12 Axes y lo que valora cada uno en política, sociedad y economía. Descubre el tuyo en el test gratuito." },
  de: { title: "Politische Archetypen", lead: "Die {n} Archetypen, auf die dein Ergebnis hinweisen kann. Klicke auf einen, um zu sehen, was ihm wichtig ist.", pageTitle: "Politische Archetypen: die {n} Profile von 12 Axes | 12 Axes", pageDescription: "Lerne die {n} politischen Archetypen von 12 Axes kennen und was jedem in Politik, Gesellschaft und Wirtschaft wichtig ist. Finde deinen im kostenlosen Test." },
  fr: { title: "Archétypes politiques", lead: "Les {n} archétypes que peut indiquer ton résultat. Clique sur l’un d’eux pour voir ce qu’il défend.", pageTitle: "Archétypes politiques : les {n} profils de 12 Axes | 12 Axes", pageDescription: "Découvre les {n} archétypes politiques de 12 Axes et ce que chacun défend en politique, dans la société et en économie. Trouve le tien avec le test gratuit." },
  it: { title: "Archetipi politici", lead: "I {n} archetipi a cui può indicare il tuo risultato. Clicca su uno per vedere a cosa dà valore.", pageTitle: "Archetipi politici: i {n} profili di 12 Axes | 12 Axes", pageDescription: "Scopri i {n} archetipi politici di 12 Axes e a cosa dà valore ciascuno in politica, società ed economia. Trova il tuo con il test gratuito." },
  ru: { title: "Политические архетипы", lead: "{n} архетипов, на которые может указать ваш результат. Нажмите на любой, чтобы узнать, что он ценит.", pageTitle: "Политические архетипы: {n} профилей 12 Axes | 12 Axes", pageDescription: "Познакомьтесь с {n} политическими архетипами 12 Axes и тем, что каждый ценит в политике, обществе и экономике. Узнайте свой в бесплатном тесте." },
  zh: { title: "政治原型", lead: "测试结果可能指向的{n}种原型。点击任意一个，看看它看重什么。", pageTitle: "政治原型：12 Axes 的{n}种画像 | 12 Axes", pageDescription: "认识 12 Axes 的{n}种政治原型，了解它们在政治、社会和经济上看重什么。到免费测试中找出你的原型。" },
  hi: { title: "राजनीतिक आर्केटाइप", lead: "{n} आर्केटाइप जिनकी ओर आपका नतीजा इशारा कर सकता है। किसी पर क्लिक करके देखें कि वह किसे महत्व देता है।", pageTitle: "राजनीतिक आर्केटाइप: 12 Axes की {n} प्रोफ़ाइलें | 12 Axes", pageDescription: "12 Axes के {n} राजनीतिक आर्केटाइप जानें और देखें कि हर एक राजनीति, समाज और अर्थव्यवस्था में किसे महत्व देता है। मुफ़्त टेस्ट में अपना खोजें।" },
  ja: { title: "政治アーキタイプ", lead: "診断結果が示しうる{n}のアーキタイプ。クリックすると、何を大切にするかがわかります。", pageTitle: "政治アーキタイプ：12 Axesの{n}の人物像 | 12 Axes", pageDescription: "12 Axesの{n}の政治アーキタイプと、政治・社会・経済で大切にするものを紹介します。無料の診断で自分のアーキタイプを見つけましょう。" }
};

/** Textos da página /ideal-country; `{n}` é o número de países ideais. */
export const WIKI_IDEAL_COUNTRIES_TEXT: Record<WikiLang, { title: string; lead: string; pageTitle: string; pageDescription: string }> = {
  pt: { title: "País ideal", lead: "Os {n} países ideais que o resultado pode apontar para você. Clique em um para ver como é essa sociedade.", pageTitle: "Países ideais: as {n} sociedades do 12 Axes | 12 Axes", pageDescription: "Conheça os {n} países ideais do 12 Axes, sociedades imaginadas a partir das combinações dos 12 eixos políticos. Descubra o seu no teste grátis." },
  en: { title: "Ideal country", lead: "The {n} ideal countries your result can point to. Click one to see what that society is like.", pageTitle: "Ideal countries: the {n} societies of 12 Axes | 12 Axes", pageDescription: "Meet the {n} ideal countries of 12 Axes, imagined societies built from the combinations of the 12 political axes. Find yours in the free test." },
  es: { title: "País ideal", lead: "Los {n} países ideales a los que puede apuntar tu resultado. Haz clic en uno para ver cómo es esa sociedad.", pageTitle: "Países ideales: las {n} sociedades de 12 Axes | 12 Axes", pageDescription: "Conoce los {n} países ideales de 12 Axes, sociedades imaginadas a partir de las combinaciones de los 12 ejes políticos. Descubre el tuyo en el test gratuito." },
  de: { title: "Idealland", lead: "Die {n} Idealländer, auf die dein Ergebnis hinweisen kann. Klicke auf eines, um zu sehen, wie diese Gesellschaft aussieht.", pageTitle: "Idealländer: die {n} Gesellschaften von 12 Axes | 12 Axes", pageDescription: "Lerne die {n} Idealländer von 12 Axes kennen, erdachte Gesellschaften aus den Kombinationen der 12 politischen Achsen. Finde deines im kostenlosen Test." },
  fr: { title: "Pays idéal", lead: "Les {n} pays idéaux que peut indiquer ton résultat. Clique sur l’un d’eux pour voir à quoi ressemble cette société.", pageTitle: "Pays idéaux : les {n} sociétés de 12 Axes | 12 Axes", pageDescription: "Découvre les {n} pays idéaux de 12 Axes, des sociétés imaginées à partir des combinaisons des 12 axes politiques. Trouve le tien avec le test gratuit." },
  it: { title: "Paese ideale", lead: "I {n} paesi ideali a cui può indicare il tuo risultato. Clicca su uno per vedere com’è quella società.", pageTitle: "Paesi ideali: le {n} società di 12 Axes | 12 Axes", pageDescription: "Scopri i {n} paesi ideali di 12 Axes, società immaginate dalle combinazioni dei 12 assi politici. Trova il tuo con il test gratuito." },
  ru: { title: "Идеальная страна", lead: "{n} идеальных стран, на которые может указать ваш результат. Нажмите на любую, чтобы увидеть, каково это общество.", pageTitle: "Идеальные страны: {n} обществ 12 Axes | 12 Axes", pageDescription: "Познакомьтесь с {n} идеальными странами 12 Axes, вымышленными обществами, построенными из сочетаний 12 политических осей. Узнайте свою в бесплатном тесте." },
  zh: { title: "理想国家", lead: "测试结果可能指向的{n}个理想国家。点击任意一个，看看那是怎样的社会。", pageTitle: "理想国家：12 Axes 的{n}种社会 | 12 Axes", pageDescription: "认识 12 Axes 的{n}个理想国家，它们是根据12个政治轴的组合构想出的社会。到免费测试中找出你的理想国家。" },
  hi: { title: "आदर्श देश", lead: "{n} आदर्श देश जिनकी ओर आपका नतीजा इशारा कर सकता है। किसी पर क्लिक करके देखें कि वह समाज कैसा है।", pageTitle: "आदर्श देश: 12 Axes के {n} समाज | 12 Axes", pageDescription: "12 Axes के {n} आदर्श देश जानें, जो 12 राजनीतिक अक्षों के संयोजनों से गढ़े गए काल्पनिक समाज हैं। मुफ़्त टेस्ट में अपना खोजें।" },
  ja: { title: "理想の国", lead: "診断結果が示しうる{n}の理想の国。クリックすると、どんな社会かがわかります。", pageTitle: "理想の国：12 Axesの{n}の社会 | 12 Axes", pageDescription: "12の政治的な軸の組み合わせから構想した、12 Axesの{n}の理想の国を紹介します。無料の診断で自分の理想の国を見つけましょう。" }
};

/** Textos do botão "Filtrar" das listas. */
export interface WikiFilterText {
  title: string;
  archetype: string;
  clear: string;
  religion: string;
  regionLabel: string;
  /** Nomes curtos das regiões do resultado (global = Mundo todo). */
  regions: Record<'latam' | 'europe' | 'asia' | 'global', string>;
  era: string;
  current: string;
  historical: string;
  religions: Record<string, string>;
}

export const WIKI_FILTER_TEXT: Record<WikiLang, WikiFilterText> = {
  pt: { title: 'Filtrar', archetype: 'Arquétipo', clear: 'Limpar filtros', religion: 'Religião', era: 'Época', current: 'Atual', historical: 'Histórico', regionLabel: 'Região', regions: { latam: 'América Latina', europe: 'América do Norte e Europa', asia: 'Ásia e Austrália', global: 'Mundo todo' }, religions: { catholic: 'Catolicismo', protestant: 'Protestantismo', orthodox: 'Ortodoxia', sunni: 'Islã sunita', shia: 'Islã xiita', judaism: 'Judaísmo', buddhism: 'Budismo', hinduism: 'Hinduísmo', other: 'Outra', none: 'Sem religião' } },
  en: { title: 'Filter', archetype: 'Archetype', clear: 'Clear filters', religion: 'Religion', era: 'Era', current: 'Current', historical: 'Historical', regionLabel: 'Region', regions: { latam: 'Latin America', europe: 'North America and Europe', asia: 'Asia and Australia', global: 'The whole world' }, religions: { catholic: 'Catholicism', protestant: 'Protestantism', orthodox: 'Orthodoxy', sunni: 'Sunni Islam', shia: 'Shia Islam', judaism: 'Judaism', buddhism: 'Buddhism', hinduism: 'Hinduism', other: 'Other', none: 'No religion' } },
  es: { title: 'Filtrar', archetype: 'Arquetipo', clear: 'Limpiar filtros', religion: 'Religión', era: 'Época', current: 'Actual', historical: 'Histórico', regionLabel: 'Región', regions: { latam: 'América Latina', europe: 'América del Norte y Europa', asia: 'Asia y Australia', global: 'Todo el mundo' }, religions: { catholic: 'Catolicismo', protestant: 'Protestantismo', orthodox: 'Ortodoxia', sunni: 'Islam suní', shia: 'Islam chií', judaism: 'Judaísmo', buddhism: 'Budismo', hinduism: 'Hinduismo', other: 'Otra', none: 'Sin religión' } },
  de: { title: 'Filtern', archetype: 'Archetyp', clear: 'Filter löschen', religion: 'Religion', era: 'Epoche', current: 'Aktuell', historical: 'Historisch', regionLabel: 'Region', regions: { latam: 'Lateinamerika', europe: 'Nordamerika und Europa', asia: 'Asien und Australien', global: 'Die ganze Welt' }, religions: { catholic: 'Katholizismus', protestant: 'Protestantismus', orthodox: 'Orthodoxie', sunni: 'Sunnitischer Islam', shia: 'Schiitischer Islam', judaism: 'Judentum', buddhism: 'Buddhismus', hinduism: 'Hinduismus', other: 'Andere', none: 'Ohne Religion' } },
  it: { title: 'Filtra', archetype: 'Archetipo', clear: 'Cancella filtri', religion: 'Religione', era: 'Epoca', current: 'Attuale', historical: 'Storico', regionLabel: 'Regione', regions: { latam: 'America Latina', europe: 'Nord America ed Europa', asia: 'Asia e Australia', global: 'Tutto il mondo' }, religions: { catholic: 'Cattolicesimo', protestant: 'Protestantesimo', orthodox: 'Ortodossia', sunni: 'Islam sunnita', shia: 'Islam sciita', judaism: 'Ebraismo', buddhism: 'Buddhismo', hinduism: 'Induismo', other: 'Altra', none: 'Nessuna religione' } },
  ru: { title: 'Фильтр', archetype: 'Архетип', clear: 'Сбросить', religion: 'Религия', era: 'Эпоха', current: 'Современные', historical: 'Исторические', regionLabel: 'Регион', regions: { latam: 'Латинская Америка', europe: 'Северная Америка и Европа', asia: 'Азия и Австралия', global: 'Весь мир' }, religions: { catholic: 'Католицизм', protestant: 'Протестантизм', orthodox: 'Православие', sunni: 'Суннитский ислам', shia: 'Шиитский ислам', judaism: 'Иудаизм', buddhism: 'Буддизм', hinduism: 'Индуизм', other: 'Другая', none: 'Без религии' } },
  fr: { title: 'Filtrer', archetype: 'Archétype', clear: 'Effacer les filtres', religion: 'Religion', era: 'Époque', current: 'Actuel', historical: 'Historique', regionLabel: 'Région', regions: { latam: 'Amérique latine', europe: 'Amérique du Nord et Europe', asia: 'Asie et Australie', global: 'Le monde entier' }, religions: { catholic: 'Catholicisme', protestant: 'Protestantisme', orthodox: 'Orthodoxie', sunni: 'Islam sunnite', shia: 'Islam chiite', judaism: 'Judaïsme', buddhism: 'Bouddhisme', hinduism: 'Hindouisme', other: 'Autre', none: 'Sans religion' } },
  zh: { title: '筛选', archetype: '原型', clear: '清除筛选', religion: '宗教', era: '时代', current: '现今', historical: '历史', regionLabel: '地区', regions: { latam: '拉丁美洲', europe: '北美和欧洲', asia: '亚洲和澳大利亚', global: '全世界' }, religions: { catholic: '天主教', protestant: '新教', orthodox: '东正教', sunni: '伊斯兰教逊尼派', shia: '伊斯兰教什叶派', judaism: '犹太教', buddhism: '佛教', hinduism: '印度教', other: '其他', none: '无宗教' } },
  hi: { title: 'फ़िल्टर', archetype: 'आर्केटाइप', clear: 'फ़िल्टर हटाएँ', religion: 'धर्म', era: 'युग', current: 'मौजूदा', historical: 'ऐतिहासिक', regionLabel: 'क्षेत्र', regions: { latam: 'लैटिन अमेरिका', europe: 'उत्तरी अमेरिका और यूरोप', asia: 'एशिया और ऑस्ट्रेलिया', global: 'पूरी दुनिया' }, religions: { catholic: 'कैथोलिक', protestant: 'प्रोटेस्टेंट', orthodox: 'ऑर्थोडॉक्स', sunni: 'सुन्नी इस्लाम', shia: 'शिया इस्लाम', judaism: 'यहूदी धर्म', buddhism: 'बौद्ध धर्म', hinduism: 'हिंदू धर्म', other: 'अन्य', none: 'कोई धर्म नहीं' } },
  ja: { title: '絞り込み', archetype: 'アーキタイプ', clear: '絞り込みを解除', religion: '宗教', era: '時代', current: '現代', historical: '歴史上', regionLabel: '地域', regions: { latam: 'ラテンアメリカ', europe: '北米と欧州', asia: 'アジアと豪州', global: '全世界' }, religions: { catholic: 'カトリック', protestant: 'プロテスタント', orthodox: '正教会', sunni: 'イスラム教スンナ派', shia: 'イスラム教シーア派', judaism: 'ユダヤ教', buddhism: '仏教', hinduism: 'ヒンドゥー教', other: 'その他', none: '無宗教' } }
};


/** Lista e metadados da página de valores (/values): sem perfil individual, o cartão traz a descrição e as réguas. */
export interface WikiValuesText extends WikiListText {
  pageTitle: (count: number, categories: number) => string;
  pageDescription: (count: number, categories: number) => string;
}

export const WIKI_VALUES_TEXT: Record<WikiLang, WikiValuesText> = {
  pt: { title: 'Valores políticos', lead: (c) => `Todos os ${c} valores que o resultado pode apontar para você, em 8 categorias, com a posição de cada um nos eixos.`, search: 'Buscar valor', panel: 'Todos os valores', empty: 'Nenhum valor encontrado.', pageTitle: (c, k) => `Valores políticos: ${c} valores em ${k} categorias | 12 Axes`, pageDescription: (c, k) => `Todos os ${c} valores políticos do 12 Axes em ${k} categorias, com a posição de cada um nos eixos. Descubra os seus no teste, grátis.` },
  en: { title: 'Political values', lead: (c) => `All ${c} values your result can point to, in 8 categories, with each one's position on the axes.`, search: 'Search value', panel: 'All values', empty: 'No value found.', pageTitle: (c, k) => `Political values: ${c} values in ${k} categories | 12 Axes`, pageDescription: (c, k) => `All ${c} political values in 12 Axes across ${k} categories, with each one's position on the axes. Find yours in the free test.` },
  es: { title: 'Valores políticos', lead: (c) => `Los ${c} valores a los que puede apuntar tu resultado, en 8 categorías, con la posición de cada uno en los ejes.`, search: 'Buscar valor', panel: 'Todos los valores', empty: 'No se encontró ningún valor.', pageTitle: (c, k) => `Valores políticos: ${c} valores en ${k} categorías | 12 Axes`, pageDescription: (c, k) => `Los ${c} valores políticos de 12 Axes en ${k} categorías, con la posición de cada uno en los ejes. Descubre los tuyos en el test gratuito.` },
  de: { title: 'Politische Werte', lead: (c) => `Alle ${c} Werte, auf die dein Ergebnis hinweisen kann, in 8 Kategorien, mit der Position jedes Werts auf den Achsen.`, search: 'Wert suchen', panel: 'Alle Werte', empty: 'Kein Wert gefunden.', pageTitle: (c, k) => `Politische Werte: ${c} Werte in ${k} Kategorien | 12 Axes`, pageDescription: (c, k) => `Alle ${c} politischen Werte von 12 Axes in ${k} Kategorien, mit der Position jedes Werts auf den Achsen. Finde deine im kostenlosen Test.` },
  it: { title: 'Valori politici', lead: (c) => `Tutti i ${c} valori a cui può indicare il tuo risultato, in 8 categorie, con la posizione di ciascuno sugli assi.`, search: 'Cerca valore', panel: 'Tutti i valori', empty: 'Nessun valore trovato.', pageTitle: (c, k) => `Valori politici: ${c} valori in ${k} categorie | 12 Axes`, pageDescription: (c, k) => `Tutti i ${c} valori politici di 12 Axes in ${k} categorie, con la posizione di ciascuno sugli assi. Scopri i tuoi nel test gratuito.` },
  fr: { title: 'Valeurs politiques', lead: (c) => `Les ${c} valeurs que peut indiquer votre résultat, en 8 catégories, avec la position de chacune sur les axes.`, search: 'Chercher une valeur', panel: 'Toutes les valeurs', empty: 'Aucune valeur trouvée.', pageTitle: (c, k) => `Valeurs politiques : ${c} valeurs en ${k} catégories | 12 Axes`, pageDescription: (c, k) => `Les ${c} valeurs politiques de 12 Axes en ${k} catégories, avec la position de chacune sur les axes. Découvrez les vôtres dans le test gratuit.` },
  ru: { title: 'Политические ценности', lead: (c) => `Все ${c} ценностей, на которые может указать ваш результат, в 8 категориях, с положением каждой на осях.`, search: 'Искать ценность', panel: 'Все ценности', empty: 'Ничего не найдено.', pageTitle: (c, k) => `Политические ценности: ${c} ценностей в ${k} категориях | 12 Axes`, pageDescription: (c, k) => `Все ${c} политических ценностей 12 Axes в ${k} категориях, с положением каждой на осях. Узнайте свои в бесплатном тесте.` },
  zh: { title: '政治价值观', lead: (c) => `测试结果可能指向的${c}种价值观，分为8类，附各自在坐标轴上的位置。`, search: '搜索价值观', panel: '全部价值观', empty: '没有找到价值观。', pageTitle: (c, k) => `政治价值观：${k}类共${c}种 | 12 Axes`, pageDescription: (c, k) => `12 Axes的${c}种政治价值观，分为${k}类，附各自在坐标轴上的位置。到免费测试中找出你的价值观。` },
  hi: { title: 'राजनीतिक मूल्य', lead: (c) => `सभी ${c} मूल्य जिनकी ओर आपका नतीजा इशारा कर सकता है, 8 श्रेणियों में, अक्षों पर हर एक की स्थिति के साथ।`, search: 'मूल्य खोजें', panel: 'सभी मूल्य', empty: 'कोई मूल्य नहीं मिला।', pageTitle: (c, k) => `राजनीतिक मूल्य: ${k} श्रेणियों में ${c} मूल्य | 12 Axes`, pageDescription: (c, k) => `12 Axes के सभी ${c} राजनीतिक मूल्य ${k} श्रेणियों में, अक्षों पर हर एक की स्थिति के साथ। मुफ़्त टेस्ट में अपने मूल्य जानें।` },
  ja: { title: '政治的価値観', lead: (c) => `診断結果が示しうる${c}の価値観を8つの分類に分け、各軸での位置とともに紹介します。`, search: '価値観を検索', panel: 'すべての価値観', empty: '価値観が見つかりません。', pageTitle: (c, k) => `政治的価値観：${k}分類の${c}項目 | 12 Axes`, pageDescription: (c, k) => `12 Axesの${c}の政治的価値観を${k}分類に分け、各軸での位置とともに紹介します。無料の診断で自分の価値観を見つけましょう。` }
};
