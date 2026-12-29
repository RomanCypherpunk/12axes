import { LANG } from '../../../i18n';
import type { AxisAnalysis, Disagreement, GovernmentSeat } from '../../../types/quiz';

// Textos do Relatório Completo. Ficam junto das seções (que carregam sob demanda) para quem não compra não baixar nada disto.
interface PremiumText {
  title: string;
  devBadge: string;
  loading: string;
  error: string;
  retry: string;
  historical: string;
  axisTitle: string;
  /** O botão da gaveta com o texto de cada eixo. */
  axisDetails: string;
  positions: { you: string; ideology: string; personality: string; country: string };
  levelLabels: Record<AxisAnalysis['level'], string>;
  disagreeTitle: string;
  disagreeKinds: Record<Disagreement['kind'], string>;
  disagreeLegendProfile: string;
  gapRank: (position: number) => string;
  governmentTitle: string;
  governmentRolesTitle: string;
  profileSwap: {
    aria: (name: string) => string;
    title: (label: string) => string;
    lead: string;
    original: string;
    none: string;
  };
  topPartiesTitle: string;
  topPartiesNav: string;
  governmentSwap: {
    aria: (seat: string) => string;
    title: (seat: string) => string;
    lead: (category: string) => string;
    current: string;
    none: string;
    swapped: string;
    searchLabel: string;
    /** Quem já ocupa outro cargo: a busca avisa que ele troca de lugar. */
    holdsNow: (seat: string) => string;
    searchPlaceholder: string;
    searchNone: string;
    searchError: string;
    searching: string;
  };
  governmentRolesLead: string;
  /** Como cada parágrafo do cargo abre, por eixo ("Politicamente,", "No poder,"...). */
  roleAxis: Record<string, string>;
  /** Sujeito dos parágrafos seguintes ao primeiro, no lugar do nome; nulo quando o idioma o omite. */
  roleSubject: string | null;
  governmentWhy: (area: string, pct: number) => string;
  /** Cargo ocupado por uma escolha do usuário: não dá para dizer que é a figura mais próxima. */
  governmentWhySwapped: (pct: number) => string;
  timelineTitle: string;
  timelineEraNames: Record<'antiguidade' | 'medieval' | 'moderna' | 'xix' | 'xx' | 'xxi', string>;
  timelineRange: (from: number | null, to: number | null) => string;
  timelineCurrent: string;
  timelineBestEra: string;
  seats: Record<GovernmentSeat['seatKey'], string>;
  countriesTitle: string;
  areasTitle: string;
  areaLabels: Record<string, string>;
  saveTitle: string;
  saveIntro: string;
  saveField: string;
  saveCopy: string;
  saveCopied: string;
}

const pt: PremiumText = {
  title: 'Relatório completo',
  devBadge: 'Modo de desenvolvimento: aberto sem pagamento, só nesta máquina.',
  loading: 'Montando o seu relatório completo...',
  error: 'Não foi possível carregar o relatório. Tente de novo em instantes.',
  retry: 'Tentar de novo',
  historical: 'histórico',
  axisTitle: 'Análise completa, eixo a eixo',
  axisDetails: 'Ver detalhes',
  positions: { you: 'Você', ideology: 'Ideologia', personality: 'Personalidade', country: 'País' },
  levelLabels: { equilibrado: 'Equilibrado', inclinado: 'Inclinado', forte: 'Forte', muito_forte: 'Muito forte' },
  disagreeTitle: 'Onde você mais discorda',
  disagreeKinds: { ideology: 'da sua ideologia', personality: 'da sua personalidade', country: 'do seu país' },
  disagreeLegendProfile: 'Perfil',
  gapRank: (position) => (position === 1 ? 'Maior diferença' : `${position}ª maior diferença`),
  governmentTitle: 'Seu governo ideal',
  governmentRolesTitle: 'O papel de cada um no seu governo',
  profileSwap: {
    aria: (name) => `Trocar ${name}`,
    title: (label) => `Trocar: ${label}`,
    lead: 'As outras 3 opções mais compatíveis com você. Seu resultado não muda.',
    original: 'Sugestão original',
    none: 'Não há outra opção com os filtros atuais.'
  },
  topPartiesTitle: '10 partidos mais compatíveis',
  topPartiesNav: 'Partidos',
  governmentSwap: {
    aria: (seat) => `Trocar quem ocupa o cargo de ${seat}`,
    title: (seat) => `Trocar: ${seat}`,
    lead: (category) => `As figuras de ${category} mais compatíveis com você depois da atual. Escolha uma para montar o seu governo ideal.`,
    current: 'Atual',
    none: 'Não há outras figuras desta categoria para trocar.',
    swapped: 'Trocado por você',
    searchLabel: 'Ou busque qualquer outra figura',
    holdsNow: (seat) => `Hoje: ${seat}. Troca de lugar.`,
    searchPlaceholder: 'Digite um nome',
    searchNone: 'Ninguém encontrado com esse nome.',
    searchError: 'Não foi possível buscar agora. Tente de novo em instantes.',
    searching: 'Buscando…'
  },
  governmentRolesLead: 'Cada cargo é descrito a partir das suas posições nos eixos que mais pesam nele, para você ver por que o resultado saiu assim.',
  roleAxis: {
    estrutura: 'Na estrutura,',
    representacao: 'Politicamente,',
    poder: 'No poder,',
    imigracao: 'Na imigração,',
    diplomacia: 'Na diplomacia,',
    intervencao: 'Na intervenção,',
    economia: 'Na economia,',
    controle: 'No controle,',
    comercio: 'No comércio,',
    religiao: 'Na religião,',
    moral: 'Na moral,',
    tecnologia: 'Na tecnologia,'
  },
  roleSubject: null,
  governmentWhy: (area, pct) => `Ocupa o cargo por ser a figura mais próxima de você na categoria ${area}: ${pct}% de compatibilidade.`,
  governmentWhySwapped: (pct) => `Entrou no cargo pela sua troca: ${pct}% de compatibilidade com o seu resultado.`,
  timelineTitle: 'Sua linha do tempo ideológica',
  timelineEraNames: {
    antiguidade: 'Antiguidade',
    medieval: 'Idade Média',
    moderna: 'Idade Moderna',
    xix: 'Século XIX',
    xx: 'Século XX',
    xxi: 'Século XXI'
  },
  timelineRange: (from, to) => {
    const year = (value: number) => (value < 0 ? `${-value} a.C.` : String(value));
    if (from === null && to !== null) return `Até ${year(to)}`;
    if (to === null && from !== null) return `Desde ${year(from)}`;
    return `${year(from ?? 0)} a ${year(to ?? 0)}`;
  },
  timelineCurrent: 'Atual',
  timelineBestEra: 'Época mais compatível:',
  seats: {
    lider: 'Líder político',
    vice: 'Vice-líder político',
    economia: 'Responsável pela Economia',
    educacao: 'Responsável pela Educação',
    estrategia: 'Chefe da Estratégia Política',
    filosofia: 'Conselheiro Filosófico',
    social: 'Coordenador de Assuntos Sociais',
    industria: 'Coordenador de Indústria e Inovação',
    cultura: 'Conselheiro de Cultura'
  },
  countriesTitle: '10 países ou regiões para viver',
  areasTitle: 'Países mais próximos por área',
  areaLabels: { politico: 'Sistema político', externa: 'Política externa', territorial: 'Organização territorial', economico: 'Sistema econômico', sociedade: 'Sociedade e cultura', tecnologia: 'Tecnologia e natureza' },
  saveTitle: 'Guarde o seu acesso',
  saveIntro: 'Para abrir este relatório em outro aparelho, ou depois de limpar o navegador, salve o link abaixo. Quem tiver o link abre o relatório deste resultado, então guarde-o com cuidado.',
  saveField: 'Link de acesso ao relatório',
  saveCopy: 'Copiar link',
  saveCopied: 'Link copiado',
};

