// Nomes e textos dos países ideais nos idiomas que não são o português (o português fica em idealCountries.ts).
// Cada idioma tem os 19 países na mesma ordem de IDEAL_COUNTRIES; a descrição é `prefix` + o texto do país.
import type { Lang } from '../i18n';
import { IDEAL_COUNTRIES, type IdealCountry } from './idealCountries';

export interface IdealCountryLabels {
  /** Título da seção. */
  title: string;
  /** Rótulo no menu lateral. */
  nav: string;
  /** Texto do botão de compartilhar. */
  share: string;
  /** Título da seção nas páginas da wiki, onde o país é uma estimativa a partir do perfil. */
  approx: string;
}

export const IDEAL_COUNTRY_LABELS: Record<Lang, IdealCountryLabels> = {
  pt: { title: 'Seu país ideal', nav: 'País ideal', share: 'Compartilhar país ideal', approx: 'País ideal aproximado' },
  en: { title: 'Your ideal country', nav: 'Ideal country', share: 'Share ideal country', approx: 'Approximate ideal country' },
  es: { title: 'Tu país ideal', nav: 'País ideal', share: 'Compartir país ideal', approx: 'País ideal aproximado' },
  de: { title: 'Dein Idealland', nav: 'Idealland', share: 'Idealland teilen', approx: 'Ungefähres Idealland' },
  fr: { title: 'Ton pays idéal', nav: 'Pays idéal', share: 'Partager le pays idéal', approx: 'Pays idéal approximatif' },
  it: { title: 'Il tuo paese ideale', nav: 'Paese ideale', share: 'Condividi paese ideale', approx: 'Paese ideale approssimativo' },
  ru: { title: 'Ваша идеальная страна', nav: 'Идеальная страна', share: 'Поделиться идеальной страной', approx: 'Приблизительная идеальная страна' },
  zh: { title: '你的理想国家', nav: '理想国家', share: '分享理想国家', approx: '近似理想国家' },
  hi: { title: 'आपका आदर्श देश', nav: 'आदर्श देश', share: 'आदर्श देश साझा करें', approx: 'अनुमानित आदर्श देश' },
  ja: { title: 'あなたの理想の国', nav: '理想の国', share: '理想の国を共有', approx: '近い理想の国' }
};

/** Ordem de IDEAL_COUNTRIES: nome e fim da frase de cada país. */
type Items = [name: string, tail: string][];

interface IdealCountryLanguage {
  prefix: string;
  items: Items;
}

const EN: IdealCountryLanguage = {
  prefix: 'Your ideas describe someone who longs for a society ',
  items: [
    ['Cyberpunk Government Corporation', 'that works like a large technocratic corporation: efficient, driven by merit and innovation, where the state manages and the market decides.'],
    ['Libertarian Private City', 'that works like a city of free contracts: no heavy taxes or bureaucracy, where everyone decides about their own life and the market settles almost everything.'],
    ['Confederation of Free Cantons', 'that works as a federation of autonomous communities: power close to the people who live there, low taxes, local traditions respected and voluntary cooperation among the cantons.'],
    ['Federation of Free Communes', 'without bosses or masters, where life is decided in assemblies, work is shared and each person’s freedom counts as much as everyone’s.'],
    ['Confederation of Green Territories', 'that works in harmony with nature: self-governing communities, local and sustainable production, collective decisions and technology used with caution, serving the territory rather than profit.'],
    ['State of Collective Progress', 'planned in favor of workers: industry and land under collective ownership, the state directing the economy and progress measured by what reaches everyone.'],
    ['State of National Development', 'led by a strong, unified state: long-term planning, great public works, order and stability, with the nation ahead of the individual.'],
    ['Popular Justice Front', 'that works for the people: a living democracy, guaranteed social rights, redistributed wealth and a state that protects the poor from the powerful.'],
    ['Common Good Community', 'that works as a community of solidarity: family, work and faith as pillars, cooperation instead of competition and the good of all above the profit of a few.'],
    ['Republic of Social Welfare', 'that works with health, education and protection for everyone: stable democracy, guaranteed rights, a regulated market and a state that cares without suffocating.'],
    ['Federation of Conservative Prosperity', 'that prospers through work, property and free enterprise, keeping the values of family, faith and tradition as its foundation.'],
    ['Union of the Sovereign Homeland', 'that values national identity: borders and decisions in the nation’s own hands, culture and customs preserved and the economy serving those born and living there.'],
    ['Empire of Divine Order', 'ordered by sacred principles: strong authority, faith present in public life, hierarchy and traditional customs as the foundation of peace and morality.'],
    ['League of Traditional Kingdoms', 'of traditional kingdoms and communities united by ancient loyalties: local autonomy, monarchies and inherited customs, with power divided rather than concentrated.'],
    ['Empire of Eternal Tradition', 'of lasting greatness: strong, centralized authority, tradition and continuity as the source of legitimacy and a nation with weight and pride in the world.'],
    ['Republic of Civic Balance', 'that works through balance: stable institutions, democracy, market and state in the right measure, and change made gradually and by agreement.'],
    ['Atlantic Liberty Alliance', 'open and aligned with the West: free market, liberal democracy, security guaranteed by alliances and cooperation with the great democracies.'],
    ['Republic of Social Sovereignty', 'in which the state steers development on behalf of the people: economic sovereignty, strategic companies and resources in the nation’s hands and social protection as the foundation.'],
    ['Kingdom of the Fatherly Nation', 'guided by an authority that looks after its people like a father: the ruler protects, provides and guides, tradition sets the course and the people repay with loyalty.']
  ]
};

