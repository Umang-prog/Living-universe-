import type {SacredVerse, VanmayaEntry} from '../types/universe';

export const DARSANA_GITAS_COMPLETE_ID = 'vanmaya-darsana-gitas-complete';

export const BHAGAVAD_GITA_ID = 'vanmaya-bhagavad-gita';

export const VASISTHA_GITA_ID = 'vanmaya-vasistha-gita';

export async function loadBhagavadGitaVerses(): Promise<SacredVerse[]> {
  const data = await import('./gita/bhagavadGita700.json');
  return data.default as SacredVerse[];
}

export async function loadVasisthaGitaVerses(): Promise<SacredVerse[]> {
  const data = await import('./gita/vasisthaGita.json');
  return data.default as SacredVerse[];
}

export const DARSANA_SUB_ENTRIES: VanmayaEntry[] = [
  {
    id: 'vanmaya-shad-darshana',
    realm: 'vanmaya',
    indexLabel: 'D·01',
    title: 'Ṣaḍ Darśana & The Six Orthodox Systems',
    titleHi: 'षड्दर्शन — छह आस्तिक दर्शन व तत्त्वमीमांसा',
    subtitle: 'Sāṅkhya, Yoga, Nyāya, Vaiśeṣika, Mīmāṁsā & Vedānta systems of reality',
    subtitleHi: 'प्रमाण, प्रमेय, चित्तवृत्ति-निरोध व ब्रह्मजिज्ञासा का सम्पूर्ण दर्शन',
    category: 'shad_darshana',
    categoryLabel: 'Ṣaḍ Darśana',
    categoryLabelHi: 'षड्दर्शन',
    readTime: '15 min · 30 Verses',
    imageUrl: '/src/assets/images/shad_darshana_pillars_1796032678095.webp',
    imageAlt: 'Ancient classical Indian temple library with stone pedestals representing the six philosophical schools',
    imageFocus: 'center',
    tradition: 'Ṣaḍ Darśana · Classical Indian Philosophy',
    traditionHi: 'षड्दर्शन · महर्षि कपिल, पतञ्जलि, गौतम, कणाद, जैमिनि व बादरायण',
    granth: 'Sāṅkhya Kārikā, Yoga Sūtra, Nyāya Sūtra, Brahma Sūtra',
    granthHi: 'सांख्यकारिका, योगसूत्र, न्यायसूत्र, वैशेषिकसूत्र, मीमांसासूत्र व ब्रह्मसूत्र',
    era: 'c. 600 BCE–200 CE',
    verifiedSource: 'Verified Primary Sources: Maharshi Patañjali Yoga Sūtras, Sāṅkhya Kārikā, & Brahma Sūtras',
    verifiedSourceHi: 'प्रामाणिक स्रोत सत्यापित: महर्षि पतञ्जलि योगसूत्र, सांख्यकारिका एवं ब्रह्मसूत्र',
    sanskritDevanagari:
      'योगश्चित्तवृत्तिनिरोधः ॥ तदा द्रष्टुः स्वरूपेऽवस्थानम् ॥\nमूलप्रकृतिरविकृतिर्महदाद्याः प्रकृतिविकृतयः सप्त । षोडशकस्तु विकारो न प्रकृतिर्न विकृतिः पुरुषः ॥\nअथातो ब्रह्मजिज्ञासा ॥ जन्माद्यस्य यतः ॥',
    sanskritTransliteration:
      'Yogaś citta-vṛtti-nirodhaḥ || Tadā draṣṭuḥ svarūpe’vasthānam ||\nMūlaprakṛtir avikṛtir mahad-ādyāḥ prakṛti-vikṛtayaḥ sapta | Ṣoḍaśakas tu vikāro na prakṛtir na vikṛtiḥ puruṣaḥ ||\nAthāto brahma-jijñāsā || Janmādy asya yataḥ ||',
    translation:
      'Yoga is the stilling of the fluctuations of the mind. Then the Witness rests established in its true nature. Primordial Nature (Prakṛti) is uncaused; Intellect and subtle principles are both cause and effect; the conscious Puruṣa is neither. Now begins the inquiry into Brahman.',
    translationHi:
      'योग चित्त की वृत्तियों का पूर्ण निरोध है। तब द्रष्टा (साक्षी आत्मा) अपने वास्तविक स्वरूप में प्रतिष्ठित हो जाता है। मूल प्रकृति अविकृत है; महत्तत्त्व आदि सात प्रकृति-विकृति हैं; और पुरुष न प्रकृति है न विकृति। अब ब्रह्म की जिज्ञासा आरम्भ होती है।',
    verseCount: 30,
    keyTerm: 'Pramāṇa & Vivekakhāti (प्रमाण व विवेकख्याति)',
    keyTermHi: 'प्रमाण एवं विवेक-ख्याति',
    keyTermMeaning: 'The valid means of direct knowledge: perception, inference, and authoritative testimony yielding discrimination.',
    keyTermMeaningHi: 'यथार्थ ज्ञान प्राप्त करने के साधन—प्रत्यक्ष, अनुमान और शब्द प्रमाण—जिसके द्वारा सत्य और भ्रम का विवेक होता है।',
    essay: [
      'The six classical orthodox schools of Indian philosophy (Ṣaḍ Darśana) form an astonishingly coherent intellectual edifice. Sāṅkhya provides the ontological map of 24 material principles (Prakṛti) and unattached conscious spirit (Puruṣa); Yoga provides practical meditative psychology.',
      'Nyāya contributes rigorous logic; Vaiśeṣika investigates atomic physics; Pūrva Mīmāṁsā investigates ethical action; and Uttara Mīmāṁsā (Vedānta) culminates in non-dual Brahman.',
    ],
    essayHi: [
      'भारतीय दर्शन के छह आस्तिक सम्प्रदाय (षड्दर्शन) संसार की सबसे परिष्कृत तार्किक और आध्यात्मिक व्यवस्था हैं। महर्षि कपिल का ‘सांख्य’ प्रकृति और पुरुष के विवेक द्वारा मोक्ष का मार्ग दिखाता है।',
      'पतञ्जलि का ‘योग’, गौतम का ‘न्याय’, कणाद का ‘वैशेषिक’, जैमिनि की ‘मीमांसा’ और बादरायण का ‘वेदान्त’ मिलकर इस सम्पूर्ण यात्रा को अद्वैत ब्रह्म में विलीन कर देते हैं।',
    ],
    concepts: [
      {name: 'Puruṣa & Prakṛti', gloss: 'The radical distinction between pure witnessing consciousness and energetic manifest nature.'},
      {name: 'Aṣṭāṅga Yoga', gloss: 'The eightfold discipline from ethical restraint to absorbed samādhi.'},
    ],
    conceptsHi: [
      {name: 'पुरुष-प्रकृति विवेक', gloss: 'चेतन साक्षी और जड़ प्रकृति के भेद को पहचानकर बन्धन से मुक्त होना।'},
      {name: 'अष्टाङ्ग योग', gloss: 'चित्त की स्थिरता हेतु यम, नियम, आसन, प्राणायाम आदि आठ सोपान।'},
    ],
    contemplation: 'Notice that you can watch thoughts arise, shift, and vanish. That which watches the thought cannot itself be a thought.',
    contemplationHi: 'यह देखें कि आप अपने विचारों के आने और जाने को देख सकते हैं। जो विचारों को देख रहा है, वह विचार नहीं—शुद्ध द्रष्टा पुरुष है।',
    relatedIds: ['vanmaya-bhagavad-gita', 'vanmaya-vasistha-gita', 'vanmaya-upanishads-complete'],
    folioTitle: 'षड्दर्शन संहिता · पत्र ७',
    folioTitleHi: 'षड्दर्शन महाकोष · सप्तम पत्रम्',
    chapterNumber: 'सांख्य, योग, न्याय व वेदान्त',
  },
  {
    id: 'vanmaya-bhagavad-gita',
    realm: 'vanmaya',
    indexLabel: 'I·04',
    title: 'Śrīmad Bhagavad Gītā (Complete · 18 Adhyāyas · 700 Ślokas)',
    titleHi: 'श्रीमद्भगवद्गीता — सम्पूर्ण १८ अध्याय · ७०० श्लोक',
    subtitle: 'All 700 Sanskrit Ślokas, transliteration, and authentic Hindi & English meanings across all 18 Chapters',
    subtitleHi: 'कुरुक्षेत्र धर्मक्षेत्र में योगेश्वर श्रीकृष्ण और अर्जुन का सम्पूर्ण १८ अध्यायों का ७०० श्लोकों से युक्त अमर संवाद',
    category: 'itihasa',
    categoryLabel: 'Itihāsa',
    categoryLabelHi: 'इतिहास महाकाव्य',
    readTime: '18 Adhyāyas · 700 Ślokas',
    imageUrl: '/src/assets/images/krishna_arjuna_gita_1795874397404.webp',
    imageAlt: 'Lord Krishna and Arjuna on the golden chariot at Kurukshetra imparting the complete 700 verses of the Bhagavad Gita',
    imageFocus: 'center',
    tradition: 'Mahābhārata · Smṛti Prasthāna (Prasthānatrayī)',
    traditionHi: 'श्रीमद्भगवद्गीता · प्रस्थानत्रयी (भीष्म पर्व)',
    granth: 'Śrīmad Bhagavad Gītā · 18 Adhyāyas · 700 Ślokas',
    granthHi: 'श्रीमद्भगवद्गीता · सम्पूर्ण १८ अध्याय · ७०० प्रामाणिक श्लोक',
    era: 'c. 500–200 BCE',
    verifiedSource: 'Verified Primary Sources: Mahābhārata (Bhīṣma Parva), Śaṅkarabhāṣya, & Gītā Press Gorakhpur (Swami Ramsukhdas)',
    verifiedSourceHi: 'प्रामाणिक स्रोत सत्यापित: महाभारत (भीष्म पर्व), आद्य शङ्कराचार्य भाष्य एवं गीताप्रेस गोरखपुर (स्वामी रामसुखदास जी)',
    sanskritDevanagari:
      'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥\nयदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।\nअभ्युत्थानमधर्मस्य तदाऽऽत्मानं सृजाम्यहम् ॥\nसर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।\nअहं त्वा सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥',
    sanskritTransliteration:
      'Karmaṇy evādhikāras te mā phaleṣu kadācana |\nMā karma-phala-hetur bhūr mā te saṅgo’stv akarmaṇi ||\nYadā yadā hi dharmasya glānir bhavati bhārata |\nAbhyutthānam adharmasya tadātmānaṃ sṛjāmy aham ||\nSarva-dharmān parityajya mām ekaṃ śaraṇaṃ vraja |\nAhaṃ tvā sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ ||',
    translation:
      'Your right is to work only, never to its fruits. Let not the fruit of action be your motive, nor let your attachment be to inaction. Abandon all varieties of duties and surrender unto Me alone; I shall liberate you from all sins, do not grieve.',
    translationHi:
      'कर्तव्य-कर्म करने में ही तुम्हारा अधिकार है, फलों में कभी नहीं। अतः तुम कर्मफल के हेतु मत बनो और तुम्हारी अकर्मण्यता में भी आसक्ति न हो। सम्पूर्ण धर्मों का आश्रय छोड़कर तुम केवल मेरी शरण में आ जाओ; मैं तुम्हें समस्त पापों से मुक्त कर दूँगा, शोक मत करो।',
    verseCount: 700,
    keyTerm: 'Niṣkāma Karma & Śaraṇāgati (निष्काम कर्म व शरणागति)',
    keyTermHi: 'निष्काम कर्म, समत्व एवं शरणागति',
    keyTermMeaning: 'Selfless action offered without selfish desire, equanimity of intellect, and absolute surrender to the Supreme Truth.',
    keyTermMeaningHi: 'कर्तव्य-कर्म को फल की वासना से रहित होकर करना, समत्व बुद्धि में स्थित रहना तथा परमात्मा के प्रति सम्पूर्ण आत्म-समर्पण।',
    essay: [
      'The Bhagavad Gītā is universally revered as the supreme crown of Indian spiritual psychology, delivered by Bhagavān Śrī Kṛṣṇa to the despondent warrior Arjuna on the battlefield of Kurukṣetra.',
      'Comprising exactly 700 verses across 18 Adhyāyas (from Arjuna Viṣāda Yoga to Mokṣa Saṁnyāsa Yoga), the Gītā integrates the trinity of Karma Yoga (selfless action), Bhakti Yoga (devotional surrender), and Jñāna Yoga (non-dual self-knowledge) into a single path of sovereign liberation.',
    ],
    essayHi: [
      'श्रीमद्भगवद्गीता भारतीय वाङ्मय का सर्वोच्च प्रकाश-स्तम्भ है, जिसका उपदेश कुरुक्षेत्र के धर्मक्षेत्र में भगवान श्रीकृष्ण ने विषादग्रस्त अर्जुन को दिया था।',
      'सम्पूर्ण १८ अध्यायों और ७०० श्लोकों में निबद्ध यह ग्रन्थ कर्मयोग, भक्तियोग और ज्ञानयोग का वह अनुपम समन्वय है जो मनुष्य को संसार के प्रत्येक संग्राम में अडिग रहकर आत्म-साक्षात्कार करने की अचूक प्रेरणा देता है।',
    ],
    concepts: [
      {name: 'Kṣetra & Kṣetrajña', gloss: 'The mortal field of body-mind and the immortal knowing consciousness within it.'},
      {name: 'Samatvaṁ Yoga Ucyate', gloss: 'Equanimity in success and defeat, praise and blame, pleasure and pain.'},
      {name: 'Viśvarūpa Darśana', gloss: 'The direct mystical revelation of the cosmic totality in Chapter 11.'},
      {name: 'Carama Śloka', gloss: 'The final assurance of absolute grace and liberation through total surrender (18.66).'},
    ],
    conceptsHi: [
      {name: 'क्षेत्र व क्षेत्रज्ञ विवेक', gloss: 'नाशवान शरीर और उसमें स्थित अविनाशी साक्षी आत्मा का यथार्थ भेद।'},
      {name: 'समत्वं योग उच्यते', gloss: 'सुख-दुःख, लाभ-हानि और जय-पराजय में चित्त का अडिग, सन्तुलित रहना।'},
      {name: 'विश्वरूप दर्शन', gloss: 'अध्याय ११ में सम्पूर्ण ब्रह्माण्ड का भगवान श्रीकृष्ण के विराट रूप में प्रत्यक्ष दर्शन।'},
      {name: 'चरम श्लोक (१८.६६)', gloss: 'सम्पूर्ण धर्मों को परमात्मा में समर्पित कर अभय और मोक्ष प्राप्त करने का महा-आश्वासन।'},
    ],
    contemplation: 'Engage in your daily task with 100% devotion and focus, surrendering the outcome entirely into the custody of the universe.',
    contemplationHi: 'अपने अगले कार्य को पूरी एकाग्रता और शुद्धि से करें, और उसके परिणाम की व्यग्रता को ईश्वर के चरणों में समर्पित कर दें।',
    relatedIds: ['vanmaya-shad-darshana-complete', 'vanmaya-vasistha-gita', 'vanmaya-upanishads-complete'],
    folioTitle: 'श्रीमद्भगवद्गीता संहिता · संपूर्ण १८ अध्याय',
    folioTitleHi: 'श्रीमद्भगवद्गीता महाकोष · सम्पूर्ण १८ अध्याय · ७०० श्लोक',
    chapterNumber: 'सम्पूर्ण १८ अध्याय · ७०० श्लोक',
  },
  {
    id: 'vanmaya-vasistha-gita',
    realm: 'vanmaya',
    indexLabel: 'I·02',
    title: 'Vasiṣṭha Gītā & Yoga Vāsiṣṭha (10 Adhyāyas · 266 Ślokas)',
    titleHi: 'वसिष्ठ गीता (योगवासिष्ठ) — सम्पूर्ण १० अध्याय · २६६ श्लोक',
    subtitle: 'All 266 verified Sanskrit Ślokas across all 6 Prakaraṇas & Nirvāṇa Vasiṣṭha-Gītā (7.39) with Hindi & English meanings',
    subtitleHi: 'षट्-प्रकरण (वैराग्य, मुमुक्षु, उत्पत्ति, स्थिति, उपशम, निर्वाण) एवं साक्षात् वसिष्ठगीता (७.३९) के २६६ प्रामाणिक श्लोक व हिन्दी अर्थ',
    category: 'itihasa',
    categoryLabel: 'Itihāsa',
    categoryLabelHi: 'इतिहास महाकाव्य',
    readTime: '10 Adhyāyas · 266 Ślokas',
    imageUrl: '/src/assets/images/vasistha_ch1_vairagya_1795927754022.webp',
    imageAlt: 'Sage Vasishtha seated beneath a carved sandstone pavilion imparting Advaita wisdom to young Prince Rama',
    imageFocus: 'center',
    tradition: 'Advaita Vedānta · Śrīmad Vālmīki Yoga Vāsiṣṭha',
    traditionHi: 'अद्वैत वेदान्त · महर्षि वाल्मीकि रचित योगवासिष्ठ महाकाव्य',
    granth: 'Yoga Vāsiṣṭha Mahārāmāyaṇa · 10 Adhyāyas · 266 Ślokas',
    granthHi: 'योगवासिष्ठ (वसिष्ठ गीता) · सम्पूर्ण १० अध्याय · २६६ प्रामाणिक श्लोक',
    era: 'c. 6th–10th Century CE',
    verifiedSource: 'Verified Primary Sources: Vālmīki Yoga Vāsiṣṭha Critical Edition (WisdomLib / Vihari-Lala Mitra) — Nirvāṇa Prakaraṇa 7.39 (Vasiṣṭha-Gītā) & 6 Prakaraṇas',
    verifiedSourceHi: 'प्रामाणिक स्रोत सत्यापित: महर्षि वाल्मीकि योगवासिष्ठ (निर्णयसागर / विहारीलाल मित्र व विज्डमलिब संस्कृत पाठ) — साक्षात् वसिष्ठगीता (७.३९) व षट्-प्रकरण',
    sanskritDevanagari:
      'दृश्यं नास्तीति बोधेन मनसो दृश्यमार्जनम् । संपन्नं चेत्तदुत्पन्ना परा निर्वाणनिर्वृतिः ॥\nयथालातपरिस्पन्दादग्निचक्रं प्रदृश्यते । असदेव सदाभासं चित्तस्पन्दात्तथा जगत् ॥\nसंजाताकृत्रिमक्षीणसंसृतिप्रत्ययः पुमान् । असंकल्पो न संकल्पं वेत्ति तेनासदेव सः ॥',
    sanskritTransliteration:
      'dṛśyaṃ nāstīti bodhena manaso dṛśyamārjanam | saṃpannaṃ cettadutpannā parā nirvāṇanirvṛtiḥ ||\nyathālātaparispandād agnicakraṃ pradṛśyate | asadeva sadābhāsaṃ cittaspandāt tathā jagat ||\nsaṃjātākṛtrimakṣīṇasaṃsṛtipratyayaḥ pumān | asaṃkalpo na saṃkalpaṃ vetti tenāsadeva saḥ ||',
    translation:
      'When through the clear realization that “the seen world has no independent reality” the mind is cleansed of objective impressions, supreme Nirvāṇa shines forth. Just as whirling a glowing firebrand creates the illusion of a fire-ring, mental vibration makes the unreal world appear real. He in whom worldly delusion has naturally withered abides free of constructs in Supreme Peace.',
    translationHi:
      '‘दृश्य जगत् की कोई स्वतन्त्र सत्ता नहीं है’—इस बोध से जब मन से समस्त दृश्य-वासनाओं का मार्जन हो जाता है, तब परम शान्तिमयी निर्वाण-अवस्था प्रकट होती है। जैसे जलती हुई लुकाठी घुमाने से अग्नि-चक्र दिखता है, वैसे ही चित्त के स्पन्दन से यह असत् संसार सत् जैसा भासित होता है। जिसमें संसार-बन्धन की धारणा अकृत्रिम रूप से क्षीण हो गई है, वह संकल्प-रहित होकर मुक्त हो जाता है।',
    verseCount: 266,
    keyTerm: 'Manonāśa & Cidākāśa (मनोनाश व चिदाकाश)',
    keyTermHi: 'मनोनाश, चिदाकाश एवं जीवन्मुक्ति',
    keyTermMeaning: 'Dissolution of conditioned mental conditioning, revealing the self-luminous infinite Sky of Consciousness (Cid-Ākāśa).',
    keyTermMeaningHi: 'अज्ञान-जनित संकल्पों के विसर्जन से शुद्ध चैतन्य आकाश (चिदाकाश) का प्रत्यक्ष अनुभव और जीवन्मुक्ति की स्थिति।',
    essay: [
      'The Yoga Vāsiṣṭha is one of the grandest Advaita Vedānta classics of Indian spiritual literature—a sublime philosophical dialogue between Sage Vasiṣṭha and young Prince Rāma recorded by Maharṣi Vālmīki.',
      'This verified complete edition presents 266 authentic Ślokas across 10 canonical Adhyāyas spanning all six Prakaraṇas (Vairāgya, Mumukṣu, Utpatti, Sthiti, Upaśama, and Nirvāṇa), culminating in the complete Nirvāṇa-Prakaraṇa Vasiṣṭha-Gītā (7.39) and Svabhāva-Viśrānti (7.40).',
    ],
    essayHi: [
      'योगवासिष्ठ महर्षि वसिष्ठ और किशोर श्रीराम के मध्य का वह अनुपम संवाद है जिसका संकलन महर्षि वाल्मीकि जी ने किया। यह ग्रन्थ अद्वैत वेदान्त और जीवनमुक्ति का सर्वोच्च काव्य-दर्पण है।',
      'इस प्रामाणिक संस्करण में योगवासिष्ठ के सभी छह प्रकरणों (वैराग्य, मुमुक्षुव्यवहार, उत्पत्ति, स्थिति, उपशम तथा निर्वाण) और साक्षात् वसिष्ठगीता (निर्वाण उत्तरार्ध ७.३९ व ७.४०) के सम्पूर्ण १० अध्यायों के २६६ मूल संस्कृत श्लोक, लिप्यन्तरण तथा शुद्ध हिन्दी-अंग्रेजी अर्थ संकलित हैं।',
    ],
    concepts: [
      {name: 'Cittaspanda & Manonāśa', gloss: 'Like a whirling firebrand creating a ring of fire, mental vibration projects saṁsāra; stillness reveals Peace.'},
      {name: 'Vasiṣṭha-Gītā (7.39)', gloss: 'The culminating Nirvāṇa Prakaraṇa discourse on effortless non-conceptual freedom and naturalness.'},
      {name: 'Jīvanmukti', gloss: 'Living completely free, joyous, and engaged while anchored in Infinite Consciousness.'},
    ],
    conceptsHi: [
      {name: 'चित्तस्पन्द व मनोनाश', gloss: 'अलात-चक्र (जलती लुकाठी के घेरे) की भाँति चित्त के स्पन्दन से ही संसार भासित होता है; उसकी शान्ति ही निर्वाण है।'},
      {name: 'साक्षात् वसिष्ठगीता (७.३९)', gloss: 'निर्वाण प्रकरण उत्तरार्ध का ३८ श्लोकों का वह अद्वितीय उपदेश जहाँ अहम् और जगत्-भ्रम का पूर्ण विलय वर्णित है।'},
      {name: 'जीवन्मुक्त अवस्था', gloss: 'शरीर में रहते हुए ही समस्त मोह, वासना और द्वन्द्व से मुक्त होकर पूर्ण आनन्द में स्थित रहना।'},
    ],
    contemplation: 'Look at any object before you and recognize that the luminous awareness knowing the object is closer to you than the object itself.',
    contemplationHi: 'अपने सामने किसी भी वस्तु को देखें और विचार करें: उस वस्तु की प्रतीति आपकी चेतना में ही हो रही है; उसे जानने वाला चिदाकाश आपके सबसे निकट है।',
    relatedIds: ['vanmaya-shad-darshana-complete', 'vanmaya-bhagavad-gita', 'vanmaya-upanishads-complete'],
    folioTitle: 'वसिष्ठ गीता संहिता · १० अध्याय · २६६ श्लोक',
    folioTitleHi: 'वसिष्ठ गीता महाकोष · सम्पूर्ण १० अध्याय · २६६ श्लोक',
    chapterNumber: 'सम्पूर्ण १० अध्याय · २६६ श्लोक',
  },
];