const en: PremiumText = {
  title: 'Full report',
  devBadge: 'Development mode: open without payment, on this machine only.',
  loading: 'Building your full report...',
  error: 'Could not load the report. Please try again in a moment.',
  retry: 'Try again',
  historical: 'historical',
  axisTitle: 'Full analysis, axis by axis',
  axisDetails: 'See details',
  positions: { you: 'You', ideology: 'Ideology', personality: 'Figure', country: 'Country' },
  levelLabels: { equilibrado: 'Balanced', inclinado: 'Leaning', forte: 'Strong', muito_forte: 'Very strong' },
  disagreeTitle: 'Where you disagree most',
  disagreeKinds: { ideology: 'with your ideology', personality: 'with your figure', country: 'with your country' },
  disagreeLegendProfile: 'Profile',
  gapRank: (position) => (position === 1 ? 'Biggest gap' : position === 2 ? '2nd biggest gap' : '3rd biggest gap'),
  governmentTitle: 'Your ideal government',
  governmentRolesTitle: 'Each member’s role in your government',
  profileSwap: {
    aria: (name) => `Swap ${name}`,
    title: (label) => `Swap: ${label}`,
    lead: 'The other 3 options closest to you. Your result does not change.',
    original: 'Original suggestion',
    none: 'There is no other option with the current filters.'
  },
  topPartiesTitle: '10 most compatible parties',
  topPartiesNav: 'Parties',
  governmentSwap: {
    aria: (seat) => `Swap who holds the ${seat} seat`,
    title: (seat) => `Swap: ${seat}`,
    lead: (category) => `The ${category} figures closest to you after the current one. Pick one to build your ideal government.`,
    current: 'Current',
    none: 'There are no other figures in this category to swap in.',
    swapped: 'Swapped by you',
    searchLabel: 'Or search for any other figure',
    holdsNow: (seat) => `Now: ${seat}. Swaps places.`,
    searchPlaceholder: 'Type a name',
    searchNone: 'Nobody found with that name.',
    searchError: 'Could not search right now. Please try again in a moment.',
    searching: 'Searching…'
  },
  governmentRolesLead: 'Each seat is described from your positions on the axes that weigh most in it, so you can see why the result came out this way.',
  roleAxis: {
    estrutura: 'On structure,',
    representacao: 'Politically,',
    poder: 'On power,',
    imigracao: 'On immigration,',
    diplomacia: 'On diplomacy,',
    intervencao: 'On intervention,',
    economia: 'On the economy,',
    controle: 'On control,',
    comercio: 'On trade,',
    religiao: 'On religion,',
    moral: 'On morals,',
    tecnologia: 'On technology,'
  },
  roleSubject: 'they',
  governmentWhy: (area, pct) => `Holds the seat as the figure closest to you in the ${area} category: ${pct}% compatibility.`,
  governmentWhySwapped: (pct) => `Took the seat through your swap: ${pct}% compatibility with your result.`,
  timelineTitle: 'Your ideological timeline',
  timelineEraNames: {
    antiguidade: 'Antiquity',
    medieval: 'Middle Ages',
    moderna: 'Early modern era',
    xix: '19th century',
    xx: '20th century',
    xxi: '21st century'
  },
  timelineRange: (from, to) => {
    const year = (value: number) => (value < 0 ? `${-value} BC` : String(value));
    if (from === null && to !== null) return `Until ${year(to)}`;
    if (to === null && from !== null) return `Since ${year(from)}`;
    return `${year(from ?? 0)} to ${year(to ?? 0)}`;
  },
  timelineCurrent: 'Current',
  timelineBestEra: 'Most compatible era:',
  seats: {
    lider: 'Political leader',
    vice: 'Deputy political leader',
    economia: 'Head of Economy',
    educacao: 'Head of Education',
    estrategia: 'Chief of Political Strategy',
    filosofia: 'Philosophical Adviser',
    social: 'Coordinator of Social Affairs',
    industria: 'Coordinator of Industry and Innovation',
    cultura: 'Cultural Adviser'
  },
  countriesTitle: '10 countries or regions to live in',
  areasTitle: 'Closest countries by area',
  areaLabels: { politico: 'Political system', externa: 'Foreign policy', territorial: 'Territorial organization', economico: 'Economic system', sociedade: 'Society and culture', tecnologia: 'Technology and nature' },
  saveTitle: 'Keep your access',
  saveIntro: 'To open this report on another device, or after clearing your browser, save the link below. Anyone with the link opens the report for this result, so keep it safe.',
  saveField: 'Report access link',
  saveCopy: 'Copy link',
  saveCopied: 'Link copied',
};