const ES: IdealCountryLanguage = {
  prefix: 'Tus ideas describen a alguien que anhela una sociedad ',
  items: [
    ['Corporación Gubernamental Cyberpunk', 'que funcione como una gran corporación tecnocrática: eficiente, guiada por el mérito y la innovación, en la que el Estado gestiona y el mercado decide.'],
    ['Ciudad Privada Libertaria', 'que funcione como una ciudad de contratos libres: sin impuestos pesados ni burocracia, en la que cada uno decide sobre su propia vida y el mercado resuelve casi todo.'],
    ['Confederación de los Cantones Libres', 'que funcione como una federación de comunidades autónomas: poder cerca de quien vive allí, impuestos bajos, tradiciones locales respetadas y cooperación voluntaria entre los cantones.'],
    ['Federación de las Comunas Libres', 'sin jefes ni patrones, en la que la vida se decide en asambleas, el trabajo se comparte y la libertad de cada uno vale tanto como la de todos.'],
    ['Confederación de los Territorios Verdes', 'que funcione en armonía con la naturaleza: comunidades autogobernadas, producción local y sostenible, decisiones colectivas y tecnología usada con cautela, al servicio del territorio y no del lucro.'],
    ['Estado del Progreso Colectivo', 'planificada a favor de los trabajadores: industria y tierra de propiedad colectiva, el Estado dirigiendo la economía y el progreso medido por lo que llega a todos.'],
    ['Estado de Desarrollo Nacional', 'conducida por un Estado fuerte y unificado: planificación a largo plazo, grandes obras, orden y estabilidad, con la nación por delante del individuo.'],
    ['Frente de la Justicia Popular', 'que funcione a favor del pueblo: democracia viva, derechos sociales garantizados, riqueza redistribuida y un Estado que protege a los más pobres frente a los más poderosos.'],
    ['Comunidad del Bien Común', 'que funcione como una comunidad solidaria: familia, trabajo y fe como pilares, cooperación en lugar de competencia y el bien de todos por encima del lucro de unos pocos.'],
    ['República del Bienestar Social', 'que funcione con salud, educación y protección para todos: democracia estable, derechos garantizados, mercado regulado y un Estado que cuida sin asfixiar.'],
    ['Federación de la Prosperidad Conservadora', 'que prospere por el trabajo, la propiedad y la libre iniciativa, manteniendo los valores de la familia, la fe y la tradición como base.'],
    ['Unión de la Patria Soberana', 'que valore la identidad nacional: fronteras y decisiones en manos de la propia nación, cultura y costumbres preservadas y la economía al servicio de quien nació y vive allí.'],
    ['Imperio del Orden Divino', 'ordenada por principios sagrados: autoridad fuerte, fe presente en la vida pública, jerarquía y costumbres tradicionales como fundamento de la paz y la moral.'],
    ['Liga de los Reinos Tradicionales', 'de reinos y comunidades tradicionales unidos por lealtades antiguas: autonomía local, monarquías y costumbres heredadas, con el poder dividido en lugar de concentrado.'],
    ['Imperio de la Tradición Eterna', 'de grandeza duradera: autoridad fuerte y centralizada, tradición y continuidad como fuente de legitimidad y una nación con peso y orgullo en el mundo.'],
    ['República del Equilibrio Cívico', 'que funcione por el equilibrio: instituciones estables, democracia, mercado y Estado en su justa medida y cambios hechos poco a poco y por acuerdo.'],
    ['Alianza de la Libertad Atlántica', 'abierta y alineada con Occidente: libre mercado, democracia liberal, seguridad garantizada por alianzas y cooperación con las grandes democracias.'],
    ['República de la Soberanía Social', 'en la que el Estado dirige el desarrollo en nombre del pueblo: soberanía económica, empresas y recursos estratégicos en manos de la nación y protección social como base.'],
    ['Reino de la Nación Paterna', 'guiada por una autoridad que cuida de su pueblo como un padre: el gobernante protege, provee y orienta, la tradición marca el rumbo y el pueblo corresponde con lealtad.']
  ]
};

