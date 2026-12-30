import type {SacredVerse} from '../types/universe';
import {UPANISHAD_VERSES_MAP} from './upanishads';

export const SACRED_GRANTH_VERSES: Record<string, SacredVerse[]> = {
  'vanmaya-rigveda': [
    {
      id: 'rv-10-129-1',
      verseNumber: 'मन्त्र १ (१०.१२९.१)',
      sanskritDevanagari:
        'नास॑दासी॒न्नो सदा॑सीत्त॒दानीं॒ नासी॒द्रजो॒ नो व्यो॑मा प॒रो यत् ।\nकिमाव॑रीव॒: कुह॒ कस्य॒ शर्म॒न्नम्भ॒: किमा॑सी॒द्गह॑नं गभी॒रम् ॥ १ ॥',
      sanskritTransliteration:
        'Nā́sad āsīn nó sád āsīt tadā́nīṃ nā́sīd rájo nó vyòmā paró yát |\nKím ā́varīvaḥ kúha kásya śármann ámbhaḥ kím āsīd gáhanaṃ gabhīrám || 1 ||',
      translation:
        'Then was not non-existence nor existence; there was no realm of air, no sky beyond it. What covered it, and where? And what gave shelter? Was water there, unfathomed depth of water?',
      translationHi:
        'सृष्टि से पूर्व न असत् था, न सत् था; न कोई अन्तरिक्ष था और न उसके परे व्योम (आकाश) था। उस समय किस आवरण ने किसको ढँक रखा था? किसके आश्रय में क्या था? क्या वह कोई अथाह और अगाध जल था?',
      commentaryHi:
        'यह मन्त्र सृष्टि की आद्यतम अनिर्वचनीय अवस्था का साक्षात्कार कराता है, जहाँ सत् और असत् का द्वैत भी अभी उत्पन्न नहीं हुआ था।',
    },
    {
      id: 'rv-10-129-2',
      verseNumber: 'मन्त्र २ (१०.१२९.२)',
      sanskritDevanagari:
        'न मृ॒त्युरा॑सीद॒मृतं॒ न तर्हि॒ न रात्र्या॒ अह्न॑ आसीत्प्रके॒तः ।\nआनी॑दवा॒तं स्व॒धया॒ तदेकं॒ तस्मा॑द्धा॒न्यन्न प॒रः किञ्च॒नास॑ ॥ २ ॥',
      sanskritTransliteration:
        'Ná mṛtyúr āsīd amṛ́taṃ ná tárhi ná rā́tryā áhna āsīt praketáḥ |\nĀ́nīd avātáṃ svadháyā tád ékaṃ tásmād dhānyán ná paráḥ kíñ canā́sa || 2 ||',
      translation:
        'Neither death was there nor immortality then; no sign was there of day or night. That One thing, breathless, breathed by its own inner impulse: apart from it was nothing whatsoever.',
      translationHi:
        'उस समय न मृत्यु थी और न अमरता; न रात्रि और दिवस का कोई भेद या चिह्न था। वह एक अद्वितीय तत्त्व वायु के बिना ही अपनी ही आन्तरिक शक्ति (स्वधा) से श्वास ले रहा था; उसके अतिरिक्त परे कुछ भी विद्यमान न था।',
      commentaryHi:
        'यहाँ "आनीदवातम्" पद अत्यन्त महत्त्वपूर्ण है—परम तत्त्व बिना किसी भौतिक वायु के भी सचेतन और स्वतः-स्फूर्त रूप से स्पन्दित हो रहा था।',
    },
    {
      id: 'rv-10-129-3',
      verseNumber: 'मन्त्र ३ (१०.१२९.३)',
      sanskritDevanagari:
        'तम॑ आसी॒त्त॑मसा गू॒ळ्हमग्रे॑ऽप्रके॒तं स॑लि॒लं सर्व॑मा इ॒दम् ।\nतु॒च्छ्येना॒भ्वपि॑हितं॒ यदासी॒त्तप॑स॒स्तन्म॑हि॒नाजा॑य॒तैक॑म् ॥ ३ ॥',
      sanskritTransliteration:
        'Táma āsīt támasā gūḷhám ágre \'praketáṃ saliláṃ sárvam ā idám |\nTucchyénābhv ápihitaṃ yád ā́sīt tápasas tán mahinā́jāyataíkam || 3 ||',
      translation:
        'Darkness was hidden by darkness in the beginning; with no distinguishing sign, all this was water. That which was enveloped in void, that One arose through the power of internal heat (tapas).',
      translationHi:
        'आरम्भ में अन्धकार से अन्धकार ढँका हुआ था; यह सब कुछ लक्षण-रहित अगाध जल रूप था। जो शून्य से आवृत वह महान् तत्त्व था, वह आन्तरिक सङ्कल्प-तप की महिमा से एक रूप में प्रादुर्भूत हुआ।',
      commentaryHi:
        'तपस् यहाँ कोई शारीरिक तपस्या नहीं, अपितु परम चेतना का वह महा-सङ्कल्प है जिसके ऊष्मा-स्पन्दन से अव्यक्त जगत् व्यक्त हुआ।',
    },
    {
      id: 'rv-10-129-4',
      verseNumber: 'मन्त्र ४ (१०.१२९.४)',
      sanskritDevanagari:
        'काम॒स्तदग्रे॒ सम॑वर्त॒ताधि॒ मन॑सो॒ रेतः॑ प्रथ॒मं यदासी॑त् ।\nस॒तो बन्धु॒मस॑ति॒ निर॑विन्दन्हृ॒दि प्र॒तीष्या॑ क॒वयो॑ मनी॒षा ॥ ४ ॥',
      sanskritTransliteration:
        'Kā́mas tád ágre sám avartatā́dhi mánaso rétaḥ prathamáṃ yád ā́sīt |\nSató bándhum ásati nír avindan hṛdí pratī́ṣyā kaváyo manīṣā́ || 4 ||',
      translation:
        'Desire arose in the beginning, which was the primal seed of cosmic mind. Sages searching in their heart with wisdom found the connection of the existent in the non-existent.',
      translationHi:
        'सृष्टि के आरम्भ में उस तत्त्व के ऊपर "काम" (सृजन का आदिम सङ्कल्प) प्रकट हुआ, जो मन का प्रथम बीज बना। तत्त्वज्ञानी कवियों ने अपने हृदय में प्रज्ञा द्वारा अनुसन्धान करके असत् में सत् के सम्बन्ध को खोज निकाला।',
      commentaryHi:
        'ऋषि घोषित करते हैं कि बाह्य अनुसन्धान से पूर्व हृदयस्थ मनीषा (आन्तरिक ध्यान) द्वारा ही सृष्टि के मूल रहस्य को समझा जा सकता है।',
    },
    {
      id: 'rv-10-129-5',
      verseNumber: 'मन्त्र ५ (१०.१२९.५)',
      sanskritDevanagari:
        'ति॒र॒श्चीनो॒ वित॑तो र॒श्मिरे॑षा॒मधः॑ स्वि॑दा॒सी३दु॒परि॑ स्विदासी३त् ।\nरे॒तो॒धा आ॑सन्महि॒मान॑ आसन्त्स्व॒धा अ॒वस्ता॒त्प्रय॑तिः प॒रस्ता॑त् ॥ ५ ॥',
      sanskritTransliteration:
        'Tiraścī́no vítato raśmír eṣām adháḥ svid āsīd upári svid āsīt |\nRetodhā́ āsan mahimā́na āsan svadhā́ avástāt práyatiḥ parástāt || 5 ||',
      translation:
        'Their ray was stretched across: was there below, was there above? Seed-placers were there, powers were there; potentiality was below, dynamic impulse was above.',
      translationHi:
        'उनकी चेतना की रश्मियाँ तिरछी फैल गईं—क्या कुछ नीचे था अथवा क्या कुछ ऊपर था? बीज धारण करने वाली शक्तियाँ प्रकट हुईं और महान् सामर्थ्य जागे; नीचे स्वधा (प्रकृति) थी और ऊपर प्रयति (चेतन पुरुष) था।',
      commentaryHi:
        'यहाँ सांख्य दर्शन के प्रकृति (स्वधा) और पुरुष (प्रयति) के मूल द्वैत-समन्वय का आद्यतम वैदिक संकेत मिलता है।',
    },
    {
      id: 'rv-10-129-6',
      verseNumber: 'मन्त्र ६ (१०.१२९.६)',
      sanskritDevanagari:
        'को अ॒द्धा वे॑द॒ क इ॒ह प्र वो॑च॒त्कुत॒ आजा॑ता॒ कुत॑ इ॒यं विसृ॑ष्टिः ।\nअ॒र्वाग्दे॒वा अ॒स्य वि॒सर्ज॑ने॒नाथा॒ को वे॑द यत॑ आब॒भूव॑ ॥ ६ ॥',
      sanskritTransliteration:
        'Kó addhā́ veda ká ihá prá vocat kúta ā́jātā kúta iyáṃ vísṛṣṭiḥ |\nArvā́g devā́ asyá visarjánenā́thā kó veda yáta ābabhū́va || 6 ||',
      translation:
        'Who really knows? Who will here proclaim it? Whence was it produced? Whence is this varied creation? The gods came later, after the creation of this universe. Who then knows whence it arose?',
      translationHi:
        'कौन यथार्थ में जानता है? कौन यहाँ इसका साक्षात् वर्णन कर सकता है? यह विविध सृष्टि कहाँ से उत्पन्न हुई? कहाँ से आई? देवगण भी इस विश्व-सृजन के पश्चात् प्रकट हुए हैं; अतः कौन जान सकता है कि यह कहाँ से आविष्ट हुआ?',
      commentaryHi:
        'यह मन्त्र किसी अन्धविश्वास को नहीं, अपितु सत्य की निर्भय, वैज्ञानिक एवं दार्शनिक जिज्ञासा को प्रतिष्ठित करता है।',
    },
    {
      id: 'rv-10-129-7',
      verseNumber: 'मन्त्र ७ (१०.१२९.७)',
      sanskritDevanagari:
        'इ॒यं विसृ॑ष्टि॒र्यत॑ आब॒भूव॒ यदि॑ वा द॒धे यदि॑ वा॒ न ।\nयो अ॒स्याध्य॑क्षः पर॒मे व्यो॑म॒न्त्सो अ॒ङ्ग वे॑द॒ यदि॑ वा॒ न वेद॑ ॥ ७ ॥',
      sanskritTransliteration:
        'Iyáṃ vísṛṣṭir yáta ābabhū́va yádi vā dadhé yádi vā ná |\nYó asyā́dhyakṣaḥ paramé vyòman tsó aṅgá veda yádi vā ná véda || 7 ||',
      translation:
        'This creation, whence it arose—whether it established itself or not—He who is its surveyor in highest heaven, he surely knows, or maybe even he knows not!',
      translationHi:
        'यह विविध सृष्टि जहाँ से भी उत्पन्न हुई—चाहे उसने स्वयं को स्थापित किया हो अथवा नहीं—जो परम व्योम में इसका सर्वोच्च अध्यक्ष है, हे प्रिय! वह अवश्य जानता है, अथवा शायद वह भी नहीं जानता!',
      commentaryHi:
        'ऋग्वेद का सर्वोच्च रहस्यवादी उद्घोष—सृष्टि के अन्तिम रहस्य के सम्मुख मानव बुद्धि का नत-मस्तक होना और असीम विस्मय में डूब जाना।',
    },
  ],

  'vanmaya-samaveda': [
      {
          "id": "sv-p-ag-1",
          "verseNumber": "पूर्वार्चिक १.१.१ · साम १",
          "section": "पूर्वार्चिक · १. आग्नेय काण्ड (प्रपाठक १ · अग्नि साम)",
          "sectionEn": "Pūrvārcika · 1. Āgneya Kāṇḍa (Prapāṭhaka 1 · Agni Sāmans)",
          "sanskritDevanagari": "अग्न॒ आ या॑हि वी॒तये॑ गृणा॒नो ह॒व्यदा॑तये ।\nनि होता॑ सत्सि ब॒र्हिषि॑ ॥ १ ॥",
          "sanskritTransliteration": "agna ā yāhi vītaye gṛṇāno havyadātaye |\nni hotā satsi barhiṣi || || 1 ||",
          "translation": "Come, Agni, lauded, to the feast; come to the offering of the gifts. As Priest be seated on the grass.",
          "translationHi": "हे अग्नि देव! आप हव्य भक्षण करने के लिए आगमन करें और देवों से समीप हव्य वहन करने के लिए स्तुति भाजन होकर होता रूप से कुश के ऊपर उपवेशन करें।",
          "padapatha": "अग्ने॑ । आ । या॒हि॒ । वी॒तये॑ । गृ॒णा॒नः । ह॒व्यऽदा॑तये । नि । होता॑ । स॒त्सि॒ । ब॒र्हिषि॑ ॥",
          "anvayaHi": "अग्ने॑ । आ । या॒हि॒ । वी॒तये॑ । गृ॒णा॒नः । ह॒व्यऽदा॑तये । नि । होता॑ । स॒त्सि॒ । ब॒र्हिषि॑ ॥",
          "samavedaRef": "पूर्वार्चिक १.१.१ · आग्नेय काण्ड (प्रपाठक १, दशति १.१) · साम १",
          "samavedaRefEn": "Pūrvārcika 1.1.1 · Āgneya Kāṇḍa (Prapāṭhaka 1, Daśati 1.1) · SV 1",
          "samavedaRefVerified": true,
          "rigvedaSourceRef": "ऋग्वेद ६.१६.१० (मण्डल ६ • सूक्त १६ • ऋचा १०)",
          "rigvedaSourceRefEn": "Ṛgveda 6.16.10 (Maṇḍala 6 • Sūkta 16 • Ṛk 10)",
          "rigvedaRefVerified": true,
          "arcika": "purvarchika",
          "kanda": "आग्नेय काण्ड",
          "kandaEn": "Āgneya Kāṇḍa",
          "gana": "ग्रामेगेय गान (आग्नेय पर्व · प्रथम साम)",
          "ganaEn": "Grāmegeya-gāna (Āgneya Opening Sāman)"
      },
      {
          "id": "sv-p-ag-2",
          "verseNumber": "पूर्वार्चिक १.१.२ · साम २",
          "section": "पूर्वार्चिक · १. आग्नेय काण्ड (प्रपाठक १ · अग्नि साम)",
          "sectionEn": "Pūrvārcika · 1. Āgneya Kāṇḍa (Prapāṭhaka 1 · Agni Sāmans)",
          "sanskritDevanagari": "त्वम॑ग्ने य॒ज्ञानां॒ होता॒ विश्वे॑षां हि॒तः ।\nदे॒वेभि॒र्मानु॑षे॒ जने॑ ॥ २ ॥",
          "sanskritTransliteration": "tvam agne yajñānāṁ hotā viśveṣāṁ hitaḥ |\ndevebhir mānuṣe jane || || 2 ||",
          "translation": "PRIEST of all sacrifices hast thou been appointed by the Gods, Agni, amid the race of man.",
          "translationHi": "हे अग्नि देव! आप सम्पूर्ण यज्ञ के होम निष्पादक हैं अथवा देवों के आह्वान कर्ता हैं। आप मनु सम्बन्धी मनुष्य के यज्ञ में देवों द्वारा होतृ कार्य में नियुक्त होवें।",
          "padapatha": "त्वम् । अ॒ग्ने॒ । य॒ज्ञाना॑म् । होता॑ । विश्वे॑षाम् । हि॒तः । दे॒वेभिः॑ । मानु॑षे । जने॑ ॥",
          "anvayaHi": "त्वम् । अ॒ग्ने॒ । य॒ज्ञाना॑म् । होता॑ । विश्वे॑षाम् । हि॒तः । दे॒वेभिः॑ । मानु॑षे । जने॑ ॥",
          "samavedaRef": "पूर्वार्चिक १.१.२ · आग्नेय काण्ड (प्रपाठक १, दशति १.२) · साम २",
          "samavedaRefEn": "Pūrvārcika 1.1.2 · Āgneya Kāṇḍa (Prapāṭhaka 1, Daśati 1.2) · SV 2",
          "samavedaRefVerified": true,
          "rigvedaSourceRef": "ऋग्वेद ६.१६.१ (मण्डल ६ • सूक्त १६ • ऋचा १)",
          "rigvedaSourceRefEn": "Ṛgveda 6.16.1 (Maṇḍala 6 • Sūkta 16 • Ṛk 1)",
          "rigvedaRefVerified": true,
          "arcika": "purvarchika",
          "kanda": "आग्नेय काण्ड",
          "kandaEn": "Āgneya Kāṇḍa",
          "gana": "ग्रामेगेय गान (आग्नेय पर्व)",
          "ganaEn": "Grāmegeya-gāna (Āgneya Parvan)"
      },
      {
          "id": "sv-p-ag-3",
          "verseNumber": "पूर्वार्चिक १.१.३ · साम ३",
          "section": "पूर्वार्चिक · १. आग्नेय काण्ड (प्रपाठक १ · अग्नि साम)",
          "sectionEn": "Pūrvārcika · 1. Āgneya Kāṇḍa (Prapāṭhaka 1 · Agni Sāmans)",
          "sanskritDevanagari": "अ॒ग्निं दू॒तं वृ॑णीमहे॒ होता॑रं वि॒श्ववे॑दसं ।\nअ॒स्य य॒ज्ञस्य॑ सु॒क्रतुं॑ ॥ ३ ॥",
          "sanskritTransliteration": "agniṁ dūtaṁ vṛṇīmahe hotāraṁ viśvavedasam |\nasya yajñasya sukratum || || 3 ||",
          "translation": "WE choose Agni the messenger, the herald, master of all wealth, Well skilled in this our sacrifice.",
          "translationHi": "देवदूत, देवाह्वानकारी, निखिल-सम्पत्संयुक्त और इस यज्ञ के सुसम्पादक अग्नि को हम भजते हैं।",
          "padapatha": "अ॒ग्निम् । दू॒तम् । वृ॒णी॒म॒हे॒ । होता॑रम् । वि॒श्वऽवे॑दसम् । अ॒स्य । य॒ज्ञस्य॑ । सु॒ऽक्रतु॑म् ॥",
          "anvayaHi": "अ॒ग्निम् । दू॒तम् । वृ॒णी॒म॒हे॒ । होता॑रम् । वि॒श्वऽवे॑दसम् । अ॒स्य । य॒ज्ञस्य॑ । सु॒ऽक्रतु॑म् ॥",
          "samavedaRef": "पूर्वार्चिक १.१.३ · आग्नेय काण्ड (प्रपाठक १, दशति १.३) · साम ३",
          "samavedaRefEn": "Pūrvārcika 1.1.3 · Āgneya Kāṇḍa (Prapāṭhaka 1, Daśati 1.3) · SV 3",
          "samavedaRefVerified": true,
          "rigvedaSourceRef": "ऋग्वेद १.१२.१ (मण्डल १ • सूक्त १२ • ऋचा १)",
          "rigvedaSourceRefEn": "Ṛgveda 1.12.1 (Maṇḍala 1 • Sūkta 12 • Ṛk 1)",
          "rigvedaRefVerified": true,
          "arcika": "purvarchika",
          "kanda": "आग्नेय काण्ड",
          "kandaEn": "Āgneya Kāṇḍa",
          "gana": "ग्रामेगेय गान (आग्नेय पर्व)",
          "ganaEn": "Grāmegeya-gāna (Āgneya Parvan)"
      },
      {
          "id": "sv-p-in-1",
          "verseNumber": "पूर्वार्चिक २.१.१ · साम ११५",
          "section": "पूर्वार्चिक · २. ऐन्द्र काण्ड (प्रपाठक २ · इन्द्र साम)",
          "sectionEn": "Pūrvārcika · 2. Aindra Kāṇḍa (Prapāṭhaka 2 · Indra Sāmans)",
          "sanskritDevanagari": "तद्वो॑ गाय सु॒ते सचा॑ पुरुहू॒ताय॒ सत्व॑ने ।\nशं यद्गवे॒ न शा॒किने॑ ॥ ११५ ॥",
          "sanskritTransliteration": "tad vo gāya sute sacā puruhūtāya satvane |\nśaṁ yad gave na śākine || || 115 ||",
          "translation": "Sing this, what time the juice is pressed, to him your Hero, Much-invoked, To please him as a mighty Steer.",
          "translationHi": "हे स्तोताओं! जिस प्रकार से घास गौ के लिए सुख दायक होती है, उसी प्रकार सोमरस के तैयार होने पर इन्द्र देव का सुख दायक स्तोत्र भी बहुसंख्यक लोगों के द्वारा वन्दनीय होता है। रिपुञ्जय इन्द्र देव के पास एकत्रित होकर गान करें।",
          "padapatha": "तत् । वः॒ । गा॒य॒ । सु॒ते । सचा॑ । पु॒रु॒ऽहू॒ताय॑ । सत्व॑ने । शम् । यत् । गवे॑ । न । शा॒किने॑ ॥",
          "anvayaHi": "तत् । वः॒ । गा॒य॒ । सु॒ते । सचा॑ । पु॒रु॒ऽहू॒ताय॑ । सत्व॑ने । शम् । यत् । गवे॑ । न । शा॒किने॑ ॥",
          "samavedaRef": "पूर्वार्चिक २.१.१ · ऐन्द्र काण्ड (प्रपाठक २, दशति १.१) · साम ११५",
          "samavedaRefEn": "Pūrvārcika 2.1.1 · Aindra Kāṇḍa (Prapāṭhaka 2, Daśati 1.1) · SV 115",
          "samavedaRefVerified": true,
          "rigvedaSourceRef": "ऋग्वेद ६.४५.२२ (मण्डल ६ • सूक्त ४५ • ऋचा २२)",
          "rigvedaSourceRefEn": "Ṛgveda 6.45.22 (Maṇḍala 6 • Sūkta 45 • Ṛk 22)",
          "rigvedaRefVerified": true,
          "arcika": "purvarchika",
          "kanda": "ऐन्द्र काण्ड",
          "kandaEn": "Aindra Kāṇḍa",
          "gana": "ग्रामेगेय गान (ऐन्द्र पर्व आरम्भ)",
          "ganaEn": "Grāmegeya-gāna (Aindra Parvan Opening)"
      },
      {
          "id": "sv-p-pv-1",
          "verseNumber": "पूर्वार्चिक ५.१.१ · साम ४६७",
          "section": "पूर्वार्चिक · ३. पवमान काण्ड (प्रपाठक ५ · पवमान सोम साम)",
          "sectionEn": "Pūrvārcika · 3. Pavamāna Kāṇḍa (Prapāṭhaka 5 · Soma Pavamāna Sāmans)",
          "sanskritDevanagari": "उ॒च्चा ते॑ जा॒तमंध॑सो दि॒वि षद्भूम्या द॑दे । उ॒ग्रं शर्म॒ महि॒ श्रवः॑ ॥ ४६७ ॥",
          "sanskritTransliteration": "uccā te jātam andhaso divi ṣad bhūmy ā dade |\nugraṁ śarma mahi śravaḥ || || 467 ||",
          "translation": "High is thy juice's birth: though set in heaven, on earth it hath obtained Strong sheltering power and great renown.",
          "translationHi": "हे सोम! आपके रस की उत्पत्ति स्वर्ग में हुई है। वहाँ प्राप्त होने वाले मंगलकारी सुख ओर पोषक अन्न हम पृथ्वी लोक में प्राप्त करते हैं।",
          "padapatha": "उ॒च्चा । ते॒ । जा॒तम् । अन्ध॑सः । दि॒वि । सत् । भूमिः॑ । आ । द॒दे॒ । उ॒ग्रम् । शर्म॑ । महि॑ । श्रवः॑ ॥",
          "anvayaHi": "उ॒च्चा । ते॒ । जा॒तम् । अन्ध॑सः । दि॒वि । सत् । भूमिः॑ । आ । द॒दे॒ । उ॒ग्रम् । शर्म॑ । महि॑ । श्रवः॑ ॥",
          "samavedaRef": "पूर्वार्चिक ५.१.१ · पवमान काण्ड (प्रपाठक ५, दशति १.१) · साम ४६७",
          "samavedaRefEn": "Pūrvārcika 5.1.1 · Pavamāna Kāṇḍa (Prapāṭhaka 5, Daśati 1.1) · SV 467",
          "samavedaRefVerified": true,
          "rigvedaSourceRef": "ऋग्वेद ९.६१.१० (मण्डल ९ • सूक्त ६१ • ऋचा १०)",
          "rigvedaSourceRefEn": "Ṛgveda 9.61.10 (Maṇḍala 9 • Sūkta 61 • Ṛk 10)",
          "rigvedaRefVerified": true,
          "arcika": "purvarchika",
          "kanda": "पवमान काण्ड",
          "kandaEn": "Pavamāna Kāṇḍa",
          "gana": "ग्रामेगेय गान (पवमान पर्व आरम्भ)",
          "ganaEn": "Grāmegeya-gāna (Pavamāna Parvan Opening)"
      },
      {
          "id": "sv-p-ar-1",
          "verseNumber": "पूर्वार्चिक ६.१.१ · साम ५८६",
          "section": "पूर्वार्चिक · ४. आरण्य काण्ड एवं महानाम्नी आर्चिक (प्रपाठक ६)",
          "sectionEn": "Pūrvārcika · 4. Āraṇya Kāṇḍa & Mahānāmnī Ārcika (Prapāṭhaka 6)",
          "sanskritDevanagari": "इंद्र॒ ज्येष्ठं॑ न॒ आ भ॑रँ॒ ओजि॑ष्ठं॒ पपु॑रि॒ श्रवः॑ ।\nयेने॒मे चि॑त्र वज्रहस्त॒ रोद॑सी॒ ओभे सु॑शिप्र॒ प्राः ॥ ५८६ ॥",
          "sanskritTransliteration": "indra jyeṣṭhaṁ na ā bharam̐ ojiṣṭham papuri śravaḥ |\nyeneme citra vajrahasta rodasī obhe suśipra prāḥ || || 586 ||",
          "translation": "O Indra, bring us name and fame, enriching, mightiest, excellent, Wherewith, O Wondrous God, fair-visored, thunder-armed, thou hast filled full this earth and heaven.",
          "translationHi": "हे शोभन हनु वाले और अद्भुत वज्र पाणि इन्द्र देव! जिस अन्न से आप स्वर्ग और पृथ्वी का पोषण करते हैं, हमारे पास वही प्रकृष्टतम, अत्यन्त बलवर्द्धक और पुष्टिकारक अन्न ले आयें।",
          "padapatha": "इन्द्र॑ । ज्येष्ठ॑म् । नः॒ । आ । भ॒र॒ । ओजि॑ष्ठम् । पपु॑रि । श्रवः॑ । येन॑ । इ॒मे इति॑ । चि॒त्र॒ । व॒ज्र॒ऽह॒स्त॒ । रोद॑सी॒ इति॑ । आ । उ॒भे इति॑ । सु॒ऽशि॒प्र॒ । प्राः ॥",
          "anvayaHi": "इन्द्र॑ । ज्येष्ठ॑म् । नः॒ । आ । भ॒र॒ । ओजि॑ष्ठम् । पपु॑रि । श्रवः॑ । येन॑ । इ॒मे इति॑ । चि॒त्र॒ । व॒ज्र॒ऽह॒स्त॒ । रोद॑सी॒ इति॑ । आ । उ॒भे इति॑ । सु॒ऽशि॒प्र॒ । प्राः ॥",
          "samavedaRef": "पूर्वार्चिक ६.१.१ · आरण्य काण्ड एवं महानाम्नी (प्रपाठक ६, दशति १.१) · साम ५८६",
          "samavedaRefEn": "Pūrvārcika 6.1.1 · Āraṇya Kāṇḍa & Mahānāmnī (Prapāṭhaka 6, Daśati 1.1) · SV 586",
          "samavedaRefVerified": true,
          "rigvedaSourceRef": "ऋग्वेद ६.४६.५ (मण्डल ६ • सूक्त ४६ • ऋचा ५)",
          "rigvedaSourceRefEn": "Ṛgveda 6.46.5 (Maṇḍala 6 • Sūkta 46 • Ṛk 5)",
          "rigvedaRefVerified": true,
          "arcika": "purvarchika",
          "kanda": "आरण्य काण्ड एवं महानाम्नी",
          "kandaEn": "Āraṇya Kāṇḍa & Mahānāmnī",
          "gana": "आरण्येगेय गान (आरण्य काण्ड आरम्भ)",
          "ganaEn": "Āraṇyageya-gāna (Āraṇya Kāṇḍa Opening)"
      },
      {
          "id": "sv-u-1-1",
          "verseNumber": "उत्तरार्चिक अ.१ तृच १.१ · साम ६५१",
          "section": "उत्तरार्चिक · अध्याय १ (प्रपाठक १–२ · दशरात्र एवं अग्नि-इन्द्र-पवमान तृच)",
          "sectionEn": "Uttarārcika · Adhyāya 1 (Prapāṭhakas 1–2 · Daśarātra Tṛcas)",
          "sanskritDevanagari": "उपा॑स्मै गायता नरः॒ पव॑माना॒येंद॑वे । अ॒भि दे॒वाँ इय॑क्षते ॥ ६५१ ॥",
          "sanskritTransliteration": "upāsmai gāyatā naraḥ pavamānāyendave |\nabhi devām̐ iyakṣate || || 651 ||",
          "translation": "SING forth to Indu, O ye men, to him who is purified, Fain to pay worship to the Gods.",
          "translationHi": "हे उपासकों! देव शक्तियों के लिए उन सोम देव का आवाहन करें। वह शीघ्र पधारेंगे।",
          "padapatha": "उप॑ । अ॒स्मै॒ । गा॒य॒त॒ । न॒रः॒ । पव॑मानाय । इन्द॑वे । अ॒भि । दे॒वान् । इय॑क्षते ॥",
          "anvayaHi": "उप॑ । अ॒स्मै॒ । गा॒य॒त॒ । न॒रः॒ । पव॑मानाय । इन्द॑वे । अ॒भि । दे॒वान् । इय॑क्षते ॥",
          "samavedaRef": "उत्तरार्चिक · अध्याय १ (प्रपाठक १–२, तृच १.१) · साम ६५१",
          "samavedaRefEn": "Uttarārcika · Adhyāya 1 (Prapāṭhakas 1–2, Tṛca 1.1) · SV 651",
          "samavedaRefVerified": true,
          "rigvedaSourceRef": "ऋग्वेद ९.११.१ (मण्डल ९ • सूक्त ११ • ऋचा १)",
          "rigvedaSourceRefEn": "Ṛgveda 9.11.1 (Maṇḍala 9 • Sūkta 11 • Ṛk 1)",
          "rigvedaRefVerified": true,
          "arcika": "uttararchika",
          "adhyaya": "अध्याय १",
          "adhyayaEn": "Adhyāya 1",
          "gana": "ऊहगान (उत्तरार्चिक आरम्भ तृच १)",
          "ganaEn": "Ūhagāna (Uttarārcika Opening Tṛca 1)"
      },
      {
          "id": "sv-u-6-124",
          "verseNumber": "उत्तरार्चिक अ.६ तृच ४२.१ · साम १४६२",
          "section": "उत्तरार्चिक · अध्याय ६ (प्रपाठक १२–१४ · अहीन यज्ञ एवं उक्थ्य-षोडशी साम तृच)",
          "sectionEn": "Uttarārcika · Adhyāya 6 (Prapāṭhakas 12–14 · Ahīna & Ukthya Tṛcas)",
          "sanskritDevanagari": "तत्स॑वि॒तुर्वरे॑ण्यं॒ भर्गो॑ दे॒वस्य॑ धीमहि ।\nधियो॒ यो नः॑ प्रचो॒दया॑त् ॥ १४६२ ॥",
          "sanskritTransliteration": "tat savitur vareṇyam bhargo devasya dhīmahi |\ndhiyo yo naḥ pracodayāt || || 1462 ||",
          "translation": "May we attain that excellent glory of Savitar the God: So May he stimulate our prayers.",
          "translationHi": "जो सविता हम लोगों की बुद्धि को प्रेरित करता है, सम्पूर्ण श्रुतियों में प्रसिद्ध उस द्योतमान जगत्स्रष्टा परमेश्वर के संभजनीय परब्रह्मात्मक तेज का हम लोग ध्यान करते हैं।",
          "padapatha": "तत् । स॒वि॒तुः । वरे॑ण्यम् । भर्गः॑ । दे॒वस्य॑ । धी॒म॒हि॒ । धियः॑ । यः । नः॒ । प्र॒ऽचो॒दया॑त् ॥",
          "anvayaHi": "तत् । स॒वि॒तुः । वरे॑ण्यम् । भर्गः॑ । दे॒वस्य॑ । धी॒म॒हि॒ । धियः॑ । यः । नः॒ । प्र॒ऽचो॒दया॑त् ॥",
          "samavedaRef": "उत्तरार्चिक · अध्याय ६ (प्रपाठक १२–१४, तृच ४२.१) · साम १४६२",
          "samavedaRefEn": "Uttarārcika · Adhyāya 6 (Prapāṭhakas 12–14, Tṛca 42.1) · SV 1462",
          "samavedaRefVerified": true,
          "rigvedaSourceRef": "ऋग्वेद ३.६२.१० (मण्डल ३ • सूक्त ६२ • ऋचा १०)",
          "rigvedaSourceRefEn": "Ṛgveda 3.62.10 (Maṇḍala 3 • Sūkta 62 • Ṛk 10)",
          "rigvedaRefVerified": true,
          "arcika": "uttararchika",
          "adhyaya": "अध्याय ६",
          "adhyayaEn": "Adhyāya 6",
          "gana": "ऊहगान (गायत्र साम · सावित्री तृच १)",
          "ganaEn": "Ūhagāna (Gāyatra Sāman · Sāvitrī Tṛca 1)"
      }
  ],

  'vanmaya-yajurveda': [
    {
      id: 'yv-34-1',
      verseNumber: 'शिवसङ्कल्प १ (३४.१)',
      sanskritDevanagari:
        'यज्जाग्र॑तो दू॒रमु॒दैति॒ दैवं॒ तदु॑ सु॒प्तस्य॒ तथै॒वेति॑ ।\nदू॒र॒ङ्ग॒मं ज्योति॑षां॒ ज्योति॒रेकं॒ तन्मे॒ मनः॑ शि॒वस॑ङ्क॒ल्पम॑स्तु ॥ १ ॥',
      sanskritTransliteration:
        'Yaj jāgrato dūram udaiti daivaṃ tad u suptasya tathaivaiti |\nDūraṅgamaṃ jyotiṣāṃ jyotir ekaṃ tan me manaḥ śiva-saṅkalpam astu || 1 ||',
      translation:
        'That divine mind which travels far when one is awake, and likewise departs when one is asleep—that far-reaching light of all lights—may that mind of mine be filled with auspicious, noble resolves.',
      translationHi:
        'जो मन जाग्रत् अवस्था में दूर-दूर तक चला जाता है और सुप्तावस्था में भी उसी प्रकार सूक्ष्म में विचरण करता है; जो समस्त इन्द्रिय-ज्योतियों की एकमात्र मूल ज्योति है—वह मेरा मन कल्याणकारी, पवित्र शिव-संकल्पों से युक्त हो।',
      commentaryHi: 'मन की चंचलता को शुभ और कल्याणकारी संकल्प की दिशा देना ही जीवन की सबसे बड़ी साधना है।',
    },
    {
      id: 'yv-34-2',
      verseNumber: 'शिवसङ्कल्प २ (३४.२)',
      sanskritDevanagari:
        'येन॒ कर्म्मा॑ण्य॒पसो॑ मनी॒षिणो॑ य॒ज्ञे कृ॒ण्वन्ति॑ वि॒दथे॑षु॒ धीराः॑ ।\nयद॑पू॒र्वं य॒क्षम॒न्तः प्र॒जानां॒ तन्मे॒ मनः॑ शि॒वस॑ङ्क॒ल्पम॑स्तु ॥ २ ॥',
      sanskritTransliteration:
        'Yena karmāṇy apaso manīṣiṇo yajñe kṛṇvanti vidatheṣu dhīrāḥ |\nYad apūrvaṃ yakṣam antaḥ prajānāṃ tan me manaḥ śiva-saṅkalpam astu || 2 ||',
      translation:
        'Whereby the wise, performing noble duties in sacred works, execute their tasks with steady intellect—that wondrous, unexampled inner power residing within all beings—may that mind of mine be filled with auspicious resolves.',
      translationHi:
        'जिस मन के द्वारा कर्मशील, धैर्यवान् ज्ञानी पुरुष समाज और राष्ट्र के महायज्ञों में कर्म करते हैं; जो समस्त प्रजाजनों के हृदय में अपूर्व पूज्य शक्ति के रूप में विद्यमान है—वह मेरा मन शिव-संकल्पों से परिपूर्ण हो।',
      commentaryHi: 'मनुष्य के समस्त महान् कर्म और निर्माण उसके मन की पवित्रता से ही सम्भव होते हैं।',
    },
    {
      id: 'yv-34-3',
      verseNumber: 'शिवसङ्कल्प ३ (३४.३)',
      sanskritDevanagari:
        'यत्प्र॒ज्ञान॑मु॒त चेतो॒ धृति॑श्च॒ यज्ज्योति॑र॒न्तर॒मृतं॑ प्र॒जासु॑ ।\nयस्मा॑न्न ऋ॒ते किञ्च॒न कर्म॑ क्रि॒यते॒ तन्मे॒ मनः॑ शि॒वस॑ङ्क॒ल्पम॑स्तु ॥ ३ ॥',
      sanskritTransliteration:
        'Yat prajñānam uta ceto dhṛtiś ca yaj jyotir antar amṛtaṃ prajāsu |\nYasmān na ṛte kiñcana karma kriyate tan me manaḥ śiva-saṅkalpam astu || 3 ||',
      translation:
        'That which is profound wisdom, intellect, and steadfast endurance; that which is the immortal light dwelling within all living beings; without which no action whatsoever is accomplished—may that mind of mine be filled with auspicious resolves.',
      translationHi:
        'जो मन प्रकृष्ट ज्ञान (प्रज्ञान), चेतना और धैर्य का केन्द्र है; जो समस्त प्राणियों के भीतर अमर प्रकाश स्वरूप है; जिसके बिना कोई भी कार्य सिद्ध नहीं हो सकता—वह मेरा मन सदा शुभ सङ्कल्पों से युक्त रहे।',
      commentaryHi: 'चेतो-धृति अर्थात् इच्छाशक्ति और धैर्य का संगम ही मन को अपराजेय बनाता है।',
    },
    {
      id: 'yv-34-4',
      verseNumber: 'शिवसङ्कल्प ४ (३४.४)',
      sanskritDevanagari:
        'येने॒दं भू॒तं भुव॑नं भवि॒ष्यत्परि॑गृहीतम॒मृते॑न॒ सर्व॑म् ।\nयेन॑ य॒ज्ञस्ता॒यते॑ स॒प्तहो॑ता॒ तन्मे॒ मनः॑ शि॒वस॑ङ्क॒ल्पम॑स्तु ॥ ४ ॥',
      sanskritTransliteration:
        'Yenedaṃ bhūtaṃ bhuvanaṃ bhaviṣyat parigṛhītam amṛtena sarvam |\nYena yajñas tāyate sapta-hotā tan me manaḥ śiva-saṅkalpam astu || 4 ||',
      translation:
        'Whereby this entire past, present, and future world is embraced by the immortal consciousness; whereby the sacred sacrifice with its seven offerings is expanded—may that mind of mine be filled with auspicious resolves.',
      translationHi:
        'जिस अमर मन के द्वारा भूत, वर्तमान और भविष्य की समस्त त्रिकाल घटनाओं का ज्ञान ग्रहण किया जाता है; जिसके द्वारा सात इन्द्रियों (हविदाताओं) से जीवन-यज्ञ विस्तृत होता है—वह मेरा मन शिव-संकल्प वाला बने।',
      commentaryHi: 'मन की कालजयी क्षमता—स्मृति से अतीत को और कल्पना से भविष्य को एक साथ देखना।',
    },
    {
      id: 'yv-34-5',
      verseNumber: 'शिवसङ्कल्प ५ (३४.५)',
      sanskritDevanagari:
        'यस्मि॒न्नृचः॒ साम॒ यजू॑ꣳषि॒ यस्मि॒न्प्रति॑ष्ठिता रथना॒भावि॑वा॒राः ।\nयस्मिं॑श्चि॒त्तꣳ सर्व॒मोतं॑ प्र॒जानां॒ तन्मे॒ मनः॑ शि॒वस॑ङ्क॒ल्पम॑स्तु ॥ ५ ॥',
      sanskritTransliteration:
        'Yasminn ṛcaḥ sāma yajūṃṣi yasmin pratiṣṭhitā rathanābhāv ivārāḥ |\nYasmiṃś cittaṃ sarvam otaṃ prajānāṃ tan me manaḥ śiva-saṅkalpam astu || 5 ||',
      translation:
        'In which the verses of Ṛg, Sāma, and Yajus are anchored like spokes fixed in the hub of a chariot wheel; in which all the thoughts of living beings are interwoven—may that mind of mine be filled with auspicious resolves.',
      translationHi:
        'जैसे रथ की नाभि में सारे आरे (तीलियाँ) जुड़े रहते हैं, वैसे ही जिस मन में ऋक्, साम और यजुर्मन्त्र प्रतिष्ठित हैं; जिसमें प्राणियों का सम्पूर्ण ज्ञान ताने-बाने की तरह गुंथा हुआ है—वह मेरा मन शिव-संकल्प वाला हो।',
      commentaryHi: 'मन को वेदों और विद्याओं की धुरी (नाभि) के रूप में देखा गया है।',
    },
    {
      id: 'yv-34-6',
      verseNumber: 'शिवसङ्कल्प ६ (३४.६)',
      sanskritDevanagari:
        'सु॒षा॒र॒थिरश्वा॑निव॒ यन्म॑नु॒ष्यान्नेनी॑यतेऽ॒भीशु॑भिर्वा॒जिन॑ इव ।\nहृत्प्र॑ति॒ष्ठं यद॒जिरं॒ जवि॑ष्ठं॒ तन्मे॒ मनः॑ शि॒वस॑ङ्क॒ल्पम॑स्तु ॥ ६ ॥',
      sanskritTransliteration:
        'Suṣārathir aśvān iva yan manuṣyān nenīyate’bhīśubhir vājina iva |\nHṛt-pratiṣṭhaṃ yad ajiraṃ javiṣṭhaṃ tan me manaḥ śiva-saṅkalpam astu || 6 ||',
      translation:
        'Just as an expert charioteer guides spirited horses with the reins, so does that mind guide human beings; seated in the heart, ageless and swiftest of all—may that mind of mine be filled with auspicious resolves.',
      translationHi:
        'जैसे एक कुशल सारथि लगाम के द्वारा तीव्रगामी घोड़ों को सही मार्ग पर ले जाता है, वैसे ही जो मन मनुष्य को संचालित करता है; जो हृदय में प्रतिष्ठित, अजर और सर्वाधिक वेगवान् है—वह मेरा मन शिव-संकल्पों (कल्याणकारी विचारों) से युक्त हो।',
      commentaryHi: 'आत्म-नियन्त्रण का सार्वकालिक उपदेश—मन की लगाम विवेक रूपी सारथि के हाथ में होनी चाहिए।',
    },
  ],

  'vanmaya-aranyakas': [
    {
      id: 'ar-ait-1',
      verseNumber: 'ऐतरेय आरण्यक २.१.४ (प्राण संवत्सर)',
      sanskritDevanagari:
        'प्राणो वाव संवत्सरः । प्राणेन हीमानि सर्वाणि भूतानि संवत्सरेण समेत्य विपरियन्ति ॥\nस य एतमेवं प्राणं संवत्सरं वेद न हास्य संवत्सर आत्तं भवति ।\nअथो यद्वाचेदं सर्वं तदन्तरेण प्राणः ॥ १ ॥',
      sanskritTransliteration:
        'Prāṇo vāva saṃvatsaraḥ | Prāṇena hīmāni sarvāṇi bhūtāni saṃvatsareṇa sametya vipariyanti ||\nSa ya etam evaṃ prāṇaṃ saṃvatsaraṃ veda na hāsya saṃvatsara āttaṃ bhavati |\nAtho yad vācedaṃ sarvaṃ tad antareṇa prāṇaḥ || 1 ||',
      translation:
        'Verily, Prāṇa (the cosmic life-breath) is the Year, the cyclical whole. By Prāṇa all these beings come together and by Prāṇa they depart. He who knows this Prāṇa as the cosmic cycle is never consumed by time. Whatsoever is spoken through speech, within it breathes Prāṇa.',
      translationHi:
        'निश्चय ही प्राण ही संवत्सर (सम्पूर्ण काल-चक्र) है। प्राण के द्वारा ही ये समस्त प्राणी उत्पन्न होते हैं और प्राण में ही लीन होते हैं। जो साधक इस प्राण को संवत्सर के रूप में जानता है, वह काल के बन्धन में नहीं बँधता। जो कुछ भी वाणी से अभिव्यक्त होता है, उस सब के भीतर प्राण ही चेतना बनकर प्रवाहित हो रहा है।',
      commentaryHi:
        'आरण्यक ग्रन्थ बाह्य ऋतु-चक्र (संवत्सर) और आन्तरिक श्वास-चक्र (प्राण) के अभेद का साक्षात्कार कराते हैं।',
    },
    {
      id: 'ar-ait-2',
      verseNumber: 'ऐतरेय आरण्यक २.३.२ (आत्म-विभूति)',
      sanskritDevanagari:
        'स यश्चायं पुरुषे यश्चासावादित्ये स एकः ।\nस य एवंवित् अस्माल्लोकात्प्रेत्य एतमन्नमयमात्मानमुपसंक्रामति ।\nएतं प्राणमयमात्मानमुपसंक्रामति एतं मनोमयमात्मानमुपसंक्रामति एतं विज्ञानमयमात्मानमुपसंक्रामति एतमानन्दमयमात्मानमुपसंक्रामति ॥ २ ॥',
      sanskritTransliteration:
        'Sa yaś cāyaṃ puruṣe yaś cāsāv āditye sa ekaḥ |\nSa ya evaṃvit asmāl lokāt pretya etam annamayam ātmānam upasaṃkrāmati |\nEtaṃ prāṇamayam ātmānam upasaṃkrāmati etaṃ manomayam ātmānam upasaṃkrāmati etaṃ vijñānamayam ātmānam upasaṃkrāmati etam ānandamayam ātmānam upasaṃkrāmati || 2 ||',
      translation:
        'He who is here in the human person, and He who is yonder in the Sun—He is One. Knowing thus, transcending the conditioned world, one traverses the sheaths of food, vital breath, mind, intellect, and attains the Self of pure Bliss.',
      translationHi:
        'जो यह चैतन्य पुरुष (मनुष्य) के भीतर स्थित है और जो वह तेजस्वी आदित्य (सूर्य) के भीतर स्थित है—वह दोनों एक ही हैं। जो साधक इस सत्य को जानता है, वह अन्नमय, प्राणमय, मनोमय और विज्ञानमय स्तरों का अतिक्रमण करके परम आनन्दमय आत्म-स्वरूप में प्रतिष्ठित हो जाता है।',
      commentaryHi:
        'व्यष्टि (पिण्ड) और समष्टि (ब्रह्माण्ड) की एकता तथा पञ्चकोश-विवेक का मूल आरण्यक स्रोत।',
    },
    {
      id: 'ar-taitt-1',
      verseNumber: 'तैत्तिरीय आरण्यक १०.११.१ (नारायण सूक्तम्)',
      sanskritDevanagari:
        'सहस्रशीर्षं देवं विश्वाक्षं विश्वशम्भुवम् ।\nविश्वं नारायणं देवमक्षरं परमं पदम् ॥ ३ ॥\nविश्वतः परमान्नित्यं विश्वं नारायणꣳ हरिम् ।\nविश्वमेवेदं पुरुषस्तद्विश्वमुपजीवति ॥ ४ ॥',
      sanskritTransliteration:
        'Sahasra-śīrṣaṃ devaṃ viśvākṣaṃ viśva-śambhuvam |\nViśvaṃ nārāyaṇaṃ devam akṣaraṃ paramaṃ padam || 3 ||\nViśvataḥ paramān nityaṃ viśvaṃ nārāyaṇaṃ harim |\nViśvam evedaṃ puruṣas tad viśvam upajīvati || 4 ||',
      translation:
        'Thousand-headed is the shining Supreme, all-seeing, the source of universal auspiciousness. The universe itself is Nārāyaṇa, the imperishable highest abode. Transcending the cosmos yet immanent within it, this entire universe lives and breathes in that Supreme Puruṣa.',
      translationHi:
        'अनन्त शीर्ष और सर्वत्र नेत्रों वाले, विश्व का कल्याण करने वाले, अविनाशी परम पद स्वरूप भगवान् नारायण ही यह सम्पूर्ण विश्व हैं। विश्व से परे और नित्य विद्यमान उस परम पुरुष के आश्रय से ही यह समग्र जगत् जीवित और स्पन्दित है।',
      commentaryHi:
        'तैत्तिरीय आरण्यक का प्रख्यात नारायण सूक्त सम्पूर्ण विश्व को परमात्मा का ही प्रत्यक्ष शरीर घोषित करता है।',
    },
    {
      id: 'ar-taitt-2',
      verseNumber: 'तैत्तिरीय आरण्यक १०.१३.२ (अन्तर्हृदय आकाश)',
      sanskritDevanagari:
        'दह्रं विपाप्मं परवेश्मभूतं यत्पुण्डरीकं पुरमध्यसꣳस्थम् ।\nतत्रापि दह्रं गगनं विशोकस्तस्मिन् यदन्तस्तदुपासितव्यम् ॥ ५ ॥',
      sanskritTransliteration:
        'Dahraṃ vipāpmaṃ para-veśma-bhūtaṃ yat puṇḍarīkaṃ pura-madhya-saṃstham |\nTatrāpi dahraṃ gaganaṃ viśokas tasmin yad antas tad upāsitavyam || 5 ||',
      translation:
        'Subtle, sinless, the supreme dwelling place, is the lotus situated in the center of the citadel of the body. Within it is the subtle, sorrowless ether (Cid-Ākāśa); That which abides within it is to be meditated upon.',
      translationHi:
        'इस देह-रूपी नगरी के मध्य में जो सूक्ष्म, निष्पाप और परमात्मा का परम धाम रूपी हृदय-कमल स्थित है, उसके भीतर भी एक सूक्ष्म और शोक-रहित चिदाकाश (दहराकाश) है। उस आकाश के भीतर जो आत्म-तत्त्व विराजमान है, उसी की उपासना करनी चाहिए।',
      commentaryHi:
        'अरण्य-साधना की सर्वोच्च विधि "दहर-विद्या"—हृदय के भीतरी चिदाकाश में परमात्मा का साक्षात्कार।',
    },
    {
      id: 'ar-taitt-3',
      verseNumber: 'तैत्तिरीय आरण्यक १०.६३.१ (अन्तर्यज्ञ)',
      sanskritDevanagari:
        'तस्यैवं विदुषो यज्ञस्यात्मा यजमानः श्रद्धा पत्नी शरीरमिध्ममुरो वेदिर्लोमानि बर्हिर्वेदाः शिखा हृदयं यूपः काम आज्यं मन्युः पशुस्तपोऽग्निः ॥ ६ ॥',
      sanskritTransliteration:
        'Tasyaivaṃ viduṣo yajñasyātmā yajamānaḥ śraddhā patnī śarīram idhmam uro vedir lomāni barhir vedāḥ śikhā hṛdayaṃ yūpaḥ kāma ājyaṃ manyuḥ paśus tapo’gniḥ || 6 ||',
      translation:
        'For the knower who performs the inner sacrifice: the Self is the sacrificer, faith is the consort, the body is the sacred fuel, the chest is the altar, the heart is the sacrificial post, desire is the clarified butter, anger is the animal offered, and austerity is the sacred fire.',
      translationHi:
        'इस आत्म-यज्ञ को जानने वाले ज्ञानी साधक के लिए: आत्मा ही यजमान है, श्रद्धा ही धर्मपत्नी है, शरीर ही समिधा (ईंधन) है, वक्षःस्थल ही वेदी है, हृदय ही यज्ञ-स्तम्भ है, कामनाएँ ही घृत हैं, क्रोध ही बलि-पशु है और तपश्चर्या ही पावन अग्नि है।',
      commentaryHi:
        'बाह्य कर्मकाण्ड को पूर्णतः आन्तरिक योग और आत्म-शोधन में रूपान्तरित करने वाला आरण्यक का अमर उद्घोष।',
    },
  ],

  ...UPANISHAD_VERSES_MAP,

  'vanmaya-shad-darshana': [
    {
      id: 'sd-sankhya-1',
      verseNumber: 'सांख्य दर्शन (कारिका १)',
      sanskritDevanagari:
        'दुःखत्रयाभिघाताज्जिज्ञासा तदपघातके हेतौ ।\nदृष्टे सापार्था चेन्नैकान्त्यात्यन्ततोऽभावात् ॥ १ ॥',
      sanskritTransliteration:
        'Duḥkha-trayābhighātāj jijñāsā tad-apaghātake hetau |\nDṛṣṭe sāpārthā cen naikāntyātyantato’bhāvāt || 1 ||',
      translation:
        'Due to the affliction of the threefold suffering (internal, environmental, cosmic), there arises the inquiry into the means of terminating it. If it be said that visible means suffice, it is not so, because they lack absolute certainty and permanence.',
      translationHi:
        'तीन प्रकार के दुःखों (आध्यात्मिक, आधिभौतिक, आधिदैविक) की निरन्तर चोट पड़ने से उनके पूर्ण विनाश के उपाय की जिज्ञासा उत्पन्न होती है। यदि कोई कहे कि लौकिक उपायों से दुःख मिट जाता है, तो ऐसा नहीं है; क्योंकि लौकिक उपाय न एकान्त (निश्चित) हैं और न अत्यन्त (सदा के लिए)।',
      commentaryHi: 'कपिल मुनि का सांख्य जीवन के यथार्थ दुःख से आरम्भ होकर मोक्ष तक की वैज्ञानिक मीमांसा करता है।',
    },
    {
      id: 'sd-sankhya-2',
      verseNumber: 'सांख्य दर्शन (कारिका ३)',
      sanskritDevanagari:
        'मूलप्रकृतिरविकृतिर्महदाद्याः प्रकृतिविकृतयः सप्त ।\nषोडशकस्तु विकारो न प्रकृतिर्न विकृतिः पुरुषः ॥ ३ ॥',
      sanskritTransliteration:
        'Mūlaprakṛtir avikṛtir mahad-ādyāḥ prakṛti-vikṛtayaḥ sapta |\nṢoḍaśakas tu vikāro na prakṛtir na vikṛtiḥ puruṣaḥ || 3 ||',
      translation:
        'Root Nature is uncaused; the seven beginning with Intellect are both cause and effect; the sixteen are mere modifications; the conscious Spirit (Puruṣa) is neither cause nor effect.',
      translationHi:
        'मूल प्रकृति किसी का विकार (कार्य) नहीं है; महत्तत्त्व (बुद्धि) आदि सात तत्त्व कारण भी हैं और कार्य भी; सोलह तत्त्व (मन, दस इन्द्रियाँ, पाँच महाभूत) केवल विकार हैं; और पुरुष (साक्षी आत्मा) न किसी का कारण है और न किसी का कार्य।',
      commentaryHi: '२४ जड़ तत्त्वों और २५वें चेतन पुरुष के विवेक द्वारा मुक्ति का सांख्य प्रतिपादन।',
    },
    {
      id: 'sd-yoga-1',
      verseNumber: 'योग दर्शन (सूत्र १.१-२)',
      sanskritDevanagari:
        'अथ योगानुशासनम् ॥ १.१ ॥\nयोगश्चित्तवृत्तिनिरोधः ॥ १.२ ॥\nतदा द्रष्टुः स्वरूपेऽवस्थानम् ॥ १.३ ॥',
      sanskritTransliteration:
        'Atha yogānuśāsanam || 1.1 ||\nYogaś citta-vṛtti-nirodhaḥ || 1.2 ||\nTadā draṣṭuḥ svarūpe’vasthānam || 1.3 ||',
      translation:
        'Now begins the authentic discipline of Yoga. Yoga is the intentional stilling of the fluctuations of consciousness. Then the Witness abides established in its true essential nature.',
      translationHi:
        'अब योग का प्रामाणिक अनुशासन आरम्भ होता है। चित्त की समस्त वृत्तियों (विचार-तरंगों) का पूर्ण निरोध ही योग है। उस समय द्रष्टा (साक्षी आत्मा) अपने वास्तविक स्वरूप में प्रतिष्ठित हो जाता है।',
      commentaryHi: 'महर्षि पतञ्जलि का यह सूत्र चित्त की चंचलता को शान्त कर आत्मा के आत्म-साक्षात्कार का द्वार खोलता है।',
    },
    {
      id: 'sd-nyaya-1',
      verseNumber: 'न्याय दर्शन (सूत्र १.१.१)',
      sanskritDevanagari:
        'प्रमाणप्रमेयसंशयप्रयोजनदृष्टान्तसिद्धान्तावयवतर्कनिर्णयवादजल्पवितण्डाहेत्वाभासच्छलजातिनिग्रहस्थानानां तत्त्वज्ञानान्निःश्रेयसाधिगमः ॥ १.१.१ ॥',
      sanskritTransliteration:
        'Pramāṇa-prameya-saṃśaya-prayojana-dṛṣṭānta-siddhāntāvayava-tarka-nirṇaya-vāda-jalpa-vitaṇḍā-hetvābhāsa-chala-jāti-nigrahasthānānāṃ tattva-jñānān niḥśreyasādhigamaḥ || 1.1.1 ||',
      translation:
        'Supreme liberation (Niḥśreyasa) is attained through the accurate knowledge of the sixteen epistemological categories: means of knowledge, objects of knowledge, doubt, purpose, example, established doctrine, syllogistic members, hypothetical reasoning, ascertainment, discussion, sophistry, cavil, fallacies, quibble, futile rejoinder, and clinchers.',
      translationHi:
        'प्रमाण, प्रमेय, संशय, प्रयोजन, दृष्टान्त, सिद्धान्त, अवयव, तर्क, निर्णय, वाद, जल्प, वितण्डा, हेत्वाभास, छल, जाति और निग्रहस्थान—इन सोलह पदार्थों के यथार्थ तत्त्वज्ञान से मोक्ष (निःश्रेयस) की प्राप्ति होती है।',
      commentaryHi: 'न्याय दर्शन बुद्धि को तर्क-शुद्ध बनाकर असत्य के भ्रम से मुक्त करता है।',
    },
    {
      id: 'sd-vaisheshika-1',
      verseNumber: 'वैशेषिक दर्शन (सूत्र १.१.१-२, ४)',
      sanskritDevanagari:
        'अथातो धर्मं व्याख्यास्यामः ॥ १.१.१ ॥\nयतोऽभ्युदयनिःश्रेयससिद्धिः स धर्मः ॥ १.१.२ ॥\nद्रव्यगुणकर्मसामान्यविशेषसमवायानां पदार्थानां साधर्म्यवैधर्म्याभ्यां तत्त्वज्ञानान्निःश्रेयसम् ॥ १.१.४ ॥',
      sanskritTransliteration:
        'Athāto dharmaṃ vyākhyāsyāmaḥ || 1.1.1 ||\nYato’bhyudaya-niḥśreyasa-siddhiḥ sa dharmaḥ || 1.1.2 ||\nDravya-guṇa-karma-sāmānya-viśeṣa-samavāyānāṃ padārthānāṃ sādharmya-vaidharmyābhyāṃ tattva-jñānān niḥśreyasam || 1.1.4 ||',
      translation:
        'Now we shall expound Dharma. That from which follow both worldly elevation (Abhyudaya) and supreme liberation (Niḥśreyasa) is Dharma. Liberation arises from the true knowledge of the six fundamental categories: substance, quality, motion, universality, particularity, and inherence.',
      translationHi:
        'अब हम धर्म की व्याख्या करेंगे। जिससे लौकिक उन्नति (अभ्युदय) और पारमार्थिक मोक्ष (निःश्रेयस) दोनों की सिद्धि हो, वही धर्म है। द्रव्य, गुण, कर्म, सामान्य, विशेष और समवाय—इन छह पदार्थों के साधर्म्य व वैधर्म्य के यथार्थ ज्ञान से मोक्ष की प्राप्ति होती है।',
      commentaryHi: 'महर्षि कणाद का वैशेषिक दर्शन: परमाणुवाद और भौतिक पदार्थों के सूक्ष्म वर्गीकरण द्वारा सत्य का अन्वेषण।',
    },
    {
      id: 'sd-mimamsa-1',
      verseNumber: 'पूर्वमीमांसा दर्शन (जैमिनि सूत्र १.१.१-२)',
      sanskritDevanagari:
        'अथातो धर्मजिज्ञासा ॥ १.१.१ ॥\nचोदनालक्षणोऽर्थो धर्मः ॥ १.१.२ ॥',
      sanskritTransliteration:
        'Athāto dharma-jijñāsā || 1.1.1 ||\nCodanā-lakṣaṇo’rtho dharmaḥ || 1.1.2 ||',
      translation:
        'Now, therefore, the inquiry into sacred duty (Dharma). Dharma is that purposeful, auspicious reality indicated and enjoined by Vedic revelation and ethical imperative.',
      translationHi:
        'अब यहाँ से धर्म की जिज्ञासा आरम्भ होती है। वेद-वाक्यों की प्रेरणा (चोदना) द्वारा लक्षित होने वाला कल्याणकारी कर्तव्य और सत्य ही धर्म है।',
      commentaryHi: 'महर्षि जैमिनि की पूर्वमीमांसा: शब्द-प्रमाण, भाषा-दर्शन और कर्तव्य-कर्म के नियम का गहन विश्लेषण।',
    },
    {
      id: 'sd-vedanta-1',
      verseNumber: 'वेदान्त दर्शन (ब्रह्मसूत्र १.१.१-२)',
      sanskritDevanagari:
        'अथातो ब्रह्मजिज्ञासा ॥ १.१.१ ॥\nजन्माद्यस्य यतः ॥ १.१.२ ॥',
      sanskritTransliteration:
        'Athāto brahma-jijñāsā || 1.1.1 ||\nJanmādy asya yataḥ || 1.1.2 ||',
      translation:
        'Now, therefore, arises the inquiry into Brahman. From whom the origin, sustenance, and dissolution of this universe proceed.',
      translationHi:
        'अब (चित्त-शुद्धि के उपरान्त) परब्रह्म की जिज्ञासा की जाती है। जिससे इस सम्पूर्ण विश्व की उत्पत्ति, स्थिति और प्रलय होता है, वही ब्रह्म है।',
      commentaryHi: 'समस्त भारतीय दर्शन का चरमोत्कर्ष—उस मूल अद्वैत तत्त्व की खोज जो सबका स्रोत और विश्राम है।',
    },
  ],

  'vanmaya-bhagavad-gita': [
    {
      id: 'bg-15-1',
      verseNumber: 'गीता १५.१',
      sanskritDevanagari:
        'श्रीभगवानुवाच —\nऊर्ध्वमूलमधःशाखमश्वत्थं प्राहुरव्ययम् ।\nछन्दांसि यस्य पर्णानि यस्तं वेद स वेदवित् ॥ १ ॥',
      sanskritTransliteration:
        'Śrī-bhagavān uvāca —\nŪrdhva-mūlam adhaḥ-śākham aśvatthaṃ prāhur avyayam |\nChandāṃsi yasya parṇāni yas taṃ veda sa veda-vit || 1 ||',
      translation:
        'The Blessed Lord said: They speak of an imperishable Aśvattha (peepal tree) with roots above and branches below, whose leaves are the Vedic hymns. He who knows this tree is a knower of the Vedas.',
      translationHi:
        'श्रीभगवान् बोले: ऊपर की ओर मूल (परमात्मा) वाले और नीचे की ओर शाखाओं (संसार) वाले जिस संसार-वृक्ष को अविनाशी कहते हैं, वेद जिसके पत्ते हैं; जो उस वृक्ष को तत्त्व से जानता है, वही सच्चा वेदवित् (वेदों का ज्ञाता) है।',
      commentaryHi: 'संसार को एक विशाल उल्टे वृक्ष की उपमा दी गई है, जिसका मूल स्वयं परम ब्रह्म है।',
    },
    {
      id: 'bg-15-2',
      verseNumber: 'गीता १५.२',
      sanskritDevanagari:
        'अधश्चोर्ध्वं प्रसृतास्तस्य शाखा गुणप्रवृद्धा विषयप्रवालाः ।\nअधश्च मूलान्यनुसन्ततानि कर्मानुबन्धीनि मनुष्यलोके ॥ २ ॥',
      sanskritTransliteration:
        'Adhaś cordhvaṃ prasṛtās tasya śākhā guṇa-pravṛddhā viṣaya-pravālāḥ |\nAdhaś ca mūlāny anusantatāni karmānubandhīni manuṣya-loke || 2 ||',
      translation:
        'Downwards and upwards extend its branches, nourished by the three gunas, with sense-objects as tender twigs; downwards in the human world extend the roots of action and desire.',
      translationHi:
        'उस संसार-वृक्ष की शाखाएँ तीनों गुणों (सत्त्व, रज, तम) द्वारा पोषित होकर ऊपर-नीचे सर्वत्र फैली हुई हैं, विषय-भोग जिसके अंकुर हैं; और नीचे मनुष्य-लोक में कर्मों के बन्धन बाँधने वाली वासना रूपी जड़ें फैली हुई हैं।',
      commentaryHi: 'गुण और वासनाएँ ही मनुष्य को कर्म-बन्धन में बाँधे रखती हैं।',
    },
    {
      id: 'bg-15-3',
      verseNumber: 'गीता १५.३',
      sanskritDevanagari:
        'न रूपमस्येह तथोपलभ्यते नान्तो न चादिर्न च संप्रतिष्ठा ।\nअश्वत्थमेनं सुविरूढमूलमसङ्गशस्त्रेण दृढेन छित्त्वा ॥ ३ ॥',
      sanskritTransliteration:
        'Na rūpam asyeha tathopalabhyate nānto na cādir na ca saṃpratiṣṭhā |\nAśvattham enaṃ suvirūḍha-mūlam asaṅga-śastreṇa dṛḍhena chittvā || 3 ||',
      translation:
        'Its true form is not perceived here in this world, neither its end, nor its beginning, nor its foundation. Having severed this deep-rooted tree with the resolute axe of non-attachment...',
      translationHi:
        'इस संसार-वृक्ष का यथार्थ स्वरूप यहाँ विचार करने पर नहीं मिलता—न इसका कोई अन्त है, न आदि है और न आधार है। इस दृढ़ मूलों वाले अश्वत्थ वृक्ष को वैराग्य (असङ्गता) रूपी सुदृढ़ कुल्हाड़े से काटकर...',
      commentaryHi: 'आसक्ति और मोह के वृक्ष को केवल अनासक्ति (असङ्ग-शस्त्र) से ही काटा जा सकता है।',
    },
    {
      id: 'bg-15-4',
      verseNumber: 'गीता १५.४',
      sanskritDevanagari:
        'ततः पदं तत्परिमार्गितव्यं यस्मिन्गता न निवर्तन्ति भूयः ।\nतमेव चाद्यं पुरुषं प्रपद्ये यतः प्रवृत्तिः प्रसृता पुराणी ॥ ४ ॥',
      sanskritTransliteration:
        'Tataḥ padaṃ tat parimārgitavyaṃ yasmin gatā na nivartanti bhūyaḥ |\nTam eva cādyaṃ puruṣaṃ prapadye yataḥ pravṛttiḥ prasṛtā purāṇī || 4 ||',
      translation:
        'Then that supreme goal must be sought, having attained which one never returns again: “I seek refuge in that primal Being alone from whom this ancient manifestation streamed forth.”',
      translationHi:
        'तदनन्तर उस परम पद की खोज करनी चाहिए, जिसको प्राप्त होकर मनुष्य फिर संसार में नहीं लौटते। यह भाव दृढ़ करना चाहिए: "मैं उसी आदि-पुरुष परमात्मा की शरण ग्रहण करता हूँ, जिससे यह पुरातन सृष्टि-प्रवृत्ति विस्तृत हुई है।"',
      commentaryHi: 'परम पद की प्राप्ति और अहंकार का पूर्ण समर्पण ही मोक्ष का मार्ग है।',
    },
    {
      id: 'bg-15-6',
      verseNumber: 'गीता १५.६',
      sanskritDevanagari:
        'न तद्भासयते सूर्यो न शशाङ्को न पावकः ।\nयद्गत्वा न निवर्तन्ते तद्धाम परमं मम ॥ ६ ॥',
      sanskritTransliteration:
        'Na tad bhāsayate sūryo na śaśāṅko na pāvakaḥ |\nYad gatvā na nivartante tad dhāma paramaṃ mama || 6 ||',
      translation:
        'Neither the sun illumines that, nor the moon, nor fire. Having gone whither they do not return—that is My supreme abode.',
      translationHi:
        'उस परम पद को न सूर्य प्रकाशित कर सकता है, न चन्द्रमा और न अग्नि। जहाँ पहुँचकर साधक फिर लौटकर नहीं आते, वही मेरा परम धाम है।',
      commentaryHi: 'भौतिक प्रकाश से परे स्वयं-प्रकाश चेतन सत्ता का साक्षात्कार।',
    },
    {
      id: 'bg-15-7',
      verseNumber: 'गीता १५.७',
      sanskritDevanagari:
        'ममैवांशो जीवलोके जीवभूतः सनातनः ।\nमनःषष्ठानीन्द्रियाणि प्रकृतिस्थानि कर्षति ॥ ७ ॥',
      sanskritTransliteration:
        'Mamaivāṃśo jīva-loke jīva-bhūtaḥ sanātanaḥ |\nManaḥ-ṣaṣṭhānīndriyāṇi prakṛti-sthāni karṣati || 7 ||',
      translation:
        'An eternal portion of My own self, having become a living soul in this mortal world, draws to itself the five senses and mind as the sixth, which abide in nature.',
      translationHi:
        'इस देह-रूपी जीवलोक में यह जीवात्मा मेरा ही सनातन अंश है; वही प्रकृति में स्थित मन और पाँचों इन्द्रियों को आकर्षित कर अपने साथ धारण करता है।',
      commentaryHi: 'प्रत्येक जीव में स्थित चैतन्य ईश्वर का ही अविनाशी अंश है।',
    },
    {
      id: 'bg-15-15',
      verseNumber: 'गीता १५.१५',
      sanskritDevanagari:
        'सर्वस्य चाहं हृदि सन्निविष्टो मत्तः स्मृतिर्ज्ञानमपोहनं च ।\nवेदैश्च सर्वैरहमेव वेद्यो वेदान्तकृद्वेदविदेव चाहम् ॥ १५ ॥',
      sanskritTransliteration:
        'Sarvasya cāhaṃ hṛdi sanniviṣṭo mattaḥ smṛtir jñānam apohanaṃ ca |\nVedaiś ca sarvair aham eva vedyo vedānta-kṛd veda-vid eva cāham || 15 ||',
      translation:
        'And I am seated in the heart of all beings; from Me arise memory, knowledge, and their loss. By all the Vedas, I alone am to be known; I am the author of the Vedānta and the knower of the Vedas.',
      translationHi:
        'मैं ही समस्त प्राणियों के हृदय में अन्तर्यामी रूप से स्थित हूँ। मुझसे ही स्मृति, ज्ञान और विस्मृति (संशय-निवारण) होते हैं। समस्त वेदों द्वारा मैं ही जानने योग्य हूँ; और वेदान्त का रचयिता तथा वेदों का यथार्थ ज्ञाता भी मैं ही हूँ।',
      commentaryHi: 'भगवान् श्रीकृष्ण का सर्वान्तर्यामी एवं वेदान्त-प्रतिपाद्य परम स्वरूप।',
    },
    {
      id: 'bg-2-47',
      verseNumber: 'गीता २.४७ (कर्मयोग)',
      sanskritDevanagari:
        'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥ ४७ ॥',
      sanskritTransliteration:
        'Karmaṇy evādhikāras te mā phaleṣu kadācana |\nMā karma-phala-hetur bhūr mā te saṅgo’stv akarmaṇi || 47 ||',
      translation:
        'Your right is to action alone, never to its fruits. Let not the fruit of action be your motive, nor let your attachment be to inaction.',
      translationHi:
        'तुम्हारा अधिकार केवल कर्म करने में ही है, उसके फलों में कभी नहीं। अतः तुम कर्मफल के प्रेरक मत बनो और न ही तुम्हारी अकर्मण्यता (आलस्य) में प्रीति हो।',
      commentaryHi: 'गीता का अमर कर्मयोग—परिणाम के भय और लोभ से मुक्त होकर वर्तमान कर्तव्य का सर्वश्रेष्ठ सम्पादन।',
    },
  ],

  'vanmaya-vasistha-gita': [
    {
      id: 'vg-1-1',
      verseNumber: '१.१ (मङ्गलाचरण १.१.१)',
      sanskritDevanagari:
        'यतः सर्वाणि भूतानि प्रतिभान्ति स्थितानि च ।\nयत्रैवोपशमं यान्ति तस्मै सत्यात्मने नमः ॥ १ ॥',
      sanskritTransliteration:
        'yataḥ sarvāṇi bhūtāni pratibhānti sthitāni ca |\nyatraivopaśamaṃ yānti tasmai satyātmane namaḥ ||',
      translation:
        'Salutations to that Supreme Self, the sole Reality, from whom all beings shine forth and abide, and into whom alone they ultimately subside.',
      translationHi:
        'जिन परम सत्यस्वरूप परमात्मा से ये समस्त प्राणी और जगत् भासित होते हैं, जिनमें स्थित रहते हैं तथा जिनमें ही अन्ततः लीन हो जाते हैं, उन सत्यात्मा परब्रह्म को नमस्कार है।',
      commentaryHi: 'योगवासिष्ठ का मङ्गलाचरण: सृष्टि, स्थिति और लय का एकमात्र अधिष्ठान शुद्ध सत् परब्रह्म है।',
    },
    {
      id: 'vg-1-9',
      verseNumber: '१.९ (सूत्रार्थ १.३.६)',
      sanskritDevanagari:
        'दृश्यं नास्तीति बोधेन मनसो दृश्यमार्जनम् ।\nसंपन्नं चेत्तदुत्पन्ना परा निर्वाणनिर्वृतिः ॥ ६ ॥',
      sanskritTransliteration:
        'dṛśyaṃ nāstīti bodhena manaso dṛśyamārjanam |\nsaṃpannaṃ cettadutpannā parā nirvāṇanirvṛtiḥ ||',
      translation:
        'When through the clear realization that “the seen world has no independent reality” the mind is cleansed of all objective impressions, then arises the supreme peace of Nirvāṇa.',
      translationHi:
        '‘दृश्य जगत् की कोई स्वतन्त्र सत्ता नहीं है’—इस बोध से जब मन से समस्त दृश्य-वासनाओं का मार्जन हो जाता है, तब परम शान्तिमयी निर्वाण-अवस्था प्रकट होती है।',
      commentaryHi: 'दृश्य का बोधपूर्वक मार्जन ही परम निर्वाण-शान्ति का सीधा द्वार है।',
    },
    {
      id: 'vg-5-6',
      verseNumber: '५.६ (स्थिति प्रकरण ४.३७.६)',
      sanskritDevanagari:
        'न चेदं सदसन्नेदं तत्स्थातत्स्थतया चितः ।\nनातिरिक्तातिरिक्ता च कटकादिषु हेमता ॥ ६ ॥',
      sanskritTransliteration:
        'na cedaṃ sadasannedaṃ tatsthātatsthatayā citaḥ |\nnātiriktātiriktā ca kaṭakādiṣu hematā ||',
      translation:
        'This world is neither real nor utterly unreal apart from Consciousness; it is neither identical with nor separate from Consciousness—just as goldness is neither different from nor added to golden bracelets.',
      translationHi:
        'यह जगत् चैतन्य से पृथक् रूप में न सत् है और न सर्वथा असत् ही; चित्-में स्थित होने से यह उससे भिन्न और अभिन्न दोनों है—जैसे कंगन आदि आभूषणों में सुवर्णता उनसे अतिरिक्त भी नहीं है और भिन्न भी नहीं।',
      commentaryHi: 'सुवर्ण और कंगन का प्रमाणिक योगवासिष्ठ दृष्टान्त (स्थिति प्रकरण ४.३७.६)।',
    },
    {
      id: 'vg-8-34',
      verseNumber: '८.३४ (निर्वाण ७.३८.३४)',
      sanskritDevanagari:
        'अहमस्त्यविचारेण विचारेणाहमस्ति नो ।\nअभावादहमर्थस्य क्व जगत्क्व च संसृतिः ॥ ३४ ॥',
      sanskritTransliteration:
        'ahamastyavicāreṇa vicāreṇāhamasti no |\nabhāvādahamarthasya kva jagatkva ca saṃsṛtiḥ ||',
      translation:
        '“I” exists solely through lack of inquiry; upon sincere self-inquiry, the ego (“I”) does not exist at all! Once the sense of “I” vanishes, where is the universe and where is bondage?',
      translationHi:
        'विचार न करने से ही ‘मैं हूँ’ (अहम्) की प्रतीति होती है; सम्यक् विचार करने पर ‘मैं’ कहीं है ही नहीं! ‘अहम्’ के अर्थ का अभाव हो जाने पर फिर कहाँ जगत् है और कहाँ संसार-बन्धन?',
      commentaryHi: 'आत्म-विचार द्वारा अहम्-भ्रम का विलय ही संसार-बन्धन की जड़ काट देता है।',
    },
    {
      id: 'vg-9-1',
      verseNumber: '९.१ (वसिष्ठगीता ७.३९.१)',
      sanskritDevanagari:
        'श्रीवसिष्ठ उवाच ।\nसंजाताकृत्रिमक्षीणसंसृतिप्रत्ययः पुमान् ।\nअसंकल्पो न संकल्पं वेत्ति तेनासदेव सः ॥ १ ॥',
      sanskritTransliteration:
        'śrīvasiṣṭha uvāca |\nsaṃjātākṛtrimakṣīṇasaṃsṛtipratyayaḥ pumān |\nasaṃkalpo na saṃkalpaṃ vetti tenāsadeva saḥ ||',
      translation:
        'Śrī Vasiṣṭha spoke: One in whom the conviction of worldly bondage has naturally and unfeignedly withered away becomes free of mental constructs (asaṅkalpa); paying no heed to fantasy, he rests as beyond illusion.',
      translationHi:
        'श्रीवसिष्ठ जी बोले: जिस पुरुष में संसार-बन्धन की धारणा अकृत्रिम रूप से स्वाभाविक ही क्षीण हो गई है, वह संकल्प-रहित होकर किसी संकल्प को सत्य नहीं मानता; अतः वह संसार-दृष्टि से असत्-सा मुक्त हो जाता है।',
      commentaryHi: 'निर्वाण उत्तरार्ध अध्याय ३९ (साक्षात् वसिष्ठगीता) का प्रथम श्लोक।',
    },
  ],

  'vanmaya-svarodaya-vigyan': [
    {
      id: 'ss-1',
      verseNumber: 'स्वरोदय १',
      sanskritDevanagari:
        'देवि वक्ष्यामि देहस्थं स्वरज्ञानं सुदुर्लभम् ।\nयेन विज्ञानमात्रेण सर्वज्ञत्वं प्रजायते ॥ १ ॥',
      sanskritTransliteration:
        'Devi vakṣyāmi dehasthaṃ svara-jñānaṃ sudurlabham |\nYena vijñāna-mātreṇa sarvajñatvaṃ prajāyate || 1 ||',
      translation:
        'Lord Śiva said: O Goddess, I shall reveal to thee the secret science of breath dwelling within the body, by the mere realization of which mastery and all-knowingness arise.',
      translationHi:
        'भगवान् शिव बोले: हे देवी! देह में स्थित अत्यन्त दुर्लभ स्वर-विज्ञान का मैं तुमसे वर्णन करता हूँ, जिसको केवल जान लेने मात्र से साधक सर्वज्ञता और पारंगता को प्राप्त हो जाता है।',
      commentaryHi: 'शिव-पार्वती संवाद के रूप में स्वरोदय शास्त्र का दिव्य प्राकट्य।',
    },
    {
      id: 'ss-2',
      verseNumber: 'स्वरोदय २ (नाड़ी त्रय)',
      sanskritDevanagari:
        'इडा च पिङ्गला चैव सुषुम्णा च तृतीयका ।\nगान्धारी हस्तिजिह्वा च पूषा चैव यशस्विनी ॥ ३ ॥\nइडायां वहते चन्द्रः पिङ्गलायां दिवाकरः ।\nसुषुम्णायां वहेज्जीवः सर्वकर्मसु शोभनः ॥ ४ ॥',
      sanskritTransliteration:
        'Iḍā ca piṅgalā caiva suṣumṇā ca tṛtīyakā |\nGāndhārī hastijihvā ca pūṣā caiva yaśasvinī || 3 ||\nIḍāyāṃ vahate candraḥ piṅgalāyāṃ divākaraḥ |\nSuṣumṇāyāṃ vahej jīvaḥ sarva-karmasu śobhanaḥ || 4 ||',
      translation:
        'Iḍā, Piṅgalā, and thirdly Suṣumṇā are the foremost nāḍīs. Through Iḍā flows the Moon; through Piṅgalā flows the Sun; and when breath flows through Suṣumṇā, it is auspicious for all inner spiritual pursuits.',
      translationHi:
        'बहत्तर हजार नाड़ियों में इड़ा, पिङ्गला और तीसरी सुषुम्णा मुख्य हैं। बायीं नासिका (इड़ा) में चन्द्रमा का प्रवाह होता है; दायीं नासिका (पिङ्गला) में सूर्य का प्रवाह होता है; और जब दोनों के मध्य सुषुम्णा प्रवाहित होती है, तब वह अन्तर्मुख ध्यान और मोक्ष के लिए सर्वश्रेष्ठ है।',
      commentaryHi: 'चन्द्र स्वर शीतलता और शांति देता है; सूर्य स्वर ताप और कर्मशक्ति देता है; सुषुम्णा समाधि देती है।',
    },
    {
      id: 'ss-3',
      verseNumber: 'स्वरोदय ३ (स्वर कार्य विवेक)',
      sanskritDevanagari:
        'चन्द्रः स्थिरं च सौम्यं च कार्यं कुर्यात्सुसिद्धये ।\nसूर्यः क्रूरं च तीक्ष्णं च संग्रामे जयवर्धनम् ॥ ५ ॥',
      sanskritTransliteration:
        'Candraḥ sthiraṃ ca saumyaṃ ca kāryaṃ kuryāt susiddhaye |\nSūryaḥ krūraṃ ca tīkṣṇaṃ ca saṃgrāme jaya-vardhanam || 5 ||',
      translation:
        'During the flow of the Moon (left), perform peaceful, stable, and auspicious actions for success. During the Sun (right), perform rigorous, sharp, and physically demanding tasks to ensure victory.',
      translationHi:
        'चन्द्र स्वर (बायीं नासिका) में अध्ययन, जलपान, यात्रा, मित्रता आदि सौम्य और स्थिर कार्य सिद्ध होते हैं। सूर्य स्वर (दायीं नासिका) में भोजन, व्यायाम, कठिन परिश्रम और वाद-विवाद जैसे तीक्ष्ण कार्य सफल होते हैं।',
      commentaryHi: 'प्राचीन भारतीय क्रोनोबायोलॉजी (जैविक घड़ी) का व्यावहारिक विज्ञान।',
    },
    {
      id: 'ss-4',
      verseNumber: 'स्वरोदय ४ (सुषुम्णा मर्म)',
      sanskritDevanagari:
        'उभयोश्च प्रवृत्तौ तु सुषुम्णा सा प्रकीर्तिता ।\nतत्र ध्यानं परं कुर्यात् सर्वकर्म विवर्जयेत् ॥ ६ ॥',
      sanskritTransliteration:
        'Ubhayoś ca pravṛttau tu suṣumṇā sā prakīrtitā |\nTatra dhyānaṃ paraṃ kuryāt sarva-karma vivarjayet || 6 ||',
      translation:
        'When breath flows equally through both nostrils, that is known as Suṣumṇā. At that time, abandon all external undertakings and immerse in supreme meditation.',
      translationHi:
        'जब दोनों नासिकाओं में श्वास समान रूप से प्रवाहित हो, तब वह "सुषुम्णा" कहलाती है। उस समय सांसारिक कार्यों को छोड़कर केवल परमेश्वर का ध्यान करना चाहिए, क्योंकि उस समय मन सीधे शून्य में विलीन हो जाता है।',
      commentaryHi: 'संधिकाल का मर्म: दोनों स्वरों का मिलन ही कुण्डलिनी का राजमार्ग है।',
    },
    {
      id: 'ss-5',
      verseNumber: 'स्वरोदय ५ (पञ्चतत्त्व दर्शन)',
      sanskritDevanagari:
        'पृथिवी मण्डलाकारा तोयं स्यादर्धचन्द्रकम् ।\nत्रिकोणं स्यात्तथा तेजः षट्कोणं मारुतं विदुः ॥ ७ ॥',
      sanskritTransliteration:
        'Pṛthivī maṇḍalākārā toyaṃ syād ardha-candrakam |\nTrikoṇaṃ syāt tathā tejaḥ ṣaṭkoṇaṃ mārutaṃ viduḥ || 7 ||',
      translation:
        'The Earth element is yellow and square/circular; Water is like the crescent moon; Fire is triangular; and Air is hexagonal in vibrational field.',
      translationHi:
        'श्वास के भीतर पाँच तत्त्व प्रवाहित होते हैं: पृथ्वी तत्त्व मण्डलाकार (पीत वर्ण) है, जल तत्त्व अर्धचन्द्राकार (श्वेत) है, अग्नि तत्त्व त्रिकोणाकार (रक्त वर्ण) है और वायु तत्त्व षट्कोणाकार (नील वर्ण) होता है।',
      commentaryHi: 'श्वास के प्रवाह में पञ्चमहाभूतों के स्पन्दन को पहचानने की रहस्यमयी कला।',
    },
  ],

  'vanmaya-vijnana-bhairava': [
    {
      id: 'vbt-1',
      verseNumber: 'विज्ञान भैरव १-२ (देवी प्रश्न)',
      sanskritDevanagari:
        'श्री देव्युवाच —\nश्रुतं देव मया सर्वं रुद्रयामलसम्भवम् ।\nत्रिकभेदमशेषेण सारात्सारविभागशः ।\nअद्यापि न निवृत्तो मे संशयः परमेश्वर ॥ १ ॥\nकिम् रूपं तत्त्वतो देव शब्दराशिकलामयम् ।\nकिम् वा नवात्मभेदेन भैरवे भैरवीपते ॥ २ ॥',
      sanskritTransliteration:
        'Śrī Devy uvāca —\nŚrutaṃ deva mayā sarvaṃ rudrayāmala-sambhavam |\nTrika-bhedam aśeṣeṇa sārāt-sāra-vibhāgaśaḥ |\nAdyāpi na nivṛtto me saṃśayaḥ parameśvara || 1 ||\nKim rūpaṃ tattvato deva śabda-rāśi-kalāmayam |\nKim vā navātma-bhedena bhairave bhairavī-pate || 2 ||',
      translation:
        'The Goddess said: O Lord, I have heard the teachings arising from the Rudrayāmala and the Trika doctrine. Yet my doubt is not fully resolved, O Supreme Lord! What is Thy true reality? Is it the array of sounds, or the energy divisions, or something beyond all forms?',
      translationHi:
        'श्री देवी बोलीं: हे देव! रुद्रयामल तन्त्र से प्रकट सम्पूर्ण त्रिक दर्शन को मैंने सुन लिया है। फिर भी, हे परमेश्वर! मेरा संशय अभी शान्त नहीं हुआ है। हे भैरव! आपका वास्तविक स्वरूप क्या है? क्या वह मन्त्रों की ध्वनि है, अथवा नौ प्रकार के भेद हैं, या कुछ और?',
      commentaryHi: 'काश्मीर शैव दर्शन में शिष्य की प्रामाणिक जिज्ञासा ही ज्ञान के अवतरण का कारण बनती है।',
    },
    {
      id: 'vbt-2',
      verseNumber: 'विज्ञान भैरव ३ (भैरव उत्तर)',
      sanskritDevanagari:
        'श्री भैरव उवाच —\nवपुः प्रपञ्चतो भिन्नं यदस्यैकरसं विभोः ।\nतदपारं परं धाम निर्विकल्पं निरञ्जनम् ॥ ३ ॥',
      sanskritTransliteration:
        'Śrī Bhairava uvāca —\nVapuḥ prapañcato bhinnaṃ yad asyaika-rasaṃ vibhoḥ |\nTad apāraṃ paraṃ dhāma nirvikalpaṃ nirañjanam || 3 ||',
      translation:
        'Bhairava replied: That reality of the all-pervading Lord is distinct from all worldly constructs, single in essence, limitless, supreme abode—free from conceptual thoughts, untouched by impurities.',
      translationHi:
        'भगवान् भैरव बोले: हे प्रिये! उस सर्वव्यापी परमात्मा का वास्तविक स्वरूप समस्त प्रपञ्च से भिन्न, एकरस, अपार, निर्विकल्प और सर्वथा निरंजन (निर्दोष) है। उसे शब्दों से नहीं, प्रत्यक्ष अनुभव से जाना जाता है।',
      commentaryHi: 'परम शिव कोई रूप नहीं, असीम निर्विकल्प बोध हैं।',
    },
    {
      id: 'vbt-3',
      verseNumber: 'धारणा १ (श्वास सन्धि)',
      sanskritDevanagari:
        'ऊर्ध्वे प्राणो ह्यधो जीवो विसर्गात्मा परोच्चरेत् ।\nउत्पत्तिद्वितयस्थाने भरणाद् भरिता स्थितिः ॥ २४ ॥',
      sanskritTransliteration:
        'Ūrdhve prāṇo hy adho jīvo visargātmā paroccaret |\nUtpatti-dvitayasthāne bharaṇād bharitā sthitiḥ || 24 ||',
      translation:
        'Prāṇa ascends upward (exhale) and Apāna (Jīva) moves downward (inhale). By fixing mindful awareness at the two places of their emergence and turning—the natural pause—the fullness of divine consciousness shines forth.',
      translationHi:
        'प्राण ऊपर की ओर उठता है और अपान नीचे की ओर बहता है। इन दोनों श्वासों के उद्गम और विश्राम के दो स्थलों पर (श्वास के अन्तिम विराम और प्रश्वास के अन्तिम ठहराव पर) जब चित्त टिक जाता है, तब भैरव की परिपूर्ण आनन्दमयी स्थिति प्रकट हो जाती है।',
      commentaryHi: 'विज्ञान भैरव की विश्व-प्रसिद्ध प्रथम धारणा: दो श्वासों के बीच के स्वाभाविक शून्य में साक्षी होकर ठहरना।',
    },
    {
      id: 'vbt-4',
      verseNumber: 'धारणा २ (मध्य-विश्राम)',
      sanskritDevanagari:
        'मरुतोऽन्तर्बहिर्वापि वियद्युग्मानुवर्तनात् ।\nभैरव्या भैरवस्येत्थं भैरवि व्यज्यते वपुः ॥ २५ ॥',
      sanskritTransliteration:
        'Maruto’ntar bahir vāpi viyad-yugmānuvartanāt |\nBhairavyā bhairavasyetthaṃ bhairavi vyajyate vapuḥ || 25 ||',
      translation:
        'Whether the breath is paused inside or outside, through resting in the dual void space, by the power of awareness, the true body of Bhairava is revealed.',
      translationHi:
        'चाहे श्वास भीतर ठहरा हो अथवा बाहर ठहरा हो, दोनों प्रकार के आकाश-शून्य का अनुगमन करने से भैरव और भैरवी की अखण्ड चिन्मयी सत्ता प्रकाशित हो जाती है।',
      commentaryHi: 'आकाश-शून्य में मन का प्रवेश ही संविद् (शुद्ध चेतना) का साक्षात्कार कराता है।',
    },
    {
      id: 'vbt-5',
      verseNumber: 'धारणा ३ (कुम्भक)',
      sanskritDevanagari:
        'कुम्भीकृते च नाड्यन्ते मरुति स्तिमिते सति ।\nसर्वद्वन्द्वविनिर्मुक्तः प्रकाशः संप्रवर्तते ॥ २६ ॥',
      sanskritTransliteration:
        'Kumbhī-kṛte ca nāḍy-ante maruti stimite sati |\nSarva-dvandva-vinirmuktaḥ prakāśaḥ saṃpravartate || 26 ||',
      translation:
        'When the breath is naturally retained and motionless at the extremity of the channel, freed from all dualities, the supreme Light breaks forth.',
      translationHi:
        'जब नाड़ी के छोर पर श्वास गतिहीन होकर स्वतः कुम्भित (स्थिर) हो जाता है, तब समस्त द्वन्द्वों से मुक्त होकर आत्मा का शुद्ध स्वयंप्रकाश उदित हो जाता है।',
      commentaryHi: 'सहज कुम्भक में विचार समाप्त हो जाते हैं और केवल प्रकाश रह जाता है।',
    },
    {
      id: 'vbt-6',
      verseNumber: 'धारणा ४ (मयूरपिच्छ शून्य)',
      sanskritDevanagari:
        'शिखिपक्षैश्चित्ररूपैर्मण्डलैः शून्यपञ्चकम् ।\nध्यायतोऽनुत्तरे शून्ये प्रवेशो हृदये भवेत् ॥ ३२ ॥',
      sanskritTransliteration:
        'Śikhi-pakṣaiś citra-rūpair maṇḍalaiḥ śūnya-pañcakam |\nDhyāyato’nuttare śūnye praveśo hṛdaye bhavet || 32 ||',
      translation:
        'By contemplating the five sensory voids as radiant colorful circles like the eyes of peacock feathers, one enters into the supreme void of the Heart.',
      translationHi:
        'जैसे मोर के पंखों में रंग-बिरंगे मण्डल होते हैं, वैसे ही पाँचों इन्द्रियों के पाँच शून्यों का ध्यान करने वाले साधक का हृदय के सर्वोच्च असीम शून्य में प्रवेश हो जाता है।',
      commentaryHi: 'इन्द्रिय-विषयों के भीतर छिपे हुए सूक्ष्म शून्य का साक्षात्कार।',
    },
    {
      id: 'vbt-7',
      verseNumber: 'धारणा ५ (कपाल शून्य)',
      sanskritDevanagari:
        'कपालान्तर्मनो न्यस्य तिष्ठन्मीलितलोचनः ।\nक्रमेण मनसो दार्ढ्याल्लक्ष्यं लक्षयेत्परम् ॥ ३४ ॥',
      sanskritTransliteration:
        'Kapālāntar mano nyasya tiṣṭhan mīlita-locanaḥ |\nKrameṇa manaso dārḍhyāl lakṣyaṃ lakṣayet param || 34 ||',
      translation:
        'Placing the mind inside the crown of the head and remaining with eyes closed, through the progressive stability of attention, one perceives the supreme reality.',
      translationHi:
        'नेत्रों को मन्द बन्द करके अपने मन को कपाल के भीतर (सहस्रार के मध्य) स्थित करें। एकाग्रता के दृढ़ होने पर साधक उस परम लक्ष्य (ब्रह्म) का साक्षात् दर्शन करता है।',
      commentaryHi: 'सहस्रार चक्र में चित्त की स्थिरता से ब्रह्माण्डीय प्रकाश का अनुभव।',
    },
  ],
};