const es: PremiumText = {
  title: 'Informe completo',
  devBadge: 'Modo de desarrollo: abierto sin pago, solo en esta máquina.',
  loading: 'Preparando tu informe completo...',
  error: 'No se pudo cargar el informe. Inténtalo de nuevo en unos instantes.',
  retry: 'Intentar de nuevo',
  historical: 'histórico',
  axisTitle: 'Análisis completo, eje por eje',
  axisDetails: 'Ver detalles',
  positions: { you: 'Tú', ideology: 'Ideología', personality: 'Personalidad', country: 'País' },
  levelLabels: { equilibrado: 'Equilibrado', inclinado: 'Inclinado', forte: 'Fuerte', muito_forte: 'Muy fuerte' },
  disagreeTitle: 'Donde más discrepas',
  disagreeKinds: { ideology: 'de tu ideología', personality: 'de tu personalidad', country: 'de tu país' },
  disagreeLegendProfile: 'Perfil',
  gapRank: (position) => (position === 1 ? 'Mayor diferencia' : position === 2 ? '2.ª mayor diferencia' : '3.ª mayor diferencia'),
  governmentTitle: 'Tu gobierno ideal',
  governmentRolesTitle: 'El papel de cada uno en tu gobierno',
  profileSwap: {
    aria: (name) => `Cambiar ${name}`,
    title: (label) => `Cambiar: ${label}`,
    lead: 'Las otras 3 opciones más cercanas a ti. Tu resultado no cambia.',
    original: 'Sugerencia original',
    none: 'No hay otra opción con los filtros actuales.'
  },
  topPartiesTitle: '10 partidos más compatibles',
  topPartiesNav: 'Partidos',
  governmentSwap: {
    aria: (seat) => `Cambiar quién ocupa el cargo de ${seat}`,
    title: (seat) => `Cambiar: ${seat}`,
    lead: (category) => `Las figuras de ${category} más cercanas a ti después de la actual. Elige una para armar tu gobierno ideal.`,
    current: 'Actual',
    none: 'No hay otras figuras de esta categoría para cambiar.',
    swapped: 'Cambiado por ti',
    searchLabel: 'O busca cualquier otra figura',
    holdsNow: (seat) => `Hoy: ${seat}. Cambia de lugar.`,
    searchPlaceholder: 'Escribe un nombre',
    searchNone: 'No se encontró a nadie con ese nombre.',
    searchError: 'No se pudo buscar ahora. Inténtalo de nuevo en un momento.',
    searching: 'Buscando…'
  },
  governmentRolesLead: 'Cada cargo se describe a partir de tus posiciones en los ejes que más pesan en él, para que veas por qué el resultado salió así.',
  roleAxis: {
    estrutura: 'En la estructura,',
    representacao: 'En lo político,',
    poder: 'En el poder,',
    imigracao: 'En la inmigración,',
    diplomacia: 'En la diplomacia,',
    intervencao: 'En la intervención,',
    economia: 'En la economía,',
    controle: 'En el control,',
    comercio: 'En el comercio,',
    religiao: 'En la religión,',
    moral: 'En la moral,',
    tecnologia: 'En la tecnología,'
  },
  roleSubject: null,
  governmentWhy: (area, pct) => `Ocupa el cargo por ser la figura más cercana a ti en la categoría ${area}: ${pct}% de compatibilidad.`,
  governmentWhySwapped: (pct) => `Llegó al cargo por tu cambio: ${pct}% de compatibilidad con tu resultado.`,
  timelineTitle: 'Tu línea del tiempo ideológica',
  timelineEraNames: {
    antiguidade: 'Antigüedad',
    medieval: 'Edad Media',
    moderna: 'Edad Moderna',
    xix: 'Siglo XIX',
    xx: 'Siglo XX',
    xxi: 'Siglo XXI'
  },
  timelineRange: (from, to) => {
    const year = (value: number) => (value < 0 ? `${-value} a. C.` : String(value));
    if (from === null && to !== null) return `Hasta ${year(to)}`;
    if (to === null && from !== null) return `Desde ${year(from)}`;
    return `${year(from ?? 0)} a ${year(to ?? 0)}`;
  },
  timelineCurrent: 'Actual',
  timelineBestEra: 'Época más compatible:',
  seats: {
    lider: 'Líder político',
    vice: 'Vicelíder político',
    economia: 'Responsable de Economía',
    educacao: 'Responsable de Educación',
    estrategia: 'Jefe de Estrategia Política',
    filosofia: 'Consejero Filosófico',
    social: 'Coordinador de Asuntos Sociales',
    industria: 'Coordinador de Industria e Innovación',
    cultura: 'Consejero de Cultura'
  },
  countriesTitle: '10 países o regiones para vivir',
  areasTitle: 'Países más cercanos por área',
  areaLabels: { politico: 'Sistema político', externa: 'Política exterior', territorial: 'Organización territorial', economico: 'Sistema económico', sociedade: 'Sociedad y cultura', tecnologia: 'Tecnología y naturaleza' },
  saveTitle: 'Guarda tu acceso',
  saveIntro: 'Para abrir este informe en otro dispositivo, o después de borrar los datos del navegador, guarda el enlace de abajo. Quien tenga el enlace abre el informe de este resultado, así que guárdalo con cuidado.',
  saveField: 'Enlace de acceso al informe',
  saveCopy: 'Copiar enlace',
  saveCopied: 'Enlace copiado',
};

const de: PremiumText = {
  title: 'Vollständiger Bericht',
  devBadge: 'Entwicklungsmodus: ohne Zahlung geöffnet, nur auf diesem Rechner.',
  loading: 'Dein vollständiger Bericht wird erstellt...',
  error: 'Der Bericht konnte nicht geladen werden. Versuche es gleich noch einmal.',
  retry: 'Erneut versuchen',
  historical: 'historisch',
  axisTitle: 'Vollständige Analyse, Achse für Achse',
  axisDetails: 'Details anzeigen',
  positions: { you: 'Du', ideology: 'Ideologie', personality: 'Persönlichkeit', country: 'Land' },
  levelLabels: { equilibrado: 'Ausgeglichen', inclinado: 'Tendenz', forte: 'Stark', muito_forte: 'Sehr stark' },
  disagreeTitle: 'Wo du am meisten abweichst',
  disagreeKinds: { ideology: 'von deiner Ideologie', personality: 'von deiner Persönlichkeit', country: 'von deinem Land' },
  disagreeLegendProfile: 'Profil',
  gapRank: (position) => (position === 1 ? 'Größte Abweichung' : position === 2 ? '2. größte Abweichung' : '3. größte Abweichung'),
  governmentTitle: 'Deine ideale Regierung',
  governmentRolesTitle: 'Die Rolle jedes Mitglieds in deiner Regierung',
  profileSwap: {
    aria: (name) => `${name} austauschen`,
    title: (label) => `Tauschen: ${label}`,
    lead: 'Die 3 weiteren Optionen mit der höchsten Übereinstimmung. Dein Ergebnis bleibt unverändert.',
    original: 'Ursprünglicher Vorschlag',
    none: 'Mit den aktuellen Filtern gibt es keine andere Option.'
  },
  topPartiesTitle: 'Die 10 passendsten Parteien',
  topPartiesNav: 'Parteien',
  governmentSwap: {
    aria: (seat) => `Besetzung ändern: ${seat}`,
    title: (seat) => `Tauschen: ${seat}`,
    lead: (category) => `Die Persönlichkeiten der Kategorie ${category} mit der höchsten Übereinstimmung mit dir nach der aktuellen. Wähle eine aus, um deine ideale Regierung zusammenzustellen.`,
    current: 'Aktuell',
    none: 'Es gibt keine weiteren Persönlichkeiten in dieser Kategorie zum Tauschen.',
    swapped: 'Von dir getauscht',
    searchLabel: 'Oder suche eine beliebige andere Persönlichkeit',
    holdsNow: (seat) => `Aktuell: ${seat}. Tauscht den Platz.`,
    searchPlaceholder: 'Name eingeben',
    searchNone: 'Niemand mit diesem Namen gefunden.',
    searchError: 'Die Suche ist gerade nicht möglich. Versuche es gleich noch einmal.',
    searching: 'Suche läuft…'
  },
  governmentRolesLead: 'Jedes Amt wird anhand deiner Positionen auf den Achsen beschrieben, die dafür am meisten zählen, damit du siehst, warum das Ergebnis so ausgefallen ist.',
  // Die Absätze nach dem ersten beginnen mit "diese Person würde ...": nach dem Doppelpunkt ein vollständiger Hauptsatz.
  roleAxis: {
    estrutura: 'Bei der Struktur:',
    representacao: 'Politisch:',
    poder: 'Bei der Macht:',
    imigracao: 'Bei der Einwanderung:',
    diplomacia: 'In der Diplomatie:',
    intervencao: 'Bei der Intervention:',
    economia: 'In der Wirtschaft:',
    controle: 'Bei der Steuerung:',
    comercio: 'Im Handel:',
    religiao: 'In der Religion:',
    moral: 'In der Moral:',
    tecnologia: 'In der Technologie:'
  },
  roleSubject: 'diese Person',
  governmentWhy: (area, pct) => `Hat das Amt inne, weil diese Persönlichkeit in der Kategorie ${area} am besten zu dir passt: ${pct} % Übereinstimmung.`,
  governmentWhySwapped: (pct) => `Ist durch deinen Tausch ins Amt gekommen: ${pct} % Übereinstimmung mit deinem Ergebnis.`,
  timelineTitle: 'Deine ideologische Zeitleiste',
  timelineEraNames: {
    antiguidade: 'Antike',
    medieval: 'Mittelalter',
    moderna: 'Frühe Neuzeit',
    xix: '19. Jahrhundert',
    xx: '20. Jahrhundert',
    xxi: '21. Jahrhundert'
  },
  timelineRange: (from, to) => {
    const year = (value: number) => (value < 0 ? `${-value} v. Chr.` : String(value));
    if (from === null && to !== null) return `Bis ${year(to)}`;
    if (to === null && from !== null) return `Seit ${year(from)}`;
    return `${year(from ?? 0)} bis ${year(to ?? 0)}`;
  },
  timelineCurrent: 'Aktuell',
  timelineBestEra: 'Epoche mit der höchsten Übereinstimmung:',
  seats: {
    lider: 'Politische Führung',
    vice: 'Stellvertretende politische Führung',
    economia: 'Verantwortlich für Wirtschaft',
    educacao: 'Verantwortlich für Bildung',
    estrategia: 'Leitung Politische Strategie',
    filosofia: 'Philosophischer Berater',
    social: 'Koordination Soziales',
    industria: 'Koordination Industrie und Innovation',
    cultura: 'Berater für Kultur'
  },
  countriesTitle: '10 Länder oder Regionen zum Leben',
  areasTitle: 'Nächste Länder nach Bereich',
  areaLabels: { politico: 'Politisches System', externa: 'Außenpolitik', territorial: 'Territoriale Organisation', economico: 'Wirtschaftssystem', sociedade: 'Gesellschaft und Kultur', tecnologia: 'Technologie und Natur' },
  saveTitle: 'Bewahre deinen Zugang auf',
  saveIntro: 'Um diesen Bericht auf einem anderen Gerät oder nach dem Löschen des Browserspeichers zu öffnen, speichere den Link unten. Wer den Link hat, kann den Bericht zu diesem Ergebnis öffnen, also bewahre ihn sorgfältig auf.',
  saveField: 'Zugangslink zum Bericht',
  saveCopy: 'Link kopieren',
  saveCopied: 'Link kopiert',
};