const DE: IdealCountryLanguage = {
  prefix: 'Deine Ideen beschreiben jemanden, der sich eine Gesellschaft wünscht, ',
  items: [
    ['Cyberpunk-Regierungskonzern', 'die wie ein großer technokratischer Konzern funktioniert: effizient, von Leistung und Innovation geleitet, in der der Staat verwaltet und der Markt entscheidet.'],
    ['Libertäre Privatstadt', 'die wie eine Stadt freier Verträge funktioniert: ohne hohe Steuern und Bürokratie, in der jeder über sein eigenes Leben entscheidet und der Markt fast alles regelt.'],
    ['Konföderation der Freien Kantone', 'die wie ein Bund autonomer Gemeinschaften funktioniert: Macht nah bei den Menschen vor Ort, niedrige Steuern, geachtete lokale Traditionen und freiwillige Zusammenarbeit der Kantone.'],
    ['Föderation der Freien Kommunen', 'in der es keine Chefs und Herren gibt, das Leben in Versammlungen entschieden wird, Arbeit geteilt wird und die Freiheit jedes Einzelnen so viel zählt wie die aller.'],
    ['Konföderation der Grünen Territorien', 'die im Einklang mit der Natur funktioniert: selbstverwaltete Gemeinschaften, lokale und nachhaltige Produktion, kollektive Entscheidungen und vorsichtig eingesetzte Technologie, die dem Gebiet dient und nicht dem Profit.'],
    ['Staat des Kollektiven Fortschritts', 'die zugunsten der Arbeiter geplant ist: Industrie und Boden in Gemeinbesitz, der Staat lenkt die Wirtschaft, und Fortschritt wird daran gemessen, was bei allen ankommt.'],
    ['Staat der Nationalen Entwicklung', 'die von einem starken, einheitlichen Staat geführt wird: langfristige Planung, große Bauvorhaben, Ordnung und Stabilität, mit der Nation vor dem Einzelnen.'],
    ['Front der Volksgerechtigkeit', 'die für das Volk funktioniert: lebendige Demokratie, garantierte soziale Rechte, umverteilter Reichtum und ein Staat, der die Ärmsten vor den Mächtigsten schützt.'],
    ['Gemeinschaft des Gemeinwohls', 'die als solidarische Gemeinschaft funktioniert: Familie, Arbeit und Glaube als Säulen, Zusammenarbeit statt Wettbewerb und das Wohl aller über dem Gewinn weniger.'],
    ['Republik der Sozialen Wohlfahrt', 'die mit Gesundheit, Bildung und Schutz für alle funktioniert: stabile Demokratie, garantierte Rechte, ein regulierter Markt und ein Staat, der sich kümmert, ohne zu erdrücken.'],
    ['Föderation des Konservativen Wohlstands', 'die durch Arbeit, Eigentum und freies Unternehmertum gedeiht und die Werte von Familie, Glaube und Tradition als Fundament bewahrt.'],
    ['Union des Souveränen Vaterlands', 'die die nationale Identität achtet: Grenzen und Entscheidungen in den Händen der Nation selbst, Kultur und Bräuche bewahrt und eine Wirtschaft, die denen dient, die dort geboren sind und leben.'],
    ['Reich der Göttlichen Ordnung', 'die von heiligen Prinzipien geordnet ist: starke Autorität, Glaube im öffentlichen Leben, Hierarchie und überlieferte Sitten als Grundlage von Frieden und Moral.'],
    ['Liga der Traditionellen Königreiche', 'die aus traditionellen Königreichen und Gemeinschaften besteht, verbunden durch alte Loyalitäten: lokale Autonomie, Monarchien und überkommene Sitten, mit geteilter statt konzentrierter Macht.'],
    ['Reich der Ewigen Tradition', 'die sich durch dauerhafte Größe auszeichnet: starke, zentralisierte Autorität, Tradition und Kontinuität als Quelle der Legitimität und eine Nation mit Gewicht und Stolz in der Welt.'],
    ['Republik des Bürgerlichen Gleichgewichts', 'die durch Ausgleich funktioniert: stabile Institutionen, Demokratie, Markt und Staat im richtigen Maß und Veränderungen, die schrittweise und im Einvernehmen geschehen.'],
    ['Allianz der Atlantischen Freiheit', 'die offen und mit dem Westen verbunden ist: freier Markt, liberale Demokratie, durch Bündnisse gesicherte Sicherheit und Zusammenarbeit mit den großen Demokratien.'],
    ['Republik der Sozialen Souveränität', 'in der der Staat die Entwicklung im Namen des Volkes steuert: wirtschaftliche Souveränität, strategische Unternehmen und Ressourcen in der Hand der Nation und sozialer Schutz als Grundlage.'],
    ['Königreich der Väterlichen Nation', 'die von einer Autorität geleitet wird, die für ihr Volk sorgt wie ein Vater: Der Herrscher schützt, versorgt und weist die Richtung, die Tradition gibt den Kurs vor, und das Volk dankt es mit Treue.']
  ]
};

