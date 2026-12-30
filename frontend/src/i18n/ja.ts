// Dicionário de UI em japonês: só é baixado por quem abre o site em japonês.
import type { PersonalityCategory, ProfileDimension } from '../types/quiz';
import type { Strings } from './index';

export const ja: Strings = {
  htmlLang: 'ja',
  docTitle: "無料の政治診断：あなたの政治イデオロギーは？ | 12 Axes",
  loadingAnalysis: '政治分析を読み込んでいます...',
  loadingQuiz: '診断を読み込んでいます...',
  loadingResult: '結果を読み込んでいます...',
  tryAgain: 'もう一度試す',
  crashTitle: '問題が発生しました',
  crashBody: 'ページで予期しないエラーが発生しました。再読み込みしてください。',
  crashBodyWithProgress: 'ページで予期しないエラーが発生しましたが、回答は保存されています。再読み込みして「続きから」を選んでください。',
  crashReload: 'ページを再読み込み',
  resumeTitle: '前回の続きから',
  resumeBody: (answered, total) => `全${total}問中${answered}問に回答済みです。回答はこのブラウザに保存されています。`,
  resumeContinue: '続ける',
  continueTo: (total) => `${total}問まで続ける`,
  resumeDiscard: '最初からやり直す',
  resumeUnavailable: '前回の診断は再開できませんでした。新しく始めてください。',
  heroYourResult: 'あなたの結果',
  heroMatch: (name) => `${name}との一致度`,
  heroNearestPerson: '最も近い人物',
  heroNearestCurrent: '最も近い現在の国',
  heroNearestHistorical: '最も近い歴史上の国',
  doneTitle: 'すでに診断を受けています',
  doneBody: (name) => `あなたの結果は「${name}」でした。このブラウザに保存されているので、いつでも開けます。`,
  lastResultTitle: '前回の結果',
  doneView: '結果を見る',
  doneRetake: 'もう一度診断する',
  editAnswersButton: '回答を編集',
  simulateButton: '自由にシミュレーション',
  simulateApply: '適用',
  simulateRevert: '変更を元に戻す',
  simulateCancel: 'キャンセル',
  editAnswersTitle: '回答を編集',
  editAnswersGroupsAria: '軸',
  editAnswersArchetype: 'アーキタイプ',
  editAnswersReligion: 'あなたの宗教',
  editAnswersChanged: (count) => (count === 0 ? '変更なし' : `${count}件の回答を変更`),
  editAnswersCancel: 'キャンセル',
  editAnswersSave: '回答を保存',
  editAnswersSaving: '再計算中…',
  editAnswersDiscard: '保存していない変更を破棄しますか？',
  editAnswersLoading: '回答を読み込んでいます…',
  editAnswersUnavailable: '回答を開けませんでした。診断を受けた後に質問が変更されています。',
  skipToContent: '本文へスキップ',
  backToStartAria: '最初に戻る',
  mainNavAria: 'メインナビゲーション',
  navHow: '使い方',
  navAxes: '12軸',
  navSpectrum: 'スペクトラム',
  navFaq: 'よくある質問',
  navBooks: '本',
  navArchetypes: 'アーキタイプ',
  navIdealCountry: '理想の国',
  headerSearchPlaceholder: 'プロフィールを検索…',
  headerSearchParty: '運動',
  navValues: '価値観',
  peopleValuesTitle: '価値観',
  peopleSharedValuesTitle: '共通の価値観',
  peopleNavValues: '価値観',
  peopleNavSharedValues: '共通点',
  navIdeologies: 'イデオロギー',
  navPersonalities: '人物',
  navCountries: '国',
  navParties: '政党',
  navCompare: '比較',
  navSupport: '支援',
  langToggleLabel: 'PT',
  langToggleAria: '言語',
  redoQuiz: 'もう一度診断する',
  regionLabel: "地域",
  regionRecommended: "おすすめ",
  regionShortNames: { latam: "ラテンアメリカ", europe: "北米と欧州", asia: "アジアと豪州", global: "全世界" },
  religionNoneShort: "無宗教",
  regionQuestion: "診断の地域を選んでください",
  regionHelp: "地域を選ぶと、自国の政治家のように、その地域の人物・政党・国だけが結果に表示されます。欧州にはロシアと北米、アジアには中東とオセアニアが含まれます。他の地域に結びついたイデオロギー（ペロン主義や中国型社会主義など）も除かれます。「全世界」ではアフリカを含むすべての項目が表示されます。",
  regionNames: { latam: "ラテンアメリカのみ", europe: "北米と欧州のみ", asia: "アジアとオセアニアのみ", global: "全世界" },
  religionLabel: '宗教',
  religionFilterToggle: '宗教フィルター',
  religionQuestion: '信仰している宗教はありますか？おすすめを調整するためだけに使います。',
  religionNone: '無宗教・不可知論・無神論',
  religionNames: {
    christianity: 'キリスト教',
    judaism: 'ユダヤ教',
    islam: 'イスラム教',
    buddhism: '仏教',
    hinduism: 'ヒンドゥー教',
    other: 'その他の宗教'
  },
  denominationLabel: 'キリスト教の教派',
  denominationQuestion: 'どのキリスト教の教派ですか？',
  denominationNames: { catholic: 'カトリック', protestant: 'プロテスタント', orthodox: '正教会' },
  denominationOther: 'その他',
  islamBranchLabel: 'イスラム教の宗派',
  islamBranchQuestion: 'どのイスラム教の宗派ですか？',
  islamBranchNames: { sunni: 'スンナ派', shia: 'シーア派', islam: 'その他' },
  restartQuiz: '診断をやり直す',
  h1Pre: 'あなたは自分の',
  h1Em: '政治イデオロギー',
  h1Post: 'を本当に知っていますか？',
  introLead:
    'あなたは自分を誤って分類しているかもしれません。数分で、本当のイデオロギー、最も考えの近い国、あなたの考えに最も近い政治指導者がわかります。',
  startQuiz: '自分のプロフィールを知る',
  seeAxes: '12の軸を見る',
  heroLabels: ['無料', '匿名', '短時間', 'すぐに結果'],
  heroTeaserLabel: '一致',
  heroTeaserTag: '結果の例',
  heroDeckDot: (position, total) => `例${position}（全${total}件）を表示`,
  heroDeckAlt: (ideology) => `共有できる結果カードの例：${ideology}`,
  formats: {
    short: {
      label: '短縮版',
      questionCount: '36問',
      description: '手早い結果。自分の傾向をまず知りたい方に',
      duration: '約5分',
      action: '短縮版を始める'
    },
    extended: {
      label: '完全版',
      questionCount: '60問',
      description: 'より高い精度で、思想の全体像に近い結果になります。',
      duration: '約9分',
      action: '完全版を始める'
    },
    extreme: {
      label: '究極版',
      questionCount: '240問',
      description: '質問が多いほど、結果はより正確になります。',
      duration: '約30分',
      action: '究極版を始める'
    }
  },
  axisInfoAria: (label) => `「${label}」の軸は何を意味しますか？`,
  questionHelpAria: 'この質問を理解する',
  questionHelpLabel: '解説',
  themeToDarkAria: 'ダークモードに切り替え',
  themeToLightAria: 'ライトモードに切り替え',
  questionHelpTitle: 'この質問について',
  questionHelpAgree: '賛成する場合',
  questionHelpDisagree: '反対する場合',
  questionHelpNote: '覚えておきたい点',
  questionHelpExample: '例',
  closeLabel: '閉じる',
  personalityInfoAria: (name) => `${name}の詳細を見る`,
  closenessTitle: '共通している点',
  closenessYou: 'あなた',
  insight: {
    closeTitle: (name) => `${name}との共通点`,
    closeNone: (name) => `あなたと${name}には、はっきり同じ立場をとる軸がありません。`,
    closeAxis: (axis, phrase, youPct, otherPct, name, gap) =>
      `「${axis}」では、どちらも${phrase}を示しています。その側であなたは${youPct}%、${name}は${otherPct}%です${gap < 8 ? '。ほぼ同じ位置です' : gap < 15 ? '。とても近い位置です' : '。ただし強さは異なります'}。`,
    apartTitle: '考えが分かれる点',
    apartNone: (name) => `あなたと${name}は、どの軸でも大きく離れていません。`,
    apartAxis: (axis, you, other, name, gap) => `「${axis}」では考えが分かれます。あなたは${you}を示し、${name}は${other}を示しています。この軸での差は${gap}ポイントです。`,
    apartTiny: (axis, name, gap) =>
      `「${axis}」で生じるあなたと${name}の最大の差は、わずか${gap}ポイントです。ほぼ同じ位置にいます。`,
    apartSame: (axis, phrase, youPct, otherPct, name, gap) =>
      `「${axis}」では同じ方向に傾いていますが、強さが異なります。どちらも${phrase}を示し、あなたは${youPct}%、${name}は${otherPct}%です。この軸での差は${gap}ポイントです。`,
    balanced: '均衡した立場',
    poles: {
      estrutura: { left: '州や地域の自治を広げたい傾向', right: 'より強い中央政府を望む傾向' },
      representacao: { left: '民主主義と自由な選挙への支持', right: '指導者や集団への権力集中への支持' },
      poder: { left: '治安と秩序の重視', right: '個人の自由の重視' },
      imigracao: { left: '国民文化への同化を望む傾向', right: '多様な文化の共存への支持' },
      diplomacia: { left: '軍事力への信頼', right: '平和と交渉を望む傾向' },
      intervencao: { left: '他国の争いに関わらない傾向', right: '国益を守る姿勢の重視' },
      economia: { left: '公有と公共サービスの重視', right: '私有財産と民間企業の重視' },
      controle: { left: '計画と規制のある経済を望む傾向', right: '自由市場と少ない規制を望む傾向' },
      comercio: { left: '国内産業の保護への支持', right: '国際貿易の開放への支持' },
      religiao: { left: '政治と宗教の分離を望む傾向', right: '公的生活での宗教の役割拡大への支持' },
      moral: { left: '進歩的な社会観', right: '伝統的な社会観' },
      tecnologia: { left: '技術と産業への信頼', right: 'より自然な解決を望む傾向' }
    }
  },
  compareEyebrow: '比較分析',
  compareTitle: '比較分析',
  compareLead: '人物、国、イデオロギーを選ぶと、どの軸で近く、どの軸で遠いかがわかります。',
  compareSearchLabel: '比較するプロフィールを検索',
  compareSearchPlaceholder: '人物、国、イデオロギーを検索',
  compareView: '表示',
  compareFieldCaption: '人物、国、イデオロギー',
  compareFullView: '詳しい比較を見る',
  compareExamplePlaceholder: '例：ドナルド・トランプ',
  compareAxesTitle: 'あなたの12軸',
  compareNoResults: 'プロフィールが見つかりません。',
  compareLoading: '比較中…',
  compareLoadError: '比較を読み込めませんでした。もう一度お試しください。',
  compareTypeLabels: { personality: '人物', country: '国', ideology: 'イデオロギー', party: '政党・組織' },
  compareAxisAdverbs: {
    estrutura: '国家構造の面で',
    economia: '経済の面で',
    moral: '道徳の面で',
    tecnologia: '技術の面で',
    diplomacia: '外交の面で'
  },
  compareClosestLine: (adverb, name) => `あなたは${adverb}${name}と相性が合います。`,
  compareFarthestLine: (adverb, name) => `あなたは${adverb}${name}と隔たりがあります。`,
  compareClosestFallback: (axis, name) => `「${axis}」では、あなたは${name}と相性が合います。`,
  compareFarthestFallback: (axis, name) => `「${axis}」では、あなたは${name}から遠い立場です。`,
  compareIdentical: (name) => `あなたと${name}は、すべての軸でほぼ同じ立場です。`,
  compareNearestLine: (axis, name) => `${name}に最も近い軸は「${axis}」です。`,
  compareNoFarLine: (name) => `${name}から遠い軸はありません。`,
  compareValues: (pole, you, them, name) => `${pole}：あなた${you}% · ${name} ${them}%。`,
  compareOptionAria: (name, type) => `${name}、${type}`,
  comparePageDocTitle: 'プロフィールを比較 | 12 Axes',
  comparePageTitle: '12の軸で並べて比較',
  comparePageLead: 'イデオロギー、人物、国、政党から2〜3件を選ぶと、12の軸、ポリティカル・コンパス、相互の一致度を並べて確認できます。',
  comparePageProfilesTitle: 'プロフィール',
  comparePageNeedMore: '比較するにはもう1件選んでください。',
  comparePageFull: '最大3件です。1件外してから選んでください。',
  comparePageRemove: '削除',
  comparePageRemoveAria: (name) => `${name}を比較から外す`,
  comparePageUnknown: 'プロフィールが見つかりません',
  comparePageNotFound: 'このリンクのプロフィールの1つは存在しません。外して別のものを選んでください。',
  comparePageAxesTitle: '12の軸',
  comparePageAxisAria: (axis, values) => `${axis}：${values}`,
  comparePageCompassAria: (points) => `ポリティカル・コンパス：${points}`,
  comparePagePointAria: (name, right, authoritarian, traditional) =>
    `${name}、右派${right}%、権威主義${authoritarian}%、伝統主義${traditional}%`,
  comparePageLegendAria: 'コンパスの凡例',
  comparePagePairsTitle: '相互の一致度',
  comparePageSignatureTitle: '違いを生む点',
  comparePageIdeologyTitle: '最も近いイデオロギー',
  comparePageNavIdeologies: 'イデオロギー',
  comparePageNavAxes: '12軸',
  comparePageNavSignature: '特徴',
  comparePageNavCountries: '国',
  comparePageNavParties: '政党',
  comparePageNavCompass: 'コンパス',
  comparePageNavCompatibility: '一致度',
  comparePageCommonLabel: '共通点',
  comparePageNearestFor: (name) => `${name}に最も近いもの`,
  comparePageCountriesTitle: '最も近い国',
  comparePagePartiesTitle: '最も近い政党',
  comparePageBalanced: '均衡',
  comparePageUnitPoints: 'pt',
  comparePageUnitPoint: 'pt',
  comparePageDivergeCap: (high, low, points) => `この軸で${high}と${low}は${points}ポイント離れています。`,
  comparePageAgreeCap: (points) => `最も近いのはここです。差はわずか${points}ポイントです。`,
  comparePageOpposite: '反対の側',
  comparePageOppositeCount: (count, total) => `全${total}軸中${count}軸で反対の側にいます。`,
  comparePageNoOpposite: '反対の側に分かれる軸はありません。',
  comparePageDiverge: '最も違う点',
  comparePageAgree: '最も一致する点',
  comparePagePairLabel: '一致度',
  peopleTitle: '他の人と比較する',
  peopleLead: '相手の結果リンクを貼り付けると、どの軸で近く、どの軸で遠いかがわかります。',
  peopleNameLabel: '相手の名前',
  peopleNameCaption: '名前',
  peopleUrlCaption: '結果のリンク',
  peopleNamePlaceholder: '例：太郎',
  peopleUrlLabel: '相手の結果リンク',
  peopleUrlPlaceholder: 'ここにリンクを貼り付け',
  peoplePaste: '貼り付け',
  peoplePasteBlocked: 'ブラウザがクリップボードの読み取りを許可しませんでした。Ctrl+Vで欄に貼り付けてください。',
  peoplePasteBlockedTouch: 'クリップボードを読み取れませんでした。リンク欄を長押しして「ペースト」を選んでください。',
  peoplePasteEmpty: 'まだ何もコピーされていません。結果リンクをコピーしてから「貼り付け」を押してください。',
  peopleCompare: '比較する',
  peopleNameRequired: '相手の名前を入力してください。',
  peopleLinkMissing: (keys) => `このリンクには一部の軸がありません（不足：${keys}）。結果の完全なリンクを貼り付けてください。`,
  peopleLinkInvalid: (keys) => `リンク内に無効な値があります（${keys}）。各軸は0〜100です。`,
  peopleYou: 'あなた',
  peopleOther: '相手',
  peopleBoth: 'ふたり',
  compareBoth: '両方',
  peopleGroup: '全員',
  compareGroup: 'まとめて',
  peopleShare: '比較を共有',
  shareCompareLabel: '比較',
  shareCompareFilePrefix: '12axes-comparison',
  shareCompareTitle: (percent) => `私たちの政治的な一致度：${percent}% | 12axes.vercel.app`,
  shareCompareMessage: (other, percent, mine, theirs, url) =>
    `12 Axes政治診断で${other}さんと政治的な傾向を比べました！\n\n` +
    `🤝 ふたりの一致度：${percent}%\n\n` +
    `💡 私のイデオロギー：\n${mine}\n\n` +
    `💡 ${other}さんのイデオロギー：\n${theirs}\n\n` +
    `👉 比較を見て診断を受ける：\n${url}`,
  peopleSignatureTitle: '違いを生む点',
  peopleDiverge: '最も違う点',
  peopleAgree: '最も一致する点',
  peopleAgreeCap: (points) => `最も近いのはここです。差はわずか${points}ポイントです。`,
  peopleOppositeCount: (count, total) => `全${total}軸中${count}軸で反対の側にいます。`,
  peopleNoOpposite: '反対の側に分かれる軸はありません。',
  peopleBlocked: 'ブラウザが新しいタブをブロックしました。',
  peopleRename: (name) => `${name}の名前を編集`,
  peopleAddTitle: '別の人やプロフィールを追加',
  peopleAddTabPerson: '人',
  peopleAddTabCatalog: 'カタログから',
  peopleCatalogError: 'そのプロフィールを読み込めませんでした。もう一度お試しください。',
  peopleAdd: '追加',
  peopleRemove: (name) => `${name}を削除`,
  peoplePageTitleMany: '12の軸で見る全員',
  peopleNameInputLabel: '名前',
  peopleOpenLink: '比較を開く',
  peoplePersonalitiesTitle: '最も近い人物',
  peopleArchetypesTitle: 'アーキタイプ',
  peoplePairsTitle: '皆さんの一致度',
  peopleNavPersonalities: '人物',
  peoplePageDocTitle: '他の人と比較する | 12 Axes',
  peoplePageTitle: '12の軸で見るふたり',
  peoplePagePeopleTitle: '参加者',
  peoplePageBadLink: 'この比較リンクは不完全です。結果を開いて「他の人と比較する」を使ってください。',
  peoplePageLoadError: '比較を読み込めませんでした。もう一度お試しください。',
  peoplePageLoading: '比較中…',
  axisExplanations: {
    estrutura:
      '権力を州・都市・地域共同体に分散させるか、より統一的な法と指揮をもつ単一国家かの好みを測ります。',
    representacao:
      '選挙、野党、民主的な制度への信頼と、強い指導力、テクノクラシー、君主制、権威主義体制への好みを比べます。',
    poder:
      '秩序、監視、処罰、国家の統制と、プライバシー、個人の自由、市民の自律との釣り合いを評価します。',
    imigracao:
      '文化的同化、言語、国民意識を重んじるか、多文化主義、開かれた移民、慣習の多様性を重んじるかを調べます。',
    diplomacia:
      '軍隊、武器、抑止、軍事介入に対する立場を、交渉、平和主義、国際機関と対比して分析します。',
    intervencao:
      '対外的な不干渉主義と、より積極的な国家主権、地政学的ナショナリズム、国益の積極的な擁護の、どちらに傾くかを測ります。',
    economia:
      '公有、国営企業、公共サービスへの好みと、私有財産、民営化、企業の主導とを比べます。',
    controle:
      '国家の計画、規制、積極的な経済政策と、自由市場、少ない干渉、通貨の自律、競争とを対比します。',
    comercio:
      '保護主義、生産の主権、国内産業の擁護と、グローバリズム、自由貿易、国際経済統合とを測ります。',
    religiao:
      '世俗主義、政教分離、宗教的特権への批判と、信仰や宗教的価値の公的な影響力とを比べます。',
    moral:
      '文化的な進歩主義、公民権、社会の変化と、伝統、家族、慣習、道徳的保守主義を対比して評価します。',
    tecnologia:
      '技術、AI、遺伝子工学、技術発展への期待と、環境保護や保存を重んじる慎重さとを測ります。'
  },
  homeAxes: {
    estrutura: { label: '国家構造', leftPole: '分権', rightPole: '集権' },
    representacao: { label: '代表制', leftPole: '民主主義', rightPole: '独裁' },
    poder: { label: '権力', leftPole: '秩序', rightPole: '自由' },
    imigracao: { label: '移民', leftPole: '同化', rightPole: '多文化主義' },
    diplomacia: { label: '外交', leftPole: '軍事主義', rightPole: '平和主義' },
    intervencao: { label: '介入', leftPole: '不干渉', rightPole: '介入' },
    economia: { label: '経済', leftPole: '公有', rightPole: '民営' },
    controle: { label: '統制', leftPole: '規制', rightPole: '自由市場' },
    comercio: { label: '貿易', leftPole: '保護主義', rightPole: '自由貿易' },
    religiao: { label: '宗教', leftPole: '世俗', rightPole: '宗教' },
    moral: { label: '道徳', leftPole: '進歩主義', rightPole: '伝統主義' },
    tecnologia: { label: '技術', leftPole: 'テクノロジー', rightPole: '自然' }
  },
  spectrumCatalog: (count, names) => `カタログには${names}など、${count}のイデオロギーがあります。`,
  spectrumItems: [
    {
      id: 'left-radical',
      label: '急進左派',
      tone: 'darkred',
      description:
        '革命的または全体主義的な一党制の共産主義。計画経済、強い中央集権、国家権力の集中を特徴とします。'
    },
    {
      id: 'left',
      label: '左派',
      tone: 'green',
      description:
        '自由民主主義の枠内で、社会民主主義、進歩主義、経済へのより大きな国家介入を唱えます。'
    },
    {
      id: 'center',
      label: '中道',
      tone: 'gray',
      description:
        '左と右、市場と国家、改革と安定の均衡を目指し、穏健または実利的な政治姿勢をとります。'
    },
    {
      id: 'right',
      label: '右派',
      tone: 'blue',
      description:
        '自由民主主義の枠内で、保守主義、経済自由主義、穏健なナショナリズムを唱えます。'
    },
    {
      id: 'right-extreme',
      label: '極右',
      tone: 'navy',
      description:
        '反動思想、民族ナショナリズム、絶対王政、神権政治、右派権威主義。厳格な階層を擁護し、自由民主主義を拒むか不信します。'
    },
    {
      id: 'third-position',
      label: '第三の立場',
      tone: 'purple',
      description:
        '自由主義的資本主義でもマルクス主義的共産主義でもない立場。ファシズム、国家社会主義、民族的な社会主義、協調組合主義など、従来の左右軸の外にある独自の道をまとめます。'
    },
    {
      id: 'libertarian',
      label: 'リバタリアン',
      tone: 'amber',
      description:
        '国家の全廃は唱えず、最小国家、自由市場、私有財産、個人の自由を擁護します。'
    },
    {
      id: 'anarchist',
      label: 'アナキスト',
      tone: 'charcoal',
      description:
        '国家とあらゆる強制的権威を拒み、左右を問わず、自由で自発的な自主管理の社会を唱えます。'
    }
  ],
  faqItems: [
    {
      question: 'この診断は信頼できますか？',
      answer:
        '12 Axesの政治診断は、政治的な立場を読み解き比べる道具として信頼できます。特定の話題に偏らないよう質問を12の軸に分けていますが、学習、議論、学術的な分析の代わりにはなりません。'
    },
    {
      question: 'どのくらい時間がかかりますか？',
      answer:
        '短縮版は約5分、完全版は約9分です。240問の究極版は30分ほどかかることがあります。'
    },
    {
      question: 'やり直せますか？',
      answer:
        'はい。何度でも受けられます。別の版を選んで、結果が変わるかを比べることもできます。'
    },
    {
      question: '正しい答えはありますか？',
      answer:
        '正しい答えはありません。この診断は、民主主義、君主制、連邦主義、移民、政治と宗教、経済政策、国際貿易、自由主義、保守主義、進歩主義などについての好みを測ります。'
    },
    {
      question: 'どのように計算されますか？',
      answer:
        '回答ごとに特定の極へ点が加わります。軸ごとに割合を計算し、あなたのイデオロギーの傾向を政治思想、国、人物のプロフィールと比べて、一致度の高いものを示します。'
    },
    {
      question: '結果は変わりますか？',
      answer:
        '意見が変わったり、より細かく答えたり、長い版を受けたりすると変わることがあります。究極版は質問が多いため、ぶれが小さくなります。'
    },
    {
      question: '科学的な診断ですか？',
      answer:
        '12 Axesは臨床的に検証された科学的な尺度ではありません。政治スペクトラムのモデルやイデオロギー診断を参考にした教育目的の政治診断で、内省や比較に役立ちます。'
    },
    {
      question: '共有できますか？',
      answer:
        'はい。診断後に結果を共有して、政治イデオロギー、政治スペクトラム、左派・右派・中道、12の軸について他の人と話し合えます。'
    },
    {
      question: 'データは収集されますか？',
      answer:
        '診断は匿名で、登録は不要です。回答は診断時の結果計算にだけ使われ、名前、メールアドレス、個人を特定する情報は求めません。'
    },
    {
      question: 'スマートフォンでも受けられますか？',
      answer:
        'はい。スマートフォンとパソコンの両方に対応しているので、スマートフォンのブラウザでそのまま受けられます。'
    },
    {
      question: '12 Axesとは何ですか？',
      answer: '12 Axesは無料の政治診断です。12の軸（国家構造、代表制、自由、移民、外交、介入、経済、経済統制、貿易、宗教、道徳、技術）であなたの立場を測り、相性の合う政治イデオロギー、国、政治的人物を示します。'
    },
    {
      question: '12 Axesにはポリティカル・コンパスがありますか？',
      answer: 'はい。結果の最後に、左×右と権威×自由の2軸のポリティカル・コンパスと、進歩主義×伝統主義のバーがあります。12の軸を視覚的にまとめたもので、詳しい分析の代わりではありません。'
    },
    {
      question: '自分に合う政治イデオロギーはどう調べますか？',
      answer: '36問、60問、240問のいずれかの診断を受けてください。あなたの回答に最も近いイデオロギーが、一致度と12の軸での位置とともに表示されます。'
    },
    {
      question: '自分に合う国や政治的人物もわかりますか？',
      answer: 'はい。イデオロギーに加えて、現在の国、歴史上の体制、政治的人物と比較し、最も近いものと最も遠いものを示します。'
    },
    {
      question: '政治診断は何問ありますか？',
      answer: '36問の短縮版、60問の完全版、240問の究極版の3種類があります。いずれも同じ12の軸を扱い、質問が多いほど結果は精密になります。'
    }
  ],
  howDemo: {
    statements: ["海外サイトでの買い物は非課税にすべきだ。", "教会や寺院も、ほかの団体と同じように税金を納めるべきだ。", "税金の大部分は、徴収された都道府県や市町村に残すべきだ。"],
    hint: "回答を選ぶと、軸が動きます。",
    next: "次の文へ",
    start: "テストを始める"
  },
  howTitle: '12 Axes政治診断の仕組み',
  howLead:
    'シンプルで視覚的な政治イデオロギー診断です。文に答えると12 Axesが割合を計算し、各次元で政治スペクトラムのどこにいるかを示します。',
  steps: [
    {
      title: '質問に答える',
      text: '経済、国家、市民的自由、価値観、宗教、外交、技術についての文に賛成か反対かを答えます。'
    },
    {
      title: '12の軸で分析',
      text: '回答ごとに、自由市場から計画経済、ナショナリズムからグローバリズムまで、12の独立した軸での位置が決まります。'
    },
    {
      title: 'プロフィールを知る',
      text: 'イデオロギーの傾向、相性の合うイデオロギー、最も近い国、関連する人物、軸ごとの結果が得られます。'
    }
  ],
  axesGuideTitle: '各軸は何を意味しますか？',
  axesGuideLead:
    '12 Axesのイデオロギー診断は、連邦制、政治的代表、民主主義、選挙、移民、国際貿易、政治と宗教、経済政策、道徳、技術を別々の次元で分析します。',
  homeExampleNote: 'カタログの実データを使った例です。あなたの結果には、政党、政治コンパス、理想の国、おすすめの本も表示されます。',
  discoveryTitle: 'あなたの政治的信念の全体像',
  discoveryLead:
    '左か右かだけではありません。あなたの考えが誰と、どこと、どのくらい一致するかがわかります。',
  discoveryItems: [
    { icon: 'ideology', title: 'あなたのイデオロギー', text: 'どの政治思想が合うか' },
    { icon: 'country', title: 'あなたの国', text: '考えが最も近い国はどこか' },
    { icon: 'personality', title: 'あなたの政治指導者', text: '考えが合う歴史上の人物は誰か' },
    { icon: 'books', title: 'おすすめの本', text: '相性の合う政治的人物の代表作' },
    { icon: 'profile', title: 'あなたのプロフィール', text: '信念の全体像' },
    { icon: 'compatibility', title: '一致度', text: '自分のイデオロギーとどのくらい本当に一致するか' }
  ],
  spectrumTitle: 'あなたの政治スペクトラムを知る',
  spectrumLead:
    '結果では、左派・右派・中道のどこにいるかを視覚的に確認でき、極右、急進左派、第三の立場、リバタリアニズム、アナキズムのように、その軸の外にある急進的・権威主義的・自由至上主義的な形も特定します。',
  homeArchetypesTitle: (count) => `${count}のアーキタイプ。あなたはどれ？`,
  homeArchetypesPrev: '前のアーキタイプ',
  homeArchetypesNext: '次のアーキタイプ',
  homeArchetypesAll: 'すべてのアーキタイプを見る',
  faqShowAll: (count) => `${count}件の質問をすべて見る`,
  faqShowLess: '質問を閉じる',
  faqTitle: 'よくある質問',
  faqLead: '診断の前によく聞かれることをまとめました。',
  navStart: '開始',
  navTakeTest: '診断を受ける',
  menuAria: 'メニューを開く',
  roseAria: '12軸のローズ図',
  spectrumBarAria: '8分類の政治スペクトラムバー',
  versionsTitle: '深さを選ぶ',
  versionsLead:
    'まず短縮版を試すか、より精密なプロフィールを知るために深く掘り下げましょう。どの版も同じ12の軸を使い、結果はすぐに表示されます。',
  variantTitlePre: '速さと',
  variantTitleEm: '精度、どちらを選びますか？',
  backToStart: '最初に戻る',
  depthLabel: '精度',
  depthAria: (level) => `精度${level}（全3段階）`,
  recommended: 'おすすめ',
  formatNotes: ['どの版も同じ12軸', '匿名・登録不要', 'すぐに結果'],
  variantLead:
    '短縮版はすぐに結果がわかります。完全版は精度が上がり、思想の全体像により近い結果になります。',
  quizNavAria: '診断のナビゲーション',
  autoAdvance: '回答したら次へ進む',
  answerModeAria: '回答の形式',
  answerModeButtons: 'ボタン',
  answerModeSlider: 'スライダー',
  sliderAria: '回答スライダー',
  sliderDisagree: '反対',
  sliderAgree: '賛成',
  sliderStages: ['まったくそう思わない', 'そう思わない', 'あまりそう思わない', 'どちらでもない・場合による', 'ややそう思う', 'そう思う', '強くそう思う'],
  sliderReading: (percent, stage) => `${percent}%：${stage}`,
  swapQuestion: '差し替え',
  swapQuestionAria: 'この質問を同じテーマの別の質問に差し替える',
  back: '戻る',
  next: '次へ',
  calculating: '計算中…',
  seeResult: '結果を見る',
  archetypeSkip: 'スキップ',
  errMissingAnswer: '結果を見るには、この質問に答えてください。',
  errLoadQuiz: '診断を読み込めませんでした。',
  errCalc: '結果を計算できませんでした。',
  errImage: '結果の画像を作成できませんでした。',
  errHttp: (status) => `HTTPエラー ${status}`,
  resultsH1Pre: 'あなたの政治的',
  resultsH1Em: 'プロフィール',
  resultsLead: (count) =>
    `政治イデオロギーの12の基本次元にわたる${count}件の回答に基づく分析です。各軸での位置と、相性の合うものを確認してください。`,
  resultsLeadShared:
    '共有された結果です。12の政治的な軸での位置と、そこから計算した相性の合うものを表示しています。診断を受けて自分の結果も見てみましょう。',
  resultsSummaryAria: '分析の要約',
  metaTop: '最も一致',
  axesSectionEyebrow: '政治的な軸',
  axesSectionTitle: 'あなたの12軸',
  proximityEyebrow: 'イデオロギーの近さ',
  otherMatches: 'その他のイデオロギー',
  navOnThisPage: 'このページの内容',
  resultsNavReport: '詳しい分析',
  resultsNavPremiumGroup: '完全レポート',
  resultsNavCompareGroup: '比較',
  resultsNavProfileGroup: 'あなたのプロフィール',
  resultsNavMatchGroup: '一致度',
  resultsNavPartyGroup: '政党とイデオロギー',
  resultsNavOtherPerson: '他の人',
  resultsNavCompareAnalysis: '比較分析',
  resultsNavAxisByAxis: '軸ごと',
  resultsNavDisagree: '相違点',
  resultsNavGovernment: '理想の政府',
  resultsNavAreaCountries: '分野別の国',
  resultsNavTimeline: '年表',
  resultsNavLiving: '住むならどこ',
  resultsNavAxes: '12軸',
  resultsNavSignature: '特徴',
  resultsNavCountries: '国',
  resultsNavConflicts: '対立',
  resultsNavMap: '地図',
  mapTitle: '一致度マップ',
  mapRegions: { world: '世界', 'south-america': '南米', 'north-america': '北米', europe: '欧州', asia: 'アジア', 'middle-east': '中東', africa: 'アフリカ', oceania: 'オセアニア' },
  mapNoProfile: 'カタログにプロフィールがありません',
  mapLead: '{region}では、あなたに最も近い国は{country}で、一致度は{pct}%です。',
  mapLeadWorld: '世界全体で、あなたに最も近い現在の国は{country}で、一致度は{pct}%です。',
  mapLegendLess: '低い',
  mapLegendMore: '最も一致',
  resultsNavPersonalities: '人物',
  resultsNavElections: '選挙',
  resultsNavAreas: '分野',
  resultsNavBooks: '本',
  resultsNavParties: '政党',
  resultsNavIdeologies: 'イデオロギー',
  resultsNavCompass: 'コンパス',
  resultsNavValues: '価値観',
  resultsNavSpectra: 'スペクトラム',
  spectraTitle: '政治スペクトラム',
  spectraClosest: (ideology) => `最も近いイデオロギー：${ideology}`,
  valuesSectionTitle: 'あなたの価値観',
  valuesNeutralTag: '均衡した立場',
  valueInfoAria: (name) => `${name}の詳細`,
  compassTitle: 'ポリティカル・コンパス',
  compassAuthoritarian: '権威',
  compassLibertarian: '自由',
  compassLeft: '左',
  compassRight: '右',
  compassProgressive: '進歩主義',
  compassTraditionalist: '伝統主義',
  compassQuadrants: {
    authLeft: '権威主義的左派',
    authRight: '権威主義的右派',
    libLeft: 'リバタリアン左派',
    libRight: 'リバタリアン右派'
  },
  compassInfo: {
    aria: 'コンパス上の位置の意味を見る'
  },
  compassSpectrumLabels: {
    'esq-radical': '急進左派',
    esquerda: '左派',
    centro: '中道',
    direita: '右派',
    'ext-direita': '極右',
    terceira: '第三の立場',
    libertario: 'リバタリアン',
    anarquismo: 'アナキスト'
  },
  compassEconomicLabels: {
    socialism: '社会主義',
    left: '左派',
    centerLeft: '中道左派',
    center: '中道',
    centerRight: '中道右派',
    right: '右派',
    capitalism: '資本主義'
  },
  compassEconomicMethodLabels: {
    planned: '計画経済',
    market: '市場経済'
  },
  compassSpectrumDescriptions: {
    'esq-radical': 'あなたは、物質的平等、集団所有、働く人々に奉仕する強い国家によって、現在の経済秩序と決別する社会の根本的な変革を求める傾向があります。',
    esquerda: 'あなたは、公共サービス、労働者の権利、再分配を通じて格差を縮める国家のもとで、より大きな平等と社会保護を望む傾向があります。',
    centro: 'あなたは、対立する立場の均衡を求め、市場と国家、変化と安定を組み合わせ、一方だけから出る解決策を疑う傾向があります。',
    direita: 'あなたは、秩序、伝統、個人の責任、自由な企業活動を重んじ、経済では国家を控えめにし、治安と国の価値観に注意を払う傾向があります。',
    'ext-direita': 'あなたは、階層、国民的アイデンティティ、強い権威を優先し、治安と秩序を多元主義や異論より上に置く傾向があります。',
    terceira: 'あなたは、自由主義的資本主義も共産主義も拒み、強い国家と指導される経済を国民、共同体、伝統に結びつける傾向があります。',
    libertario: 'あなたは、個人の自由を何よりも重んじ、国家は最小限に、市場は自由に、私生活でも経済でも各人の選択を尊重する傾向があります。',
    anarquismo: 'あなたは、あらゆる中央集権的権威を疑い、国家も押しつけられた階層もない、自発的協力と自主管理の社会を好む傾向があります。'
  },
  compassEconomicDescriptions: {
    socialism: 'あなたは、生産手段の集団所有や公有を好み、市場ではなく国家と社会を経済の中心に置く傾向があります。',
    left: 'あなたは、大きな公共サービスと公営企業、計画、幅広い再分配など、国家の役割が強い経済を好み、市場は二番手とする傾向があります。',
    centerLeft: 'あなたは市場を受け入れつつ、幅広い公共サービス、重要部門の公営企業、格差を縮める再分配など、国家の強い関与を望む傾向があります。',
    center: 'あなたは、市場と国家が釣り合う経済の中間の道を求め、戦略的な分野には公営企業を置き、民間の発意の余地も残す傾向があります。',
    centerRight: 'あなたは、市場と民間の発意をより信頼し、小さめの国家と明確なルールを望みつつ、ある程度の社会保護は手放さない傾向があります。',
    right: 'あなたは、市場と私有財産を好み、国営企業は少なく、競争を経済の原動力とし、国家の介入は必要な場合に限る傾向があります。',
    capitalism: 'あなたは、生産手段の私有と制限の少ない自由市場を好み、国家を最小限にして競争を経済の原動力とする傾向があります。'
  },
  compassSocialLabels: {
    veryProgressive: '強い進歩主義',
    progressive: '進歩主義',
    moderate: '穏健',
    traditional: '伝統主義',
    veryTraditional: '強い伝統主義'
  },
  compassSocialDescriptions: {
    veryProgressive: 'あなたは、生き方の自由、多様性、社会の変化を強く擁護し、伝統は問い直して更新すべきものとみなす傾向があります。',
    progressive: 'あなたは、生き方の自由、多様性、平等な権利を支持し、新しい家族、文化、アイデンティティのあり方にも開かれている傾向があります。',
    moderate: 'あなたは、伝統と変化の釣り合いをとり、慣習のうまくいく部分を残しながら漸進的な変化を受け入れ、道徳の問題で極端な立場をとらない傾向があります。',
    traditional: 'あなたは、家族、宗教、受け継いだ慣習を重んじ、ゆるやかな変化を好み、社会の価値観の急な断絶を疑う傾向があります。',
    veryTraditional: 'あなたは、家族、信仰、伝統的な慣習を社会の土台として強く擁護し、それを変える動きに抵抗する傾向があります。'
  },
  compassAria: (right, authoritarian, traditional) =>
    `あなたの位置：右寄り${right}%、権威主義寄り${authoritarian}%、伝統主義寄り${traditional}%。`,
  countriesSectionTitle: 'あなたに最も近い国',
  countryCurrentTab: '現在',
  countryGroupCurrent: '現在',
  countryGroupHistorical: '歴史上',
  countryGroupRegion: '地域',
  countryHistoricalTab: '歴史上',
  countriesDistantTitle: 'あなたから最も遠い国',
  partiesSectionTitle: 'あなたに最も近い政党',
  partyCurrentTab: '現存する政党',
  partyHistoricalTab: '歴史上の政党',
  partiesDistantTitle: 'あなたから最も遠い政党',
  partyLogoAlt: (name) => `${name}のシンボル`,
  partyLogoUnavailable: 'シンボルなし',
  personalityCurrentTab: '現代',
  personalityHistoricalTab: '歴史上',
  personalitiesSectionTitle: 'あなたに最も近い人物',
  personalitiesByAreaTitle: '分野別であなたに近い人物',
  dimensionsTitle: 'プロフィールの次元別で近い人物',
  dimensionLabels: {
    political: '政治面',
    social: '社会面',
    economic: '経済面',
  },
  booksEyebrow: 'さらに深く',
  booksTitle: 'おすすめの本',
  booksTopLabel: '最も近い人物',
  booksAuthorLabel: '著者',
  booksLead: 'あなたの結果に最も近い人物それぞれの一冊です。',
  booksWhy: (pct) => `一致度${pct}%`,
  booksYearBc: (year) => `紀元前${year}年`,
  booksCta: 'Amazonで見る',
  areasGeneralTitle: 'あなたの結果に最も近い人物',
  areasSectionTitle: '分野別の最も近い人物',
  areasTabsAria: '人物の分け方',
  areasGeneralTab: '総合の一致度',
  areasByAreaTab: '分野',
  exportCsv: '表計算ファイルを出力',
  paywallTitle: '完全レポート',
  paywallLead: 'あなたの世界の見方を軸ごとに理解し、今どの国や地域が最も似ているかなど、さらに多くのことがわかります。',
  paywallUnlockTitle: 'あなたの政治観の完全な結果を手に入れる',
  paywallPreviewTitles: [
    '軸ごとの詳しい分析',
    '最も意見が分かれる点',
    'あなたの理想の政府',
    'あなたの思想の年表',
    '住むのに合う10の国・地域'
  ],
  paywallModalTag: 'あなたの完全レポート',
  paywallModalTitle: 'あなたの政治観の完全な結果を手に入れる',
  paywallModalLead: 'あなたの世界の見方を軸ごとに理解し、今どの国や地域が最も似ているかなど、さらに多くのことがわかります。',
  paywallPdfTitle: '完全レポートをPDFで保存',
  paywallPdfLead: '12の軸すべての分析、理想の政府、住むのに合う国をまとめたPDF。いつでも読み返せます。',
  paywallIncludesTitle: '解放される内容：',
  paywallIncludes: [
    { lead: 'あなたの理想の政府：', text: 'あなたと考えの近い人々が就く9つの役職。' },
    { lead: '移住するならどの国：', text: 'あなたの理想に最も近い10の国。' },
    { lead: '最も意見が分かれる点：', text: '最も近いイデオロギー、人物、国と比べます。' },
    { lead: '12の軸をひとつずつ：', text: '各立場が示すもの、評価される理由と批判される理由。' },
    { lead: 'あなたの年表：', text: '古代から21世紀まで、誰があなたのように考えたか。' },
    { lead: '分野別の理想の指導者：', text: '政治、経済、哲学など。' },
    { lead: '全順位とPDF：', text: 'カタログ全体の表計算ファイルと、保存できるレポート。' }
  ],
  paywallOnce: '買い切り・定期購読なし',
  paywallBlockCta: {
    axes: '詳しい分析を解放する',
    disagree: '完全レポートを解放する',
    government: '理想の政府を解放する',
    timeline: '年表を解放する',
    countries: '10の地域を解放する'
  },
  paywallTeaser: {
    axisTag: 'あなたの最も際立つ軸',
    disagreeWith: (name) => `${name}と最も違う3つの軸。`,
    seats: ['政治指導者', '副指導者', '経済担当の長'],
    eras: ['古代', '中世'],
    topCountry: '現在で最も近い国'
  },
  paywallInstant: '支払い後すぐに利用できます。',
  paywallGuarantee: '14日間保証',
  paywallPayWith: '支払い方法：カード、PayPal、Apple Pay、Google Payなど（国により異なります）',
  paywallPrice: 'US$ 3.99',
  paywallCta: '完全レポートを解放する',
  paywallChecking: 'お支払いを確認しています...',
  paywallProblems: {
    denied: 'このお支払いはこの結果には適用されないか、返金されています。',
    unavailable: '現在サービスを利用できません。しばらくしてからもう一度お試しください。',
    timeout: 'お支払いはまだ確認されていません。'
  },
  paywallRetry: 'もう一度確認',
  paywallOpening: '支払い画面を開いています...',
  paywallEmailLabel: 'メールアドレス',
  paywallEmailPlaceholder: 'you@example.com',
  paywallEmailInvalid: '有効なメールアドレスを入力してください。',
  unlockedTag: 'お支払い確認済み',
  unlockedTitle: '完全レポートが解放されました！',
  unlockedLead: '完全レポートを閲覧できます。後で開けるように、下のアクセスリンクを保存してください。',
  unlockedCta: 'レポートを見る',
  unlockedCopy: 'アクセスリンクをコピー',
  unlockedCopied: 'リンクをコピーしました！',
  areasLockedTitle: '各分野で最もあなたと相性の合う人物は？',
  areasLockedText: '政治、経済、哲学などの分野で、最も相性の合う人物がわかります。',
  areasLockedCta: '完全レポートを解放する',
  personalitiesDistantTitle: 'あなたから最も遠い人物',
  ideologyDistantTitle: 'あなたから最も遠いイデオロギー',
  aboutIdeology: (ideology) => `${ideology}について`,
  knowMoreAbout: (name) => `${name}について詳しく`,
  viewProfile: 'プロフィールを見る',
  showLess: '閉じる',
  matchTopKicker: '最も一致',
  dimensionsTitleShort: '次元別で近いもの',
  phraseNote: (ideology) => `${ideology}の人が望む社会をまとめると、こうなります。`,
  signatureTitle: 'あなたを特徴づけるもの',
  signatureUnusualLabel: '最も珍しい立場',
  signatureCommonLabel: '最も一般的な立場',
  signatureUnusualLead: (pole, percent) => `あなたは、カタログのイデオロギーの${Math.round(percent)}%より「${pole}」寄りです。`,
  signatureUnusualLeadMax: (pole) => `カタログに、あなたほど「${pole}」寄りのイデオロギーはありません。`,
  signatureUnusualLeadBalanced: (axis, pole, percent) =>
    `「${axis}」でのあなたの立場は中間です。それでもカタログのイデオロギーの${Math.round(percent)}%より「${pole}」寄りです。`,
  signatureUnusualNote: (axis) => `12の軸のうち、他と最も違うのは「${axis}」です。これがあなたを際立たせる特徴です。`,
  signatureCommonLead: (axis) => `「${axis}」でのあなたの立場は、カタログの中央値とほぼ同じです。`,
  signatureCommonNote: (pole) => `ここは多くの人と共通しています。「${pole}」にも反対の極にも傾いていません。`,
  signatureCommonNoteBalanced: (axis) => `「${axis}」では、あなたもカタログも中央にあります。最も目立たない部分です。`,
  tensionLabel: 'あなたの内なる緊張',
  tensionCombo: (firstPole, secondPole) => `${firstPole}と${secondPole}を同時に`,
  tensionRare: (count, total) => `カタログの${total}件のイデオロギーのうち、この2つの立場を併せ持つのは${count}件だけです。`,
  tensionUnique: 'カタログに、この2つの立場を併せ持つイデオロギーはありません。',
  tensionExamples: (names) => `最も近いもの：${names}。`,
  tensionNote: (firstAxis, secondAxis) => `カタログでは「${firstAxis}」と「${secondAxis}」はふつう連動します。あなたはその型を逆転させています。`,
  signatureMedian: 'イデオロギーの中央値',
  signatureYou: 'あなた',
  signatureBigCap: (pole) => `のイデオロギーは、あなたほど「${pole}」寄りではありません。`,
  signatureAtMedian: '中央値の位置',
  signatureAtCentre: '中央の位置',
  tensionRareShort: (count, total) => `この2つを併せ持つのは${total}件中${count}件だけです。`,
  tensionSentence: (c, a, b) => `「${a}」と「${b}」を併せ持つイデオロギーは${c}件だけです。あなたの考えの珍しい特徴です。`,
  tensionSentenceUnique: (a, b) => `カタログに「${a}」と「${b}」を併せ持つイデオロギーはありません。あなたの考えだけの特徴です。`,
  personalityCategories: {
    politico: '政治',
    religioso: '宗教',
    economista: '経済学',
    filosofo: '哲学',
    teorico: '政治理論',
    empresario: '実業',
    intelectual: '知識人',
    ativista: '社会運動',
  },
  redoAnalysis: '分析をやり直す',
  share: '共有',
  saveOrShare: '結果を共有',
  generatingPng: 'PNGを作成中...',
  sharePreviewTitle: 'あなたの結果カード',
  sharePreviewCompareTitle: '比較カード',
  sharePreviewAlt: '共有用の結果カードのプレビュー',
  sharePreviewLoading: 'カードのプレビューを作成しています',
  generatingPdf: 'PDFを作成中...',
  downloadPdf: 'PDFをダウンロード',
  downloadPdfFull: '完全レポートをPDFでダウンロード',
  report: {
    fileName: '12axes-report',
    docLabel: '完全レポート',
    headerLabel: (ideology) => `政治プロフィールレポート · ${ideology}`,
    kpiCountry: '最も近い国',
    kpiPersonality: '人物',
    kpiAxes: '分析した軸',
    kpiAnswered: (count) => `${count}問に回答`,
    tocTitle: 'このレポートの内容',
    generatedOn: (date) => `作成日：${date}`,
    axesIntro: '12の軸それぞれでのあなたの位置です。バーは中央（50%）から傾いている極へ伸び、ラベルは強さを示します。',
    intensityLegend: '強さ',
    intensityLevels: ['均衡 · 57%まで', 'やや傾向 · 58〜72%', '強い · 73〜87%', '非常に強い · 88%以上'],
    alsoClose: 'プロフィールの次元別で近いもの',
    continued: '続き',
    areasIntro: '12の軸のプロフィールがあなたに最も似ているカタログの人物です。',
    booksIntro: 'あなたの結果に最も近い人物それぞれの一冊です。',
    aboutTitle: 'このレポートについて',
    aboutText: '12 Axesは、あなたの回答を同じ12の軸でイデオロギー、国、人物のプロフィールと比べます。一致度はプロフィールの近さを測るもので、科学的な診断や決定的なレッテルではありません。回答は保存されません。',
    ctaTitle: 'もう一度診断するか共有する'
  },
  shareFilePrefix: '12axes-profile',
  shareCountriesFilePrefix: '12axes-countries',
  shareCountriesTitle: '私のプロフィールに最も近い国 | 12axes.vercel.app',
  shareCountriesMessage: (country, percent) =>
    `12 Axes政治診断で、私の政治的な傾向に最も近い国を見てください！\n\n` +
    `🌎 最も相性の合う現在の国：\n` +
    `${country} - 一致度${percent}%\n\n` +
    `👉 診断を受けて自分の結果を見る：\nhttps://12axes.vercel.app/ja`,
  shareCountriesCta: '国を共有',
  sharePersonalitiesCta: '人物を共有',
  electionsClosestLabel: 'あなたに最も近い候補者',
  electionsEnded: '終了',
  electionsPickAria: '選挙の国を選ぶ',
  shareElectionsHeader: '選挙',
  electionsNotice: '候補者の立場との思想的な近さであり、投票の推奨ではありません。',
  shareElectionsCta: '候補者を共有',
  electionsShareHeadline: (name, party) => `私に最も合う候補者は${name}${party ? `（${party}）` : ''}です`,
  shareElectionsFilePrefix: '12axes-elections',
  shareElectionsTitle: '私のプロフィールに最も近い候補者 | 12axes.vercel.app',
  shareElectionsMessage: (candidate, party, percent) => `${candidate}${party ? `（${party}）` : ''}：私との一致度${percent}%。診断を受けて確かめよう：12axes.vercel.app`,
  sharePartiesCta: '政党を共有',
  shareCompassCta: '価値観とコンパスを共有',
  shareMapCta: '地図を共有',
  shareMapFilePrefix: '12axes-map',
  shareMapTitle: '私の一致度マップ | 12axes.vercel.app',
  shareMapMessage: (country, pct) => `この地域で私に最も近い国は${country}（${pct}%）です。あなたの結果は12axes.vercel.appで`,
  shareGovernmentCta: '政府を共有',
  shareAreasCta: '分野別の国を共有',
  shareAreasHeader: '分野別の国',
  shareAreasFilePrefix: '12axes-countries-by-area',
  shareAreasTitle: '分野別で私に最も近い国 | 12axes.vercel.app',
  shareAreasMessage: '12 Axes政治診断で、政治・経済・社会などの分野であなたに最も合う国を調べよう：12axes.vercel.app',
  shareTimelineCta: '年表を共有',
  shareLivingCta: '住むのに合う国を共有',
  shareIdealGovernment: '理想の政府',
  shareTimeline: '年表',
  shareLiving: '住むのに合う国',
  shareBestEra: '最も相性の合う時代',
  shareGovernmentFilePrefix: '12axes-ideal-government',
  shareGovernmentTitle: '私の理想の政府 | 12axes.vercel.app',
  shareGovernmentMessage: (leader) =>
    `12 Axes政治診断で、私の理想の政府を見てください！\n\n` +
    `🏛️ 政治指導者：\n${leader}\n\n` +
    `👉 診断を受けて自分の政府を作る：\nhttps://12axes.vercel.app/ja`,
  shareTimelineFilePrefix: '12axes-timeline',
  shareTimelineTitle: '私の思想の年表 | 12axes.vercel.app',
  shareTimelineMessage: (era) =>
    `12 Axes政治診断で、私の思想の年表を見てください！\n\n` +
    `⏳ 最も相性の合う時代：\n${era}\n\n` +
    `👉 診断を受けて自分の結果を見る：\nhttps://12axes.vercel.app/ja`,
  shareLivingFilePrefix: '12axes-countries-to-live-in',
  shareLivingTitle: '私が住みたい国 | 12axes.vercel.app',
  shareLivingMessage: (country, percent) =>
    `12 Axes政治診断によると、私が居心地よく感じる国はこちらです！\n\n` +
    `🌎 最も相性が合う：\n${country} - 一致度${percent}%\n\n` +
    `👉 診断を受けて自分の結果を見る：\nhttps://12axes.vercel.app/ja`,
  shareNearbyPersonalities: '近い人物',
  shareNearbyParties: '近い政党',
  shareValuesCompass: '価値観とコンパス',
  sharePersonalitiesFilePrefix: '12axes-personalities',
  sharePersonalitiesTitle: '私のプロフィールに最も近い人物 | 12axes.vercel.app',
  sharePersonalitiesMessage: (name, percent) =>
    `12 Axes政治診断で、私の政治的な傾向に最も近い人物を見てください！\n\n` +
    `👤 最も相性の合う人物：\n` +
    `${name} - 一致度${percent}%\n\n` +
    `👉 診断を受けて自分の結果を見る：\nhttps://12axes.vercel.app/ja`,
  sharePartiesFilePrefix: '12axes-parties',
  sharePartiesTitle: '私のプロフィールに最も近い政党 | 12axes.vercel.app',
  sharePartiesMessage: (name, percent) =>
    `12 Axes政治診断で、私の政治的な傾向に最も近い政党を見てください！\n\n` +
    `🏛️ 最も相性の合う現在の政党：\n` +
    `${name} - 一致度${percent}%\n\n` +
    `👉 診断を受けて自分の結果を見る：\nhttps://12axes.vercel.app/ja`,
  shareCompassFilePrefix: '12axes-compass',
  shareCompassTitle: '私の価値観とポリティカル・コンパス | 12axes.vercel.app',
  shareCompassMessage: (ideology) =>
    `12 Axes政治診断で、私の価値観とポリティカル・コンパスを見てください！\n\n` +
    `💡 私のイデオロギー：\n${ideology}\n\n` +
    `👉 診断を受けて自分の結果を見る：\nhttps://12axes.vercel.app/ja`,
  shareMessage: (ideology, ideologyPct, country, countryPct, personality, personalityPct) =>
    `12 Axes政治診断で自分のイデオロギーがわかりました！\n\n` +
    `💡 最も相性の合うイデオロギー：\n` +
    `${ideology} - 一致度${ideologyPct}%\n\n` +
    `🌎 最も相性の合う国・国民：\n` +
    `${country} - 一致度${countryPct}%\n\n` +
    `👤 最も相性の合う人物：\n` +
    `${personality} - 一致度${personalityPct}%\n\n` +
    `👉 診断を受けて結果を共有しよう：\nhttps://12axes.vercel.app/ja`,
  progress: (current, total) => `第${current}問／全${total}問`,
  progressDone: (percent) => `${percent}%完了`,
  archetypeHeader: 'アーキタイプを特定中',
  archetypeStep: (current, total) => `${current}／${total}`,
  progressAria: (percent) => `診断の進み具合：${percent}%`,
  answersAria: '回答の選択肢',
  countryKicker: '最も相性の合う国',
  flagLabel: '国旗',
  flagHistoricLabel: '旗・歴史的シンボル',
  flagAlt: (label, name) => `${name}の${label}`,
  flagUnavailable: '旗がありません',
  flagUnavailableAria: (name) => `${name}の旗はありません`,
  personalityKicker: '最も相性の合う人物',
  portraitAlt: (name) => `${name}の肖像`,
  portraitUnavailableAria: (name) => `${name}の肖像はありません`,
  compatibilityAria: (pct) => `一致度：${pct}パーセント`,
  matchWord: '一致',
  compatibilityLevels: {
    veryHigh: '一致度が非常に高い',
    high: '一致度が高い',
    medium: '一致度は中程度',
    low: '一致度が低い',
    veryLow: '一致度が非常に低い'
  },
  shareTitle: '私の政治プロフィール | 12axes.vercel.app',
  shareTopMatch: '最も一致',
  shareCountry: '最も相性の合う国',
  sharePersonality: '人物',
  shareResultLabel: '私の結果',
  shareMostCompatible: '最も相性が合う',
  shareYourAxes: 'あなたの12軸',
  shareOtherPersonalities: 'その他の人物',
  shareNearbyCountries: '近い国',
  shareCountryCurrent: '現在',
  shareCountryHistorical: '歴史上',
  shareCountryRegion: '地域',
  shareElectionsParty: '政党',
  shareSpectraCta: 'スペクトラムを共有',
  shareSpectraClosest: '最も近いイデオロギー',
  shareSpectraFilePrefix: '12axes-spectra',
  shareSpectraTitle: '私の政治スペクトラム | 12axes.vercel.app',
  shareSpectraMessage: (spectrum, pct) => `私に最も近い政治スペクトラムは${spectrum}（${pct}%）です。あなたの結果は12axes.vercel.appで`,
  shareFooterCta: '自分のプロフィールを知る',
  shareFooterUrl: '12AXES.VERCEL.APP',
  supportTitle: '',
  ossTitle: '独立した透明なプロジェクト',
  ossLead: "言葉だけを信じる必要はありません。12 Axesのコードは公開されていて、回答の採点方法、一致度の計算方法、プロフィールの出典を確認できます。",
  ossCards: [
    { title: '独立', text: '政党、政府、選挙運動とのつながりはありません。結果に表示されるために誰かが支払うこともありません。' },
    { title: '監査可能', text: '回答の採点と一致度の計算はコードにあり、ブラックボックスはありません。' },
    { title: '検証可能', text: '質問、イデオロギー、国、人物は公開の履歴をもつ版管理ファイルに保存されています。' },
    { title: '共同作業', text: '偏った質問や不正確なプロフィールを見つけたら、Issueを立てるかプルリクエストを送ってください。' }
  ],
  ossBarText: 'GitHubでコードを読み、データを検証し、貢献できます。',
  ossGithubCta: 'GitHubで見る',
  footerRights: '© 2026. All rights reserved',
  footerProject: 'プロジェクト',
  footerExplore: '探索',
  footerAbout: '概要',
  footerContribute: '貢献する',
  footerLicense: 'ライセンス',
  footerFullReport: '完全レポート',
  footerTerms: '利用規約',
  footerPrivacy: 'プライバシー',
  footerRefund: '返金',
  footerReport: '報告',
  feedbackTitle: '問題やアイデアがありますか？',
  feedbackReport: '問題を報告',
  feedbackSuggest: '改善を提案',
  supportTitleEm: '支援',
  supportLead:
    '12 Axesは独立した無料のサービスです。診断が自分の政治イデオロギーの理解に役立ったなら、プロジェクトの継続のためにPixや暗号資産での寄付をご検討ください。',
  supportPrivacyNote: "データは収集しません。身元を明かさずに寄付するには、暗号資産をご利用ください。",
  supportCopy: 'コピー',
  supportCopied: 'コピーしました！',
  supportCopyAria: (label) => `${label}のアドレスをコピー`,
  supportCoins: [
    {
      id: 'pix',
      name: 'Pix',
      network: 'ランダムキー',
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