const it: PremiumText = {
  title: 'Rapporto completo',
  devBadge: 'Modalità di sviluppo: aperto senza pagamento, solo su questa macchina.',
  loading: 'Preparazione del tuo rapporto completo...',
  error: 'Non è stato possibile caricare il rapporto. Riprova tra un attimo.',
  retry: 'Riprova',
  historical: 'storico',
  axisTitle: 'Analisi completa, asse per asse',
  axisDetails: 'Vedi dettagli',
  positions: { you: 'Tu', ideology: 'Ideologia', personality: 'Figura', country: 'Paese' },
  levelLabels: { equilibrado: 'Equilibrato', inclinado: 'Tendente', forte: 'Forte', muito_forte: 'Molto forte' },
  disagreeTitle: 'Dove sei più in disaccordo',
  disagreeKinds: { ideology: 'con la tua ideologia', personality: 'con la tua figura', country: 'con il tuo paese' },
  disagreeLegendProfile: 'Profilo',
  gapRank: (position) => (position === 1 ? 'Divario maggiore' : position === 2 ? '2° divario maggiore' : '3° divario maggiore'),
  governmentTitle: 'Il tuo governo ideale',
  governmentRolesTitle: 'Il ruolo di ogni membro nel tuo governo',
  profileSwap: {
    aria: (name) => `Cambia ${name}`,
    title: (label) => `Scambia: ${label}`,
    lead: 'Le altre 3 opzioni più vicine a te. Il tuo risultato non cambia.',
    original: 'Suggerimento originale',
    none: 'Non ci sono altre opzioni con i filtri attuali.'
  },
  topPartiesTitle: 'I 10 partiti più compatibili',
  topPartiesNav: 'Partiti',
  governmentSwap: {
    aria: (seat) => `Cambia chi ricopre l'incarico di ${seat}`,
    title: (seat) => `Scambia: ${seat}`,
    lead: (category) => `Le figure della categoria ${category} più vicine a te dopo quella attuale. Scegline una per costruire il tuo governo ideale.`,
    current: 'Attuale',
    none: 'Non ci sono altre figure in questa categoria da inserire.',
    swapped: 'Scambiata da te',
    searchLabel: 'Oppure cerca qualsiasi altra figura',
    holdsNow: (seat) => `Ora: ${seat}. Scambia gli incarichi.`,
    searchPlaceholder: 'Scrivi un nome',
    searchNone: 'Nessuno trovato con questo nome.',
    searchError: 'Non è stato possibile cercare in questo momento. Riprova tra un attimo.',
    searching: 'Ricerca in corso…'
  },
  governmentRolesLead: 'Ogni incarico è descritto a partire dalle tue posizioni sugli assi che pesano di più in esso, così puoi vedere perché il risultato è questo.',
  roleAxis: {
    estrutura: 'Sulla struttura,',
    representacao: 'Politicamente,',
    poder: 'Sul potere,',
    imigracao: "Sull'immigrazione,",
    diplomacia: 'Sulla diplomazia,',
    intervencao: "Sull'intervento,",
    economia: "Sull'economia,",
    controle: 'Sul controllo,',
    comercio: 'Sul commercio,',
    religiao: 'Sulla religione,',
    moral: 'Sulla morale,',
    tecnologia: 'Sulla tecnologia,'
  },
  roleSubject: 'questa persona',
  governmentWhy: (area, pct) => `Ricopre l'incarico come la figura più vicina a te nella categoria ${area}: ${pct}% di compatibilità.`,
  governmentWhySwapped: (pct) => `Ha preso l'incarico con il tuo scambio: ${pct}% di compatibilità con il tuo risultato.`,
  timelineTitle: 'La tua linea del tempo ideologica',
  timelineEraNames: {
    antiguidade: 'Antichità',
    medieval: 'Medioevo',
    moderna: 'Età moderna',
    xix: 'XIX secolo',
    xx: 'XX secolo',
    xxi: 'XXI secolo'
  },
  timelineRange: (from, to) => {
    const year = (value: number) => (value < 0 ? `${-value} a.C.` : String(value));
    if (from === null && to !== null) return `Fino al ${year(to)}`;
    if (to === null && from !== null) return `Dal ${year(from)}`;
    return `Dal ${year(from ?? 0)} al ${year(to ?? 0)}`;
  },
  timelineCurrent: 'Attuale',
  timelineBestEra: 'Epoca più compatibile:',
  seats: {
    lider: 'Leader politico',
    vice: 'Vice leader politico',
    economia: "Capo dell'economia",
    educacao: "Capo dell'istruzione",
    estrategia: 'Capo della strategia politica',
    filosofia: 'Consigliere filosofico',
    social: 'Coordinatore degli affari sociali',
    industria: 'Coordinatore di industria e innovazione',
    cultura: 'Consigliere culturale'
  },
  countriesTitle: '10 paesi o regioni in cui vivere',
  areasTitle: 'Paesi più vicini per area',
  areaLabels: { politico: 'Sistema politico', externa: 'Politica estera', territorial: 'Organizzazione territoriale', economico: 'Sistema economico', sociedade: 'Società e cultura', tecnologia: 'Tecnologia e natura' },
  saveTitle: 'Conserva il tuo accesso',
  saveIntro: "Per aprire questo rapporto su un altro dispositivo, o dopo aver cancellato i dati del browser, salva il link qui sotto. Chiunque abbia il link apre il rapporto di questo risultato, quindi conservalo con cura.",
  saveField: 'Link di accesso al rapporto',
  saveCopy: 'Copia il link',
  saveCopied: 'Link copiato',
};