const FR: IdealCountryLanguage = {
  prefix: 'Tes idées décrivent quelqu’un qui aspire à une société ',
  items: [
    ['Corporation Gouvernementale Cyberpunk', 'qui fonctionne comme une grande corporation technocratique : efficace, guidée par le mérite et l’innovation, où l’État gère et le marché décide.'],
    ['Cité Privée Libertarienne', 'qui fonctionne comme une cité de contrats libres : sans lourds impôts ni bureaucratie, où chacun décide de sa propre vie et où le marché règle presque tout.'],
    ['Confédération des Cantons Libres', 'qui fonctionne comme une fédération de communautés autonomes : un pouvoir proche de ceux qui y vivent, des impôts bas, des traditions locales respectées et une coopération volontaire entre les cantons.'],
    ['Fédération des Communes Libres', 'sans chefs ni patrons, où la vie se décide en assemblées, où le travail est partagé et où la liberté de chacun vaut autant que celle de tous.'],
    ['Confédération des Territoires Verts', 'qui fonctionne en harmonie avec la nature : des communautés autogérées, une production locale et durable, des décisions collectives et une technologie utilisée avec prudence, au service du territoire et non du profit.'],
    ['État du Progrès Collectif', 'planifiée en faveur des travailleurs : industrie et terre en propriété collective, l’État dirigeant l’économie et le progrès mesuré à ce qui parvient à tous.'],
    ['État de Développement National', 'conduite par un État fort et unifié : planification à long terme, grands travaux, ordre et stabilité, avec la nation avant l’individu.'],
    ['Front de la Justice Populaire', 'qui fonctionne en faveur du peuple : une démocratie vivante, des droits sociaux garantis, une richesse redistribuée et un État qui protège les plus pauvres contre les plus puissants.'],
    ['Communauté du Bien Commun', 'qui fonctionne comme une communauté solidaire : la famille, le travail et la foi comme piliers, la coopération plutôt que la concurrence et le bien de tous au-dessus du profit de quelques-uns.'],
    ['République du Bien-Être Social', 'qui fonctionne avec la santé, l’éducation et la protection pour tous : une démocratie stable, des droits garantis, un marché régulé et un État qui prend soin sans étouffer.'],
    ['Fédération de la Prospérité Conservatrice', 'qui prospère par le travail, la propriété et la libre entreprise, en gardant les valeurs de la famille, de la foi et de la tradition pour base.'],
    ['Union de la Patrie Souveraine', 'qui valorise l’identité nationale : frontières et décisions aux mains de la nation elle-même, culture et coutumes préservées et une économie au service de ceux qui y sont nés et y vivent.'],
    ['Empire de l’Ordre Divin', 'ordonnée par des principes sacrés : une autorité forte, la foi présente dans la vie publique, la hiérarchie et les coutumes traditionnelles comme fondement de la paix et de la morale.'],
    ['Ligue des Royaumes Traditionnels', 'de royaumes et de communautés traditionnels unis par d’anciennes loyautés : autonomie locale, monarchies et coutumes héritées, avec un pouvoir divisé plutôt que concentré.'],
    ['Empire de la Tradition Éternelle', 'd’une grandeur durable : une autorité forte et centralisée, la tradition et la continuité comme source de légitimité et une nation qui pèse et qui est fière dans le monde.'],
    ['République de l’Équilibre Civique', 'qui fonctionne par l’équilibre : des institutions stables, la démocratie, le marché et l’État dans la juste mesure, et des changements menés peu à peu et par accord.'],
    ['Alliance de la Liberté Atlantique', 'ouverte et alignée sur l’Occident : libre marché, démocratie libérale, sécurité garantie par des alliances et coopération avec les grandes démocraties.'],
    ['République de la Souveraineté Sociale', 'où l’État dirige le développement au nom du peuple : souveraineté économique, entreprises et ressources stratégiques aux mains de la nation et protection sociale comme base.'],
    ['Royaume de la Nation Paternelle', 'guidée par une autorité qui prend soin de son peuple comme un père : le gouvernant protège, pourvoit et oriente, la tradition donne le cap et le peuple répond par la loyauté.']
  ]
};

const IT: IdealCountryLanguage = {
  prefix: 'Le tue idee descrivono qualcuno che aspira a una società ',
  items: [
    ['Corporazione Governativa Cyberpunk', 'che funzioni come una grande corporazione tecnocratica: efficiente, guidata da merito e innovazione, in cui lo Stato gestisce e il mercato decide.'],
    ['Città Privata Libertaria', 'che funzioni come una città di contratti liberi: senza tasse pesanti né burocrazia, in cui ognuno decide della propria vita e il mercato risolve quasi tutto.'],
    ['Confederazione dei Cantoni Liberi', 'che funzioni come una federazione di comunità autonome: potere vicino a chi vive lì, tasse basse, tradizioni locali rispettate e cooperazione volontaria tra i cantoni.'],
    ['Federazione delle Comuni Libere', 'senza capi né padroni, in cui la vita si decide in assemblea, il lavoro è condiviso e la libertà di ciascuno vale quanto quella di tutti.'],
    ['Confederazione dei Territori Verdi', 'che funzioni in armonia con la natura: comunità autogovernate, produzione locale e sostenibile, decisioni collettive e tecnologia usata con cautela, al servizio del territorio e non del profitto.'],
    ['Stato del Progresso Collettivo', 'pianificata a favore dei lavoratori: industria e terra di proprietà collettiva, lo Stato che dirige l’economia e il progresso misurato da ciò che arriva a tutti.'],
    ['Stato di Sviluppo Nazionale', 'guidata da uno Stato forte e unito: pianificazione a lungo termine, grandi opere, ordine e stabilità, con la nazione prima dell’individuo.'],
    ['Fronte della Giustizia Popolare', 'che funzioni a favore del popolo: democrazia viva, diritti sociali garantiti, ricchezza redistribuita e uno Stato che protegge i più poveri dai più potenti.'],
    ['Comunità del Bene Comune', 'che funzioni come una comunità solidale: famiglia, lavoro e fede come pilastri, cooperazione al posto della competizione e il bene di tutti sopra il profitto di pochi.'],
    ['Repubblica del Benessere Sociale', 'che funzioni con salute, istruzione e protezione per tutti: democrazia stabile, diritti garantiti, mercato regolato e uno Stato che si prende cura senza soffocare.'],
    ['Federazione della Prosperità Conservatrice', 'che prosperi grazie al lavoro, alla proprietà e alla libera iniziativa, mantenendo i valori della famiglia, della fede e della tradizione come base.'],
    ['Unione della Patria Sovrana', 'che valorizzi l’identità nazionale: confini e decisioni nelle mani della nazione stessa, cultura e costumi preservati ed economia al servizio di chi è nato e vive lì.'],
    ['Impero dell’Ordine Divino', 'ordinata da principi sacri: autorità forte, fede presente nella vita pubblica, gerarchia e costumi tradizionali come fondamento della pace e della morale.'],
    ['Lega dei Regni Tradizionali', 'di regni e comunità tradizionali uniti da antiche lealtà: autonomia locale, monarchie e costumi ereditati, con il potere diviso anziché concentrato.'],
    ['Impero della Tradizione Eterna', 'di grandezza duratura: autorità forte e centralizzata, tradizione e continuità come fonte di legittimità e una nazione con peso e orgoglio nel mondo.'],
    ['Repubblica dell’Equilibrio Civico', 'che funzioni per equilibrio: istituzioni stabili, democrazia, mercato e Stato nella giusta misura e cambiamenti fatti a poco a poco e per accordo.'],
    ['Alleanza della Libertà Atlantica', 'aperta e allineata all’Occidente: libero mercato, democrazia liberale, sicurezza garantita da alleanze e cooperazione con le grandi democrazie.'],
    ['Repubblica della Sovranità Sociale', 'in cui lo Stato guida lo sviluppo a nome del popolo: sovranità economica, imprese e risorse strategiche nelle mani della nazione e protezione sociale come base.'],
    ['Regno della Nazione Paterna', 'guidata da un’autorità che si prende cura del suo popolo come un padre: il governante protegge, provvede e orienta, la tradizione indica la rotta e il popolo ricambia con lealtà.']
  ]
};