export const DARSANA_GITAS_COMPLETE_ENTRY: VanmayaEntry = {
  id: DARSANA_GITAS_COMPLETE_ID,
  realm: 'vanmaya',
  indexLabel: 'I·01-04',
  title: 'Ṣaḍ Darśana & Mahākāvya Gītās — Complete Philosophical Library',
  titleHi: 'षड्दर्शन व महाकाव्य गीता — छह आस्तिक दर्शन, भगवद्गीता व वसिष्ठ गीता',
  subtitle: 'Six classical epistemologies, Śrīmad Bhagavad Gītā (700 Ślokas), and Vasiṣṭha Gītā (266 Ślokas) — Complete Verses with Hindi Meaning',
  subtitleHi: 'षड्दर्शन, श्रीमद्भगवद्गीता (सम्पूर्ण १८ अध्याय · ७०० श्लोक) एवं वसिष्ठ गीता (१० अध्याय · २६६ श्लोक) के मूल मन्त्र, श्लोक व प्रामाणिक हिन्दी अर्थ',
  category: 'itihasa',
  categoryLabel: 'Itihāsa',
  categoryLabelHi: 'इतिहास महाकाव्य',
  readTime: 'Itihāsa & Gītās · 996 Verses',
  imageUrl: '/src/assets/images/krishna_arjuna_gita_1795874397404.webp',
  imageAlt: 'Lord Krishna and Arjuna on the chariot on the battlefield of Kurukshetra imparting the Bhagavad Gita',
  imageFocus: 'center',
  tradition: 'Darśana & Smṛti Prasthāna · Complete Philosophical Library',
  traditionHi: 'दर्शन एवं स्मृति प्रस्थान · सम्पूर्ण दार्शनिक ग्रंथ',
  granth: 'Ṣaḍ Darśana, Bhagavad Gītā (18 Adhyāyas · 700 Ślokas) & Vasiṣṭha Gītā (10 Adhyāyas · 266 Ślokas)',
  granthHi: 'षड्दर्शन, श्रीमद्भगवद्गीता (१८ अध्याय · ७०० श्लोक) व वसिष्ठ गीता (१० अध्याय · २६६ श्लोक)',
  era: 'c. 600 BCE–1000 CE',
  verifiedSource: 'Verified Primary Sources: Patañjali Yoga Sūtra, Śaṅkarabhāṣya, Mahābhārata Bhīṣma Parva, Vālmīki Yoga Vāsiṣṭha & Gītā Press Gorakhpur',
  verifiedSourceHi: 'प्रामाणिक स्रोत सत्यापित: महर्षि पतञ्जलि, शङ्करभाष्य, महाभारत भीष्म पर्व, महर्षि वाल्मीकि योगवासिष्ठ एवं गीताप्रेस गोरखपुर',
  sanskritDevanagari: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन । मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥\nयोगश्चित्तवृत्तिनिरोधः ॥ तदा द्रष्टुः स्वरूपेऽवस्थानम् ॥',
  sanskritTransliteration: 'Karmaṇy evādhikāras te mā phaleṣu kadācana | Mā karma-phala-hetur bhūr mā te saṅgo’stv akarmaṇi ||\nYogaś citta-vṛtti-nirodhaḥ || Tadā draṣṭuḥ svarūpe’vasthānam ||',
  translation: 'Your right is to work only, never to its fruits. Yoga is the stilling of the fluctuations of the mind. Then the Witness rests established in its true nature.',
  translationHi: 'तुम्हारा अधिकार केवल कर्म करने में ही है, फलों में कभी नहीं। योग चित्त की वृत्तियों का पूर्ण निरोध है। तब द्रष्टा अपने वास्तविक स्वरूप में प्रतिष्ठित होता है।',
  verseCount: 996,
  keyTerm: 'Atma-Jnana & Moksha (आत्मज्ञान व मोक्ष)',
  keyTermHi: 'आत्मज्ञान, निष्काम कर्म व मोक्ष',
  keyTermMeaning: 'The ultimate realization of human consciousness through logic, meditation, selfless action, and wisdom.',
  keyTermMeaningHi: 'तर्क, योग, निष्काम कर्म और प्रज्ञा के माध्यम से मानव चेतना का सर्वोच्च आत्म-साक्षात्कार।',
  essay: [
    'The philosophical texts of India (Ṣaḍ Darśana, Bhagavad Gītā, and Vasiṣṭha Gītā) provide an exhaustive roadmap of human psychology, epistemology, ethics, and liberation.',
  ],
  essayHi: [
    'भारत के दार्शनिक ग्रंथ (षड्दर्शन, भगवद्गीता और वसिष्ठ गीता) मानव मनोविज्ञान, प्रमाण-शास्त्र, आचार-नीति और मुक्ति का सम्पूर्ण मार्गदर्शक मानचित्र प्रदान करते हैं।',
  ],
  concepts: [],
  contemplation: 'Contemplate the harmony between intellectual clarity, meditative stillness, and devoted action.',
  contemplationHi: 'बौद्धिक स्पष्टता, ध्यानात्मक स्थिरता और समर्पित कर्म के मध्य सन्तुलन का चिन्तन करें।',
  relatedIds: ['vanmaya-upanishads-complete', 'vanmaya-vedas-aranyakas-complete'],
  folioTitle: 'षड्दर्शन व गीता संग्रह · संपूर्ण ग्रंथ',
  folioTitleHi: 'षड्दर्शन व गीता महाकोष · मुख्य ग्रंथ',
  chapterNumber: 'षड्दर्शन, भगवद्गीता व वसिष्ठ गीता',
};