const ru: PremiumText = {
  title: 'Полный отчет',
  devBadge: 'Режим разработки: открыто без оплаты, только на этом компьютере.',
  loading: 'Готовим ваш полный отчет...',
  error: 'Не удалось загрузить отчет. Попробуйте снова через несколько мгновений.',
  retry: 'Попробовать снова',
  historical: 'историческая',
  axisTitle: 'Полный анализ, ось за осью',
  axisDetails: 'Подробнее',
  positions: { you: 'Вы', ideology: 'Идеология', personality: 'Фигура', country: 'Страна' },
  levelLabels: { equilibrado: 'Сбалансированно', inclinado: 'Умеренно', forte: 'Сильно', muito_forte: 'Очень сильно' },
  disagreeTitle: 'Где вы расходитесь сильнее всего',
  disagreeKinds: { ideology: 'с вашей идеологией', personality: 'с вашей фигурой', country: 'с вашей страной' },
  disagreeLegendProfile: 'Профиль',
  gapRank: (position) => (position === 1 ? 'Наибольшее расхождение' : position === 2 ? '2-е по величине расхождение' : '3-е по величине расхождение'),
  governmentTitle: 'Ваше идеальное правительство',
  governmentRolesTitle: 'Роль каждого в вашем правительстве',
  profileSwap: {
    aria: (name) => `Заменить: ${name}`,
    title: (label) => `Заменить: ${label}`,
    lead: 'Ещё 3 варианта, наиболее совместимые с вами. Ваш результат не меняется.',
    original: 'Исходная рекомендация',
    none: 'С текущими фильтрами других вариантов нет.'
  },
  topPartiesTitle: '10 самых совместимых партий',
  topPartiesNav: 'Партии',
  governmentSwap: {
    aria: (seat) => `Заменить того, кто занимает пост: ${seat}`,
    title: (seat) => `Заменить: ${seat}`,
    lead: (category) => `Фигуры из категории «${category}», наиболее совместимые с вами после нынешней. Выберите одну, чтобы составить свое идеальное правительство.`,
    current: 'Нынешняя',
    none: 'В этой категории нет других фигур для замены.',
    swapped: 'Заменено вами',
    searchLabel: 'Или найдите любую другую фигуру',
    holdsNow: (seat) => `Сейчас: ${seat}. Меняется местами.`,
    searchPlaceholder: 'Введите имя',
    searchNone: 'По этому имени никого не найдено.',
    searchError: 'Сейчас не удалось выполнить поиск. Попробуйте снова через несколько мгновений.',
    searching: 'Ищем…'
  },
  governmentRolesLead: 'Каждый пост описан исходя из ваших позиций по осям, которые весят в нем больше всего, чтобы вы видели, почему результат получился именно таким.',
  roleAxis: {
    estrutura: 'По устройству государства',
    representacao: 'Политически',
    poder: 'В вопросах власти',
    imigracao: 'В иммиграции',
    diplomacia: 'В дипломатии',
    intervencao: 'В вопросах вмешательства',
    economia: 'В экономике',
    controle: 'В вопросах контроля',
    comercio: 'В торговле',
    religiao: 'В религии',
    moral: 'В морали',
    tecnologia: 'В технологиях'
  },
  roleSubject: 'этот человек',
  governmentWhy: (area, pct) => `Занимает пост как ближайшая к вам фигура в категории «${area}»: совместимость ${pct}%.`,
  governmentWhySwapped: (pct) => `Занимает пост по вашей замене: совместимость ${pct}% с вашим результатом.`,
  timelineTitle: 'Ваша идеологическая хронология',
  timelineEraNames: {
    antiguidade: 'Античность',
    medieval: 'Средние века',
    moderna: 'Новое время',
    xix: 'XIX век',
    xx: 'XX век',
    xxi: 'XXI век'
  },
  timelineRange: (from, to) => {
    const year = (value: number) => (value < 0 ? `${-value} г. до н. э.` : String(value));
    if (from === null && to !== null) return `До ${year(to)}`;
    if (to === null && from !== null) return `С ${year(from)}`;
    return `${year(from ?? 0)}–${year(to ?? 0)}`;
  },
  timelineCurrent: 'Нынешняя',
  timelineBestEra: 'Наиболее совместимая эпоха:',
  seats: {
    lider: 'Политический лидер',
    vice: 'Заместитель политического лидера',
    economia: 'Глава экономики',
    educacao: 'Глава образования',
    estrategia: 'Глава политической стратегии',
    filosofia: 'Философский советник',
    social: 'Координатор по социальным вопросам',
    industria: 'Координатор промышленности и инноваций',
    cultura: 'Советник по культуре'
  },
  countriesTitle: '10 стран или регионов для жизни',
  areasTitle: 'Ближайшие страны по сферам',
  areaLabels: { politico: 'Политическая система', externa: 'Внешняя политика', territorial: 'Территориальное устройство', economico: 'Экономическая система', sociedade: 'Общество и культура', tecnologia: 'Технологии и природа' },
  saveTitle: 'Сохраните свой доступ',
  saveIntro: 'Чтобы открыть этот отчет на другом устройстве или после очистки браузера, сохраните ссылку ниже. Любой, у кого есть ссылка, откроет отчет по этому результату, поэтому храните ее бережно.',
  saveField: 'Ссылка для доступа к отчету',
  saveCopy: 'Копировать ссылку',
  saveCopied: 'Ссылка скопирована',
};