const RU: IdealCountryLanguage = {
  prefix: 'Ваши идеи описывают человека, который стремится к обществу, ',
  items: [
    ['Киберпанк-корпорация-государство', 'которое работает как крупная технократическая корпорация: эффективное, основанное на заслугах и инновациях, где государство управляет, а рынок решает.'],
    ['Либертарианский частный город', 'которое работает как город свободных контрактов: без тяжёлых налогов и бюрократии, где каждый решает за свою жизнь сам, а рынок решает почти всё.'],
    ['Конфедерация свободных кантонов', 'которое устроено как федерация самоуправляемых общин: власть рядом с теми, кто там живёт, низкие налоги, уважение к местным традициям и добровольное сотрудничество кантонов.'],
    ['Федерация свободных коммун', 'без начальников и хозяев, где жизнь решается на собраниях, труд общий, а свобода каждого значит столько же, сколько свобода всех.'],
    ['Конфедерация зелёных территорий', 'которое живёт в согласии с природой: самоуправляемые общины, местное устойчивое производство, коллективные решения и осторожное использование технологий на службе территории, а не прибыли.'],
    ['Государство коллективного прогресса', 'которое планируется в интересах трудящихся: промышленность и земля в коллективной собственности, государство направляет экономику, а прогресс измеряется тем, что доходит до каждого.'],
    ['Государство национального развития', 'которым управляет сильное единое государство: долгосрочное планирование, большие стройки, порядок и стабильность, а нация стоит впереди личности.'],
    ['Фронт народной справедливости', 'которое работает на народ: живая демократия, гарантированные социальные права, перераспределённое богатство и государство, защищающее бедных от сильных.'],
    ['Сообщество общего блага', 'которое живёт как солидарная община: семья, труд и вера как опоры, сотрудничество вместо конкуренции и благо всех выше прибыли немногих.'],
    ['Республика социального благополучия', 'которое обеспечивает всем здоровье, образование и защиту: стабильная демократия, гарантированные права, регулируемый рынок и государство, которое заботится, не душа.'],
    ['Федерация консервативного процветания', 'которое процветает благодаря труду, собственности и свободному предпринимательству, сохраняя в основе ценности семьи, веры и традиции.'],
    ['Союз суверенной родины', 'которое дорожит национальной идентичностью: границы и решения в руках самой нации, сохранённые культура и обычаи и экономика на службе тех, кто там родился и живёт.'],
    ['Империя божественного порядка', 'которое упорядочено священными принципами: сильная власть, вера в общественной жизни, иерархия и традиционные обычаи как основа мира и нравственности.'],
    ['Лига традиционных королевств', 'которое состоит из традиционных королевств и общин, объединённых древней верностью: местная автономия, монархии и унаследованные обычаи, а власть разделена, а не сосредоточена.'],
    ['Империя вечной традиции', 'которое отличается долговечным величием: сильная централизованная власть, традиция и преемственность как источник легитимности и нация, имеющая вес и гордость в мире.'],
    ['Республика гражданского равновесия', 'которое держится на равновесии: устойчивые институты, демократия, рынок и государство в должной мере, а перемены происходят постепенно и по согласию.'],
    ['Союз атлантической свободы', 'которое открыто и ориентировано на Запад: свободный рынок, либеральная демократия, безопасность, обеспеченная союзами, и сотрудничество с крупными демократиями.'],
    ['Республика социального суверенитета', 'в котором государство ведёт развитие от имени народа: экономический суверенитет, стратегические предприятия и ресурсы в руках нации и социальная защита как основа.'],
    ['Королевство отеческой нации', 'которым руководит власть, заботящаяся о своём народе как отец: правитель защищает, обеспечивает и направляет, традиция задаёт курс, а народ отвечает верностью.']
  ]
};

