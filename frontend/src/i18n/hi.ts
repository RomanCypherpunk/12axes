// Dicionário de UI em hindi: só é baixado por quem abre o site em hindi.
import type { Strings } from './index';

export const hi: Strings = {
  htmlLang: 'hi',
  docTitle: 'मुफ़्त राजनीतिक टेस्ट: आपकी राजनीतिक विचारधारा क्या है? | 12 Axes',
  loadingAnalysis: 'राजनीतिक विश्लेषण लोड हो रहा है...',
  loadingQuiz: 'प्रश्नोत्तरी लोड हो रही है...',
  loadingResult: 'नतीजे लोड हो रहे हैं...',
  tryAgain: 'फिर कोशिश करें',
  crashTitle: 'कुछ गड़बड़ हो गई',
  crashBody: 'पेज पर अचानक कोई त्रुटि आई। फिर कोशिश करने के लिए पेज दोबारा लोड करें।',
  crashBodyWithProgress: 'पेज पर अचानक कोई त्रुटि आई, पर आपके जवाब सहेजे हुए हैं। पेज दोबारा लोड करें और वहीं से आगे बढ़ें।',
  crashReload: 'पेज दोबारा लोड करें',
  resumeTitle: 'जहाँ छोड़ा था वहीं से शुरू करें',
  resumeBody: (answered, total) => `आपने ${total} में से ${answered} सवालों के जवाब दिए हैं। आपके जवाब इस ब्राउज़र में सहेजे हुए हैं।`,
  resumeContinue: 'जारी रखें',
  resumeDiscard: 'नए सिरे से शुरू करें',
  resumeUnavailable: 'पिछली प्रश्नोत्तरी दोबारा नहीं खुल सकी। कृपया नई शुरू करें।',
  doneTitle: 'आप यह टेस्ट दे चुके हैं',
  doneBody: (name) => `आपका नतीजा था: ${name}। यह इस ब्राउज़र में सहेजा हुआ है, बस दोबारा खोलें।`,
  doneView: 'नतीजे देखें',
  doneRetake: 'टेस्ट दोबारा दें',
  editAnswersButton: 'जवाब बदलें',
  simulateButton: 'खुलकर सिमुलेट करें',
  simulateApply: 'लागू करें',
  simulateCancel: 'रद्द करें',
  editAnswersTitle: 'जवाब बदलें',
  editAnswersGroupsAria: 'अक्ष',
  editAnswersArchetype: 'आदर्श-रूप',
  editAnswersReligion: 'आपका धर्म',
  editAnswersChanged: (count) => (count === 0 ? 'कोई बदलाव नहीं' : count === 1 ? '1 जवाब बदला गया' : `${count} जवाब बदले गए`),
  editAnswersCancel: 'रद्द करें',
  editAnswersSave: 'जवाब सहेजें',
  editAnswersSaving: 'दोबारा गणना हो रही है…',
  editAnswersDiscard: 'जो बदलाव सहेजे नहीं गए, उन्हें हटा दें?',
  editAnswersLoading: 'आपके जवाब लोड हो रहे हैं…',
  editAnswersUnavailable: 'आपके जवाब नहीं खुल सके: आपके टेस्ट देने के बाद सवाल बदल गए हैं।',
  skipToContent: 'सीधे सामग्री पर जाएँ',
  backToStartAria: 'शुरुआत पर लौटें',
  mainNavAria: 'मुख्य नेविगेशन',
  navHow: 'यह कैसे काम करता है',
  navAxes: '12 अक्ष',
  navSpectrum: 'स्पेक्ट्रम',
  navFaq: 'सामान्य सवाल',
  navBooks: 'किताबें',
  navValues: 'मूल्य',
  navIdeologies: 'विचारधाराएँ',
  navPersonalities: 'व्यक्तित्व',
  navCountries: 'देश',
  navParties: 'दल',
  navCompare: 'तुलना',
  navSupport: 'सहयोग',
  langToggleLabel: 'PT',
  langToggleAria: 'भाषा',
  redoQuiz: 'प्रश्नोत्तरी दोबारा दें',
  regionLabel: "क्षेत्र",
  regionRecommended: "अनुशंसित",
  regionShortNames: { latam: "लैटिन अमेरिका", europe: "उत्तरी अमेरिका और यूरोप", asia: "एशिया और ऑस्ट्रेलिया", global: "पूरी दुनिया" },
  religionNoneShort: "कोई धर्म नहीं",
  regionQuestion: "अपने क्विज़ का क्षेत्र चुनें",
  regionHelp: "क्षेत्र चुनें, ताकि नतीजे में सिर्फ़ वहीं के व्यक्तित्व और दल दिखें, जैसे आपके देश के नेता। यूरोप में रूस और उत्तरी अमेरिका शामिल हैं; एशिया में मध्य पूर्व और ओशिनिया। दूसरी जगहों की विचारधाराएँ (जैसे पेरोनवाद या चीनी समाजवाद) भी हट जाती हैं, और देश हमेशा सभी दिखते हैं। पूरी दुनिया चुनने पर अफ़्रीका समेत पूरा कैटलॉग दिखता है।",
  regionNames: { latam: "सिर्फ़ लैटिन अमेरिका", europe: "सिर्फ़ उत्तरी अमेरिका और यूरोप", asia: "सिर्फ़ एशिया और ओशिनिया", global: "पूरी दुनिया" },
  religionLabel: 'धर्म',
  religionQuestion: 'क्या आप किसी धर्म को मानते हैं? इसका उपयोग सिर्फ़ आपके सुझाव बेहतर करने के लिए होता है।',
  religionNone: 'कोई धर्म नहीं, अज्ञेयवादी या नास्तिक',
  religionNames: {
    christianity: 'ईसाई धर्म',
    judaism: 'यहूदी धर्म',
    islam: 'इस्लाम',
    buddhism: 'बौद्ध धर्म',
    hinduism: 'हिंदू धर्म',
    other: 'अन्य धर्म'
  },
  denominationLabel: 'ईसाई परंपरा',
  denominationQuestion: 'आप किस ईसाई परंपरा को मानते हैं?',
  denominationNames: { catholic: 'कैथोलिक', protestant: 'प्रोटेस्टेंट', orthodox: 'ऑर्थोडॉक्स' },
  islamBranchLabel: 'इस्लाम की शाखा',
  islamBranchQuestion: 'आप इस्लाम की किस शाखा को मानते हैं?',
  islamBranchNames: { sunni: 'सुन्नी', shia: 'शिया', islam: 'अन्य' },
  restartQuiz: 'प्रश्नोत्तरी फिर शुरू करें',
  h1Pre: 'क्या आप सचमुच अपनी ',
  h1Em: 'राजनीतिक विचारधारा',
  h1Post: ' जानते हैं?',
  introLead:
    'हो सकता है आप ख़ुद को ग़लत खाँचे में रखते आए हों। कुछ ही मिनटों में जानें अपनी असली विचारधारा, आपसे सबसे मिलती सोच वाला देश और आपके विचारों के सबसे क़रीबी राजनीतिक नेता।',
  startQuiz: 'मेरी प्रोफ़ाइल जानें',
  seeAxes: '12 अक्ष देखें',
  heroLabels: ['मुफ़्त', 'गुमनाम', 'तेज़', 'तुरंत नतीजा'],
  heroTeaserLabel: 'मेल',
  heroTeaserTag: 'नतीजे का उदाहरण',
  heroDeckDot: (position, total) => `उदाहरण ${position}/${total} दिखाएँ`,
  heroDeckAlt: (ideology) => `साझा करने लायक़ नतीजा-कार्ड का उदाहरण: ${ideology}`,
  formats: {
    short: {
      label: 'छोटा',
      questionCount: '36 सवाल',
      description: 'तेज़ नतीजा, अपनी प्रोफ़ाइल की पहली झलक के लिए बढ़िया',
      duration: 'लगभग 5 मिनट',
      action: 'छोटा संस्करण शुरू करें'
    },
    extended: {
      label: 'पूरा',
      questionCount: '60 सवाल',
      description: 'अधिक सटीकता, ताकि नतीजा वैचारिक प्रोफ़ाइलों के और क़रीब हो।',
      duration: 'लगभग 9 मिनट',
      action: 'पूरा संस्करण शुरू करें'
    },
    extreme: {
      label: 'एक्सट्रीम',
      questionCount: '240 सवाल',
      description: '100% सटीकता के साथ अपनी सोच का पूरा निचोड़ जानें।',
      duration: 'लगभग 30 मिनट',
      action: 'एक्सट्रीम संस्करण शुरू करें'
    }
  },
  axisInfoAria: (label) => `${label} अक्ष का क्या मतलब है?`,
  questionHelpAria: 'इस सवाल को समझें',
  questionHelpLabel: 'समझें',
  themeToDarkAria: 'डार्क मोड पर जाएँ',
  themeToLightAria: 'लाइट मोड पर जाएँ',
  questionHelpTitle: 'इस सवाल के बारे में',
  questionHelpAgree: 'अगर आप सहमत हैं',
  questionHelpDisagree: 'अगर आप असहमत हैं',
  questionHelpNote: 'ध्यान रखने लायक़',
  questionHelpExample: 'उदाहरण',
  closeLabel: 'बंद करें',
  personalityInfoAria: (name) => `${name} का ब्योरा देखें`,
  closenessTitle: 'आपको क्या क़रीब लाता है',
  closenessYou: 'आप',
  insight: {
    closeTitle: (name) => `${name} से आपको क्या जोड़ता है`,
    closeNone: (name) => `किसी भी अक्ष पर आपकी और ${name} की स्थिति साफ़ तौर पर साझा नहीं है।`,
    closeAxis: (axis, phrase, youPct, otherPct, name, gap) =>
      `${axis} में आप दोनों में ${phrase} दिखता है। इस ओर आप ${youPct}% पर हैं और ${name} ${otherPct}% पर${gap < 8 ? ', लगभग एक ही जगह' : gap < 15 ? ', बहुत क़रीब' : ', तीव्रता अलग है'}।`,
    apartTitle: 'जहाँ आपके रास्ते अलग हैं',
    apartNone: (name) => `किसी भी अक्ष पर आप और ${name} ज़्यादा दूर नहीं हैं।`,
    apartAxis: (axis, you, other, name, gap) => `${axis} में आपके रास्ते अलग हैं: आप में ${you} दिखता है, जबकि ${name} में ${other}। इस अक्ष पर आपके बीच ${gap} अंक की दूरी है।`,
    apartTiny: (axis, name, gap) => `${axis} पर आप और ${name} के बीच सबसे बड़ा फ़र्क़ भी सिर्फ़ ${gap} अंक का है: आप लगभग एक ही जगह हैं।`,
    apartSame: (axis, phrase, youPct, otherPct, name, gap) =>
      `${axis} पर झुकाव एक है पर तीव्रता अलग: दोनों में ${phrase} दिखता है, आप ${youPct}% पर और ${name} ${otherPct}% पर। इस अक्ष पर आपके बीच ${gap} अंक की दूरी है।`,
    balanced: 'संतुलित रुख़',
    poles: {
      estrutura: { left: 'राज्यों और क्षेत्रों को अधिक स्वायत्तता की पसंद', right: 'मज़बूत केंद्र सरकार की पसंद' },
      representacao: { left: 'लोकतंत्र और स्वतंत्र चुनावों का समर्थन', right: 'किसी नेता या समूह में केंद्रित सत्ता का समर्थन' },
      poder: { left: 'सुरक्षा और व्यवस्था को प्राथमिकता', right: 'व्यक्तिगत स्वतंत्रता को प्राथमिकता' },
      imigracao: { left: 'राष्ट्रीय संस्कृति में घुलने-मिलने की पसंद', right: 'कई संस्कृतियों के साथ-साथ रहने का समर्थन' },
      diplomacia: { left: 'सैन्य शक्ति पर भरोसा', right: 'शांति और बातचीत की पसंद' },
      intervencao: { left: 'विदेशी विवादों से दूर रहने की पसंद', right: 'राष्ट्रीय हित की रक्षा पर ज़ोर' },
      economia: { left: 'सार्वजनिक स्वामित्व और सेवाओं पर ज़ोर', right: 'निजी संपत्ति और उद्यम पर ज़ोर' },
      controle: { left: 'नियोजित, विनियमित अर्थव्यवस्था की पसंद', right: 'मुक्त बाज़ार और हल्के नियमन की पसंद' },
      comercio: { left: 'देसी उद्योग के संरक्षण का समर्थन', right: 'अंतरराष्ट्रीय व्यापार के लिए खुलेपन का समर्थन' },
      religiao: { left: 'धर्म को राजनीति से अलग रखने की पसंद', right: 'सार्वजनिक जीवन में धर्म की अधिक भूमिका का समर्थन' },
      moral: { left: 'प्रगतिशील सामाजिक मूल्य', right: 'पारंपरिक सामाजिक मूल्य' },
      tecnologia: { left: 'तकनीक और उद्योग पर भरोसा', right: 'अधिक प्राकृतिक, जैविक समाधानों की पसंद' }
    }
  },
  compareEyebrow: 'तुलनात्मक विश्लेषण',
  compareTitle: 'तुलनात्मक विश्लेषण',
  compareLead: 'कोई व्यक्तित्व, देश या विचारधारा चुनें और अक्ष-दर-अक्ष देखें कि आप कहाँ क़रीब हैं और कहाँ दूर।',
  compareSearchLabel: 'तुलना के लिए प्रोफ़ाइल खोजें',
  compareSearchPlaceholder: 'व्यक्तित्व, देश या विचारधारा खोजें',
  compareView: 'देखें',
  compareFieldCaption: 'व्यक्तित्व, देश या विचारधारा',
  compareFullView: 'पूरी तुलना देखें',
  compareExamplePlaceholder: 'जैसे: डोनाल्ड ट्रंप',
  compareAxesTitle: 'आपके 12 अक्ष',
  compareNoResults: 'कोई प्रोफ़ाइल नहीं मिली।',
  compareLoading: 'तुलना हो रही है…',
  compareLoadError: 'तुलना लोड नहीं हो सकी। कृपया फिर कोशिश करें।',
  compareTypeLabels: { personality: 'व्यक्तित्व', country: 'देश', ideology: 'विचारधारा', party: 'दल या संगठन' },
  compareAxisAdverbs: {
    estrutura: 'ढाँचे के मामले में',
    economia: 'आर्थिक रूप से',
    moral: 'नैतिक रूप से',
    tecnologia: 'तकनीकी रूप से',
    diplomacia: 'कूटनीतिक रूप से'
  },
  compareClosestLine: (adverb, name) => `${adverb} आप ${name} के अनुकूल हैं।`,
  compareFarthestLine: (adverb, name) => `${adverb} आप ${name} से दूर हैं।`,
  compareClosestFallback: (axis, name) => `${axis} में आप ${name} के अनुकूल हैं।`,
  compareFarthestFallback: (axis, name) => `${axis} में आप ${name} से दूर हैं।`,
  compareIdentical: (name) => `हर अक्ष पर आपकी और ${name} की स्थिति लगभग एक जैसी है।`,
  compareNearestLine: (axis, name) => `${name} के सबसे क़रीब आपका अक्ष ${axis} है।`,
  compareNoFarLine: (name) => `कोई भी अक्ष ${name} से दूर नहीं है।`,
  compareValues: (pole, you, them, name) => `${pole}: आप ${you}% · ${name} ${them}%।`,
  compareOptionAria: (name, type) => `${name}, ${type}`,
  comparePageDocTitle: 'प्रोफ़ाइलों की तुलना | 12 Axes',
  comparePageTitle: '12 अक्षों पर, आमने-सामने',
  comparePageProfilesTitle: 'प्रोफ़ाइलें',
  comparePageNeedMore: 'तुलना के लिए एक और प्रोफ़ाइल चुनें।',
  comparePageFull: 'अधिकतम 3 प्रोफ़ाइलें। नई चुनने के लिए एक हटाएँ।',
  comparePageRemove: 'हटाएँ',
  comparePageRemoveAria: (name) => `${name} को तुलना से हटाएँ`,
  comparePageUnknown: 'प्रोफ़ाइल नहीं मिली',
  comparePageNotFound: 'इस लिंक की एक प्रोफ़ाइल मौजूद नहीं है। उसे हटाकर दूसरी चुनें।',
  comparePageAxesTitle: '12 अक्ष',
  comparePageAxisAria: (axis, values) => `${axis}: ${values}`,
  comparePageCompassAria: (points) => `राजनीतिक कंपास: ${points}`,
  comparePagePointAria: (name, right, authoritarian, traditional) =>
    `${name}, ${right}% दक्षिणपंथी, ${authoritarian}% अधिनायकवादी, ${traditional}% परंपरावादी`,
  comparePageLegendAria: 'कंपास की कुंजी',
  comparePagePairsTitle: 'इनकी आपसी अनुकूलता',
  comparePageSignatureTitle: 'इन्हें क्या अलग करता है',
  comparePageIdeologyTitle: 'सबसे क़रीबी विचारधारा',
  comparePageNavIdeologies: 'विचारधाराएँ',
  comparePageNavAxes: '12 अक्ष',
  comparePageNavSignature: 'पहचान',
  comparePageNavCountries: 'देश',
  comparePageNavParties: 'दल',
  comparePageNavCompass: 'कंपास',
  comparePageNavCompatibility: 'अनुकूलता',
  comparePageCommonLabel: 'साझा',
  comparePageNearestFor: (name) => `${name} के सबसे क़रीब`,
  comparePageCountriesTitle: 'सबसे क़रीबी देश',
  comparePagePartiesTitle: 'सबसे क़रीबी दल',
  comparePageBalanced: 'संतुलित',
  comparePageUnitPoints: 'अंक',
  comparePageUnitPoint: 'अंक',
  comparePageDivergeCap: (high, low, points) => `इस अक्ष पर ${high} और ${low} के बीच ${points} अंक का अंतर है।`,
  comparePageAgreeCap: (points) => `यहाँ ये मिलते हैं: अंतर सिर्फ़ ${points} अंक।`,
  comparePageOpposite: 'विपरीत ओर',
  comparePageOppositeCount: (count, total) => `${total} में से ${count} ${count === 1 ? 'अक्ष' : 'अक्षों'} पर ये विपरीत ओर हैं।`,
  comparePageNoOpposite: 'कोई भी अक्ष इन प्रोफ़ाइलों को विपरीत ओर नहीं रखता।',
  comparePageDiverge: 'जहाँ सबसे ज़्यादा अंतर है',
  comparePageAgree: 'जहाँ सबसे ज़्यादा सहमति है',
  comparePagePairLabel: 'अनुकूलता',
  peopleTitle: 'किसी और से तुलना करें',
  peopleLead: 'किसी दूसरे व्यक्ति के नतीजे का लिंक चिपकाएँ और अक्ष-दर-अक्ष देखें कि आप कहाँ क़रीब हैं और कहाँ दूर।',
  peopleNameLabel: 'दूसरे व्यक्ति का नाम',
  peopleNameCaption: 'नाम',
  peopleUrlCaption: 'नतीजे का लिंक',
  peopleNamePlaceholder: 'जैसे: अमन',
  peopleUrlLabel: 'दूसरे व्यक्ति के नतीजे का लिंक',
  peopleUrlPlaceholder: 'लिंक यहाँ चिपकाएँ',
  peoplePaste: 'चिपकाएँ',
  peoplePasteBlocked: 'ब्राउज़र ने क्लिपबोर्ड पढ़ने की अनुमति नहीं दी। Ctrl+V से लिंक खाने में चिपकाएँ।',
  peoplePasteBlockedTouch: 'क्लिपबोर्ड नहीं पढ़ा जा सका। लिंक के खाने को दबाकर रखें और "पेस्ट" चुनें।',
  peoplePasteEmpty: 'अभी कुछ कॉपी नहीं हुआ है। नतीजे का लिंक कॉपी करके "चिपकाएँ" दबाएँ।',
  peopleCompare: 'तुलना करें',
  peopleNameRequired: 'दूसरे व्यक्ति का नाम लिखें।',
  peopleLinkMissing: (keys) => `इस लिंक में सारे अक्ष नहीं हैं (गायब: ${keys})। नतीजे का पूरा लिंक चिपकाएँ।`,
  peopleLinkInvalid: (keys) => `लिंक में अमान्य मान (${keys})। हर अक्ष 0 से 100 तक होता है।`,
  peopleYou: 'आप',
  peopleOther: 'दूसरा व्यक्ति',
  peopleBoth: 'आप दोनों',
  compareBoth: 'दोनों',
  peopleGroup: 'आप सब',
  compareGroup: 'साथ',
  peopleShare: 'तुलना साझा करें',
  shareCompareLabel: 'तुलना',
  shareCompareFilePrefix: '12axes-comparison',
  shareCompareTitle: (percent) => `हमारी राजनीतिक अनुकूलता: ${percent}% | 12axes.vercel.app`,
  shareCompareMessage: (other, percent, mine, theirs, url) =>
    `12 Axes राजनीतिक टेस्ट पर अपनी और ${other} की राजनीतिक प्रोफ़ाइल की तुलना!\n\n` +
    `🤝 हमारी अनुकूलता: ${percent}%\n\n` +
    `💡 मेरी विचारधारा:\n${mine}\n\n` +
    `💡 ${other} की विचारधारा:\n${theirs}\n\n` +
    `👉 तुलना देखें और टेस्ट दें:\n${url}`,
  peopleSignatureTitle: 'आपको क्या अलग करता है',
  peopleDiverge: 'जहाँ आपमें सबसे ज़्यादा अंतर है',
  peopleAgree: 'जहाँ आपमें सबसे ज़्यादा सहमति है',
  peopleAgreeCap: (points) => `यहाँ आप मिलते हैं: अंतर सिर्फ़ ${points} अंक।`,
  peopleOppositeCount: (count, total) => `${total} में से ${count} ${count === 1 ? 'अक्ष' : 'अक्षों'} पर आप विपरीत ओर हैं।`,
  peopleNoOpposite: 'कोई भी अक्ष आपको विपरीत ओर नहीं रखता।',
  peopleBlocked: 'ब्राउज़र ने नया टैब रोक दिया।',
  peopleRename: (name) => `${name} का नाम बदलें`,
  peopleAddTitle: 'किसी और व्यक्ति या प्रोफ़ाइल को जोड़ें',
  peopleAddTabPerson: 'व्यक्ति',
  peopleAddTabCatalog: 'कैटलॉग प्रोफ़ाइल',
  peopleCatalogError: 'यह प्रोफ़ाइल लोड नहीं हो सका। फिर से कोशिश करें।',
  peopleAdd: 'जोड़ें',
  peopleRemove: (name) => `${name} को हटाएँ`,
  peoplePageTitleMany: 'आप सब, 12 अक्षों पर',
  peopleNameInputLabel: 'नाम',
  peopleOpenLink: 'तुलना खोलें',
  peoplePersonalitiesTitle: 'सबसे क़रीबी व्यक्तित्व',
  peopleValuesTitle: 'मूल्य',
  peopleSharedValuesTitle: 'साझा मूल्य',
  peoplePairsTitle: 'आपकी आपसी अनुकूलता',
  peopleNavPersonalities: 'व्यक्तित्व',
  peopleNavValues: 'मूल्य',
  peopleNavSharedValues: 'साझा',
  peoplePageDocTitle: 'किसी और से तुलना करें | 12 Axes',
  peoplePageTitle: '12 अक्षों पर आप दोनों',
  peoplePagePeopleTitle: 'लोग',
  peoplePageBadLink: 'यह तुलना लिंक अधूरा है। अपना नतीजा खोलें और "किसी और से तुलना करें" चुनें।',
  peoplePageLoadError: 'तुलना लोड नहीं हो सकी। कृपया फिर कोशिश करें।',
  peoplePageLoading: 'तुलना हो रही है…',
  axisExplanations: {
    estrutura:
      'आँकता है कि आपको सत्ता राज्यों, शहरों और स्थानीय समुदायों में बँटी हुई पसंद है या एक जैसे क़ानून और कमान वाला एकात्मक राष्ट्रीय राज्य।',
    representacao:
      'चुनाव, विपक्ष और लोकतांत्रिक संस्थाओं पर भरोसे की तुलना मज़बूत नेतृत्व, विशेषज्ञ-शासन, राजतंत्र या अधिनायकवादी व्यवस्था की पसंद से करता है।',
    poder:
      'व्यवस्था, निगरानी, सज़ा और सरकारी नियंत्रण बनाम निजता, व्यक्तिगत स्वतंत्रता और नागरिक स्वायत्तता के संतुलन को आँकता है।',
    imigracao:
      'देखता है कि आप सांस्कृतिक आत्मसातीकरण, भाषा और राष्ट्रीय पहचान को महत्व देते हैं या बहुसंस्कृति, खुले प्रवासन और रीतियों की विविधता को।',
    diplomacia:
      'सेना, हथियार, निवारण और सैन्य हस्तक्षेप पर आपके रुख़ को बातचीत, शांतिवाद और अंतरराष्ट्रीय संगठनों के मुक़ाबले में परखता है।',
    intervencao:
      'विदेशी मामलों में अहस्तक्षेप और अधिक मुखर राष्ट्रीय संप्रभुता, भू-राजनीतिक राष्ट्रवाद व राष्ट्रीय हितों की सक्रिय रक्षा के बीच झुकाव नापता है।',
    economia:
      'सार्वजनिक स्वामित्व, सरकारी कंपनियों और सामूहिक सेवाओं की पसंद की तुलना निजी संपत्ति, निजीकरण और कारोबारी नेतृत्व से करता है।',
    controle:
      'सरकारी नियोजन, विनियमन और सक्रिय आर्थिक नीति को मुक्त बाज़ार, कम दख़ल, मौद्रिक स्वायत्तता और प्रतिस्पर्धा के मुक़ाबले आँकता है।',
    comercio:
      'संरक्षणवाद, उत्पादन संप्रभुता और देसी उद्योग की रक्षा को वैश्वीकरण, मुक्त व्यापार और अंतरराष्ट्रीय आर्थिक एकीकरण के मुक़ाबले नापता है।',
    religiao:
      'धर्मनिरपेक्षता, धर्म-राज्य पृथक्करण और धार्मिक विशेषाधिकारों की आलोचना की तुलना आस्था और धार्मिक मूल्यों के सार्वजनिक प्रभाव से करता है।',
    moral:
      'सांस्कृतिक प्रगतिवाद, नागरिक अधिकार और सामाजिक बदलाव को परंपरा, परिवार, रीति-रिवाज और नैतिक रूढ़िवाद के मुक़ाबले आँकता है।',
    tecnologia:
      'तकनीक, AI, आनुवंशिक अभियांत्रिकी और तकनीकी विकास के प्रति उत्साह को जैविक, पर्यावरणीय और संरक्षणवादी सावधानी के मुक़ाबले नापता है।'
  },
  homeAxes: {
    estrutura: { label: 'संरचना', leftPole: 'संघीय', rightPole: 'एकात्मक' },
    representacao: { label: 'प्रतिनिधित्व', leftPole: 'लोकतंत्र', rightPole: 'निरंकुशता' },
    poder: { label: 'सत्ता', leftPole: 'सुरक्षा', rightPole: 'स्वतंत्रता' },
    imigracao: { label: 'आप्रवासन', leftPole: 'आत्मसातीकरण', rightPole: 'बहुसंस्कृति' },
    diplomacia: { label: 'कूटनीति', leftPole: 'सैन्यवादी', rightPole: 'शांतिवादी' },
    intervencao: { label: 'हस्तक्षेप', leftPole: 'अहस्तक्षेपवादी', rightPole: 'राष्ट्रवादी' },
    economia: { label: 'अर्थव्यवस्था', leftPole: 'सार्वजनिक', rightPole: 'निजी' },
    controle: { label: 'नियंत्रण', leftPole: 'नियोजन', rightPole: 'मुक्त बाज़ार' },
    comercio: { label: 'व्यापार', leftPole: 'संरक्षणवाद', rightPole: 'वैश्वीकरण' },
    religiao: { label: 'धर्म', leftPole: 'ग़ैर-धार्मिक', rightPole: 'धार्मिक' },
    moral: { label: 'नैतिकता', leftPole: 'प्रगतिशील', rightPole: 'परंपरावादी' },
    tecnologia: { label: 'प्रौद्योगिकी', leftPole: 'तकनीक', rightPole: 'जैविकी' }
  },
  spectrumItems: [
    {
      id: 'left-radical',
      label: 'उग्र वामपंथ',
      tone: 'darkred',
      description: 'क्रांतिकारी या सर्वसत्तावादी एकदलीय साम्यवाद, नियोजित अर्थव्यवस्था, कड़ा केंद्रीकरण और राज्य में केंद्रित सत्ता।'
    },
    {
      id: 'left',
      label: 'वामपंथ',
      tone: 'green',
      description: 'उदार लोकतंत्र के भीतर सामाजिक लोकतंत्र, प्रगतिवाद और अर्थव्यवस्था में अधिक सरकारी दख़ल का समर्थन।'
    },
    {
      id: 'center',
      label: 'मध्यमार्ग',
      tone: 'gray',
      description: 'वाम और दक्षिण, बाज़ार और राज्य, सुधार और स्थिरता के बीच संतुलन, संयत या व्यावहारिक राजनीतिक रुख़ के साथ।'
    },
    {
      id: 'right',
      label: 'दक्षिणपंथ',
      tone: 'blue',
      description: 'उदार लोकतंत्र के भीतर रूढ़िवाद, आर्थिक उदारवाद और संयत राष्ट्रवाद का समर्थन।'
    },
    {
      id: 'right-extreme',
      label: 'धुर दक्षिणपंथ',
      tone: 'navy',
      description:
        'प्रतिक्रियावादी विचार, जातीय राष्ट्रवाद, निरंकुश राजतंत्र, धर्मतंत्र और दक्षिणपंथी अधिनायकवाद, जो कड़ी ऊँच-नीच का बचाव करते और उदार लोकतंत्र को नकारते या उस पर अविश्वास करते हैं।'
    },
    {
      id: 'third-position',
      label: 'तीसरा रास्ता',
      tone: 'purple',
      description:
        'न उदार पूँजीवाद, न मार्क्सवादी साम्यवाद: इसमें फ़ासीवाद, राष्ट्रीय समाजवाद, समाजवाद के राष्ट्रीय रूप, निगमवाद और पारंपरिक वाम-दक्षिण अक्ष से बाहर के दूसरे रास्ते आते हैं।'
    },
    {
      id: 'libertarian',
      label: 'स्वतंत्रतावादी',
      tone: 'amber',
      description: 'न्यूनतम राज्य, मुक्त बाज़ार, निजी संपत्ति और व्यक्तिगत स्वतंत्रता का समर्थन, पर राज्य के पूरे उन्मूलन का प्रस्ताव नहीं।'
    },
    {
      id: 'anarchist',
      label: 'अराजकतावादी',
      tone: 'charcoal',
      description: 'राज्य और हर बाध्यकारी सत्ता का अस्वीकार; स्वतंत्र, स्वैच्छिक और स्वप्रबंधित सामाजिक संगठन का समर्थन, वाम से या दक्षिण से।'
    }
  ],
  faqItems: [
    {
      question: 'क्या यह टेस्ट भरोसेमंद है?',
      answer:
        '12 Axes राजनीतिक रुख़ पढ़ने और उनकी तुलना करने के औज़ार के रूप में भरोसेमंद है। किसी एक मुद्दे का पूर्वाग्रह घटाने के लिए इसके सवाल 12 अक्षों में बँटे हैं, पर यह पढ़ाई, बहस या अकादमिक विश्लेषण की जगह नहीं लेता।'
    },
    {
      question: 'इसमें कितना समय लगता है?',
      answer: 'छोटे संस्करण में लगभग 5 मिनट और पूरे में लगभग 9 मिनट लगते हैं। 240 सवालों वाले एक्सट्रीम संस्करण में लगभग 30 मिनट लग सकते हैं।'
    },
    {
      question: 'क्या इसे दोबारा दिया जा सकता है?',
      answer: 'हाँ। आप जितनी बार चाहें प्रश्नोत्तरी दोबारा दे सकते हैं, और दूसरी गहराई चुनकर देख सकते हैं कि नतीजा बदलता है या नहीं।'
    },
    {
      question: 'क्या कोई सही जवाब है?',
      answer:
        'कोई सही जवाब नहीं है। यह विचारधारा टेस्ट लोकतंत्र, राजतंत्र, संघवाद, आप्रवासन, राजनीति में धर्म, आर्थिक नीति, अंतरराष्ट्रीय व्यापार, उदारवाद, रूढ़िवाद, प्रगतिवाद और दूसरे विषयों पर आपकी पसंद नापता है।'
    },
    {
      question: 'गणना कैसे होती है?',
      answer:
        'हर जवाब किसी एक ध्रुव में अंक जोड़ता है। एल्गोरिदम हर अक्ष का प्रतिशत निकालता है, आपके वैचारिक सदिश की तुलना राजनीतिक धाराओं, देशों और व्यक्तित्वों की प्रोफ़ाइलों से करता है और सबसे ऊँची अनुकूलताएँ दिखाता है।'
    },
    {
      question: 'क्या नतीजा बदल सकता है?',
      answer:
        'हाँ, अगर आपकी राय बदले, आप अधिक बारीकी से जवाब दें या लंबा संस्करण लें। एक्सट्रीम संस्करण में अधिक सवाल होने से उतार-चढ़ाव कम होता है।'
    },
    {
      question: 'क्या यह वैज्ञानिक टेस्ट है?',
      answer:
        '12 Axes कोई औपचारिक रूप से प्रमाणित वैज्ञानिक उपकरण नहीं है। यह राजनीतिक स्पेक्ट्रम मॉडलों और विचारधारा प्रश्नोत्तरियों से प्रेरित एक शैक्षिक टेस्ट है, जो सोचने और तुलना करने में मदद करता है।'
    },
    {
      question: 'क्या इसे साझा किया जा सकता है?',
      answer:
        'हाँ। टेस्ट पूरा होने पर आप अपना नतीजा साझा करके दूसरों के साथ विचारधारा, राजनीतिक स्पेक्ट्रम, वाम, दक्षिण, मध्य और 12 अक्षों पर चर्चा कर सकते हैं।'
    },
    {
      question: 'क्या यह टेस्ट डेटा जमा करता है?',
      answer:
        'टेस्ट गुमनाम है और पंजीकरण नहीं माँगता। जवाबों का उपयोग उसी समय नतीजा निकालने में होता है; आपका नाम, ईमेल या कोई निजी पहचान नहीं पूछी जाती।'
    },
    {
      question: 'क्या इसे फ़ोन पर दे सकते हैं?',
      answer: 'हाँ। यह मोबाइल और डेस्कटॉप दोनों के लिए बनाया गया है, इसलिए आप स्मार्टफ़ोन के ब्राउज़र में टेस्ट दे सकते हैं।'
    },
    {
      question: '12 Axes क्या है?',
      answer: '12 Axes एक मुफ़्त राजनीतिक टेस्ट है, जो 12 अक्षों (राज्य का ढाँचा, प्रतिनिधित्व, स्वतंत्रताएँ, आप्रवासन, कूटनीति, हस्तक्षेप, अर्थव्यवस्था, आर्थिक नियंत्रण, व्यापार, धर्म, नैतिकता और प्रौद्योगिकी) पर आपकी स्थिति नापता है और आपसे मेल खाती विचारधारा, देश और राजनीतिक हस्ती दिखाता है।'
    },
    {
      question: 'क्या 12 Axes में राजनीतिक कंपास है?',
      answer: 'हाँ। नतीजे के अंत में दो अक्षों वाला राजनीतिक कंपास (वाम × दक्षिण और सत्ता × स्वतंत्रता) और प्रगतिशील × परंपरावादी पट्टी है। यह आपके 12 अक्षों का दृश्य सार है, पर पूरे विश्लेषण की जगह नहीं लेता।'
    },
    {
      question: 'अपनी मेल खाती राजनीतिक विचारधारा कैसे जानूँ?',
      answer: '36, 60 या 240 सवालों वाली प्रश्नोत्तरी दें। नतीजे में आपके जवाबों से सबसे अनुकूल विचारधाराएँ, उनका अनुकूलता प्रतिशत और 12 अक्षों पर हर एक की स्थिति दिखती है।'
    },
    {
      question: 'क्या यह भी पता चलता है कि कौन सा देश या नेता मुझसे मिलता है?',
      answer: 'हाँ। विचारधारा के अलावा नतीजा आपकी प्रोफ़ाइल की तुलना मौजूदा देशों, ऐतिहासिक शासनों और राजनीतिक हस्तियों से करता है और सबसे अनुकूल व सबसे दूर वाले दिखाता है।'
    },
    {
      question: 'प्रश्नोत्तरी में कितने सवाल हैं?',
      answer: 'तीन संस्करण हैं: तेज़ (36 सवाल), पूरा (60) और एक्सट्रीम (240)। तीनों वही 12 अक्ष समेटते हैं; सवाल जितने ज़्यादा, नतीजा आम तौर पर उतना सटीक।'
    }
  ],
  howTitle: '12 Axes राजनीतिक प्रश्नोत्तरी कैसे काम करती है',
  howLead:
    'एक सरल, दृश्य विचारधारा टेस्ट: आप कथनों पर अपनी राय देते हैं, 12 Axes आपके प्रतिशत निकालता है और हर आयाम में राजनीतिक स्पेक्ट्रम पर आपकी जगह दिखाता है।',
  steps: [
    {
      title: 'सवालों के जवाब दें',
      text: 'अर्थव्यवस्था, राज्य, नागरिक स्वतंत्रता, मूल्य, धर्म, विदेश नीति और प्रौद्योगिकी पर कथनों से सहमति या असहमति जताएँ।'
    },
    {
      title: '12 अक्षों पर विश्लेषण',
      text: 'हर जवाब आपको 12 स्वतंत्र वैचारिक अक्षों पर रखता है: मुक्त बाज़ार से नियोजन तक, राष्ट्रवाद से वैश्वीकरण तक।'
    },
    {
      title: 'अपनी प्रोफ़ाइल जानें',
      text: 'पाएँ अपनी वैचारिक प्रोफ़ाइल, सबसे अनुकूल विचारधाराएँ, सबसे क़रीबी देश, मिलता-जुलता व्यक्तित्व और हर अक्ष का नतीजा।'
    }
  ],
  axesGuideTitle: 'हर अक्ष का क्या मतलब है?',
  axesGuideLead:
    '12 Axes टेस्ट संघवाद, राजनीतिक प्रतिनिधित्व, लोकतंत्र, चुनाव, आप्रवासन, अंतरराष्ट्रीय व्यापार, राजनीति में धर्म, आर्थिक नीति, नैतिकता और प्रौद्योगिकी का अलग-अलग आयामों में विश्लेषण करता है।',
  discoveryTitle: 'आपके राजनीतिक विश्वासों की पूरी तस्वीर',
  discoveryLead: 'सिर्फ़ वाम या दक्षिण से आगे: नतीजा बताता है कि आपके विचार किससे, कहाँ और कितनी मज़बूती से मिलते हैं।',
  discoveryItems: [
    { icon: 'ideology', title: 'आपकी विचारधारा', text: 'कौन सी राजनीतिक धारा आपसे मिलती है' },
    { icon: 'country', title: 'आपका देश', text: 'किस राष्ट्र की सोच आपसे सबसे मिलती है' },
    { icon: 'personality', title: 'आपके राजनीतिक नेता', text: 'कौन सी ऐतिहासिक हस्ती आपकी वैचारिक जोड़ी है' },
    { icon: 'books', title: 'सुझाई गई किताबें', text: 'आपसे मिलती हर राजनीतिक हस्ती की एक अहम किताब' },
    { icon: 'profile', title: 'आपकी प्रोफ़ाइल', text: 'आपके विश्वासों की पूरी तस्वीर' },
    { icon: 'compatibility', title: 'अनुकूलता', text: 'अपनी ही विचारधारा से आप सचमुच कितने सहमत हैं' }
  ],
  exampleTitle: 'आपका नतीजा कुछ ऐसा दिखेगा',
  exampleCaption: '12 Axes सूची के असली आँकड़ों पर आधारित उदाहरण।',
  exampleCta: 'मुझे अपना नतीजा देखना है',
  spectrumTitle: 'अपना राजनीतिक स्पेक्ट्रम जानें',
  spectrumLead:
    'नतीजा वाम, दक्षिण और मध्य के बीच आपकी स्थिति दिखाता है, और इस अक्ष से बाहर के अधिक उग्र, अधिनायकवादी या स्वतंत्रतावादी रूप भी पहचानता है, जैसे धुर दक्षिणपंथ, उग्र वामपंथ, तीसरा रास्ता, स्वतंत्रतावाद और अराजकतावाद।',
  faqTitle: 'अक्सर पूछे जाने वाले सवाल',
  faqLead: 'टेस्ट देने से पहले लोग आम तौर पर जो पूछते हैं।',
  navStart: 'शुरू करें',
  navTakeTest: 'टेस्ट दें',
  menuAria: 'मेनू खोलें',
  roseAria: '12 अक्षों का चक्र',
  spectrumBarAria: 'आठ श्रेणियों वाली राजनीतिक स्पेक्ट्रम पट्टी',
  versionsTitle: 'गहराई चुनें',
  versionsLead:
    'तेज़ प्रश्नोत्तरी से शुरू करें या अपनी वैचारिक प्रोफ़ाइल की सटीक तस्वीर के लिए गहराई में जाएँ। सभी संस्करण वही 12 अक्ष इस्तेमाल करते हैं और तुरंत नतीजा देते हैं।',
  variantTitlePre: 'आपको रफ़्तार चाहिए या ',
  variantTitleEm: 'सटीकता?',
  backToStart: 'शुरुआत पर लौटें',
  depthLabel: 'गहराई',
  depthAria: (level) => `गहराई 3 में से ${level}`,
  recommended: 'अनुशंसित',
  formatNotes: ['सभी संस्करणों में वही 12 अक्ष', 'गुमनाम, बिना पंजीकरण', 'तुरंत नतीजा'],
  variantLead: 'छोटा संस्करण जल्दी नतीजा देता है। पूरा संस्करण सटीकता बढ़ाता है, ताकि नतीजा वैचारिक प्रोफ़ाइलों के और क़रीब हो।',
  quizNavAria: 'प्रश्नोत्तरी नेविगेशन',
  autoAdvance: 'जवाब देते ही आगे बढ़ें',
  answerModeAria: 'जवाब का तरीक़ा',
  answerModeButtons: 'बटन',
  answerModeSlider: 'स्लाइडर',
  sliderAria: 'जवाब का स्लाइडर',
  sliderDisagree: 'असहमत',
  sliderAgree: 'सहमत',
  sliderStages: ['पूरी तरह असहमत', 'असहमत', 'कुछ हद तक असहमत', 'तटस्थ या निर्भर करता है', 'कुछ हद तक सहमत', 'सहमत', 'पूरी तरह सहमत'],
  sliderReading: (percent, stage) => `${percent}%: ${stage}`,
  swapQuestion: 'बदलें',
  swapQuestionAria: 'इस सवाल की जगह इसी विषय का दूसरा सवाल लें',
  back: 'पीछे',
  next: 'आगे',
  calculating: 'गणना हो रही है…',
  seeResult: 'नतीजे देखें',
  archetypeSkip: 'छोड़ें',
  errMissingAnswer: 'नतीजा देखने से पहले इस सवाल का जवाब देना बाक़ी है।',
  errLoadQuiz: 'प्रश्नोत्तरी लोड नहीं हो सकी।',
  errCalc: 'नतीजे की गणना नहीं हो सकी।',
  errImage: 'नतीजे की तस्वीर नहीं बन सकी।',
  errHttp: (status) => `HTTP त्रुटि ${status}`,
  resultsH1Pre: 'आपकी वैचारिक ',
  resultsH1Em: 'प्रोफ़ाइल',
  resultsLead: (count) =>
    `राजनीतिक विचारधारा के 12 बुनियादी आयामों में बँटे ${count} जवाबों पर आधारित विश्लेषण। हर अक्ष पर अपनी स्थिति और अपने वैचारिक मेल देखें।`,
  resultsLeadShared:
    'साझा किया गया नतीजा: 12 राजनीतिक अक्षों पर स्थिति और उससे निकले वैचारिक मेल। अपना जानने के लिए टेस्ट दें।',
  resultsSummaryAria: 'विश्लेषण का सार',
  metaTop: 'सबसे ऊँचा मेल',
  axesSectionEyebrow: 'राजनीतिक अक्ष',
  axesSectionTitle: 'आपके 12 अक्ष',
  proximityEyebrow: 'वैचारिक निकटता',
  otherMatches: 'अन्य विचारधाराएँ',
  navOnThisPage: 'इस पेज पर',
  resultsNavReport: 'पूरा विश्लेषण',
  resultsNavPremiumGroup: 'पूरी रिपोर्ट',
  resultsNavCompareGroup: 'तुलना',
  resultsNavOtherPerson: 'दूसरा व्यक्ति',
  resultsNavCompareAnalysis: 'तुलनात्मक विश्लेषण',
  resultsNavAxisByAxis: 'अक्ष-दर-अक्ष',
  resultsNavDisagree: 'असहमतियाँ',
  resultsNavGovernment: 'आदर्श सरकार',
  resultsNavAreaCountries: 'क्षेत्रवार देश',
  resultsNavTimeline: 'समयरेखा',
  resultsNavLiving: 'कहाँ रहें',
  resultsNavAxes: '12 अक्ष',
  resultsNavSignature: 'पहचान',
  resultsNavCountries: 'देश',
  resultsNavMap: 'नक़्शा',
  mapTitle: 'अनुकूलता का नक़्शा',
  mapRegions: { world: 'दुनिया', 'south-america': 'दक्षिण अमेरिका', 'north-america': 'उत्तर अमेरिका', europe: 'यूरोप', asia: 'एशिया', 'middle-east': 'पश्चिम एशिया', africa: 'अफ़्रीका', oceania: 'ओशिनिया' },
  mapNoProfile: 'सूची में कोई प्रोफ़ाइल नहीं',
  mapLead: '{region} क्षेत्र में आपके सबसे क़रीब देश {country} है, {pct}% अनुकूलता के साथ।',
  mapLeadWorld: 'दुनिया भर में आपके सबसे क़रीब मौजूदा देश {country} है, {pct}% अनुकूलता के साथ।',
  mapLegendLess: 'कम',
  mapLegendMore: 'सबसे अनुकूल',
  resultsNavPersonalities: 'व्यक्तित्व',
  resultsNavElections: 'चुनाव',
  resultsNavAreas: 'क्षेत्र',
  resultsNavBooks: 'किताबें',
  resultsNavParties: 'दल',
  resultsNavIdeologies: 'विचारधाराएँ',
  resultsNavCompass: 'कंपास',
  resultsNavValues: 'मूल्य',
  resultsNavSpectra: 'स्पेक्ट्रम',
  spectraTitle: 'राजनीतिक स्पेक्ट्रम',
  spectraClosest: (ideology) => `सबसे क़रीबी विचारधारा: ${ideology}`,
  valuesSectionTitle: 'आपके मूल्य',
  valuesNeutralTag: 'संतुलित रुख़',
  valueInfoAria: (name) => `${name} का ब्योरा`,
  compassTitle: 'राजनीतिक कंपास',
  compassAuthoritarian: 'सत्ता',
  compassLibertarian: 'स्वतंत्रता',
  compassLeft: 'वाम',
  compassRight: 'दक्षिण',
  compassProgressive: 'प्रगतिशील',
  compassTraditionalist: 'परंपरावादी',
  compassQuadrants: {
    authLeft: 'अधिनायकवादी वाम',
    authRight: 'अधिनायकवादी दक्षिण',
    libLeft: 'स्वतंत्रतावादी वाम',
    libRight: 'स्वतंत्रतावादी दक्षिण'
  },
  compassInfo: {
    aria: 'कंपास पर अपनी स्थिति का अर्थ देखें'
  },
  compassSpectrumLabels: {
    'esq-radical': 'उग्र वामपंथ',
    esquerda: 'वामपंथ',
    centro: 'मध्यमार्ग',
    direita: 'दक्षिणपंथ',
    'ext-direita': 'धुर दक्षिणपंथ',
    terceira: 'तीसरा रास्ता',
    libertario: 'स्वतंत्रतावादी',
    anarquismo: 'अराजकतावादी'
  },
  compassEconomicLabels: {
    socialism: 'समाजवाद',
    left: 'वाम',
    centerLeft: 'मध्य-वाम',
    center: 'मध्य',
    centerRight: 'मध्य-दक्षिण',
    right: 'दक्षिण',
    capitalism: 'पूँजीवाद'
  },
  compassEconomicMethodLabels: {
    planned: 'नियोजित अर्थव्यवस्था',
    market: 'बाज़ार अर्थव्यवस्था'
  },
  compassSpectrumDescriptions: {
    'esq-radical': 'आपका झुकाव समाज के गहरे रूपांतरण की ओर है: भौतिक समानता, सामूहिक स्वामित्व और मेहनतकशों की सेवा में मज़बूत राज्य, मौजूदा आर्थिक व्यवस्था से नाता तोड़ते हुए।',
    esquerda: 'आपका झुकाव अधिक समानता और सामाजिक सुरक्षा की ओर है: ऐसा राज्य जो सार्वजनिक सेवाओं, श्रम अधिकारों और पुनर्वितरण से असमानता घटाए।',
    centro: 'आपका झुकाव विरोधी रुख़ों के बीच संतुलन की ओर है: बाज़ार और राज्य, बदलाव और स्थिरता का मेल, और एकतरफ़ा समाधानों पर संदेह।',
    direita: 'आपका झुकाव व्यवस्था, परंपरा, व्यक्तिगत ज़िम्मेदारी और मुक्त उद्यम को महत्व देने की ओर है: अर्थव्यवस्था में सीमित राज्य और सुरक्षा व राष्ट्रीय मूल्यों पर ध्यान।',
    'ext-direita': 'आपका झुकाव ऊँच-नीच की व्यवस्था, राष्ट्रीय पहचान और मज़बूत सत्ता को प्राथमिकता देने की ओर है, सुरक्षा और व्यवस्था को बहुलता और असहमति से ऊपर रखते हुए।',
    terceira: 'आपका झुकाव उदार पूँजीवाद और साम्यवाद दोनों को नकारने की ओर है: मज़बूत राज्य और निर्देशित अर्थव्यवस्था को राष्ट्र, समुदाय और परंपरा से जोड़ते हुए।',
    libertario: 'आपका झुकाव व्यक्तिगत स्वतंत्रता को सबसे ऊपर रखने की ओर है: कम से कम राज्य, मुक्त बाज़ार और निजी जीवन व अर्थव्यवस्था में हर व्यक्ति के चुनाव का सम्मान।',
    anarquismo: 'आपका झुकाव हर केंद्रीकृत सत्ता पर संदेह और स्वैच्छिक सहयोग व स्वप्रबंधन से चलने वाले समाज की ओर है, बिना राज्य और थोपी गई ऊँच-नीच के।'
  },
  compassEconomicDescriptions: {
    socialism: 'आपका झुकाव उत्पादन के साधनों के सामूहिक या सार्वजनिक स्वामित्व की ओर है, जहाँ अर्थव्यवस्था के केंद्र में बाज़ार नहीं, राज्य और समाज हों।',
    left: 'आपका झुकाव राज्य की मज़बूत भूमिका वाली अर्थव्यवस्था की ओर है: बड़ी सार्वजनिक सेवाएँ और उपक्रम, नियोजन और व्यापक पुनर्वितरण, बाज़ार दूसरे स्थान पर।',
    centerLeft: 'आपका झुकाव बाज़ार को स्वीकारने, पर राज्य की मज़बूत मौजूदगी की ओर है: व्यापक सार्वजनिक सेवाएँ, अहम क्षेत्रों में सरकारी उपक्रम और असमानता घटाने के लिए पुनर्वितरण।',
    center: 'आपका झुकाव आर्थिक मध्य मार्ग की ओर है: बाज़ार और राज्य की संतुलित भूमिका, रणनीतिक क्षेत्रों में सरकारी उपक्रम और निजी पहल के लिए जगह।',
    centerRight: 'आपका झुकाव बाज़ार और निजी पहल पर अधिक भरोसे की ओर है: छोटा राज्य और साफ़ नियम, कुछ सामाजिक सुरक्षा छोड़े बिना।',
    right: 'आपका झुकाव बाज़ार और निजी संपत्ति की ओर है: कम सरकारी कंपनियाँ, अर्थव्यवस्था का इंजन प्रतिस्पर्धा और दख़ल सिर्फ़ ज़रूरत पर।',
    capitalism: 'आपका झुकाव उत्पादन के साधनों के निजी स्वामित्व और कम बंदिशों वाले मुक्त बाज़ार की ओर है, जहाँ राज्य न्यूनतम और प्रतिस्पर्धा अर्थव्यवस्था का इंजन हो।'
  },
  compassSocialLabels: {
    veryProgressive: 'दृढ़ प्रगतिशील',
    progressive: 'प्रगतिशील',
    moderate: 'संयत',
    traditional: 'परंपरावादी',
    veryTraditional: 'दृढ़ परंपरावादी'
  },
  compassSocialDescriptions: {
    veryProgressive: 'आपका झुकाव जीवन-शैली की स्वतंत्रता, विविधता और सामाजिक बदलाव के दृढ़ बचाव की ओर है, परंपराओं को सवाल करने और बदलने लायक़ मानते हुए।',
    progressive: 'आपका झुकाव जीवन-शैली की स्वतंत्रता, विविधता और समान अधिकारों के समर्थन की ओर है, परिवार, संस्कृति और पहचान के नए रूपों के प्रति खुलेपन के साथ।',
    moderate: 'आपका झुकाव परंपरा और बदलाव के संतुलन की ओर है: रीतियों में जो काम करता है उसे बचाना और क्रमिक बदलाव स्वीकारना, नैतिक मुद्दों पर अतियों के बिना।',
    traditional: 'आपका झुकाव परिवार, धर्म और विरासत में मिली रीतियों को महत्व देने की ओर है: क्रमिक बदलाव की पसंद और सामाजिक मूल्यों में तेज़ टूट पर संदेह।',
    veryTraditional: 'आपका झुकाव परिवार, आस्था और पारंपरिक रीतियों को समाज की नींव मानकर उनके दृढ़ बचाव और उन्हें बदलने वाली बातों के प्रतिरोध की ओर है।'
  },
  compassAria: (right, authoritarian, traditional) =>
    `आपकी स्थिति: ${right}% दक्षिण की ओर, ${authoritarian}% अधिनायकवादी की ओर और ${traditional}% परंपरावादी की ओर।`,
  countriesSectionTitle: 'आपके सबसे क़रीबी देश',
  countryCurrentTab: 'मौजूदा',
  countryHistoricalTab: 'ऐतिहासिक',
  countriesDistantTitle: 'आपसे सबसे दूर',
  partiesSectionTitle: 'आपके सबसे क़रीबी दल',
  partyCurrentTab: 'सक्रिय दल',
  partyHistoricalTab: 'ऐतिहासिक दल',
  partiesDistantTitle: 'आपसे सबसे दूर',
  partyLogoAlt: (name) => `${name} का चिह्न`,
  partyLogoUnavailable: 'चिह्न उपलब्ध नहीं',
  personalitiesSectionTitle: 'आपके सबसे क़रीबी व्यक्तित्व',
  personalitiesByAreaTitle: 'क्षेत्र के हिसाब से भी आपके क़रीब',
  dimensionsTitle: 'आपकी प्रोफ़ाइल के हर आयाम में भी क़रीब',
  dimensionLabels: {
    political: 'राजनीतिक रूप से',
    social: 'सामाजिक रूप से',
    economic: 'आर्थिक रूप से'
  },
  booksEyebrow: 'आगे पढ़ें',
  booksTitle: 'पढ़ने के सुझाव',
  booksTopLabel: 'आपके सबसे क़रीब',
  booksAuthorLabel: 'लेखक',
  booksLead: 'आपके नतीजों के सबसे क़रीबी हर व्यक्तित्व की एक कृति।',
  booksWhy: (pct) => `${pct}% अनुकूल`,
  booksYearBc: (year) => `${year} ई.पू.`,
  booksCta: 'Amazon पर देखें',
  areasGeneralTitle: 'आपके नतीजों के सबसे क़रीबी व्यक्तित्व',
  areasSectionTitle: 'हर क्षेत्र के सबसे क़रीबी व्यक्तित्व',
  areasTabsAria: 'व्यक्तित्वों का समूहीकरण',
  areasGeneralTab: 'कुल अनुकूलता',
  areasByAreaTab: 'क्षेत्र',
  exportCsv: 'स्प्रेडशीट निर्यात करें',
  paywallTitle: 'पूरी रिपोर्ट',
  paywallLead: 'अक्ष-दर-अक्ष समझें कि आप दुनिया को कैसे देखते हैं, जानें कि कौन सा मौजूदा देश या क्षेत्र आपसे सबसे मिलता है, और बहुत कुछ।',
  paywallUnlockTitle: 'अपने राजनीतिक विचारों का पूरा नतीजा पाएँ',
  paywallPreviewTitles: [
    'अक्ष-दर-अक्ष पूरा विश्लेषण',
    'जहाँ आपकी सबसे ज़्यादा असहमति है',
    'आपकी आदर्श सरकार',
    'आपकी वैचारिक समयरेखा',
    'रहने के लिए 10 देश या क्षेत्र'
  ],
  paywallModalTag: 'आपकी पूरी रिपोर्ट',
  paywallModalTitle: 'अपने राजनीतिक विचारों का पूरा नतीजा पाएँ',
  paywallModalLead: 'अक्ष-दर-अक्ष समझें कि आप दुनिया को कैसे देखते हैं, जानें कि कौन सा मौजूदा देश या क्षेत्र आपसे सबसे मिलता है, और बहुत कुछ।',
  paywallPdfTitle: 'अपनी पूरी रिपोर्ट PDF में पाएँ',
  paywallPdfLead: 'सभी 12 अक्षों का विश्लेषण, आपकी आदर्श सरकार और रहने लायक़ देश, एक PDF में, जिसे सँभालकर कभी भी पढ़ें।',
  paywallIncludesTitle: 'आपको क्या मिलेगा:',
  paywallIncludes: [
    { lead: 'आपकी आदर्श सरकार:', text: 'आपके जैसी सोच वालों से भरे नौ पद।' },
    { lead: 'किस देश में बसें:', text: 'आपके आदर्शों के सबसे क़रीब 10 देश।' },
    { lead: 'सबसे बड़ी असहमतियाँ:', text: 'आपके सबसे क़रीबी विचारधारा, व्यक्तित्व और देश के साथ।' },
    { lead: 'सभी 12 अक्ष, एक-एक कर:', text: 'हर रुख़ क्या बताता है, उसकी तारीफ़ और आलोचना क्यों होती है।' },
    { lead: 'आपकी समयरेखा:', text: 'प्राचीन काल से 21वीं सदी तक किसकी सोच आप जैसी थी।' },
    { lead: 'हर क्षेत्र का आदर्श नेतृत्व:', text: 'राजनीति, अर्थशास्त्र, दर्शन और बहुत कुछ।' },
    { lead: 'पूरी रैंकिंग और PDF:', text: 'पूरी सूची स्प्रेडशीट में और सँभालने के लिए रिपोर्ट।' }
  ],
  paywallOnce: 'एक बार भुगतान, कोई सदस्यता नहीं',
  paywallBlockCta: {
    axes: 'मेरा पूरा विश्लेषण खोलें',
    disagree: 'मेरी पूरी रिपोर्ट खोलें',
    government: 'मेरी आदर्श सरकार खोलें',
    timeline: 'मेरी समयरेखा खोलें',
    countries: 'मेरे 10 क्षेत्र खोलें'
  },
  paywallTeaser: {
    axisTag: 'आपका सबसे ख़ास अक्ष',
    disagreeWith: (name) => `वे 3 अक्ष जहाँ आप ${name} से सबसे अलग हैं।`,
    seats: ['राजनीतिक नेता', 'उप राजनीतिक नेता', 'अर्थव्यवस्था प्रमुख'],
    eras: ['प्राचीन काल', 'मध्य युग'],
    topCountry: 'आज सबसे क़रीब'
  },
  paywallInstant: 'भुगतान के तुरंत बाद खुल जाता है।',
  paywallGuarantee: '14 दिन की गारंटी',
  paywallPayWith: 'भुगतान के तरीक़े: कार्ड, PayPal, Apple Pay, Google Pay और अन्य, आपके देश के अनुसार',
  paywallPrice: 'US$ 3.99',
  paywallCta: 'मेरी पूरी रिपोर्ट खोलें',
  paywallChecking: 'आपका भुगतान पक्का हो रहा है...',
  paywallProblems: {
    denied: 'यह भुगतान इस नतीजे के लिए नहीं है, या इसका पैसा लौटा दिया गया है।',
    unavailable: 'सेवा अभी उपलब्ध नहीं है, कृपया थोड़ी देर में फिर कोशिश करें।',
    timeout: 'भुगतान की पुष्टि अभी नहीं हुई है।'
  },
  paywallRetry: 'फिर जाँचें',
  paywallOpening: 'भुगतान खुल रहा है...',
  paywallEmailLabel: 'आपका ईमेल',
  paywallEmailPlaceholder: 'you@example.com',
  paywallEmailInvalid: 'मान्य ईमेल लिखें।',
  unlockedTag: 'भुगतान पक्का हुआ',
  unlockedTitle: 'आपकी पूरी रिपोर्ट खुल गई है!',
  unlockedLead: 'अब आप अपनी पूरी रिपोर्ट देख सकते हैं। बाद में खोलने के लिए नीचे का लिंक सहेज लें।',
  unlockedCta: 'रिपोर्ट देखें',
  unlockedCopy: 'लिंक कॉपी करें',
  unlockedCopied: 'लिंक कॉपी हो गया!',
  areasLockedTitle: 'हर क्षेत्र में आपसे सबसे अनुकूल व्यक्तित्व कौन है?',
  areasLockedText: 'राजनीति, अर्थशास्त्र, दर्शन और अन्य क्षेत्रों में आपसे सबसे अनुकूल व्यक्तित्व देखें।',
  areasLockedCta: 'मेरी पूरी रिपोर्ट खोलें',
  personalitiesDistantTitle: 'आपसे सबसे दूर',
  ideologyDistantTitle: 'आपसे सबसे दूर विचारधारा',
  aboutIdeology: (ideology) => `${ideology} के बारे में`,
  knowMoreAbout: (name) => `${name} के बारे में और जानें`,
  showLess: 'कम दिखाएँ',
  matchTopKicker: 'सबसे अनुकूल',
  dimensionsTitleShort: 'आयाम के हिसाब से भी क़रीब',
  phraseNote: (ideology) => `अपनी पसंद के समाज का सार ${ideology} से जुड़ा व्यक्ति कुछ यूँ बताएगा।`,
  signatureTitle: 'आपको क्या अलग करता है',
  signatureUnusualLabel: 'आपका सबसे अनोखा रुख़',
  signatureCommonLabel: 'आपका सबसे आम रुख़',
  signatureUnusualLead: (pole, percent) => `सूची की ${Math.round(percent)}% विचारधाराओं से अधिक आपका झुकाव ${pole} की ओर है।`,
  signatureUnusualLeadMax: (pole) => `सूची की कोई भी विचारधारा ${pole} की ओर आप जितनी नहीं झुकती।`,
  signatureUnusualLeadBalanced: (axis, pole, percent) =>
    `${axis} पर आपका रुख़ बीच का है। फिर भी यह आपको सूची की ${Math.round(percent)}% विचारधाराओं से ज़्यादा ${pole} की ओर रखता है।`,
  signatureUnusualNote: (axis) => `सभी 12 अक्षों में ${axis} पर आप बाक़ियों से सबसे अलग हैं। यही आपकी पहचान है।`,
  signatureCommonLead: (axis) => `${axis} पर आपका रुख़ लगभग ठीक सूची की माध्यिका पर है।`,
  signatureCommonNote: (pole) => `यह साझा ज़मीन है। आपका झुकाव न ${pole} की ओर है, न विपरीत ध्रुव की ओर।`,
  signatureCommonNoteBalanced: (axis) => `${axis} पर आप भी बीच में हैं और सूची भी। यहाँ आपकी प्रोफ़ाइल सबसे कम अलग दिखती है।`,
  tensionLabel: 'आपका भीतरी तनाव',
  tensionCombo: (firstPole, secondPole) => `एक साथ ${firstPole} और ${secondPole}`,
  tensionRare: (count, total) => `सूची की ${total} विचारधाराओं में से सिर्फ़ ${count} ये दोनों रुख़ ${count === 1 ? 'रखती है' : 'रखती हैं'}।`,
  tensionUnique: 'सूची की कोई विचारधारा ये दोनों रुख़ एक साथ नहीं रखती।',
  tensionExamples: (names) => `सबसे क़रीबी: ${names}।`,
  tensionNote: (firstAxis, secondAxis) => `सूची में ${firstAxis} और ${secondAxis} आम तौर पर साथ चलते हैं। आपका रुख़ यह ढर्रा उलट देता है।`,
  signatureMedian: 'विचारधाराओं की माध्यिका',
  signatureYou: 'आप',
  signatureBigCap: (pole) => `विचारधाराओं का झुकाव ${pole} की ओर आपसे कम है।`,
  signatureAtMedian: 'माध्यिका पर',
  signatureAtCentre: 'केंद्र पर',
  tensionRareShort: (count, total) => `${total} में से सिर्फ़ ${count} विचारधाराएँ ये दोनों रुख़ ${count === 1 ? 'रखती है' : 'रखती हैं'}।`,
  personalityCategories: {
    politico: 'राजनीति',
    religioso: 'धर्म',
    economista: 'अर्थशास्त्र',
    filosofo: 'दर्शन',
    teorico: 'राजनीतिक सिद्धांत',
    empresario: 'कारोबार',
    intelectual: 'बौद्धिक जगत',
    ativista: 'सक्रियता'
  },
  redoAnalysis: 'विश्लेषण दोबारा करें',
  share: 'साझा करें',
  saveOrShare: 'नतीजा साझा करें',
  generatingPng: 'PNG बन रही है...',
  sharePreviewTitle: 'आपका नतीजा-कार्ड',
  sharePreviewCompareTitle: 'तुलना कार्ड',
  sharePreviewAlt: 'आपके साझा करने योग्य नतीजा-कार्ड की झलक',
  sharePreviewLoading: 'कार्ड की झलक बन रही है',
  generatingPdf: 'PDF बन रही है...',
  downloadPdf: 'PDF डाउनलोड करें',
  downloadPdfFull: 'अपनी पूरी रिपोर्ट PDF में डाउनलोड करें',
  report: {
    fileName: '12axes-report',
    docLabel: 'पूरी रिपोर्ट',
    headerLabel: (ideology) => `राजनीतिक प्रोफ़ाइल रिपोर्ट · ${ideology}`,
    kpiCountry: 'सबसे क़रीबी देश',
    kpiPersonality: 'व्यक्तित्व',
    kpiAxes: 'विश्लेषित अक्ष',
    kpiAnswered: (count) => `${count} सवालों के जवाब`,
    tocTitle: 'इस रिपोर्ट में',
    generatedOn: (date) => `${date} को तैयार`,
    axesIntro: '12 अक्षों में से हर एक पर आपकी स्थिति। पट्टी बीच (50%) से शुरू होकर आपके झुकाव वाले ध्रुव की ओर जाती है; बैज तीव्रता बताता है।',
    intensityLegend: 'तीव्रता',
    intensityLevels: ['संतुलित · 57% तक', 'झुकाव · 58 से 72%', 'प्रबल · 73 से 87%', 'बहुत प्रबल · 88% या अधिक'],
    alsoClose: 'आपकी प्रोफ़ाइल के हर आयाम में भी क़रीब',
    continued: 'जारी',
    areasIntro: 'सूची के वे व्यक्तित्व जिनकी 12 अक्षों वाली प्रोफ़ाइल आपसे सबसे मिलती है।',
    booksIntro: 'आपके नतीजों के सबसे क़रीबी हर व्यक्तित्व की एक कृति।',
    aboutTitle: 'इस रिपोर्ट के बारे में',
    aboutText: '12 Axes आपके जवाबों की तुलना उन्हीं 12 अक्षों पर विचारधाराओं, देशों और व्यक्तित्वों की प्रोफ़ाइलों से करता है। अनुकूलता प्रोफ़ाइलों की निकटता नापती है; यह कोई वैज्ञानिक निदान या अंतिम ठप्पा नहीं है। आपके जवाब सहेजे नहीं जाते।',
    ctaTitle: 'प्रश्नोत्तरी दोबारा दें या साझा करें'
  },
  shareFilePrefix: '12axes-profile',
  shareCountriesFilePrefix: '12axes-countries',
  shareCountriesTitle: 'मेरी प्रोफ़ाइल के सबसे क़रीबी देश | 12axes.vercel.app',
  shareCountriesMessage: (country, percent) =>
    `12 Axes राजनीतिक टेस्ट पर मेरी प्रोफ़ाइल के सबसे क़रीबी देश देखें!\n\n` +
    `🌎 सबसे अनुकूल मौजूदा देश:\n` +
    `${country} - ${percent}% अनुकूलता\n\n` +
    `👉 टेस्ट दें और अपना जानें:\nhttps://12axes.vercel.app/hi`,
  shareCountriesCta: 'क़रीबी देश साझा करें',
  sharePersonalitiesCta: 'क़रीबी व्यक्तित्व साझा करें',
  electionsClosestLabel: 'आपके सबसे क़रीबी उम्मीदवार',
  electionsEnded: 'समाप्त',
  electionsPickAria: 'चुनाव का देश चुनें',
  shareElectionsHeader: 'चुनाव',
  electionsNotice: 'यह उम्मीदवार के रुख़ों से वैचारिक निकटता है, मतदान की सलाह नहीं।',
  shareElectionsCta: 'नतीजा साझा करें',
  electionsShareHeadline: (name, party) => `मेरे सबसे अनुकूल उम्मीदवार: ${name}${party ? `, ${party}` : ''}`,
  shareElectionsFilePrefix: '12axes-elections',
  shareElectionsTitle: 'मेरी प्रोफ़ाइल के सबसे क़रीबी उम्मीदवार | 12axes.vercel.app',
  shareElectionsMessage: (candidate, party, percent) => `${candidate}${party ? `, ${party}` : ''}: मुझसे ${percent}% मेल। टेस्ट दें और अपना जानें: 12axes.vercel.app`,
  sharePartiesCta: 'क़रीबी दल साझा करें',
  shareCompassCta: 'मूल्य और कंपास साझा करें',
  shareMapCta: 'नक़्शा साझा करें',
  shareMapFilePrefix: '12axes-map',
  shareMapTitle: 'मेरा अनुकूलता नक़्शा | 12axes.vercel.app',
  shareMapMessage: (country, pct) => `इस क्षेत्र में मेरे सबसे क़रीब देश ${country} है, ${pct}%। अपना 12axes.vercel.app पर जानें`,
  shareGovernmentCta: 'आदर्श सरकार साझा करें',
  shareAreasCta: 'क्षेत्रवार देश साझा करें',
  shareAreasHeader: 'क्षेत्रवार देश',
  shareAreasFilePrefix: '12axes-countries-by-area',
  shareAreasTitle: 'हर क्षेत्र में मेरे सबसे क़रीबी देश | 12axes.vercel.app',
  shareAreasMessage: '12 Axes राजनीतिक टेस्ट से जानें कि राजनीति, अर्थव्यवस्था, समाज आदि में कौन से देश आपसे सबसे मिलते हैं: 12axes.vercel.app',
  shareTimelineCta: 'समयरेखा साझा करें',
  shareLivingCta: 'रहने लायक़ देश साझा करें',
  shareIdealGovernment: 'आदर्श सरकार',
  shareTimeline: 'समयरेखा',
  shareLiving: 'रहने लायक़ देश',
  shareBestEra: 'सबसे अनुकूल युग',
  shareGovernmentFilePrefix: '12axes-ideal-government',
  shareGovernmentTitle: 'मेरी आदर्श सरकार | 12axes.vercel.app',
  shareGovernmentMessage: (leader) =>
    `12 Axes राजनीतिक टेस्ट पर मेरी आदर्श सरकार देखें!\n\n` +
    `🏛️ राजनीतिक नेता:\n${leader}\n\n` +
    `👉 टेस्ट दें और अपनी बनाएँ:\nhttps://12axes.vercel.app/hi`,
  shareTimelineFilePrefix: '12axes-timeline',
  shareTimelineTitle: 'मेरी वैचारिक समयरेखा | 12axes.vercel.app',
  shareTimelineMessage: (era) =>
    `12 Axes राजनीतिक टेस्ट पर मेरी वैचारिक समयरेखा देखें!\n\n` +
    `⏳ सबसे अनुकूल युग:\n${era}\n\n` +
    `👉 टेस्ट दें और अपना जानें:\nhttps://12axes.vercel.app/hi`,
  shareLivingFilePrefix: '12axes-countries-to-live-in',
  shareLivingTitle: 'वे देश जहाँ मुझे घर जैसा लगेगा | 12axes.vercel.app',
  shareLivingMessage: (country, percent) =>
    `12 Axes राजनीतिक टेस्ट के अनुसार वे देश देखें जहाँ मुझे घर जैसा लगेगा!\n\n` +
    `🌎 सबसे अनुकूल:\n${country} - ${percent}% अनुकूलता\n\n` +
    `👉 टेस्ट दें और अपना जानें:\nhttps://12axes.vercel.app/hi`,
  shareNearbyPersonalities: 'क़रीबी व्यक्तित्व',
  shareNearbyParties: 'क़रीबी दल',
  shareValuesCompass: 'मूल्य और कंपास',
  sharePersonalitiesFilePrefix: '12axes-personalities',
  sharePersonalitiesTitle: 'मेरी प्रोफ़ाइल के सबसे क़रीबी व्यक्तित्व | 12axes.vercel.app',
  sharePersonalitiesMessage: (name, percent) =>
    `12 Axes राजनीतिक टेस्ट पर मेरी प्रोफ़ाइल के सबसे क़रीबी व्यक्तित्व देखें!\n\n` +
    `👤 सबसे अनुकूल व्यक्तित्व:\n` +
    `${name} - ${percent}% अनुकूलता\n\n` +
    `👉 टेस्ट दें और अपना जानें:\nhttps://12axes.vercel.app/hi`,
  sharePartiesFilePrefix: '12axes-parties',
  sharePartiesTitle: 'मेरी प्रोफ़ाइल के सबसे क़रीबी दल | 12axes.vercel.app',
  sharePartiesMessage: (name, percent) =>
    `12 Axes राजनीतिक टेस्ट पर मेरी प्रोफ़ाइल के सबसे क़रीबी दल देखें!\n\n` +
    `🏛️ सबसे अनुकूल मौजूदा दल:\n` +
    `${name} - ${percent}% अनुकूलता\n\n` +
    `👉 टेस्ट दें और अपना जानें:\nhttps://12axes.vercel.app/hi`,
  shareCompassFilePrefix: '12axes-compass',
  shareCompassTitle: 'मेरे मूल्य और राजनीतिक कंपास | 12axes.vercel.app',
  shareCompassMessage: (ideology) =>
    `12 Axes राजनीतिक टेस्ट पर मेरे मूल्य और राजनीतिक कंपास देखें!\n\n` +
    `💡 मेरी विचारधारा:\n${ideology}\n\n` +
    `👉 टेस्ट दें और अपना जानें:\nhttps://12axes.vercel.app/hi`,
  shareMessage: (ideology, ideologyPct, country, countryPct, personality, personalityPct) =>
    `12 Axes राजनीतिक टेस्ट पर मेरी वैचारिक प्रोफ़ाइल!\n\n` +
    `💡 सबसे अनुकूल विचारधारा:\n` +
    `${ideology} - ${ideologyPct}% अनुकूलता\n\n` +
    `🌎 सबसे अनुकूल देश:\n` +
    `${country} - ${countryPct}% अनुकूलता\n\n` +
    `👤 सबसे अनुकूल व्यक्तित्व:\n` +
    `${personality} - ${personalityPct}% अनुकूलता\n\n` +
    `👉 टेस्ट दें और अपना नतीजा साझा करें:\nhttps://12axes.vercel.app/hi`,
  progress: (current, total) => `सवाल ${current} / ${total}`,
  progressDone: (percent) => `${percent}% पूरा`,
  archetypeHeader: 'आपका आदर्श-रूप पहचाना जा रहा है',
  archetypeStep: (current, total) => `${current} / ${total}`,
  progressAria: (percent) => `प्रश्नोत्तरी की प्रगति: ${percent}%`,
  answersAria: 'जवाब के विकल्प',
  countryKicker: 'सबसे अनुकूल देश',
  flagLabel: 'झंडा',
  flagHistoricLabel: 'झंडा / ऐतिहासिक प्रतीक',
  flagAlt: (label, name) => `${name} का ${label}`,
  flagUnavailable: 'झंडा उपलब्ध नहीं',
  flagUnavailableAria: (name) => `${name} का झंडा उपलब्ध नहीं`,
  personalityKicker: 'सबसे अनुकूल व्यक्तित्व',
  portraitAlt: (name) => `${name} का चित्र`,
  portraitUnavailableAria: (name) => `${name} का चित्र उपलब्ध नहीं`,
  compatibilityAria: (pct) => `अनुकूलता: ${pct} प्रतिशत`,
  matchWord: 'मेल',
  compatibilityLevels: {
    veryHigh: 'बहुत ऊँची अनुकूलता',
    high: 'ऊँची अनुकूलता',
    medium: 'मध्यम अनुकूलता',
    low: 'कम अनुकूलता',
    veryLow: 'बहुत कम अनुकूलता'
  },
  shareTitle: 'मेरी वैचारिक प्रोफ़ाइल | 12axes.vercel.app',
  shareTopMatch: 'सबसे ऊँचा मेल',
  shareCountry: 'सबसे अनुकूल देश',
  sharePersonality: 'व्यक्तित्व',
  shareResultLabel: 'मेरा नतीजा',
  shareMostCompatible: 'सबसे अनुकूल',
  shareYourAxes: 'आपके 12 अक्ष',
  shareOtherPersonalities: 'अन्य व्यक्तित्व',
  shareNearbyCountries: 'क़रीबी देश',
  shareFooterCta: 'अपनी प्रोफ़ाइल जानें',
  shareFooterUrl: '12AXES.VERCEL.APP',
  supportTitle: '',
  ossTitle: 'एक स्वतंत्र, पारदर्शी परियोजना',
  ossLead: 'हमारी बात पर ही भरोसा करना ज़रूरी नहीं। 12 Axes का कोड सार्वजनिक है: आप देख सकते हैं कि हर जवाब के अंक कैसे लगते हैं, अनुकूलता कैसे निकलती है और प्रोफ़ाइलें कहाँ से आती हैं।',
  ossCards: [
    { title: 'स्वतंत्र', text: 'किसी दल, सरकार या अभियान से कोई नाता नहीं। आपके नतीजे में आने के लिए कोई पैसा नहीं देता।' },
    { title: 'जाँचने योग्य', text: 'जवाबों के अंक और अनुकूलता की गणना कोड में है, कोई छिपा डिब्बा नहीं।' },
    { title: 'सत्यापन योग्य', text: 'सवाल, विचारधाराएँ, देश और व्यक्तित्व सार्वजनिक इतिहास वाली संस्करणित फ़ाइलों में हैं।' },
    { title: 'सहयोगी', text: 'कोई पक्षपाती सवाल या ग़लत प्रोफ़ाइल दिखी? issue खोलें या pull request भेजें।' }
  ],
  ossBarText: 'GitHub पर कोड पढ़ें, आँकड़े जाँचें और योगदान दें।',
  ossGithubCta: 'GitHub पर देखें',
  footerRights: '© 2026. सर्वाधिकार सुरक्षित',
  footerProject: 'परियोजना',
  footerExplore: 'देखें',
  footerAbout: 'परिचय',
  footerContribute: 'योगदान',
  footerLicense: 'लाइसेंस',
  footerFullReport: 'पूरी रिपोर्ट',
  footerTerms: 'उपयोग की शर्तें',
  footerPrivacy: 'निजता',
  footerRefund: 'धन-वापसी',
  footerReport: 'रिपोर्ट',
  feedbackTitle: 'कोई समस्या या सुझाव है?',
  feedbackReport: 'समस्या बताएँ',
  feedbackSuggest: 'सुधार सुझाएँ',
  supportTitleEm: 'सहयोग करें',
  supportLead:
    '12 Axes स्वतंत्र और मुफ़्त है। अगर इस प्रश्नोत्तरी से आपको अपनी राजनीतिक विचारधारा बेहतर समझ आई, तो परियोजना चलती रहे इसके लिए Pix या क्रिप्टो से दान पर विचार करें।',
  supportPrivacyNote: 'हम डेटा जमा नहीं करते। पहचान बताए बिना दान के लिए क्रिप्टो इस्तेमाल करें।',
  supportCopy: 'कॉपी करें',
  supportCopied: 'कॉपी हो गया!',
  supportCopyAria: (label) => `${label} पता कॉपी करें`,
  supportCoins: [
    { id: 'pix', name: 'Pix', network: 'रैंडम कुंजी', address: 'bf3e8e0b-27fe-4845-b5e2-358ca0281847' },
    { id: 'btc', name: 'Bitcoin', network: 'ऑन-चेन', address: 'bc1qsuy8r8gvl39apjykqzlgh7hku79ecarezhz2zj' },
    {
      id: 'lightning',
      name: 'Bitcoin',
      network: 'Lightning',
      address: 'lnurl1dp68gurn8ghj7ampd3kx2ar0veekzar0wd5xjtnrdakj7tnhv4kxctttdehhwm30d3h82unvwqhk2ctnw3jhymnsv96kcwfsa0gczg'
    },
    { id: 'eth', name: 'Ethereum', network: 'ERC-20', address: '0xDe821e55D6101AA42D05DBf2C07ad0BB866C23a5' },
    { id: 'usdt', name: 'Tether (USDT)', network: 'Ethereum', address: '0xDe821e55D6101AA42D05DBf2C07ad0BB866C23a5' },
    {
      id: 'xmr',
      name: 'Monero',
      network: 'XMR',
      address: '85Du1EuRPkybMVXTVptC6z31dsGPpTthsiMKM3yjY7YE24BUCkyNMd9Q82kwe5CvE7BegtDTNxaG8VwYdVvTgbjDU6DpuN1'
    }
  ]
};