const fr: PremiumText = {
  title: 'Rapport complet',
  devBadge: 'Mode développement : ouvert sans paiement, uniquement sur cette machine.',
  loading: 'Préparation de votre rapport complet…',
  error: 'Impossible de charger le rapport. Veuillez réessayer dans un instant.',
  retry: 'Réessayer',
  historical: 'historique',
  axisTitle: 'Analyse complète, axe par axe',
  axisDetails: 'Voir les détails',
  positions: { you: 'Vous', ideology: 'Idéologie', personality: 'Figure', country: 'Pays' },
  levelLabels: { equilibrado: 'Équilibré', inclinado: 'Tendance', forte: 'Fort', muito_forte: 'Très fort' },
  disagreeTitle: 'Là où vous êtes le plus en désaccord',
  disagreeKinds: { ideology: 'avec votre idéologie', personality: 'avec votre figure', country: 'avec votre pays' },
  disagreeLegendProfile: 'Profil',
  gapRank: (position) => (position === 1 ? 'Plus grand écart' : `${position}e plus grand écart`),
  governmentTitle: 'Votre gouvernement idéal',
  governmentRolesTitle: 'Le rôle de chacun dans votre gouvernement',
  profileSwap: {
    aria: (name) => `Changer ${name}`,
    title: (label) => `Changer : ${label}`,
    lead: 'Les 3 autres options les plus proches de vous. Votre résultat ne change pas.',
    original: 'Suggestion d’origine',
    none: 'Aucune autre option avec les filtres actuels.'
  },
  topPartiesTitle: 'Les 10 partis les plus compatibles',
  topPartiesNav: 'Partis',
  governmentSwap: {
    aria: (seat) => `Changer qui occupe le poste de ${seat}`,
    title: (seat) => `Changer : ${seat}`,
    lead: (category) => `Les figures de la catégorie ${category} les plus proches de vous après l’actuelle. Choisissez-en une pour construire votre gouvernement idéal.`,
    current: 'Actuel',
    none: 'Il n’y a pas d’autres figures de cette catégorie à échanger.',
    swapped: 'Changé par vous',
    searchLabel: 'Ou cherchez n’importe quelle autre figure',
    holdsNow: (seat) => `Aujourd’hui : ${seat}. Échange de place.`,
    searchPlaceholder: 'Saisissez un nom',
    searchNone: 'Aucune personne trouvée avec ce nom.',
    searchError: 'Impossible de lancer la recherche pour le moment. Veuillez réessayer dans un instant.',
    searching: 'Recherche en cours…'
  },
  governmentRolesLead: 'Chaque poste est décrit à partir de vos positions sur les axes qui y pèsent le plus, pour que vous voyiez pourquoi le résultat est ainsi.',
  roleAxis: {
    estrutura: 'Sur la structure,',
    representacao: 'Politiquement,',
    poder: 'Sur le pouvoir,',
    imigracao: 'Sur l’immigration,',
    diplomacia: 'Sur la diplomatie,',
    intervencao: 'Sur l’intervention,',
    economia: 'Sur l’économie,',
    controle: 'Sur le contrôle,',
    comercio: 'Sur le commerce,',
    religiao: 'Sur la religion,',
    moral: 'Sur la morale,',
    tecnologia: 'Sur la technologie,'
  },
  roleSubject: 'cette personne',
  governmentWhy: (area, pct) => `Occupe le poste en tant que figure la plus proche de vous dans la catégorie ${area} : ${pct} % de compatibilité.`,
  governmentWhySwapped: (pct) => `A obtenu le poste grâce à votre changement : ${pct} % de compatibilité avec votre résultat.`,
  timelineTitle: 'Votre chronologie idéologique',
  timelineEraNames: {
    antiguidade: 'Antiquité',
    medieval: 'Moyen Âge',
    moderna: 'Époque moderne',
    xix: 'XIXe siècle',
    xx: 'XXe siècle',
    xxi: 'XXIe siècle'
  },
  timelineRange: (from, to) => {
    const year = (value: number) => (value < 0 ? `${-value} av. J.-C.` : String(value));
    if (from === null && to !== null) return `Jusqu’en ${year(to)}`;
    if (to === null && from !== null) return `Depuis ${year(from)}`;
    return `De ${year(from ?? 0)} à ${year(to ?? 0)}`;
  },
  timelineCurrent: 'Actuel',
  timelineBestEra: 'Époque la plus compatible :',
  seats: {
    lider: 'Chef politique',
    vice: 'Chef politique adjoint',
    economia: 'Responsable de l’économie',
    educacao: 'Responsable de l’éducation',
    estrategia: 'Chef de la stratégie politique',
    filosofia: 'Conseiller philosophique',
    social: 'Coordinateur des affaires sociales',
    industria: 'Coordinateur de l’industrie et de l’innovation',
    cultura: 'Conseiller culturel'
  },
  countriesTitle: '10 pays ou régions où vivre',
  areasTitle: 'Pays les plus proches par domaine',
  areaLabels: { politico: 'Système politique', externa: 'Politique étrangère', territorial: 'Organisation territoriale', economico: 'Système économique', sociedade: 'Société et culture', tecnologia: 'Technologie et nature' },
  saveTitle: 'Conservez votre accès',
  saveIntro: 'Pour ouvrir ce rapport sur un autre appareil, ou après avoir vidé votre navigateur, enregistrez le lien ci-dessous. Quiconque possède le lien ouvre le rapport de ce résultat : conservez-le donc avec soin.',
  saveField: 'Lien d’accès au rapport',
  saveCopy: 'Copier le lien',
  saveCopied: 'Lien copié',
};

const zh: PremiumText = {
  title: '完整报告',
  devBadge: '开发模式：仅在本机免付费开放。',
  loading: '正在准备你的完整报告……',
  error: '无法加载报告，请稍后再试。',
  retry: '重试',
  historical: '历史',
  axisTitle: '逐轴完整分析',
  axisDetails: '查看详情',
  positions: { you: '你', ideology: '意识形态', personality: '人物', country: '国家' },
  levelLabels: { equilibrado: '均衡', inclinado: '偏向', forte: '明显', muito_forte: '非常明显' },
  disagreeTitle: '你分歧最大之处',
  disagreeKinds: { ideology: '与你的意识形态', personality: '与你的匹配人物', country: '与你的匹配国家' },
  disagreeLegendProfile: '画像',
  gapRank: (position) => (position === 1 ? '最大差距' : `第${position}大差距`),
  governmentTitle: '你的理想政府',
  governmentRolesTitle: '每个人在你政府中的角色',
  profileSwap: {
    aria: (name) => `更换${name}`,
    title: (label) => `更换：${label}`,
    lead: '另外 3 个与你最契合的选项。你的结果不会改变。',
    original: '原始推荐',
    none: '按当前筛选条件没有其他选项。'
  },
  topPartiesTitle: '最契合的 10 个政党',
  topPartiesNav: '政党',
  governmentSwap: {
    aria: (seat) => `更换担任${seat}的人`,
    title: (seat) => `更换：${seat}`,
    lead: (category) => `${category}类别中仅次于现任、最接近你的人物。选一位来组建你的理想政府。`,
    current: '现任',
    none: '该类别没有其他可更换的人物。',
    swapped: '由你更换',
    searchLabel: '或搜索任意其他人物',
    holdsNow: (seat) => `目前担任：${seat}。将互换位置。`,
    searchPlaceholder: '输入姓名',
    searchNone: '没有找到叫这个名字的人。',
    searchError: '暂时无法搜索，请稍后再试。',
    searching: '搜索中……'
  },
  governmentRolesLead: '每个职位都根据你在对它影响最大的坐标轴上的立场来描述，让你明白结果为何如此。',
  roleAxis: {
    estrutura: '在国家结构上，',
    representacao: '政治上，',
    poder: '在权力问题上，',
    imigracao: '在移民问题上，',
    diplomacia: '在外交上，',
    intervencao: '在干预问题上，',
    economia: '在经济上，',
    controle: '在管制问题上，',
    comercio: '在贸易上，',
    religiao: '在宗教问题上，',
    moral: '在道德观上，',
    tecnologia: '在科技问题上，'
  },
  roleSubject: '此人',
  governmentWhy: (area, pct) => `作为${area}类别中最接近你的人物担任此职：匹配度${pct}%。`,
  governmentWhySwapped: (pct) => `经你更换后担任此职：与你结果的匹配度为${pct}%。`,
  timelineTitle: '你的思想时间线',
  timelineEraNames: { antiguidade: '古代', medieval: '中世纪', moderna: '近代早期', xix: '19世纪', xx: '20世纪', xxi: '21世纪' },
  timelineRange: (from, to) => {
    const year = (value: number) => (value < 0 ? `公元前${-value}年` : `${value}年`);
    if (from === null && to !== null) return `至${year(to)}`;
    if (to === null && from !== null) return `${year(from)}至今`;
    return `${year(from ?? 0)}至${year(to ?? 0)}`;
  },
  timelineCurrent: '现今',
  timelineBestEra: '最匹配的时代：',
  seats: {
    lider: '政治领袖',
    vice: '政治副领袖',
    economia: '经济主管',
    educacao: '教育主管',
    estrategia: '政治战略主管',
    filosofia: '哲学顾问',
    social: '社会事务协调人',
    industria: '工业与创新协调人',
    cultura: '文化顾问'
  },
  countriesTitle: '10个适合你居住的国家或地区',
  areasTitle: '各领域最接近的国家',
  areaLabels: { politico: '政治制度', externa: '外交政策', territorial: '领土组织', economico: '经济制度', sociedade: '社会与文化', tecnologia: '科技与自然' },
  saveTitle: '保存你的访问权限',
  saveIntro: '若想在其他设备上打开本报告，或在清除浏览器数据后找回，请保存下方链接。任何拿到链接的人都能打开这份结果的报告，请妥善保管。',
  saveField: '报告访问链接',
  saveCopy: '复制链接',
  saveCopied: '链接已复制'
};