const ZH: IdealCountryLanguage = {
  prefix: '你的想法描绘出一个向往这样一种社会的人：',
  items: [
    ['赛博朋克政府公司', '它像一家大型技术官僚公司那样运转：高效，以功绩和创新为导向，国家负责管理，市场负责决定。'],
    ['自由意志主义私人城市', '它像一座自由契约之城那样运转：没有沉重的税负和官僚主义，每个人自己决定自己的生活，市场解决几乎一切。'],
    ['自由州邦联', '它像一个自治社区的联邦那样运转：权力靠近当地居民，税收低，尊重地方传统，各州之间自愿合作。'],
    ['自由公社联盟', '没有老板和主人，生活由集会决定，劳动共享，每个人的自由与所有人的自由同等重要。'],
    ['绿色领地邦联', '它与自然和谐共处：社区自治，本地可持续生产，集体决策，谨慎地使用技术，服务于土地而不是利润。'],
    ['集体进步国', '它为劳动者而规划：工业和土地归集体所有，由国家指导经济，进步以惠及所有人的程度来衡量。'],
    ['国家发展国', '它由强大而统一的国家领导：长期规划、大型工程、秩序与稳定，国家高于个人。'],
    ['人民正义阵线', '它为人民而运转：民主充满活力，社会权利有保障，财富得到再分配，国家保护穷人免受权势者侵害。'],
    ['共同福祉共同体', '它像一个互助的共同体那样运转：以家庭、劳动和信仰为支柱，以合作取代竞争，全体的福祉高于少数人的利润。'],
    ['社会福利共和国', '它让所有人都享有健康、教育和保障：民主稳定，权利有保障，市场受到监管，国家关怀而不窒息。'],
    ['保守繁荣联邦', '它靠劳动、财产和自由经营而繁荣，并以家庭、信仰和传统的价值为根基。'],
    ['主权祖国联盟', '它重视民族认同：边界和决策掌握在本国手中，文化和习俗得到保护，经济服务于在那里出生和生活的人。'],
    ['神圣秩序帝国', '它由神圣的原则来规范：权威强大，信仰出现在公共生活中，等级与传统习俗是和平与道德的基础。'],
    ['传统王国联盟', '它由传统王国和社区组成，以古老的忠诚相连：地方自治，君主制和世代相传的习俗，权力分散而非集中。'],
    ['永恒传统帝国', '它拥有持久的伟大：权威强大而集中，以传统和延续作为合法性的来源，是一个在世界上举足轻重而自豪的国家。'],
    ['公民平衡共和国', '它靠平衡运转：制度稳定，民主、市场与国家各得其所，变革循序渐进、通过协商完成。'],
    ['大西洋自由联盟', '它开放并与西方站在一起：自由市场、自由民主，安全由联盟保障，并与主要民主国家合作。'],
    ['社会主权共和国', '国家代表人民引导发展：经济主权，战略性企业和资源掌握在国家手中，以社会保障为基础。'],
    ['父性之国王国', '它由一位像父亲一样照顾子民的权威来引领：统治者保护、供养并指引方向，传统确定航向，人民以忠诚回报。']
  ]
};

