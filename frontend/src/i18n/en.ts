// Dicionário de UI em inglês: só é baixado por quem abre o site em inglês.
import type { PersonalityCategory, ProfileDimension } from '../types/quiz';
import type { Strings } from './index';

export const en: Strings = {
  htmlLang: 'en',
  docTitle: "Free Political Test: What's Your Political Ideology? | 12 Axes",
  loadingAnalysis: 'Loading political analysis...',
  loadingQuiz: 'Loading quiz...',
  loadingResult: 'Loading results...',
  tryAgain: 'Try again',
  crashTitle: 'Something went wrong',
  crashBody: 'The page hit an unexpected error. Reload to try again.',
  crashBodyWithProgress: 'The page hit an unexpected error, but your answers are saved. Reload and choose to continue where you left off.',
  crashReload: 'Reload the page',
  resumeTitle: 'Pick up where you left off',
  resumeBody: (answered, total) => `You have answered ${answered} of ${total} questions. Your answers are saved in this browser.`,
  resumeContinue: 'Continue',
  continueTo: (total) => `Continue to ${total} questions`,
  resumeDiscard: 'Start over',
  resumeUnavailable: 'The previous quiz could not be resumed. Please start a new one.',
  heroYourResult: 'Your result',
  heroMatch: (name) => `match with ${name}`,
  heroNearestPerson: 'Closest figure',
  heroNearestCurrent: 'Closest present-day country',
  heroNearestHistorical: 'Closest historical country',
  doneTitle: 'You have already taken the test',
  doneBody: (name) => `Your result was ${name}. It is saved in this browser, just open it again.`,
  lastResultTitle: 'Your last result',
  doneView: 'View results',
  doneRetake: 'Retake the test',
  editAnswersButton: 'Edit answers',
  simulateButton: 'Simulate freely',
  simulateApply: 'Apply',
  simulateRevert: 'Revert changes',
  simulateCancel: 'Cancel',
  editAnswersTitle: 'Edit answers',
  editAnswersGroupsAria: 'Axes',
  editAnswersArchetype: 'Archetype',
  editAnswersReligion: 'Your religion',
  editAnswersChanged: (count) => (count === 0 ? 'No changes' : count === 1 ? '1 answer changed' : `${count} answers changed`),
  editAnswersCancel: 'Cancel',
  editAnswersSave: 'Save answers',
  editAnswersSaving: 'Recalculating…',
  editAnswersDiscard: 'Discard the changes you have not saved?',
  editAnswersLoading: 'Loading your answers…',
  editAnswersUnavailable: 'Your answers could not be opened: the questions changed after you took the test.',
  skipToContent: 'Skip to content',
  backToStartAria: 'Back to start',
  mainNavAria: 'Main navigation',
  navHow: 'How it works',
  navAxes: '12 Axes',
  navSpectrum: 'Spectrum',
  navFaq: 'FAQ',
  navBooks: 'Books',
  navArchetypes: 'Archetypes',
  navIdealCountry: 'Ideal country',
  headerSearchPlaceholder: 'Search profiles…',
  headerSearchParty: 'Movement',
  navValues: 'Values',
  peopleValuesTitle: 'Values',
  peopleSharedValuesTitle: 'Shared values',
  peopleNavValues: 'Values',
  peopleNavSharedValues: 'In common',
  navIdeologies: 'Ideologies',
  navPersonalities: 'Personalities',
  navCountries: 'Countries',
  navParties: 'Parties',
  navCompare: 'Compare',
  navSupport: 'Support',
  langToggleLabel: 'PT',
  langToggleAria: 'Language',
  redoQuiz: 'Retake quiz',
  regionLabel: "Region",
  regionRecommended: "Recommended",
  regionShortNames: { latam: "Latin America", europe: "North America and Europe", asia: "Asia and Australia", global: "The whole world" },
  religionNoneShort: "No religion",
  regionQuestion: "Choose your quiz region",
  regionHelp: "Pick the region so the result only shows personalities, parties and countries from it, like politicians from your country. Europe includes Russia and North America; Asia includes the Middle East and Oceania. Ideologies tied to other places (such as Peronism or Chinese socialism) are left out too. With The whole world, you see the whole catalog, including Africa.",
  regionNames: { latam: "Latin America only", europe: "North America and Europe only", asia: "Asia and Oceania only", global: "The whole world" },
  religionLabel: 'Religion',
  religionFilterToggle: 'Religion filter',
  religionQuestion: 'Do you follow a religion? We only use this to tailor your recommendations.',
  religionNone: 'No religion, agnostic or atheist',
  religionNames: {
    christianity: 'Christianity',
    judaism: 'Judaism',
    islam: 'Islam',
    buddhism: 'Buddhism',
    hinduism: 'Hinduism',
    other: 'Other religion'
  },
  denominationLabel: 'Christian tradition',
  denominationQuestion: 'Which Christian tradition do you follow?',
  denominationNames: { catholic: 'Catholic', protestant: 'Protestant', orthodox: 'Orthodox' },
  denominationOther: 'Other',
  islamBranchLabel: 'Branch of Islam',
  islamBranchQuestion: 'Which branch of Islam do you follow?',
  islamBranchNames: { sunni: 'Sunni', shia: 'Shia', islam: 'Other' },
  restartQuiz: 'Restart quiz',
  h1Pre: 'Do you really know your ',
  h1Em: 'political ideology',
  h1Post: '?',
  introLead:
    'You might be labeling yourself wrong. In a few minutes, discover your real ideology, the country that thinks most like you, and the political leader closest to your ideas.',
  startQuiz: 'Discover my profile',
  seeAxes: 'See the 12 axes',
  heroLabels: ['Free', 'Anonymous', 'Fast', 'Instant result'],
  heroTeaserLabel: 'match',
  heroTeaserTag: 'Example result',
  heroDeckDot: (position, total) => `Show example ${position} of ${total}`,
  heroDeckAlt: (ideology) => `Example of the shareable result card: ${ideology}`,
  formats: {
    short: {
      label: 'Short',
      questionCount: '36 questions',
      description: 'A quick result, ideal for a first reading of your profile',
      duration: 'About 5 min',
      action: 'Start short version'
    },
    extended: {
      label: 'Full',
      questionCount: '60 questions',
      description: 'More precision to bring your result closer to the ideological profiles.',
      duration: 'About 9 min',
      action: 'Start full version'
    },
    extreme: {
      label: 'Extreme',
      questionCount: '240 questions',
      description: 'More questions, a more precise result.',
      duration: 'About 30 min',
      action: 'Start extreme version'
    }
  },
  axisInfoAria: (label) => `What does the ${label} axis mean?`,
  questionHelpAria: 'Understand this question',
  questionHelpLabel: 'Understand',
  themeToDarkAria: 'Switch to dark mode',
  themeToLightAria: 'Switch to light mode',
  questionHelpTitle: 'About this question',
  questionHelpAgree: 'If you agree',
  questionHelpDisagree: 'If you disagree',
  questionHelpNote: 'Worth remembering',
  questionHelpExample: 'Example',
  closeLabel: 'Close',
  personalityInfoAria: (name) => `See details about ${name}`,
  closenessTitle: 'What brings you closer',
  closenessYou: 'You',
  insight: {
    closeTitle: (name) => `What brings you closer to ${name}`,
    closeNone: (name) => `You and ${name} do not clearly share a position on any axis.`,
    closeAxis: (axis, phrase, youPct, otherPct, name, gap) =>
      `In ${axis}, you both show ${phrase}. You sit at ${youPct}% on that side and ${name} at ${otherPct}%${gap < 8 ? ', practically the same spot' : gap < 15 ? ', very close' : ', with different intensity'}.`,
    apartTitle: 'Where you part ways',
    apartNone: (name) => `You and ${name} are not far apart on any axis.`,
    apartAxis: (axis, you, other, name, gap) => `In ${axis}, you part ways: you show ${you}, while ${name} shows ${other}. The distance between you on this axis is ${gap} ${gap === 1 ? 'point' : 'points'}.`,
    apartTiny: (axis, name, gap) =>
      `On ${axis}, the biggest difference between you and ${name} is only ${gap} ${gap === 1 ? 'point' : 'points'}: you are practically in the same spot.`,
    apartSame: (axis, phrase, youPct, otherPct, name, gap) =>
      `On ${axis}, you lean the same way but with different intensity: you both show ${phrase}, you at ${youPct}% and ${name} at ${otherPct}%. The distance between you on this axis is ${gap} ${gap === 1 ? 'point' : 'points'}.`,
    balanced: 'a balanced position',
    poles: {
      estrutura: { left: 'a preference for more autonomy for states and regions', right: 'a preference for a stronger central government' },
      representacao: { left: 'support for democracy and free elections', right: 'support for power concentrated in a leader or group' },
      poder: { left: 'a priority on security and order', right: 'a priority on individual liberties' },
      imigracao: { left: 'a preference for assimilation into the national culture', right: 'support for several cultures living side by side' },
      diplomacia: { left: 'trust in military strength', right: 'a preference for peace and negotiation' },
      intervencao: { left: 'a preference for staying out of foreign disputes', right: 'an emphasis on defending the national interest' },
      economia: { left: 'an emphasis on public ownership and services', right: 'an emphasis on private property and enterprise' },
      controle: { left: 'a preference for a planned, regulated economy', right: 'a preference for free markets and light regulation' },
      comercio: { left: 'support for protecting national industry', right: 'support for opening up to international trade' },
      religiao: { left: 'a preference for separating religion from politics', right: 'support for more religion in public life' },
      moral: { left: 'progressive social values', right: 'traditional social values' },
      tecnologia: { left: 'trust in technology and industry', right: 'a preference for more natural solutions' }
    }
  },
  compareEyebrow: 'Comparative analysis',
  compareTitle: 'Comparative analysis',
  compareLead: 'Pick a personality, country or ideology and see, axis by axis, where you are close or far apart.',
  compareSearchLabel: 'Search a profile to compare',
  compareSearchPlaceholder: 'Search a personality, country or ideology',
  compareView: 'View',
  compareFieldCaption: 'Personality, country or ideology',
  compareFullView: 'See full comparison',
  compareExamplePlaceholder: 'Ex.: Donald Trump',
  compareAxesTitle: 'Your 12 axes',
  compareNoResults: 'No profiles found.',
  compareLoading: 'Comparing…',
  compareLoadError: 'Could not load the comparison. Please try again.',
  compareTypeLabels: { personality: 'Personality', country: 'Country', ideology: 'Ideology', party: 'Party or organization' },
  compareAxisAdverbs: {
    estrutura: 'structurally',
    economia: 'economically',
    moral: 'morally',
    tecnologia: 'technologically',
    diplomacia: 'diplomatically'
  },
  compareClosestLine: (adverb, name) => `You are ${adverb} compatible with ${name}.`,
  compareFarthestLine: (adverb, name) => `You are ${adverb} distant from ${name}.`,
  compareClosestFallback: (axis, name) => `In ${axis}, you are compatible with ${name}.`,
  compareFarthestFallback: (axis, name) => `In ${axis}, you are distant from ${name}.`,
  compareIdentical: (name) => `You and ${name} have practically identical positions on every axis.`,
  compareNearestLine: (axis, name) => `Your closest axis to ${name} is ${axis}.`,
  compareNoFarLine: (name) => `No axis is far from ${name}.`,
  compareValues: (pole, you, them, name) => `${pole}: you ${you}% · ${name} ${them}%.`,
  compareOptionAria: (name, type) => `${name}, ${type}`,
  comparePageDocTitle: 'Compare profiles | 12 Axes',
  comparePageTitle: 'Side by side, on the 12 axes',
  comparePageLead: 'Pick 2 or 3 profiles from ideologies, personalities, countries and parties, and see their 12 axes, political compass and mutual compatibility side by side.',
  comparePageProfilesTitle: 'Profiles',
  comparePageNeedMore: 'Pick one more profile to compare.',
  comparePageFull: 'Up to 3 profiles. Remove one to pick another.',
  comparePageRemove: 'Remove',
  comparePageRemoveAria: (name) => `Remove ${name} from the comparison`,
  comparePageUnknown: 'Profile not found',
  comparePageNotFound: 'One of the profiles in this link does not exist. Remove it and pick another.',
  comparePageAxesTitle: 'The 12 axes',
  comparePageAxisAria: (axis, values) => `${axis}: ${values}`,
  comparePageCompassAria: (points) => `Political compass: ${points}`,
  comparePagePointAria: (name, right, authoritarian, traditional) =>
    `${name}, ${right}% right, ${authoritarian}% authoritarian, ${traditional}% traditionalist`,
  comparePageLegendAria: 'Compass legend',
  comparePagePairsTitle: 'Compatibility between them',
  comparePageSignatureTitle: 'What sets them apart',
  comparePageIdeologyTitle: 'Closest ideology',
  comparePageNavIdeologies: 'Ideologies',
  comparePageNavAxes: '12 Axes',
  comparePageNavSignature: 'Distinction',
  comparePageNavCountries: 'Countries',
  comparePageNavParties: 'Parties',
  comparePageNavCompass: 'Compass',
  comparePageNavCompatibility: 'Compatibility',
  comparePageCommonLabel: 'In common',
  comparePageNearestFor: (name) => `Closest to ${name}`,
  comparePageCountriesTitle: 'Closest countries',
  comparePagePartiesTitle: 'Closest parties',
  comparePageBalanced: 'Balanced',
  comparePageUnitPoints: 'pts',
  comparePageUnitPoint: 'pt',
  comparePageDivergeCap: (high, low, points) => `${high} and ${low} are ${points} ${points === 1 ? 'point' : 'points'} apart on this axis.`,
  comparePageAgreeCap: (points) => `This is where they meet: only ${points} ${points === 1 ? 'point' : 'points'} apart.`,
  comparePageOpposite: 'Opposite sides',
  comparePageOppositeCount: (count, total) => `They land on opposite sides in ${count} of ${total} axes.`,
  comparePageNoOpposite: 'No axis puts these profiles on opposite sides.',
  comparePageDiverge: 'Where they differ most',
  comparePageAgree: 'Where they agree most',
  comparePagePairLabel: 'Compatibility',
  peopleTitle: 'Compare with someone else',
  peopleLead: "Paste another person's result link and see, axis by axis, where you are close or far apart.",
  peopleNameLabel: "Other person's name",
  peopleNameCaption: 'Name',
  peopleUrlCaption: 'Result link',
  peopleNamePlaceholder: 'e.g. John',
  peopleUrlLabel: "Other person's result link",
  peopleUrlPlaceholder: 'Paste the link here',
  peoplePaste: 'Paste',
  peoplePasteBlocked: 'The browser did not allow reading the clipboard. Paste the link into the field with Ctrl+V.',
  peoplePasteBlockedTouch: 'Could not read the clipboard. Tap and hold the link field and choose Paste.',
  peoplePasteEmpty: 'Nothing copied yet. Copy the result link and tap Paste.',
  peopleCompare: 'Compare',
  peopleNameRequired: "Enter the other person's name.",
  peopleLinkMissing: (keys) => `This link does not have every axis (missing: ${keys}). Paste the full result link.`,
  peopleLinkInvalid: (keys) => `Invalid value in the link (${keys}). Each axis goes from 0 to 100.`,
  peopleYou: 'You',
  peopleOther: 'Someone else',
  peopleBoth: 'You two',
  compareBoth: 'Both',
  peopleGroup: 'You all',
  compareGroup: 'Together',
  peopleShare: 'Share comparison',
  shareCompareLabel: 'COMPARISON',
  shareCompareFilePrefix: '12axes-comparison',
  shareCompareTitle: (percent) => `Our political compatibility: ${percent}% | 12axes.vercel.app`,
  shareCompareMessage: (other, percent, mine, theirs, url) =>
    `I compared my political profile with ${other}'s on the 12 Axes Political Quiz!\n\n` +
    `🤝 Compatibility between us: ${percent}%\n\n` +
    `💡 My ideology:\n${mine}\n\n` +
    `💡 ${other}'s ideology:\n${theirs}\n\n` +
    `👉 See the comparison and take the quiz:\n${url}`,
  peopleSignatureTitle: 'What sets you apart',
  peopleDiverge: 'Where you differ most',
  peopleAgree: 'Where you agree most',
  peopleAgreeCap: (points) => `This is where you meet: only ${points} ${points === 1 ? 'point' : 'points'} apart.`,
  peopleOppositeCount: (count, total) => `You land on opposite sides in ${count} of ${total} axes.`,
  peopleNoOpposite: 'No axis puts you on opposite sides.',
  peopleBlocked: 'The browser blocked the new tab.',
  peopleRename: (name) => `Edit ${name}'s name`,
  peopleAddTitle: 'Add another person or profile',
  peopleAddTabPerson: 'Person',
  peopleAddTabCatalog: 'Catalogue profile',
  peopleCatalogError: 'Could not load that profile. Please try again.',
  peopleAdd: 'Add',
  peopleRemove: (name) => `Remove ${name}`,
  peoplePageTitleMany: 'All of you, on the 12 axes',
  peopleNameInputLabel: 'Name',
  peopleOpenLink: 'Open the comparison',
  peoplePersonalitiesTitle: 'Closest personalities',
  peopleArchetypesTitle: 'Archetypes',
  peoplePairsTitle: 'Compatibility between you',
  peopleNavPersonalities: 'Personalities',
  peoplePageDocTitle: 'Compare with someone else | 12 Axes',
  peoplePageTitle: 'The two of you, on the 12 axes',
  peoplePagePeopleTitle: 'People',
  peoplePageBadLink: 'This comparison link is incomplete. Open your result and use "Compare with someone else".',
  peoplePageLoadError: 'Could not load the comparison. Please try again.',
  peoplePageLoading: 'Comparing…',
  axisExplanations: {
    estrutura:
      'Measures whether you prefer power distributed among states, cities, and local communities or a unitary national state with more uniform laws and command.',
    representacao:
      'Compares trust in elections, opposition, and democratic institutions with a preference for strong leadership, technocracy, monarchy, or authoritarian regimes.',
    poder:
      'Evaluates the balance between order, surveillance, punishment, and state control versus privacy, individual freedom, and civil autonomy.',
    imigracao:
      'Looks at whether you value cultural assimilation, language, and national identity or multiculturalism, open migration, and plurality of customs.',
    diplomacia:
      'Analyzes your position on armed forces, weapons, deterrence, and military intervention in contrast with negotiation, pacifism, and international organizations.',
    intervencao:
      'Measures the leaning between external non-interventionism and more assertive national sovereignty, geopolitical nationalism, and active defense of national interests.',
    economia:
      'Compares a preference for public ownership, state companies, and collective services with private property, privatization, and business leadership.',
    controle:
      'Evaluates state planning, regulation, and active economic policy against free markets, low interference, monetary autonomy, and competition.',
    comercio:
      'Measures protectionism, productive sovereignty, and defense of national industry against globalism, free trade, and international economic integration.',
    religiao:
      'Compares secularism, separation of religion and state, and criticism of religious privileges with the public influence of faith and religious values.',
    moral:
      'Evaluates cultural progressivism, civil rights, and social change in contrast with tradition, family, customs, and moral conservatism.',
    tecnologia:
      'Measures enthusiasm for technology, AI, genetic engineering, and technical development against environmental, and preservationist caution.'
  },
  homeAxes: {
    estrutura: { label: 'Structure', leftPole: 'Decentralization', rightPole: 'Centralization' },
    representacao: { label: 'Representation', leftPole: 'Democracy', rightPole: 'Autocracy' },
    poder: { label: 'Power', leftPole: 'Order', rightPole: 'Liberty' },
    imigracao: { label: 'Immigration', leftPole: 'Assimilation', rightPole: 'Multiculturalism' },
    diplomacia: { label: 'Diplomacy', leftPole: 'Militarism', rightPole: 'Pacifism' },
    intervencao: { label: 'Intervention', leftPole: 'Non-intervention', rightPole: 'Intervention' },
    economia: { label: 'Economy', leftPole: 'Public', rightPole: 'Private' },
    controle: { label: 'Control', leftPole: 'Regulation', rightPole: 'Free market' },
    comercio: { label: 'Trade', leftPole: 'Protectionism', rightPole: 'Free trade' },
    religiao: { label: 'Religion', leftPole: 'Secular', rightPole: 'Religious' },
    moral: { label: 'Morality', leftPole: 'Progressivism', rightPole: 'Traditionalism' },
    tecnologia: { label: 'Technology', leftPole: 'Technology', rightPole: 'Nature' }
  },
  spectrumCatalog: (count, names) => `${count} ideologies in the catalog, such as ${names}.`,
  spectrumItems: [
    {
      id: 'left-radical',
      label: 'Radical left',
      tone: 'darkred',
      description:
        'Revolutionary or totalitarian single-party communism, with a planned economy, strong centralization, and concentrated state power.'
    },
    {
      id: 'left',
      label: 'Left',
      tone: 'green',
      description:
        'Advocates social democracy, progressivism, and greater state intervention in the economy within liberal democracy.'
    },
    {
      id: 'center',
      label: 'Center',
      tone: 'gray',
      description:
        'Seeks balance between left and right, market and state, reform and stability, with a moderate or pragmatic political stance.'
    },
    {
      id: 'right',
      label: 'Right',
      tone: 'blue',
      description:
        'Advocates conservatism, economic liberalism, and moderate nationalism within liberal democracy.'
    },
    {
      id: 'right-extreme',
      label: 'Far-right',
      tone: 'navy',
      description:
        'Reactionary thought, ethnic nationalism, absolute monarchy, theocracies and right-wing authoritarianism, defending rigid hierarchies and rejecting or distrusting liberal democracy.'
    },
    {
      id: 'third-position',
      label: 'Third position',
      tone: 'purple',
      description:
        'Neither liberal capitalism nor Marxist communism: it brings together fascisms, national socialisms, national forms of socialism, corporatisms and other paths of their own, outside the traditional left-right axis.'
    },
    {
      id: 'libertarian',
      label: 'Libertarian',
      tone: 'amber',
      description:
        'Advocates a minimal state, free markets, private property, and individual liberties, without proposing the total abolition of the state.'
    },
    {
      id: 'anarchist',
      label: 'Anarchist',
      tone: 'charcoal',
      description:
        'Rejects the state and all coercive authority, advocating free, voluntary, and self-managed social organization, from the left or the right.'
    }
  ],
  faqItems: [
    {
      question: 'Is the test reliable?',
      answer:
        'The 12 Axes political test is reliable as a tool for reading and comparing political positions. It uses questions spread across 12 axes to reduce single-topic bias, but it does not replace study, debate, or academic analysis.'
    },
    {
      question: 'How long does it take?',
      answer:
        'The short version takes about 5 minutes. The full version takes roughly 9 minutes. The extreme version, with 240 questions, can take about 30 minutes.'
    },
    {
      question: 'Can I retake it?',
      answer:
        'Yes. You can retake the political quiz as many times as you like, including choosing another depth to compare whether your result changes.'
    },
    {
      question: 'Is there a right answer?',
      answer:
        'There is no right answer. The ideology test measures preferences about democracy, monarchy, federalism, immigration, religion in politics, economic policy, international trade, liberalism, conservatism, progressivism, and other topics.'
    },
    {
      question: 'How does the algorithm calculate?',
      answer:
        'Each answer adds points to a specific pole. The algorithm calculates percentages per axis, compares your ideological vector with the profiles of political currents, countries, and personalities, and returns the highest compatibilities.'
    },
    {
      question: 'Does the result change?',
      answer:
        'It can change if your opinions change, if you answer with more nuance, or if you take a longer version. The extreme version tends to reduce fluctuations by using more questions.'
    },
    {
      question: 'Is the test scientific?',
      answer:
        '12 Axes is not a clinically validated scientific instrument. It is an educational political test, inspired by political spectrum models and ideology quizzes, useful for reflection and comparison.'
    },
    {
      question: 'Can I share it?',
      answer:
        'Yes. When you finish, you can share your result to discuss political ideology, the political spectrum, left, right, center, and the 12 axes with other people.'
    },
    {
      question: 'Does the test collect data?',
      answer:
        'The test is anonymous and requires no sign-up. Answers are used to calculate the result at quiz time, without asking for your name, email, or personal identification.'
    },
    {
      question: 'Can I take it on my phone?',
      answer:
        'Yes. The interface was designed for mobile and desktop, so you can take the political test in your smartphone browser.'
    },
    {
      question: 'What is 12 Axes?',
      answer: '12 Axes is a free political test that measures your position across 12 axes (state structure, representation, liberties, immigration, diplomacy, intervention, economy, economic control, trade, religion, morals and technology) and shows your compatible political ideology, country and political figure.'
    },
    {
      question: 'Does 12 Axes have a political compass?',
      answer: 'Yes. At the end of the result there is a two-axis political compass, left × right and authority × liberty, with a progressivism × traditionalism bar. It summarizes your 12 axes visually, but it does not replace the full analysis.'
    },
    {
      question: 'How do I find my compatible political ideology?',
      answer: 'Take the political quiz, with 36, 60 or 240 questions. The result shows the ideologies most compatible with your answers, with the compatibility percentage and the position of each one across the 12 axes.'
    },
    {
      question: 'Can I find out which country or political figure matches me?',
      answer: 'Yes. Besides ideology, the result compares your profile with current countries, historical regimes and political figures, showing the most compatible and the furthest from you.'
    },
    {
      question: 'How many questions does the political quiz have?',
      answer: 'There are three versions: quick, with 36 questions, full, with 60, and extreme, with 240. All cover the same 12 axes; the more questions, the more precise the result tends to be.'
    }
  ],
  howDemo: {
    statements: ["Purchases from foreign websites should be tax-free.", "Churches and temples should pay taxes like any other organization.", "Most taxes should stay in the state or city where they were collected."],
    hint: "Pick an answer and watch the axis move.",
    next: "Next statement",
    start: "Start the test"
  },
  howTitle: 'How the 12 Axes political quiz works',
  howLead:
    'A simple, visual political ideology test: you respond to statements, 12 Axes calculates your percentages, and shows where you stand on the political spectrum in each dimension.',
  steps: [
    {
      title: 'Answer the questions',
      text: 'Agree or disagree with statements about the economy, the state, civil liberties, values, religion, foreign policy, and technology.'
    },
    {
      title: 'Analysis across 12 axes',
      text: 'Each answer positions you on 12 independent ideological axes - from free markets to planning, from nationalism to globalism.'
    },
    {
      title: 'Discover your profile',
      text: 'Receive your ideological profile, most compatible ideologies, closest country, related personality, and per-axis results.'
    }
  ],
  axesGuideTitle: 'What does each axis mean?',
  axesGuideLead:
    'The 12 Axes ideology test analyzes federalism, political representation, democracy, elections, immigration, international trade, religion in politics, economic policy, morality, and technology in separate dimensions.',
  homeExampleNote: 'An example with real data from the catalog. Your result also includes parties, a political compass, an ideal country and recommended books.',
  discoveryTitle: 'A complete portrait of your political convictions',
  discoveryLead:
    'More than left or right: your result shows who, where, and how strongly your ideas actually align.',
  discoveryItems: [
    { icon: 'ideology', title: 'Your ideology', text: 'Which political current matches you' },
    { icon: 'country', title: 'Your country', text: 'Which nation thinks most like you' },
    { icon: 'personality', title: 'Your political leader', text: 'Which historical figure is your ideological match' },
    { icon: 'books', title: 'Recommended books', text: 'A notable book from each political figure matching you' },
    { icon: 'profile', title: 'Your profile', text: 'A complete portrait of your convictions' },
    { icon: 'compatibility', title: 'Compatibility', text: 'How much you truly agree with your own ideology' }
  ],
  spectrumTitle: 'Discover your political spectrum',
  spectrumLead:
    'The result helps you visualize your political position between left, right, and center, and also identifies more radical, authoritarian, or libertarian forms that fall outside that axis, such as far-right, radical left, third position, libertarianism, and anarchism.',
  homeArchetypesTitle: (count) => `${count} archetypes. Which one is yours?`,
  homeArchetypesPrev: 'Previous archetypes',
  homeArchetypesNext: 'Next archetypes',
  homeArchetypesAll: 'See all archetypes',
  faqShowAll: (count) => `See all ${count} questions`,
  faqShowLess: 'See fewer questions',
  faqTitle: 'Frequently asked questions',
  faqLead: 'Everything people usually ask before taking the test.',
  navStart: 'Start',
  navTakeTest: 'Take the test',
  menuAria: 'Open menu',
  roseAria: 'Rose of the 12 axes',
  spectrumBarAria: 'Political spectrum bar with the eight categories',
  versionsTitle: 'Choose the depth',
  versionsLead:
    'Start with the quick quiz or go deeper for a more precise portrait of your ideological profile. All versions use the same 12 axes and return the result immediately.',
  variantTitlePre: 'Do you want speed or ',
  variantTitleEm: 'precision?',
  backToStart: 'Back to start',
  depthLabel: 'Precision',
  depthAria: (level) => `Precision ${level} of 3`,
  recommended: 'Recommended',
  formatNotes: ['All versions use the same 12 axes', 'Anonymous, no sign-up', 'Instant result'],
  variantLead:
    'The short version reveals the result quickly. The full version increases precision to bring your result closer to the ideological profiles.',
  quizNavAria: 'Quiz navigation',
  autoAdvance: 'Advance on answer',
  answerModeAria: 'Answer format',
  answerModeButtons: 'Buttons',
  answerModeSlider: 'Slider',
  sliderAria: 'Answer slider',
  sliderDisagree: 'Disagree',
  sliderAgree: 'Agree',
  sliderStages: ['Strongly disagree', 'Disagree', 'Somewhat disagree', 'Neutral or it depends', 'Somewhat agree', 'Agree', 'Strongly agree'],
  sliderReading: (percent, stage) => `${percent}%: ${stage}`,
  swapQuestion: 'Swap',
  swapQuestionAria: 'Swap this question for another on the same topic',
  back: 'Back',
  next: 'Next',
  calculating: 'Calculating…',
  seeResult: 'See results',
  archetypeSkip: 'Skip',
  errMissingAnswer: 'You still need to answer this question before seeing the result.',
  errLoadQuiz: 'Could not load the quiz.',
  errCalc: 'Could not calculate the result.',
  errImage: 'Could not generate the result image.',
  errHttp: (status) => `HTTP error ${status}`,
  resultsH1Pre: 'Your ideological ',
  resultsH1Em: 'profile',
  resultsLead: (count) =>
    `Analysis based on ${count} answers distributed across 12 fundamental dimensions of political ideology. Check your position on each axis and your ideological matches.`,
  resultsLeadShared:
    'Shared result: the position on each of the 12 political axes and the ideological matches calculated from it. Take the test to discover yours.',
  resultsSummaryAria: 'Analysis summary',
  metaTop: 'Top match',
  axesSectionEyebrow: 'Political axes',
  axesSectionTitle: 'Your 12 axes',
  proximityEyebrow: 'Ideological proximity',
  otherMatches: 'Other ideologies',
  navOnThisPage: 'On this page',
  resultsNavReport: 'Full analysis',
  resultsNavPremiumGroup: 'Full report',
  resultsNavCompareGroup: 'Compare',
  resultsNavProfileGroup: 'Your profile',
  resultsNavMatchGroup: 'Compatibility',
  resultsNavPartyGroup: 'Parties and Ideologies',
  resultsNavOtherPerson: 'Another person',
  resultsNavCompareAnalysis: 'Comparative analysis',
  resultsNavAxisByAxis: 'Axis by axis',
  resultsNavDisagree: 'Disagreements',
  resultsNavGovernment: 'Ideal government',
  resultsNavAreaCountries: 'Countries by area',
  resultsNavTimeline: 'Timeline',
  resultsNavLiving: 'Where to live',
  resultsNavAxes: '12 axes',
  resultsNavSignature: 'Distinction',
  resultsNavCountries: 'Countries',
  resultsNavConflicts: 'Conflicts',
  resultsNavMap: 'Map',
  mapTitle: 'Compatibility map',
  mapRegions: { world: 'World', 'south-america': 'South America', 'north-america': 'North America', europe: 'Europe', asia: 'Asia', 'middle-east': 'Middle East', africa: 'Africa', oceania: 'Oceania' },
  mapNoProfile: 'no profile in the catalog',
  mapLead: 'In the {region} region, the country closest to you is {country}, with {pct}% compatibility.',
  mapLeadWorld: 'Worldwide, the present-day country closest to you is {country}, with {pct}% compatibility.',
  mapLegendLess: 'Less',
  mapLegendMore: 'Most compatible',
  resultsNavPersonalities: 'Personalities',
  resultsNavElections: 'Elections',
  resultsNavAreas: 'Areas',
  resultsNavBooks: 'Books',
  resultsNavParties: 'Parties',
  resultsNavIdeologies: 'Ideologies',
  resultsNavCompass: 'Compass',
  resultsNavValues: 'Values',
  resultsNavSpectra: 'Spectra',
  spectraTitle: 'Political spectra',
  spectraClosest: (ideology) => `Closest ideology: ${ideology}`,
  valuesSectionTitle: 'Your values',
  valuesNeutralTag: 'Balanced position',
  valueInfoAria: (name) => `Details about ${name}`,
  compassTitle: 'Political compass',
  compassAuthoritarian: 'Authority',
  compassLibertarian: 'Liberty',
  compassLeft: 'Left',
  compassRight: 'Right',
  compassProgressive: 'Progressivism',
  compassTraditionalist: 'Traditionalism',
  compassQuadrants: {
    authLeft: 'Authoritarian left',
    authRight: 'Authoritarian right',
    libLeft: 'Libertarian left',
    libRight: 'Libertarian right'
  },
  compassInfo: {
    aria: 'See what your compass position means'
  },
  compassSpectrumLabels: {
    'esq-radical': 'Radical left',
    esquerda: 'Left',
    centro: 'Centrist',
    direita: 'Right',
    'ext-direita': 'Far-right',
    terceira: 'Third position',
    libertario: 'Libertarian',
    anarquismo: 'Anarchist'
  },
  compassEconomicLabels: {
    socialism: 'Socialism',
    left: 'Left',
    centerLeft: 'Center-left',
    center: 'Center',
    centerRight: 'Center-right',
    right: 'Right',
    capitalism: 'Capitalism'
  },
  compassEconomicMethodLabels: {
    planned: 'planned economy',
    market: 'market economy'
  },
  compassSpectrumDescriptions: {
    'esq-radical': 'You tend to seek a deep transformation of society, with material equality, collective ownership and a strong state serving working people, breaking with the current economic order.',
    esquerda: 'You tend to favor more equality and social protection, with a state that reduces inequality through public services, labor rights and redistribution.',
    centro: 'You tend to look for balance between opposing positions, combining market and state, change and stability, and to distrust solutions that come from only one side.',
    direita: 'You tend to value order, tradition, individual responsibility and free enterprise, with a more limited state in the economy and attention to security and the nation’s values.',
    'ext-direita': 'You tend to prioritize hierarchy, national identity and strong authority, putting security and order above pluralism and dissent.',
    terceira: 'You tend to reject both liberal capitalism and communism, joining a strong state and a directed economy to the nation, community and tradition.',
    libertario: 'You tend to put individual freedom above everything: as little state as possible, a free market and respect for each person’s choices, in private life and in the economy.',
    anarquismo: 'You tend to distrust all centralized authority and to favor a society organized by voluntary cooperation and self-management, with no state and no imposed hierarchies.'
  },
  compassEconomicDescriptions: {
    socialism: 'You tend to favor collective or public ownership of the means of production, with the state and society, not the market, at the center of the economy.',
    left: 'You tend to favor an economy with a strong state role: large public services and enterprises, planning and broad redistribution, with the market in second place.',
    centerLeft: 'You tend to accept the market, but with a strong state presence: broad public services, public enterprises in key sectors and redistribution to reduce inequality.',
    center: 'You tend to seek an economic middle ground, with market and state in balanced roles: public enterprises where they are strategic and room for private initiative.',
    centerRight: 'You tend to trust the market and private initiative more, with a smaller state and clear rules, without giving up some social protection.',
    right: 'You tend to favor the market and private property, with few state-owned enterprises, competition as the engine of the economy and state intervention only where needed.',
    capitalism: 'You tend to favor private ownership of the means of production and the free market with few restrictions, with the state reduced to a minimum and competition as the engine of the economy.'
  },
  compassSocialLabels: {
    veryProgressive: 'Strongly progressive',
    progressive: 'Progressive',
    moderate: 'Moderate',
    traditional: 'Traditionalist',
    veryTraditional: 'Strongly traditionalist'
  },
  compassSocialDescriptions: {
    veryProgressive: 'You tend to strongly defend freedom of lifestyle, diversity and social change, seeing traditions as something to be questioned and updated.',
    progressive: 'You tend to support freedom of lifestyle, diversity and equal rights, staying open to new forms of family, culture and identity.',
    moderate: 'You tend to balance tradition and change, preserving what works in customs and accepting gradual change, without extreme positions on moral issues.',
    traditional: 'You tend to value family, religion and inherited customs, preferring gradual change and distrusting rapid breaks in social values.',
    veryTraditional: 'You tend to strongly defend family, faith and traditional customs as the foundation of society, resisting changes that alter them.'
  },
  compassAria: (right, authoritarian, traditional) =>
    `Your position: ${right}% toward the right, ${authoritarian}% toward authoritarian and ${traditional}% toward traditionalist.`,
  countriesSectionTitle: 'Countries closest to you',
  countryCurrentTab: 'Present-day',
  countryGroupCurrent: 'Current',
  countryGroupHistorical: 'Historical',
  countryGroupRegion: 'Regions',
  countryHistoricalTab: 'Historical',
  countriesDistantTitle: 'Furthest from you',
  partiesSectionTitle: 'Parties closest to you',
  partyCurrentTab: 'Active party',
  partyHistoricalTab: 'Historical party',
  partiesDistantTitle: 'Furthest from you',
  partyLogoAlt: (name) => `Symbol of ${name}`,
  partyLogoUnavailable: 'Symbol unavailable',
  personalityCurrentTab: 'Current',
  personalityHistoricalTab: 'Historical',
  personalitiesSectionTitle: 'Figures closest to you',
  personalitiesByAreaTitle: 'Also close to you, by field',
  dimensionsTitle: 'Also close to you, by dimension of your profile',
  dimensionLabels: {
    political: 'Politically',
    social: 'Socially',
    economic: 'Economically',
  },
  booksEyebrow: 'Go further',
  booksTitle: 'Further reading',
  booksTopLabel: 'Closest to you',
  booksAuthorLabel: 'Author',
  booksLead: 'One work by each of the figures closest to your results.',
  booksWhy: (pct) => `${pct}% compatible`,
  booksYearBc: (year) => `${year} BC`,
  booksCta: 'See on Amazon',
  areasGeneralTitle: 'The closest figures to your results',
  areasSectionTitle: 'The closest figures by field',
  areasTabsAria: 'How figures are grouped',
  areasGeneralTab: 'Overall compatibility',
  areasByAreaTab: 'Field',
  exportCsv: 'Export spreadsheet',
  paywallTitle: 'Full report',
  paywallLead: 'Understand how you see the world axis by axis, find out which current country or region looks most like you, and much more.',
  paywallUnlockTitle: 'Get access to the complete result of your political views',
  paywallPreviewTitles: [
    'Full analysis, axis by axis',
    'Where you disagree most',
    'Your ideal government',
    'Your ideological timeline',
    '10 countries or regions to live in'
  ],
  paywallModalTag: 'Your full report',
  paywallModalTitle: 'Get access to the complete result of your political views',
  paywallModalLead: 'Understand how you see the world axis by axis, find out which current country or region looks most like you, and much more.',
  paywallPdfTitle: 'Take your full report as a PDF',
  paywallPdfLead: 'The analysis of all 12 axes, your ideal government and the countries to live in, in a PDF to keep and reread whenever you like.',
  paywallIncludesTitle: 'What you unlock:',
  paywallIncludes: [
    { lead: 'Your ideal government:', text: 'nine posts filled by people who think like you.' },
    { lead: 'Which country to move to:', text: 'the 10 countries closest to your ideals.' },
    { lead: 'Where you disagree most:', text: 'with the ideology, figure and country closest to you.' },
    { lead: 'All 12 axes, one by one:', text: 'what each of your positions reveals, why it is praised and why it is criticized.' },
    { lead: 'Your timeline:', text: 'who thought like you, from Antiquity to the 21st century.' },
    { lead: 'Your ideal leader by field:', text: 'politics, economics, philosophy and more.' },
    { lead: 'Full ranking and PDF:', text: 'the whole catalog in a spreadsheet, and the report to keep.' }
  ],
  paywallOnce: 'one-time payment, no subscription',
  paywallBlockCta: {
    axes: 'Unlock my full analysis',
    disagree: 'Unlock my full report',
    government: 'Unlock my ideal government',
    timeline: 'Unlock my timeline',
    countries: 'Unlock my 10 regions'
  },
  paywallTeaser: {
    axisTag: 'Your most striking axis',
    disagreeWith: (name) => `The 3 axes where you differ most from ${name}.`,
    seats: ['Political leader', 'Deputy political leader', 'Head of the Economy'],
    eras: ['Antiquity', 'Middle Ages'],
    topCountry: 'Closest today'
  },
  paywallInstant: 'Unlocked right after payment.',
  paywallGuarantee: '14-Day Guarantee',
  paywallPayWith: 'Payment methods: cards, PayPal, Apple Pay, Google Pay and more, depending on your country',
  paywallPrice: 'US$ 3.99',
  paywallCta: 'Unlock my full report',
  paywallChecking: 'Confirming your payment...',
  paywallProblems: {
    denied: 'This payment does not apply to this result, or it was refunded.',
    unavailable: 'Service unavailable at the moment, please try again in a few moments.',
    timeout: 'The payment has not been confirmed yet.'
  },
  paywallRetry: 'Check again',
  paywallOpening: 'Opening the payment...',
  paywallEmailLabel: 'Your email',
  paywallEmailPlaceholder: 'you@example.com',
  paywallEmailInvalid: 'Enter a valid email.',
  unlockedTag: 'Payment confirmed',
  unlockedTitle: 'Your full report is unlocked!',
  unlockedLead: 'You can now access your full report. To open it later, save the access link below.',
  unlockedCta: 'See report',
  unlockedCopy: 'Copy access link',
  unlockedCopied: 'Link copied!',
  areasLockedTitle: 'Which figure is most compatible with you in each field?',
  areasLockedText: 'See the figure most compatible with you in politics, economics, philosophy and the other fields.',
  areasLockedCta: 'Unlock my full report',
  personalitiesDistantTitle: 'Furthest from you',
  ideologyDistantTitle: 'The ideology furthest from you',
  aboutIdeology: (ideology) => `About ${ideology}`,
  knowMoreAbout: (name) => `Learn more about ${name}`,
  viewProfile: 'View profile',
  showLess: 'Show less',
  matchTopKicker: 'Most compatible',
  dimensionsTitleShort: 'Also close, by dimension',
  phraseNote: (ideology) => `This is how someone from ${ideology} would sum up the society they want.`,
  signatureTitle: 'What sets you apart',
  signatureUnusualLabel: 'Your most unusual position',
  signatureCommonLabel: 'Your most typical position',
  signatureUnusualLead: (pole, percent) => `You lean further toward ${pole.toLowerCase()} than ${Math.round(percent)}% of the ideologies in the catalog.`,
  signatureUnusualLeadMax: (pole) => `No ideology in the catalog leans as far toward ${pole.toLowerCase()} as you do.`,
  signatureUnusualLeadBalanced: (axis, pole, percent) =>
    `Your position on ${axis} is middle of the road. Even so, that puts you further toward ${pole.toLowerCase()} than ${Math.round(percent)}% of the ideologies in the catalog.`,
  signatureUnusualNote: (axis) => `Of all 12 axes, ${axis} is where you depart most from the field. It is the trait that sets you apart.`,
  signatureCommonLead: (axis) => `Your position on ${axis} sits almost exactly at the catalog median.`,
  signatureCommonNote: (pole) => `This is common ground. You lean neither toward ${pole.toLowerCase()} nor to the opposite pole.`,
  signatureCommonNoteBalanced: (axis) => `You sit at the centre on ${axis}, and so does the catalog. This is where your profile stands out least.`,
  tensionLabel: 'Your internal tension',
  tensionCombo: (firstPole, secondPole) => `${firstPole} and ${secondPole} at the same time`,
  tensionRare: (count, total) => `Only ${count} of the ${total} ideologies in the catalog hold both of these positions.`,
  tensionUnique: 'No ideology in the catalog holds both of these positions.',
  tensionExamples: (names) => `Closest matches: ${names}.`,
  tensionNote: (firstAxis, secondAxis) => `In the catalog, ${firstAxis} and ${secondAxis} usually move together. You reverse that pattern.`,
  signatureMedian: 'Ideology median',
  signatureYou: 'You',
  signatureBigCap: (pole) => `of the ideologies lean less toward ${pole.toLowerCase()} than you do.`,
  signatureAtMedian: 'At the median',
  signatureAtCentre: 'At the centre',
  tensionRareShort: (count, total) => `Only ${count} of ${total} ideologies hold both of these positions.`,
  tensionSentence: (c, a, b) => `Only ${c} ${c === 1 ? 'ideology holds' : 'ideologies hold'} both ${a} and ${b}: an unusual trait of your thinking.`,
  tensionSentenceUnique: (a, b) => `No ideology in the catalog holds both ${a} and ${b}: a unique trait of your thinking.`,
  personalityCategories: {
    politico: 'Politics',
    religioso: 'Religion',
    economista: 'Economics',
    filosofo: 'Philosophy',
    teorico: 'Political theory',
    empresario: 'Business',
    intelectual: 'Intellectual life',
    ativista: 'Activism',
  },
  redoAnalysis: 'Retake analysis',
  share: 'Share',
  saveOrShare: 'Share result',
  generatingPng: 'Generating PNG...',
  sharePreviewTitle: 'Your result card',
  sharePreviewCompareTitle: 'Comparison card',
  sharePreviewAlt: 'Preview of your shareable result card',
  sharePreviewLoading: 'Generating your card preview',
  generatingPdf: 'Generating PDF...',
  downloadPdf: 'Download PDF',
  downloadPdfFull: 'Download your full report as PDF',
  report: {
    fileName: '12axes-report',
    docLabel: 'Full report',
    headerLabel: (ideology) => `Political profile report · ${ideology}`,
    kpiCountry: 'Closest country',
    kpiPersonality: 'Figure',
    kpiAxes: 'Axes analyzed',
    kpiAnswered: (count) => `${count} questions answered`,
    tocTitle: 'In this report',
    generatedOn: (date) => `Generated on ${date}`,
    axesIntro: 'Your position on each of the 12 axes. The bar starts at the center (50%) and extends toward the pole you lean to; the badge shows the intensity.',
    intensityLegend: 'Intensity',
    intensityLevels: ['Balanced · up to 57%', 'Leaning · 58 to 72%', 'Strong · 73 to 87%', 'Very strong · 88% or more'],
    alsoClose: 'Also close, by dimension of your profile',
    continued: 'continued',
    areasIntro: 'The figures in the catalog whose profile across the 12 axes most resembles yours.',
    booksIntro: 'One work by each of the figures closest to your results.',
    aboutTitle: 'About this report',
    aboutText: '12 Axes compares your answers with profiles of ideologies, countries and figures on the same 12 axes. Compatibility measures closeness between profiles; it is not a scientific diagnosis or a definitive label. Your answers are not stored.',
    ctaTitle: 'Retake the quiz or share it'
  },
  shareFilePrefix: '12axes-profile',
  shareCountriesFilePrefix: '12axes-countries',
  shareCountriesTitle: 'The countries closest to my profile | 12axes.vercel.app',
  shareCountriesMessage: (country, percent) =>
    `See the countries closest to my political profile on the 12 Axes Political Quiz!\n\n` +
    `🌎 Most compatible present-day country:\n` +
    `${country} - ${percent}% compatibility\n\n` +
    `👉 Take the test and find yours:\nhttps://12axes.vercel.app/en`,
  shareCountriesCta: 'Share countries',
  sharePersonalitiesCta: 'Share personalities',
  electionsClosestLabel: 'Candidate closest to you',
  electionsEnded: 'Ended',
  electionsPickAria: 'Choose the election’s country',
  shareElectionsHeader: 'Elections',
  electionsNotice: 'Ideological affinity with the candidate’s positions, not a voting recommendation.',
  shareElectionsCta: 'Share candidate',
  electionsShareHeadline: (name, party) => `My most compatible candidate is ${name}${party ? `, ${party}` : ''}`,
  shareElectionsFilePrefix: '12axes-elections',
  shareElectionsTitle: 'The candidate closest to my profile | 12axes.vercel.app',
  shareElectionsMessage: (candidate, party, percent) => `${candidate}${party ? `, ${party}` : ''}: ${percent}% match with me. Take the quiz and find yours: 12axes.vercel.app`,
  sharePartiesCta: 'Share parties',
  shareCompassCta: 'Share values and compass',
  shareMapCta: 'Share map',
  shareMapFilePrefix: '12axes-map',
  shareMapTitle: 'My compatibility map | 12axes.vercel.app',
  shareMapMessage: (country, pct) => `The country closest to me in this region is ${country}, at ${pct}%. Find yours at 12axes.vercel.app`,
  shareGovernmentCta: 'Share government',
  shareAreasCta: 'Share countries by area',
  shareAreasHeader: 'Countries by area',
  shareAreasFilePrefix: '12axes-countries-by-area',
  shareAreasTitle: 'The countries closest to me by area | 12axes.vercel.app',
  shareAreasMessage: 'Find which countries match you most in politics, economy, society and more with the 12 Axes Political Quiz: 12axes.vercel.app',
  shareTimelineCta: 'Share timeline',
  shareLivingCta: 'Share countries to live in',
  shareIdealGovernment: 'IDEAL GOVERNMENT',
  shareTimeline: 'TIMELINE',
  shareLiving: 'COUNTRIES TO LIVE IN',
  shareBestEra: 'Most compatible era',
  shareGovernmentFilePrefix: '12axes-ideal-government',
  shareGovernmentTitle: 'My ideal government | 12axes.vercel.app',
  shareGovernmentMessage: (leader) =>
    `See my ideal government on the 12 Axes Political Quiz!\n\n` +
    `🏛️ Political leader:\n${leader}\n\n` +
    `👉 Take the test and build yours:\nhttps://12axes.vercel.app/en`,
  shareTimelineFilePrefix: '12axes-timeline',
  shareTimelineTitle: 'My ideological timeline | 12axes.vercel.app',
  shareTimelineMessage: (era) =>
    `See my ideological timeline on the 12 Axes Political Quiz!\n\n` +
    `⏳ Most compatible era:\n${era}\n\n` +
    `👉 Take the test and find yours:\nhttps://12axes.vercel.app/en`,
  shareLivingFilePrefix: '12axes-countries-to-live-in',
  shareLivingTitle: 'The countries where I would live | 12axes.vercel.app',
  shareLivingMessage: (country, percent) =>
    `See the countries where I would feel at home, according to the 12 Axes Political Quiz!\n\n` +
    `🌎 Most compatible:\n${country} - ${percent}% compatibility\n\n` +
    `👉 Take the test and find yours:\nhttps://12axes.vercel.app/en`,
  shareNearbyPersonalities: 'NEARBY PERSONALITIES',
  shareNearbyParties: 'NEARBY PARTIES',
  shareValuesCompass: 'Values and compass',
  sharePersonalitiesFilePrefix: '12axes-personalities',
  sharePersonalitiesTitle: 'The personalities closest to my profile | 12axes.vercel.app',
  sharePersonalitiesMessage: (name, percent) =>
    `See the personalities closest to my political profile on the 12 Axes Political Quiz!\n\n` +
    `👤 Most compatible personality:\n` +
    `${name} - ${percent}% compatibility\n\n` +
    `👉 Take the test and find yours:\nhttps://12axes.vercel.app/en`,
  sharePartiesFilePrefix: '12axes-parties',
  sharePartiesTitle: 'The parties closest to my profile | 12axes.vercel.app',
  sharePartiesMessage: (name, percent) =>
    `See the parties closest to my political profile on the 12 Axes Political Quiz!\n\n` +
    `🏛️ Most compatible present-day party:\n` +
    `${name} - ${percent}% compatibility\n\n` +
    `👉 Take the test and find yours:\nhttps://12axes.vercel.app/en`,
  shareCompassFilePrefix: '12axes-compass',
  shareCompassTitle: 'My values and my political compass | 12axes.vercel.app',
  shareCompassMessage: (ideology) =>
    `See my values and my political compass on the 12 Axes Political Quiz!\n\n` +
    `💡 My ideology:\n${ideology}\n\n` +
    `👉 Take the test and find yours:\nhttps://12axes.vercel.app/en`,
  shareMessage: (ideology, ideologyPct, country, countryPct, personality, personalityPct) =>
    `I discovered my ideological profile on the 12 Axes Political Quiz!\n\n` +
    `💡 Most compatible ideology:\n` +
    `${ideology} - ${ideologyPct}% compatibility\n\n` +
    `🌎 Most compatible country/nation:\n` +
    `${country} - ${countryPct}% compatibility\n\n` +
    `👤 Most compatible personality:\n` +
    `${personality} - ${personalityPct}% compatibility\n\n` +
    `👉 Take the test and share your result:\nhttps://12axes.vercel.app/en`,
  progress: (current, total) => `Question ${current} of ${total}`,
  progressDone: (percent) => `${percent}% complete`,
  archetypeHeader: 'Identifying your archetype',
  archetypeStep: (current, total) => `${current} of ${total}`,
  progressAria: (percent) => `Quiz progress: ${percent}%`,
  answersAria: 'Answer options',
  countryKicker: 'Most compatible country',
  flagLabel: 'Flag',
  flagHistoricLabel: 'Flag / historical symbol',
  flagAlt: (label, name) => `${label} of ${name}`,
  flagUnavailable: 'Flag unavailable',
  flagUnavailableAria: (name) => `Flag unavailable for ${name}`,
  personalityKicker: 'Most compatible personality',
  portraitAlt: (name) => `Portrait of ${name}`,
  portraitUnavailableAria: (name) => `Portrait unavailable for ${name}`,
  compatibilityAria: (pct) => `Compatibility: ${pct} percent`,
  matchWord: 'match',
  compatibilityLevels: {
    veryHigh: 'Very high compatibility',
    high: 'High compatibility',
    medium: 'Medium compatibility',
    low: 'Low compatibility',
    veryLow: 'Very low compatibility'
  },
  shareTitle: 'My ideological profile | 12axes.vercel.app',
  shareTopMatch: 'Top match',
  shareCountry: 'Most compatible country',
  sharePersonality: 'Personality',
  shareResultLabel: 'MY RESULT',
  shareMostCompatible: 'MOST COMPATIBLE',
  shareYourAxes: 'YOUR 12 AXES',
  shareOtherPersonalities: 'OTHER PERSONALITIES',
  shareNearbyCountries: 'NEARBY COUNTRIES',
  shareCountryCurrent: 'Current',
  shareCountryHistorical: 'Historical',
  shareCountryRegion: 'Region',
  shareElectionsParty: 'Party',
  shareSpectraCta: 'Share spectra',
  shareSpectraClosest: 'Closest ideologies',
  shareSpectraFilePrefix: '12axes-spectra',
  shareSpectraTitle: 'My political spectra | 12axes.vercel.app',
  shareSpectraMessage: (spectrum, pct) => `My closest political spectrum is ${spectrum}, at ${pct}%. Find yours at 12axes.vercel.app`,
  shareFooterCta: 'DISCOVER YOUR PROFILE',
  shareFooterUrl: '12AXES.VERCEL.APP',
  supportTitle: '',
  ossTitle: 'An independent, transparent project',
  ossLead: "You don't have to take our word for it. The 12 Axes code is public: you can see how every answer is scored, how compatibility is calculated and where the profiles come from.",
  ossCards: [
    { title: 'Independent', text: 'No ties to parties, governments or campaigns. Nobody pays to appear in your result.' },
    { title: 'Auditable', text: 'Answer scoring and the compatibility calculation live in the code, with no black box.' },
    { title: 'Verifiable', text: 'Questions, ideologies, countries and personalities are stored in versioned files with a public history.' },
    { title: 'Collaborative', text: 'Found a biased question or an inaccurate profile? Open an issue or send a pull request.' }
  ],
  ossBarText: 'Read the code, audit the data and contribute on GitHub.',
  ossGithubCta: 'View on GitHub',
  footerRights: '© 2026. All rights reserved',
  footerProject: 'Project',
  footerExplore: 'Explore',
  footerAbout: 'About',
  footerContribute: 'Contributing',
  footerLicense: 'License',
  footerFullReport: 'Full Report',
  footerTerms: 'Terms of use',
  footerPrivacy: 'Privacy',
  footerRefund: 'Refund',
  footerReport: 'Report',
  feedbackTitle: 'Found a problem or have an idea?',
  feedbackReport: 'Report a problem',
  feedbackSuggest: 'Suggest an improvement',
  supportTitleEm: 'Support',
  supportLead:
    '12 Axes is independent and free. If the quiz helped you better understand your political ideology, consider donating via Pix or crypto to help keep the project running.',
  supportPrivacyNote: "We don't collect data. To donate without identifying yourself, use crypto.",
  supportCopy: 'Copy',
  supportCopied: 'Copied!',
  supportCopyAria: (label) => `Copy ${label} address`,
  supportCoins: [
    {
      id: 'pix',
      name: 'Pix',
      network: 'Random key',
      address: 'bf3e8e0b-27fe-4845-b5e2-358ca0281847'
    },
    {
      id: 'btc',
      name: 'Bitcoin',
      network: 'On-chain',
      address: 'bc1qsuy8r8gvl39apjykqzlgh7hku79ecarezhz2zj'
    },
    {
      id: 'lightning',
      name: 'Bitcoin',
      network: 'Lightning',
      address: 'lnurl1dp68gurn8ghj7ampd3kx2ar0veekzar0wd5xjtnrdakj7tnhv4kxctttdehhwm30d3h82unvwqhk2ctnw3jhymnsv96kcwfsa0gczg'
    },
    {
      id: 'eth',
      name: 'Ethereum',
      network: 'ERC-20',
      address: '0xDe821e55D6101AA42D05DBf2C07ad0BB866C23a5'
    },
    {
      id: 'usdt',
      name: 'Tether (USDT)',
      network: 'Ethereum',
      address: '0xDe821e55D6101AA42D05DBf2C07ad0BB866C23a5'
    },
    {
      id: 'xmr',
      name: 'Monero',
      network: 'XMR',
      address:
        '85Du1EuRPkybMVXTVptC6z31dsGPpTthsiMKM3yjY7YE24BUCkyNMd9Q82kwe5CvE7BegtDTNxaG8VwYdVvTgbjDU6DpuN1'
    }
  ]
};