const hi: PremiumText = {
  title: 'पूरी रिपोर्ट',
  devBadge: 'डेवलपमेंट मोड: सिर्फ़ इसी मशीन पर बिना भुगतान खुला है।',
  loading: 'आपकी पूरी रिपोर्ट तैयार हो रही है…',
  error: 'रिपोर्ट लोड नहीं हो सकी। कृपया थोड़ी देर में फिर कोशिश करें।',
  retry: 'फिर कोशिश करें',
  historical: 'ऐतिहासिक',
  axisTitle: 'अक्ष-दर-अक्ष पूरा विश्लेषण',
  axisDetails: 'विवरण देखें',
  positions: { you: 'आप', ideology: 'विचारधारा', personality: 'व्यक्तित्व', country: 'देश' },
  levelLabels: { equilibrado: 'संतुलित', inclinado: 'झुकाव', forte: 'प्रबल', muito_forte: 'बहुत प्रबल' },
  disagreeTitle: 'जहाँ आपकी सबसे ज़्यादा असहमति है',
  disagreeKinds: { ideology: 'आपकी विचारधारा के साथ', personality: 'आपके मेल वाले व्यक्तित्व के साथ', country: 'आपके मेल वाले देश के साथ' },
  disagreeLegendProfile: 'प्रोफ़ाइल',
  gapRank: (position) => (position === 1 ? 'सबसे बड़ा अंतर' : position === 2 ? 'दूसरा सबसे बड़ा अंतर' : position === 3 ? 'तीसरा सबसे बड़ा अंतर' : `अंतर में स्थान ${position}`),
  governmentTitle: 'आपकी आदर्श सरकार',
  governmentRolesTitle: 'आपकी सरकार में किसकी क्या भूमिका',
  profileSwap: {
    aria: (name) => `${name} बदलें`,
    title: (label) => `बदलें: ${label}`,
    lead: 'आपके सबसे क़रीबी अन्य 3 विकल्प। आपका परिणाम नहीं बदलता।',
    original: 'मूल सुझाव',
    none: 'मौजूदा फ़िल्टर के साथ कोई दूसरा विकल्प नहीं है।'
  },
  topPartiesTitle: '10 सबसे अनुकूल पार्टियाँ',
  topPartiesNav: 'पार्टियाँ',
  governmentSwap: {
    aria: (seat) => `${seat} पद का व्यक्ति बदलें`,
    title: (seat) => `बदलें: ${seat}`,
    lead: (category) => `${category} श्रेणी में मौजूदा व्यक्ति के बाद आपके सबसे क़रीबी व्यक्तित्व। अपनी आदर्श सरकार बनाने के लिए किसी एक को चुनें।`,
    current: 'मौजूदा',
    none: 'इस श्रेणी में बदलने के लिए कोई और नहीं है।',
    swapped: 'आपने बदला',
    searchLabel: 'या कोई भी दूसरा व्यक्तित्व खोजें',
    holdsNow: (seat) => `अभी इस पद पर: ${seat}। दोनों की जगह आपस में बदल जाएगी।`,
    searchPlaceholder: 'नाम लिखें',
    searchNone: 'इस नाम का कोई नहीं मिला।',
    searchError: 'अभी खोज नहीं हो सकती। थोड़ी देर में फिर कोशिश करें।',
    searching: 'खोज जारी है…'
  },
  governmentRolesLead: 'हर पद का वर्णन उन अक्षों पर आपके रुख़ से किया गया है जिनका उस पर सबसे ज़्यादा असर है, ताकि आप समझें कि नतीजा ऐसा क्यों है।',
  roleAxis: {
    estrutura: 'राज्य के ढाँचे पर,',
    representacao: 'राजनीति में,',
    poder: 'सत्ता के सवाल पर,',
    imigracao: 'आप्रवासन पर,',
    diplomacia: 'कूटनीति में,',
    intervencao: 'हस्तक्षेप के सवाल पर,',
    economia: 'अर्थव्यवस्था में,',
    controle: 'आर्थिक नियंत्रण पर,',
    comercio: 'व्यापार में,',
    religiao: 'धर्म के सवाल पर,',
    moral: 'नैतिक मूल्यों पर,',
    tecnologia: 'प्रौद्योगिकी पर,'
  },
  roleSubject: 'यह व्यक्ति',
  governmentWhy: (area, pct) => `${area} श्रेणी में आपके सबसे क़रीबी व्यक्तित्व के नाते यह पद: अनुकूलता ${pct}%।`,
  governmentWhySwapped: (pct) => `आपके बदलाव से इस पद पर: आपके नतीजे से अनुकूलता ${pct}%।`,
  timelineTitle: 'आपकी वैचारिक समयरेखा',
  timelineEraNames: { antiguidade: 'प्राचीन काल', medieval: 'मध्य युग', moderna: 'प्रारंभिक आधुनिक काल', xix: '19वीं सदी', xx: '20वीं सदी', xxi: '21वीं सदी' },
  timelineRange: (from, to) => {
    const year = (value: number) => (value < 0 ? `${-value} ई.पू.` : `${value}`);
    if (from === null && to !== null) return `${year(to)} तक`;
    if (to === null && from !== null) return `${year(from)} से आज तक`;
    return `${year(from ?? 0)}–${year(to ?? 0)}`;
  },
  timelineCurrent: 'वर्तमान',
  timelineBestEra: 'सबसे अनुकूल युग:',
  seats: {
    lider: 'राजनीतिक नेता',
    vice: 'उप राजनीतिक नेता',
    economia: 'अर्थव्यवस्था प्रमुख',
    educacao: 'शिक्षा प्रमुख',
    estrategia: 'राजनीतिक रणनीति प्रमुख',
    filosofia: 'दर्शन सलाहकार',
    social: 'सामाजिक मामलों के समन्वयक',
    industria: 'उद्योग और नवाचार समन्वयक',
    cultura: 'संस्कृति सलाहकार'
  },
  countriesTitle: 'रहने के लिए 10 देश या क्षेत्र',
  areasTitle: 'हर क्षेत्र में सबसे क़रीबी देश',
  areaLabels: { politico: 'राजनीतिक व्यवस्था', externa: 'विदेश नीति', territorial: 'क्षेत्रीय संगठन', economico: 'आर्थिक व्यवस्था', sociedade: 'समाज और संस्कृति', tecnologia: 'प्रौद्योगिकी और प्रकृति' },
  saveTitle: 'अपनी पहुँच सहेजें',
  saveIntro: 'यह रिपोर्ट किसी दूसरे उपकरण पर, या ब्राउज़र का डेटा मिटाने के बाद खोलने के लिए नीचे का लिंक सहेज लें। जिसके पास लिंक होगा वह इस नतीजे की रिपोर्ट खोल सकेगा, इसलिए इसे सँभालकर रखें।',
  saveField: 'रिपोर्ट तक पहुँच का लिंक',
  saveCopy: 'लिंक कॉपी करें',
  saveCopied: 'लिंक कॉपी हो गया'
};