const HI: IdealCountryLanguage = {
  prefix: 'आपके विचार ऐसे व्यक्ति को दर्शाते हैं जो ऐसे समाज की चाह रखता है ',
  items: [
    ['साइबरपंक सरकारी निगम', 'जो एक बड़े तकनीकी-प्रशासनिक निगम की तरह चले: कुशल, योग्यता और नवाचार से संचालित, जहाँ राज्य प्रबंधन करे और बाज़ार तय करे।'],
    ['स्वतंत्रतावादी निजी नगर', 'जो स्वतंत्र अनुबंधों के नगर की तरह चले: भारी कर और नौकरशाही के बिना, जहाँ हर कोई अपने जीवन का फ़ैसला खुद करे और बाज़ार लगभग हर चीज़ सुलझा दे।'],
    ['स्वतंत्र कैंटनों का संघ', 'जो स्वायत्त समुदायों के महासंघ की तरह चले: सत्ता वहाँ रहने वालों के पास, कम कर, स्थानीय परंपराओं का सम्मान और कैंटनों के बीच स्वैच्छिक सहयोग।'],
    ['स्वतंत्र कम्यूनों का महासंघ', 'जिसमें न कोई मालिक हो न कोई आका, जीवन का फ़ैसला सभाओं में हो, काम साझा हो और हर व्यक्ति की स्वतंत्रता सबकी स्वतंत्रता जितनी ही मायने रखे।'],
    ['हरित क्षेत्रों का संघ', 'जो प्रकृति के साथ सामंजस्य में चले: स्व-शासित समुदाय, स्थानीय और टिकाऊ उत्पादन, सामूहिक निर्णय और सावधानी से इस्तेमाल की गई तकनीक, जो मुनाफ़े की नहीं बल्कि क्षेत्र की सेवा करे।'],
    ['सामूहिक प्रगति राज्य', 'जो मज़दूरों के पक्ष में नियोजित हो: उद्योग और ज़मीन पर सामूहिक स्वामित्व, राज्य द्वारा अर्थव्यवस्था का संचालन और प्रगति का पैमाना यह कि वह सब तक कितनी पहुँची।'],
    ['राष्ट्रीय विकास राज्य', 'जिसका नेतृत्व एक मज़बूत और एकजुट राज्य करे: दीर्घकालिक योजना, बड़े निर्माण कार्य, व्यवस्था और स्थिरता, और राष्ट्र व्यक्ति से आगे।'],
    ['जन न्याय मोर्चा', 'जो जनता के पक्ष में चले: जीवंत लोकतंत्र, सुनिश्चित सामाजिक अधिकार, पुनर्वितरित संपत्ति और ऐसा राज्य जो ग़रीबों को ताक़तवरों से बचाए।'],
    ['साझा हित समुदाय', 'जो एक एकजुट समुदाय की तरह चले: परिवार, काम और आस्था स्तंभ के रूप में, प्रतिस्पर्धा की जगह सहयोग और कुछ लोगों के मुनाफ़े से ऊपर सबका भला।'],
    ['सामाजिक कल्याण गणराज्य', 'जो सबके लिए स्वास्थ्य, शिक्षा और सुरक्षा के साथ चले: स्थिर लोकतंत्र, सुनिश्चित अधिकार, नियंत्रित बाज़ार और ऐसा राज्य जो देखभाल करे पर दम न घोंटे।'],
    ['रूढ़िवादी समृद्धि महासंघ', 'जो मेहनत, संपत्ति और मुक्त उद्यम से फले-फूले और परिवार, आस्था तथा परंपरा के मूल्यों को आधार बनाए रखे।'],
    ['संप्रभु मातृभूमि संघ', 'जो राष्ट्रीय पहचान को महत्व दे: सीमाएँ और फ़ैसले राष्ट्र के अपने हाथों में, संस्कृति और रीति-रिवाज सुरक्षित और अर्थव्यवस्था उनकी सेवा में जो वहाँ जन्मे और रहते हैं।'],
    ['दैवी व्यवस्था साम्राज्य', 'जो पवित्र सिद्धांतों से व्यवस्थित हो: मज़बूत सत्ता, सार्वजनिक जीवन में आस्था, श्रेणीक्रम और पारंपरिक रीति-रिवाज शांति और नैतिकता की नींव के रूप में।'],
    ['पारंपरिक राज्यों की लीग', 'जो प्राचीन निष्ठाओं से जुड़े पारंपरिक राज्यों और समुदायों का हो: स्थानीय स्वायत्तता, राजतंत्र और विरासत में मिले रीति-रिवाज, और सत्ता केंद्रित नहीं बल्कि बँटी हुई।'],
    ['शाश्वत परंपरा साम्राज्य', 'जो स्थायी महानता वाला हो: मज़बूत और केंद्रीकृत सत्ता, वैधता के स्रोत के रूप में परंपरा और निरंतरता, और दुनिया में वज़न और गौरव वाला राष्ट्र।'],
    ['नागरिक संतुलन गणराज्य', 'जो संतुलन से चले: स्थिर संस्थाएँ, लोकतंत्र, बाज़ार और राज्य सही अनुपात में, और बदलाव धीरे-धीरे तथा सहमति से।'],
    ['अटलांटिक स्वतंत्रता गठबंधन', 'जो खुला हो और पश्चिम के साथ जुड़ा हो: मुक्त बाज़ार, उदार लोकतंत्र, गठबंधनों से सुरक्षित सुरक्षा और बड़े लोकतंत्रों के साथ सहयोग।'],
    ['सामाजिक संप्रभुता गणराज्य', 'जिसमें राज्य जनता की ओर से विकास को दिशा दे: आर्थिक संप्रभुता, रणनीतिक कंपनियाँ और संसाधन राष्ट्र के हाथ में और सामाजिक सुरक्षा आधार के रूप में।'],
    ['पितृवत राष्ट्र का राज्य', 'जिसका मार्गदर्शन ऐसी सत्ता करे जो अपनी प्रजा की देखभाल पिता की तरह करे: शासक रक्षा करे, पालन करे और राह दिखाए, परंपरा दिशा तय करे और प्रजा निष्ठा से उत्तर दे।']
  ]
};