export const DARSANA_VERSES_MAP: Record<string, SacredVerse[]> = {
  'vanmaya-shad-darshana': [
    {
      id: 'dar-1',
      verseNumber: '1.2',
      section: 'योगसूत्र',
      sectionEn: 'Yoga Sūtra',
      sanskritDevanagari: 'योगश्चित्तवृत्तिनिरोधः ॥ तदा द्रष्टुः स्वरूपेऽवस्थानम् ॥',
      sanskritTransliteration: 'Yogaś citta-vṛtti-nirodhaḥ || Tadā draṣṭuḥ svarūpe’vasthānam ||',
      translation: 'Yoga is the stilling of the fluctuations of the mind. Then the Witness rests established in its true nature.',
      translationHi: 'योग चित्त की वृत्तियों का पूर्ण निरोध है। तब द्रष्टा (साक्षी आत्मा) अपने वास्तविक स्वरूप में प्रतिष्ठित हो जाता है।',
    },
    {
      id: 'dar-2',
      verseNumber: '1.1',
      section: 'ब्रह्मसूत्र',
      sectionEn: 'Brahma Sūtra',
      sanskritDevanagari: 'अथातो ब्रह्मजिज्ञासा ॥ जन्माद्यस्य यतः ॥',
      sanskritTransliteration: 'Athāto brahma-jijñāsā || Janmādy asya yataḥ ||',
      translation: 'Now, therefore, begins the inquiry into Brahman—from whom is the origin, sustenance, and dissolution of this universe.',
      translationHi: 'अब ब्रह्म की जिज्ञासा आरम्भ होती है— जिससे इस जगत् की उत्पत्ति, स्थिति और प्रलय होती है।',
    },
  ],
  'vanmaya-bhagavad-gita': [
    {
      id: 'git-1',
      verseNumber: '2.47',
      section: 'सांख्ययोग',
      sectionEn: 'Sāṅkhya Yoga',
      sanskritDevanagari: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन । मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥',
      sanskritTransliteration: 'Karmaṇy evādhikāras te mā phaleṣu kadācana | Mā karma-phala-hetur bhūr mā te saṅgo’stv akarmaṇi ||',
      translation: 'Your entitlement is to action alone, never to its fruits. Let not the fruit of action be your motive, nor attachment to inaction.',
      translationHi: 'तुम्हारा अधिकार केवल कर्म करने में ही है, उसके फलों में कभी नहीं। कर्मफल का हेतु मत बनो और न अकर्मण्यता में आसक्ति हो।',
    },
    {
      id: 'git-2',
      verseNumber: '13.2',
      section: 'क्षेत्र-क्षेत्रज्ञ विभाग',
      sectionEn: 'Kṣetra-Kṣetrajña',
      sanskritDevanagari: 'इदं शरीरं कौन्तेय क्षेत्रमित्यभिधीयते । एतद्यो वेत्ति तं प्राहुः क्षेत्रज्ञ इति तद्विदः ॥',
      sanskritTransliteration: 'Idaṃ śarīraṃ kaunteya kṣetram ity abhidhīyate | Etad yo vetti taṃ prāhuḥ kṣetrajña iti tad-vidaḥ ||',
      translation: 'This body, O son of Kuntī, is called the Field; he who knows it is called the Knower of the Field by the wise.',
      translationHi: 'यह शरीर ‘क्षेत्र’ कहलाता है और जो इसे जानता है, उसे तत्त्वदर्शी ‘क्षेत्रज्ञ’ कहते हैं।',
    },
  ],
  'vanmaya-vasistha-gita': [
    {
      id: 'vg-1-1',
      verseNumber: '१.१',
      section: 'अध्याय १ · वैराग्य व सूत्रार्थ (१.१ व १.३)',
      sectionEn: 'Adhyāya 1 · Vairāgya & Sūtrārtha (1.1 & 1.3)',
      sanskritDevanagari: 'यतः सर्वाणि भूतानि प्रतिभान्ति स्थितानि च ।\nयत्रैवोपशमं यान्ति तस्मै सत्यात्मने नमः ॥ १ ॥',
      sanskritTransliteration: 'yataḥ sarvāṇi bhūtāni pratibhānti sthitāni ca |\nyatraivopaśamaṃ yānti tasmai satyātmane namaḥ ||',
      translation: 'Salutations to that Supreme Self, the sole Reality, from whom all beings shine forth and abide, and into whom alone they ultimately subside.',
      translationHi: 'जिन परम सत्यस्वरूप परमात्मा से ये समस्त प्राणी और जगत् भासित होते हैं, जिनमें स्थित रहते हैं तथा जिनमें ही अन्ततः लीन हो जाते हैं, उन सत्यात्मा परब्रह्म को नमस्कार है।',
    },
    {
      id: 'vg-6-1',
      verseNumber: '६.१',
      section: 'अध्याय ६ · उपशम व मनोनाश (५.७८)',
      sectionEn: 'Adhyāya 6 · Upaśama & Manonāśa (5.78)',
      sanskritDevanagari: 'श्रीवसिष्ठ उवाच ।\nयथालातपरिस्पन्दादग्निचक्रं प्रदृश्यते ।\nअसदेव सदाभासं चित्तस्पन्दात्तथा जगत् ॥ १ ॥',
      sanskritTransliteration: 'śrīvasiṣṭha uvāca |\nyathālātaparispandād agnicakraṃ pradṛśyate |\nasadeva sadābhāsaṃ cittaspandāt tathā jagat ||',
      translation: 'Śrī Vasiṣṭha continued: Just as the swift whirling of a glowing firebrand creates the illusion of a solid circle of fire, so through the agitation of the mind this unreal world appears real.',
      translationHi: 'श्रीवसिष्ठ जी ने कहा: जैसे जलती हुई लुकाठी (अलात) को घुमाने से अग्नि का चक्र दिखाई देता है, उसी प्रकार चित्त के स्पन्दन (चञ्चलता) से यह असत् संसार सत् जैसा भासित होता है।',
    },
    {
      id: 'vg-9-1',
      verseNumber: '९.१',
      section: 'अध्याय ९ · साक्षात् वसिष्ठगीता (७.३९)',
      sectionEn: 'Adhyāya 9 · Vasiṣṭha-Gītā (7.39 · Complete)',
      sanskritDevanagari: 'श्रीवसिष्ठ उवाच ।\nसंजाताकृत्रिमक्षीणसंसृतिप्रत्ययः पुमान् ।\nअसंकल्पो न संकल्पं वेत्ति तेनासदेव सः ॥ १ ॥',
      sanskritTransliteration: 'śrīvasiṣṭha uvāca |\nsaṃjātākṛtrimakṣīṇasaṃsṛtipratyayaḥ pumān |\nasaṃkalpo na saṃkalpaṃ vetti tenāsadeva saḥ ||',
      translation: 'Śrī Vasiṣṭha spoke: One in whom the conviction of worldly bondage has naturally and unfeignedly withered away becomes free of mental constructs (asaṅkalpa); paying no heed to fantasy, he rests as beyond illusion.',
      translationHi: 'श्रीवसिष्ठ जी बोले: जिस पुरुष में संसार-बन्धन की धारणा अकृत्रिम रूप से स्वाभाविक ही क्षीण हो गई है, वह संकल्प-रहित होकर किसी संकल्प को सत्य नहीं मानता; अतः वह संसार-दृष्टि से असत्-सा मुक्त हो जाता है।',
    },
  ],
};