const ja: PremiumText = {
  title: '完全レポート',
  devBadge: '開発モード：このマシンに限り、支払いなしで開いています。',
  loading: '完全レポートを作成しています…',
  error: 'レポートを読み込めませんでした。しばらくしてからもう一度お試しください。',
  retry: 'もう一度試す',
  historical: '歴史上',
  axisTitle: '軸ごとの詳しい分析',
  axisDetails: '詳細を見る',
  positions: { you: 'あなた', ideology: 'イデオロギー', personality: '人物', country: '国' },
  levelLabels: { equilibrado: '均衡', inclinado: 'やや傾向', forte: '強い', muito_forte: '非常に強い' },
  disagreeTitle: '最も意見が分かれる点',
  disagreeKinds: { ideology: 'あなたのイデオロギーとの比較', personality: 'あなたに近い人物との比較', country: 'あなたに近い国との比較' },
  disagreeLegendProfile: 'プロフィール',
  gapRank: (position) => (position === 1 ? '最大の差' : `${position}番目に大きい差`),
  governmentTitle: 'あなたの理想の政府',
  governmentRolesTitle: '政府での各人の役割',
  profileSwap: {
    aria: (name) => `${name}を差し替える`,
    title: (label) => `差し替え：${label}`,
    lead: 'あなたに近い他の3つの候補です。結果は変わりません。',
    original: '元の提案',
    none: '現在の絞り込みでは他の候補がありません。'
  },
  topPartiesTitle: '相性の合う政党10選',
  topPartiesNav: '政党',
  governmentSwap: {
    aria: (seat) => `${seat}の担当者を差し替える`,
    title: (seat) => `差し替え：${seat}`,
    lead: (category) => `現在の担当者の次にあなたに近い「${category}」の人物です。1人選んで理想の政府を作りましょう。`,
    current: '現在',
    none: 'この分野には差し替えられる人物が他にいません。',
    swapped: 'あなたが差し替え',
    searchLabel: 'または他の人物を検索',
    holdsNow: (seat) => `現在：${seat}。役職を入れ替えます。`,
    searchPlaceholder: '名前を入力',
    searchNone: 'その名前の人物は見つかりません。',
    searchError: '今は検索できません。しばらくしてからもう一度お試しください。',
    searching: '検索中…'
  },
  governmentRolesLead: '各役職は、その役職で重みの大きい軸でのあなたの立場をもとに説明しています。なぜこの結果になったかがわかります。',
  roleAxis: {
    estrutura: '国家構造では、',
    representacao: '政治面では、',
    poder: '権力では、',
    imigracao: '移民では、',
    diplomacia: '外交では、',
    intervencao: '介入では、',
    economia: '経済では、',
    controle: '統制では、',
    comercio: '貿易では、',
    religiao: '宗教では、',
    moral: '道徳では、',
    tecnologia: '技術では、'
  },
  roleSubject: null,
  governmentWhy: (area, pct) => `「${area}」分野であなたに最も近い人物としてこの役職に就いています。一致度${pct}%。`,
  governmentWhySwapped: (pct) => `あなたの差し替えで就任しました。あなたの結果との一致度${pct}%。`,
  timelineTitle: 'あなたの思想の年表',
  timelineEraNames: {
    antiguidade: '古代',
    medieval: '中世',
    moderna: '近世',
    xix: '19世紀',
    xx: '20世紀',
    xxi: '21世紀'
  },
  timelineRange: (from, to) => {
    const year = (value: number) => (value < 0 ? `前${-value}年` : `${value}年`);
    if (from === null && to !== null) return `${year(to)}まで`;
    if (to === null && from !== null) return `${year(from)}以降`;
    return `${year(from ?? 0)}〜${year(to ?? 0)}`;
  },
  timelineCurrent: '現在',
  timelineBestEra: '最も相性の合う時代：',
  seats: {
    lider: '政治指導者',
    vice: '副指導者',
    economia: '経済担当',
    educacao: '教育担当',
    estrategia: '政治戦略の責任者',
    filosofia: '哲学顧問',
    social: '社会政策の調整役',
    industria: '産業・イノベーションの調整役',
    cultura: '文化顧問'
  },
  countriesTitle: '住むのに合う10の国・地域',
  areasTitle: '分野別の近い国',
  areaLabels: { politico: '政治体制', externa: '外交政策', territorial: '国土の統治構造', economico: '経済体制', sociedade: '社会と文化', tecnologia: '技術と自然' },
  saveTitle: 'アクセス情報を保存',
  saveIntro: '別の端末で開く場合や、ブラウザのデータを消去した後に開く場合は、下のリンクを保存してください。リンクを知っている人は誰でもこの結果のレポートを開けるため、大切に保管してください。',
  saveField: 'レポートへのアクセスリンク',
  saveCopy: 'リンクをコピー',
  saveCopied: 'リンクをコピーしました',
};

export const P: PremiumText = LANG === 'pt' ? pt : LANG === 'es' ? es : LANG === 'de' ? de : LANG === 'it' ? it : LANG === 'ru' ? ru : LANG === 'fr' ? fr : LANG === 'zh' ? zh : LANG === 'ja' ? ja : LANG === 'hi' ? hi : en;