const JA: IdealCountryLanguage = {
  prefix: 'あなたの考えが描くのは、次のような社会を望む人です：',
  items: [
    ["サイバーパンク政府企業", "大きな技術官僚的企業のように動く社会。効率的で、実力とイノベーションが原動力となり、国家が運営し、市場が決めます。"],
    ["リバタリアン民間都市", "自由な契約で成り立つ都市のような社会。重い税や官僚制はなく、誰もが自分の人生を自分で決め、ほとんどのことは市場が解決します。"],
    ["自由カントン連合", "自治的な共同体の連邦のような社会。権力は住民の近くにあり、税は低く、地域の伝統が尊重され、カントンどうしは自発的に協力します。"],
    ["自由コミューン連邦", "主人も上役もいない社会。暮らしのことは集会で決め、仕事は分かち合い、一人ひとりの自由が全員の自由と同じ重みを持ちます。"],
    ["緑の領域連合", "自然と調和して営まれる社会。自治する共同体、地域に根ざした持続可能な生産、集団での決定があり、技術は慎重に使われ、利益ではなく地域に奉仕します。"],
    ["集団進歩国家", "働く人のために計画される社会。産業と土地は集団で所有し、国家が経済を導き、進歩は全員に届いたもので測ります。"],
    ["国家開発国家", "強く統一された国家が率いる社会。長期計画、大規模な公共事業、秩序と安定があり、国民全体が個人に優先します。"],
    ["人民正義戦線", "民衆のための社会。生きた民主主義、保障された社会権、再分配された富があり、国家は貧しい人を強者から守ります。"],
    ["共通善共同体", "連帯の共同体として営まれる社会。家族、労働、信仰が柱となり、競争より協力、少数の利益より全体の善が重んじられます。"],
    ["社会福祉共和国", "すべての人に医療、教育、保護がある社会。安定した民主主義、保障された権利、規制された市場があり、国家は息苦しくさせずに支えます。"],
    ["保守繁栄連邦", "労働、財産、自由な企業活動で栄え、家族、信仰、伝統の価値を土台とする社会です。"],
    ["主権祖国連合", "国民のアイデンティティを重んじる社会。国境と決定は自国の手にあり、文化と慣習は守られ、経済はそこに生まれ暮らす人々に奉仕します。"],
    ["神聖秩序帝国", "聖なる原理で秩序づけられた社会。強い権威、公の場にある信仰、階層と伝統的な慣習が、平和と道徳の土台となります。"],
    ["伝統王国同盟", "古くからの忠誠で結ばれた伝統的な王国と共同体からなる社会。地域の自治、君主制、受け継いだ慣習があり、権力は集中せず分かれています。"],
    ["永遠伝統帝国", "永続する偉大さを持つ社会。強く中央集権化された権威、正統性の源としての伝統と継続性、世界で重みと誇りを持つ国民があります。"],
    ["市民均衡共和国", "均衡によって成り立つ社会。安定した制度、適切な比率の民主主義・市場・国家があり、変化は合意をもって少しずつ進みます。"],
    ["大西洋自由同盟", "開かれ、西側と歩調を合わせる社会。自由市場、自由民主主義、同盟が保障する安全、主要な民主国家との協力があります。"],
    ["社会主権共和国", "国家が人民のために発展の舵を取る社会。経済の主権があり、戦略的な企業と資源は国の手にあり、社会保障が土台です。"],
    ["父なる国の王国", "父のように民を気づかう権威に導かれる社会。統治者は守り、養い、道を示し、伝統が進路を定め、民は忠誠で応えます。"]
  ]
};

const TEXTS: Record<Exclude<Lang, 'pt'>, IdealCountryLanguage> = { en: EN, es: ES, de: DE, fr: FR, it: IT, ru: RU, zh: ZH, hi: HI, ja: JA };

/** Nome e descrição do país de posição `index` (a de IDEAL_COUNTRIES) em `lang`; undefined em português, que fica nos dados. */
export function translatedIdealCountry(lang: Lang, index: number): { name: string; description: string } | undefined {
  if (lang === 'pt') return undefined;
  const entry = TEXTS[lang];
  const item = entry.items[index];
  return item ? { name: item[0], description: entry.prefix + item[1] } : undefined;
}

/** O país com nome e texto de `lang` (o português vem dos dados). */
export function localizeIdealCountry(country: IdealCountry, lang: Lang): IdealCountry {
  const text = translatedIdealCountry(lang, IDEAL_COUNTRIES.findIndex((item) => item.id === country.id));
  return text ? { ...country, ...text } : country;
}

/** O começo da descrição em segunda pessoa e como ele fica em terceira (`{name}` é o perfil). */
const THIRD: Record<Lang, [string, string]> = {
  pt: ['Suas ideias descrevem', 'As ideias de {name} descrevem'],
  en: ['Your ideas describe', '{name}’s ideas describe'],
  es: ['Tus ideas describen', 'Las ideas de {name} describen'],
  de: ['Deine Ideen beschreiben', 'Die Ideen von {name} beschreiben'],
  fr: ['Tes idées décrivent', 'Les idées de {name} décrivent'],
  it: ['Le tue idee descrivono', 'Le idee di {name} descrivono'],
  ru: ['Ваши идеи описывают', 'Идеи {name} описывают'],
  zh: ['你的想法描绘出', '{name}的想法描绘出'],
  hi: ['आपके विचार', '{name} के विचार'],
  ja: ['あなたの考え', '{name}の考え']
};

/** A descrição do país ideal falando do perfil (nas páginas da wiki), e não de quem fez o teste. */
export function describeIdealCountryInThird(country: IdealCountry, lang: Lang, name: string): string {
  const [you, third] = THIRD[lang];
  return country.description.replace(you, () => third.replace('{name}', () => name));
}

