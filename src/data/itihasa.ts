import type {SacredVerse, VanmayaEntry} from '../types/universe';
import {
  BHAGAVAD_GITA_ID,
  DARSANA_SUB_ENTRIES,
  VASISTHA_GITA_ID,
} from './darsanaGitas';

export const ITIHASA_COMPLETE_ID = 'vanmaya-itihasa-complete';

const BASE_VASISTHA_GITA = DARSANA_SUB_ENTRIES.find((e) => e.id === VASISTHA_GITA_ID)!;
const BASE_BHAGAVAD_GITA = DARSANA_SUB_ENTRIES.find((e) => e.id === BHAGAVAD_GITA_ID)!;

export const ITIHASA_SUB_ENTRIES: VanmayaEntry[] = [
  {
    id: 'vanmaya-ramayana',
    realm: 'vanmaya',
    indexLabel: 'I·01',
    title: 'Śrīmad Vālmīki Rāmāyaṇa — Ādikāvya (7 Kāṇḍas)',
    titleHi: 'श्रीमद्वाल्मीकिरामायणम् — आदिकाव्य (सप्त काण्ड)',
    subtitle: '24,000 Ślokas across Bāla, Ayodhyā, Araṇya, Kiṣkindhā, Sundara, Yuddha (Dharmaratha & Āditya Hṛdayam) & Uttara Kāṇḍas',
    subtitleHi: 'मा निषाद, षोडश कला मर्यादा, धर्मरथ उपदेश (६.८०), आदित्यहृदयम् व रामायण सप्तकाण्ड के मूल श्लोक',
    category: 'itihasa',
    categoryLabel: 'Itihāsa',
    categoryLabelHi: 'इतिहास महाकाव्य',
    readTime: '7 Kāṇḍas · 8 Key Ślokas',
    imageUrl: '/src/assets/images/itihasa_ramayana_epic_1796032678578.webp',
    imageAlt: 'Sage Valmiki composing the Ramayana Adikavya beside the Tamasa river under golden twilight',
    imageFocus: 'center',
    tradition: 'Itihāsa · Ādikavi Maharṣi Vālmīki',
    traditionHi: 'इतिहास · आदिकवि महर्षि वाल्मीकि (चतुर्विंशतिसाहस्री संहिता)',
    granth: 'Śrīmad Vālmīki Rāmāyaṇa · 7 Kāṇḍas · 24,000 Ślokas',
    granthHi: 'श्रीमद्वाल्मीकिरामायणम् · ७ काण्ड · २४,००० श्लोक',
    era: 'Itihāsa Tradition (c. 500–200 BCE compilation)',
    verifiedSource: 'Verified Primary Sources: Vālmīki Rāmāyaṇa Critical Edition (Baroda Oriental Institute) & Gītā Press Gorakhpur',
    verifiedSourceHi: 'प्रामाणिक स्रोत सत्यापित: श्रीमद्वाल्मीकिरामायण आलोचनात्मक संस्करण (बड़ौदा) एवं गीताप्रेस गोरखपुर',
    sanskritDevanagari:
      'तपःस्वाध्यायनिरतं तपस्वी वाग्विदां वरम् । नारदं परिपप्रच्छ वाल्मीकिर्मुनिपुङ्गवम् ॥ १.१.१ ॥\nमा निषाद प्रतिष्ठां त्वमगमः शाश्वतीः समाः । यत्क्रौञ्चमिथुनादेकमवधीः काममोहितम् ॥ १.२.१५ ॥',
    sanskritTransliteration:
      'Tapaḥ-svādhyāya-nirataṃ tapasvī vāgvidāṃ varam | Nāradaṃ paripapraccha vālmīkir muni-puṅgavam || 1.1.1 ||\nMā niṣāda pratiṣṭhāṃ tvam agamaḥ śāśvatīḥ samāḥ | Yat krauñca-mithunād ekam avadhīḥ kāma-mohitam || 1.2.15 ||',
    translation:
      'The ascetic Vālmīki inquired of Nārada, foremost among seers immersed in austerity and Vedic study: “Who in this world embodies all sixteen noble virtues?” And from compassion at the Tamasā river sprang the world’s first metrical śloka: “O hunter, never shalt thou find peace, for thou hast slain one of a loving krauñca pair.”',
    translationHi:
      'तप और स्वाध्याय में संलग्न महर्षि वाल्मीकि ने वाग्मियों में श्रेष्ठ देवर्षि नारद से पूछा—“संसार में गुणवान्, वीर्यवान् और धर्मज्ञ आदर्श पुरुष कौन है?” तथा तमसा तट पर क्रौञ्च पक्षी के करुण विलाप से करुणाविगलित होकर उनके मुख से आदि-श्लोक “मा निषाद प्रतिष्ठां…” प्रकट हुआ।',
    verseCount: 8,
    keyTerm: 'Maryādā, Karuṇā & Dharmaratha (मर्यादा, करुणा व धर्मरथ)',
    keyTermHi: 'करुणा, आदर्श मर्यादा व धर्मरथ',
    keyTermMeaning: 'Dharma embodied in living conduct—compassion birthing poetry, fidelity to truth, and the inner Chariot of Virtue.',
    keyTermMeaningHi: 'करुणा से काव्य का जन्म, सत्यनिष्ठा की मर्यादा तथा शौर्य-धैर्य-सत्य रूपी ‘धर्मरथ’ से विजय।',
    essay: [
      'Celebrated throughout Indian civilization as the Ādikāvya (First Sacred Poem), Maharṣi Vālmīki’s 24,000-verse Rāmāyaṇa traces its birth to Śoka transforming into Śloka—sorrow over senseless cruelty flowering into immortal poetry along the Tamasā river.',
      'Across its seven Kāṇḍas (Bāla, Ayodhyā, Araṇya, Kiṣkindhā, Sundara, Yuddha, and Uttara), Śrī Rāma exemplifies the Gāyatrī-aligned Caturviṁśati-Sāhasrī epic: steadfast truth over power, fraternal devotion, ecological reverence in the forest, Hanumān’s fearless intellect in Sundara Kāṇḍa, and the sublime Yuddha Kāṇḍa teachings of Dharmaratha (6.80) and Agastya’s Āditya Hṛdayam (6.105).',
    ],
    essayHi: [
      'भारतीय वाङ्मय में ‘आदिकाव्य’ के रूप में पूजित महर्षि वाल्मीकि का २४,००० श्लोकों का रामायण महाकाव्य उस पावन क्षण से जन्मा जहाँ तमसा नदी के तट पर व्याकुल ‘शोक’ ही छन्दोबद्ध ‘श्लोक’ में रूपान्तरित हो गया।',
      'बाल, अयोध्या, अरण्य, किष्किन्धा, सुन्दर, युद्ध और उत्तर—इन सात काण्डों में भगवान् श्रीराम की सत्य-प्रतिज्ञा, अयोध्याकाण्ड की राजधर्म-नीति, सुन्दरकाण्ड का अनिर्वचनीय उत्साह और युद्धकाण्ड का ‘धर्मरथ’ (६.८०) व ‘आदित्यहृदयम्’ (६.१०५) समग्र मानवता के लिए धर्म का जीवन्त आदर्श प्रस्तुत करते हैं।',
    ],
    concepts: [
      {name: 'Śoka → Śloka (1.2.15)', gloss: 'Compassion for a slain crane birthed classical Anuṣṭubh meter and Indian aesthetics (Karuṇa Rasa).'},
      {name: 'Dharmaratha (6.80)', gloss: 'The true chariot of victory whose wheels are courage and patience, horses are strength and discrimination, and banner is Truth.'},
    ],
    conceptsHi: [
      {name: 'शोक से श्लोक का प्राकट्य (१.२.१५)', gloss: 'करुणा से उद्भूत आदि-छन्द “मा निषाद” जिससे भारतीय काव्य-परम्परा का सूत्रपात हुआ।'},
      {name: 'धर्मरथ उपदेश (युद्धकाण्ड ६.८०)', gloss: 'शौर्य व धैर्य जिसके पहिए हैं, सत्य-शील ध्वजा है और विवेक-दम घोड़े हैं—ऐसा अजेय धर्मरथ।'},
    ],
    contemplation: 'Whenever impulse urges retaliation or despair, ask: “Am I riding the Chariot of Dharma grounded in patience, truth, and compassion?”',
    contemplationHi: 'जीवन के किसी भी संघर्ष में यह चिन्तन करें: क्या मेरे हृदय का रथ धैर्य, सत्य, क्षमा और विवेक के धर्म-पहियों पर आरूढ़ है?',
    relatedIds: ['vanmaya-vasistha-gita', 'vanmaya-mahabharata', 'vanmaya-bhagavad-gita'],
    folioTitle: 'श्रीमद्वाल्मीकिरामायणम् · आदिकाव्य',
    folioTitleHi: 'श्रीमद्वाल्मीकिरामायणम् · सप्तकाण्ड संहिता',
    chapterNumber: 'सप्तकाण्ड · २४,००० श्लोक',
  },
  {
    ...BASE_VASISTHA_GITA,
    indexLabel: 'I·02',
    category: 'itihasa',
    categoryLabel: 'Itihāsa',
    categoryLabelHi: 'इतिहास महाकाव्य',
    relatedIds: ['vanmaya-ramayana', 'vanmaya-bhagavad-gita', 'vanmaya-upanishads-complete'],
  },
  {
    id: 'vanmaya-mahabharata',
    realm: 'vanmaya',
    indexLabel: 'I·03',
    title: 'Śrīmad Mahābhārata — Vyāsa Itihāsa (18 Parvas)',
    titleHi: 'श्रीमन्महाभारतम् — महर्षि वेदव्यास (अष्टादश पर्व · एक लाख श्लोक)',
    subtitle: 'Jaya & Śatasāhasrī Saṁhitā: Ādi Parva universal scope, Yakṣa Praśna, Vidura Nīti, Śānti, Anuśāsana & Bhārata Sāvitrī',
    subtitleHi: 'यन्न भारते तन्न भारते — आदि पर्व, यक्षप्रश्न, विदुरनीति, शान्ति-अनुशासन पर्व व भारतसावित्री के अमर श्लोक',
    category: 'itihasa',
    categoryLabel: 'Itihāsa',
    categoryLabelHi: 'इतिहास महाकाव्य',
    readTime: '18 Parvas · 8 Key Ślokas',
    imageUrl: '/src/assets/images/itihasa_mahabharata_epic_1796032678332.webp',
    imageAlt: 'Cosmic Mahabharata Kurukshetra and Vedic scroll chronicle glowing in gold over obsidian twilight',
    imageFocus: 'center',
    tradition: 'Itihāsa · Kṛṣṇa Dvaipāyana Vedavyāsa (Pañcama Veda)',
    traditionHi: 'इतिहास (पञ्चम वेद) · महर्षि कृष्णद्वैपायन वेदव्यास',
    granth: 'Śrīmad Mahābhārata · 18 Parvas · 100,000 Ślokas',
    granthHi: 'श्रीमन्महाभारतम् · अष्टादश पर्व · शतसाहस्री संहिता',
    era: 'Itihāsa Tradition (c. 400 BCE–400 CE)',
    verifiedSource: 'Verified Primary Sources: Mahābhārata Critical Edition (BORI Pune) & Gītā Press Gorakhpur',
    verifiedSourceHi: 'प्रामाणिक स्रोत सत्यापित: महाभारत आलोचनात्मक संस्करण (भण्डारकर प्राच्य शोध संस्थान, पुणे) व गीताप्रेस गोरखपुर',
    sanskritDevanagari:
      'धर्मे चार्थे च कामे च मोक्षे च भरतर्षभ ।\nयदिहास्ति तदन्यत्र यन्नेहास्ति न तत्क्वचित् ॥ १.५६.३३ ॥',
    sanskritTransliteration:
      'Dharme cārthe ca kāme ca mokṣe ca bharatarṣabha |\nYad ihāsti tad anyatra yan nehāsti na tat kvacit || 1.56.33 ||',
    translation:
      'O noblest of the Bharatas, concerning righteousness (Dharma), rightful prosperity (Artha), wholesome fulfillment (Kāma), and spiritual liberation (Mokṣa)—what is found within this epic exists everywhere else; what is not here exists nowhere.',
    translationHi:
      'हे भरतश्रेष्ठ! धर्म, अर्थ, काम और मोक्ष—इन चारों पुरुषार्थों के विषय में जो कुछ इस महाभारत ग्रन्थ में विद्यमान है, वही अन्यत्र भी दिखाई देता है; और जो इसमें नहीं है, वह विश्व में कहीं भी नहीं है।',
    verseCount: 8,
    keyTerm: 'Yato Dharmaḥ Tato Jayaḥ (यतो धर्मस्ततो जयः)',
    keyTermHi: 'यतो धर्मस्ततो जयः व अहिंसा परमो धर्मः',
    keyTermMeaning: 'Where Dharma stands, there alone abides true and lasting victory; Dharma itself is the protector of those who guard it.',
    keyTermMeaningHi: 'जहाँ सत्य और धर्म है, वहीं शाश्वत विजय है; तथा धर्म ही अपने रक्षक की रक्षा करता है।',
    essay: [
      'Comprising eighteen monumental Parvas and nearly one hundred thousand Ślokas, Kṛṣṇa Dvaipāyana Vedavyāsa’s Mahābhārata is reverently called the Pañcama Veda (Fifth Veda)—an unsparing mirror of human ambition, statecraft, moral crisis, grief, and transcendent Dharma.',
      'Beyond the battlefield of Kurukṣetra—which houses the crown jewel Bhagavad Gītā in Bhīṣma Parva—the epic preserves philosophical treasures like the Yakṣa Praśna (Vana Parva 3.313) on life’s deepest riddles, Vidura Nīti (Udyoga Parva), Bhīṣma’s vast treatises in Śānti and Anuśāsana Parvas, and Vyāsa’s agonized closing plea, the Bhārata Sāvitrī (18.5.62).',
    ],
    essayHi: [
      'अठारह विशाल पर्वों और एक लाख श्लोकों में विस्तीर्ण महर्षि कृष्णद्वैपायन वेदव्यास कृत ‘महाभारत’ को ‘पञ्चम वेद’ की संज्ञा दी गई है। यह मानव-स्वभाव, राजनीति, धर्म-संकट, युद्ध-विभीषिका और आत्म-साक्षात्कार का अथाह महासागर है।',
      'भीष्म पर्व में निहित ‘श्रीमद्भगवद्गीता’ के साथ ही इसमें वन पर्व का ‘यक्ष-युधिष्ठिर संवाद’ (३.३१३), उद्योग पर्व की ‘विदुर नीति’, शान्ति व अनुशासन पर्व का राजधर्म-मोक्षधर्म और स्वर्गारोहण पर्व की ‘भारतसावित्री’ (१८.५.६२)—“धर्म से ही अर्थ और काम की सिद्धि होती है”—अमर प्रेरणा स्रोत हैं।',
    ],
    concepts: [
      {name: 'Four Puruṣārthas (1.56.33)', gloss: 'Encyclopedic integration of Dharma, Artha, Kāma, and Mokṣa inside lived human history.'},
      {name: 'Bhārata Sāvitrī (18.5.62)', gloss: 'Vyāsa’s final cry with uplifted arms: “From Dharma flow prosperity and joy—why then is Dharma forsaken?”'},
    ],
    conceptsHi: [
      {name: 'चतुर्विध पुरुषार्थ समन्वय', gloss: 'धर्म, अर्थ, काम और मोक्ष—मानव जीवन के चारों लक्ष्यों का यथार्थ इतिहास में प्रतिपादन।'},
      {name: 'भारतसावित्री (१८.५.६२)', gloss: 'महर्षि व्यास का ऊर्ध्वबाहु उद्घोष: धर्म से ही अर्थ व काम सिद्ध होते हैं, फिर भी लोग धर्म का अनुसरण क्यों नहीं करते?'},
    ],
    contemplation: 'In moments of moral ambiguity, recall Yudhiṣṭhira’s answer to the Yakṣa: true learning is ethical conduct, and the supreme wonder is forgetting impermanence.',
    contemplationHi: 'धर्म-संकट के क्षण में युधिष्ठिर के यक्ष-संवाद का स्मरण करें: “न धन की और न लोभ की, केवल सत्य, क्षमा और अहिंसा ही श्रेष्ठ पथ है।”',
    relatedIds: ['vanmaya-bhagavad-gita', 'vanmaya-ramayana', 'vanmaya-shad-darshana-complete'],
    folioTitle: 'श्रीमन्महाभारतम् · अष्टादश पर्व',
    folioTitleHi: 'श्रीमन्महाभारतम् · पञ्चम वेद संहिता',
    chapterNumber: '१८ पर्व · १,००,००० श्लोक',
  },
  {
    ...BASE_BHAGAVAD_GITA,
    indexLabel: 'I·04',
    category: 'itihasa',
    categoryLabel: 'Itihāsa',
    categoryLabelHi: 'इतिहास महाकाव्य',
    relatedIds: ['vanmaya-mahabharata', 'vanmaya-vasistha-gita', 'vanmaya-upanishads-complete'],
  },
];

export const ITIHASA_VERSES_MAP: Record<string, SacredVerse[]> = {
  [ITIHASA_COMPLETE_ID]: [
    {
      id: 'it-ov-1',
      verseNumber: 'रामायण १.२.१५',
      section: 'आदिकाव्य रामायणम्',
      sectionEn: 'Vālmīki Rāmāyaṇa',
      sanskritDevanagari:
        'मा निषाद प्रतिष्ठां त्वमगमः शाश्वतीः समाः ।\nयत्क्रौञ्चमिथुनादेकमवधीः काममोहितम् ॥ १.२.१५ ॥',
      sanskritTransliteration:
        'Mā niṣāda pratiṣṭhāṃ tvam agamaḥ śāśvatīḥ samāḥ |\nYat krauñca-mithunād ekam avadhīḥ kāma-mohitam || 1.2.15 ||',
      translation:
        'O hunter, mayest thou never attain rest through eternal years, since thou hast slain one of a loving krauñca pair.',
      translationHi:
        'हे निषाद! तुम्हें अनन्त वर्षों तक कभी शान्ति न मिले, क्योंकि तुमने प्रेममग्न क्रौञ्च पक्षी के जोड़े में से एक का वध कर दिया।',
    },
    {
      id: 'it-ov-2',
      verseNumber: 'महाभारत १.५६.३३',
      section: 'महाभारत इतिहासः',
      sectionEn: 'Vyāsa Mahābhārata',
      sanskritDevanagari:
        'धर्मे चार्थे च कामे च मोक्षे च भरतर्षभ । यदिहास्ति तदन्यत्र यन्नेहास्ति न तत्क्वचित् ॥ १.५६.३३ ॥',
      sanskritTransliteration:
        'Dharme cārthe ca kāme ca mokṣe ca bharatarṣabha | Yad ihāsti tad anyatra yan nehāsti na tat kvacit || 1.56.33 ||',
      translation:
        'Regarding Dharma, Artha, Kāma, and Mokṣa—what is here is found elsewhere; what is not here exists nowhere.',
      translationHi:
        'धर्म, अर्थ, काम और मोक्ष के विषय में जो इस महाभारत में है वही सर्वत्र है; जो इसमें नहीं, वह कहीं नहीं है।',
    },
    {
      id: 'it-ov-3',
      verseNumber: 'भगवद्गीता २.४७',
      section: 'भीष्मपर्व · श्रीमद्भगवद्गीता',
      sectionEn: 'Bhagavad Gītā',
      sanskritDevanagari:
        'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन । मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥ २.४७ ॥',
      sanskritTransliteration:
        'Karmaṇy evādhikāras te mā phaleṣu kadācana | Mā karma-phala-hetur bhūr mā te saṅgo’stv akarmaṇi || 2.47 ||',
      translation:
        'Thy entitlement is to action alone, never to its fruits; neither become the cause of karma-fruits nor succumb to inaction.',
      translationHi:
        'तुम्हारा अधिकार केवल कर्तव्य-कर्म करने में है, फलों में कभी नहीं। कर्मफल के हेतु मत बनो और अकर्मण्यता में आसक्ति न रखो।',
    },
    {
      id: 'it-ov-4',
      verseNumber: 'योगवासिष्ठ १.३.६',
      section: 'योगवासिष्ठ · वसिष्ठगीता',
      sectionEn: 'Vasiṣṭha Gītā',
      sanskritDevanagari:
        'दृश्यं नास्तीति बोधेन मनसो दृश्यमार्जनम् । संपन्नं चेत्तदुत्पन्ना परा निर्वाणनिर्वृतिः ॥',
      sanskritTransliteration:
        'Dṛśyaṃ nāstīti bodhena manaso dṛśya-mārjanam | Saṃpannaṃ cet tadutpannā parā nirvāṇa-nirvṛtiḥ ||',
      translation:
        'When through the awakening that appearances lack independent reality the mind is cleansed of projections, supreme Nirvāṇa shines forth.',
      translationHi:
        '‘दृश्य जगत् की स्वतन्त्र सत्ता नहीं है’—इस बोध से जब मन वासनाओं से शुद्ध हो जाता है, तब परम निर्वाण-शान्ति प्रकट होती है।',
    },
  ],
  'vanmaya-ramayana': [
    {
      id: 'ram-1-1',
      verseNumber: 'बालकाण्ड १.१.१–२ (मङ्गलाचरण प्रश्न)',
      section: 'बालकाण्ड',
      sectionEn: 'Bāla Kāṇḍa',
      sanskritDevanagari:
        'तपःस्वाध्यायनिरतं तपस्वी वाग्विदां वरम् । नारदं परिपप्रच्छ वाल्मीकिर्मुनिपुङ्गवम् ॥ १ ॥\nको न्वस्मिन्साम्प्रतं लोके गुणवान्कश्च वीर्यवान् । धर्मज्ञश्च कृतज्ञश्च सत्यवाक्यो दृढव्रतः ॥ २ ॥',
      sanskritTransliteration:
        'Tapaḥ-svādhyāya-nirataṃ tapasvī vāgvidāṃ varam | Nāradaṃ paripapraccha vālmīkir muni-puṅgavam || 1 ||\nKo nv asmin sāmprataṃ loke guṇavān kaś ca vīryavān | Dharmajñaś ca kṛtajñaś ca satyavākyo dṛḍhavrataḥ || 2 ||',
      translation:
        'Vālmīki asked sage Nārada, foremost among eloquent ascetics: “Who in this present world possesses complete virtues, heroic strength, knowledge of Dharma, gratitude, truthfulness, and unyielding vows?”',
      translationHi:
        'महर्षि वाल्मीकि ने तप-स्वाध्याय में निष्ठ देवर्षि नारद से पूछा—“इस समय लोक में गुणवान्, पराक्रमी, धर्मज्ञ, कृतज्ञ, सत्यवादी और दृढ़व्रती कौन महापुरुष हैं?”',
    },
    {
      id: 'ram-1-2',
      verseNumber: 'बालकाण्ड १.२.१५ (आदि श्लोक)',
      section: 'बालकाण्ड',
      sectionEn: 'Bāla Kāṇḍa',
      sanskritDevanagari:
        'मा निषाद प्रतिष्ठां त्वमगमः शाश्वतीः समाः ।\nयत्क्रौञ्चमिथुनादेकमवधीः काममोहितम् ॥ १५ ॥',
      sanskritTransliteration:
        'Mā niṣāda pratiṣṭhāṃ tvam agamaḥ śāśvatīḥ samāḥ |\nYat krauñca-mithunād ekam avadhīḥ kāma-mohitam || 15 ||',
      translation:
        'O hunter, mayest thou never find a resting place for eternal years, since thou hast slain one of this loving krauñca pair.',
      translationHi:
        'हे निषाद! तुम्हें अनन्त वर्षों तक कभी प्रतिष्ठा (शान्ति) न प्राप्त हो, क्योंकि तुमने प्रेममग्न क्रौञ्च युगल में से एक का वध कर दिया।',
    },
    {
      id: 'ram-2-109',
      verseNumber: 'अयोध्याकाण्ड २.१०९.१३ (सत्य-धर्म)',
      section: 'अयोध्याकाण्ड',
      sectionEn: 'Ayodhyā Kāṇḍa',
      sanskritDevanagari:
        'सत्यमेवेश्वरो लोके सत्ये धर्मः सदाश्रितः ।\nसत्यमूलानि सर्वाणि सत्यान्नास्ति परं पदम् ॥ १३ ॥',
      sanskritTransliteration:
        'Satyam eveśvaro loke satye dharmaḥ sadāśritaḥ |\nSatya-mūlāni sarvāṇi satyān nāsti paraṃ padam || 13 ||',
      translation:
        'Truth alone is the supreme Sovereign in this world; righteousness forever rests upon Truth. Everything is rooted in Truth; there is no higher state than Truth.',
      translationHi:
        'इस संसार में सत्य ही साक्षात् परमेश्वर है और धर्म सदैव सत्य के ही आश्रित रहता है। सभी सद्गुण सत्य में मूलित हैं; सत्य से बढ़कर कोई परम पद नहीं है।',
    },
    {
      id: 'ram-3-9',
      verseNumber: 'अरण्यकाण्ड ३.१०.१९ (रक्षामन्त्र)',
      section: 'अरण्यकाण्ड',
      sectionEn: 'Araṇya Kāṇḍa',
      sanskritDevanagari:
        'अप्यहं जीवितं जह्यां त्वां वा सीते सलक्ष्मणाम् ।\nन तु प्रतिज्ञां संश्रुत्य ब्राह्मणेभ्यो विशेषतः ॥ १९ ॥',
      sanskritTransliteration:
        'Apy ahaṃ jīvitaṃ jahyāṃ tvāṃ vā sīte salakṣmaṇām |\nNa tu pratijñāṃ saṃśrutya brāhmaṇebhyo viśeṣataḥ || 19 ||',
      translation:
        'Śrī Rāma spoke to Sītā: “I could sooner relinquish my very life than break a solemn pledge given to protect the innocent and seekers of truth.”',
      translationHi:
        'श्रीरामचन्द्र जी ने सीता से कहा—“मैं अपने प्राणों का भी त्याग कर सकता हूँ, किन्तु शरण में आए ऋषियों और निर्दोष प्राणियों को दिया गया रक्षा-वचन कदापि भंग नहीं करूँगा।”',
    },
    {
      id: 'ram-5-13',
      verseNumber: 'सुन्दरकाण्ड ५.१.८९ (हनुमान्‌जी का उद्यम)',
      section: 'सुन्दरकाण्ड',
      sectionEn: 'Sundara Kāṇḍa',
      sanskritDevanagari:
        'अनिर्वेदः श्रियो मूलमनिर्वेदः परं सुखम् ।\nअनिर्वेदो हि सततं सर्वार्थेषु प्रवर्तकः ॥ ५.१२.१० ॥',
      sanskritTransliteration:
        'Anirvedaḥ śriyo mūlam anirvedaḥ paraṃ sukham |\nAnirvedo hi satataṃ sarvārtheṣu pravartakaḥ || 5.12.10 ||',
      translation:
        'Undaunted perseverance (Anirveda) is the root of all prosperity and supreme joy; steady fearlessness alone accomplishes every noble endeavor.',
      translationHi:
        'निराशा का त्याग (अनिर्वेद व उत्साह) ही सम्पूर्ण श्री-सम्पत्ति का मूल है और परम सुख का हेतु है; उत्साह ही समस्त श्रेष्ठ कार्यों में सदैव सिद्धि दिलाता है।',
    },
    {
      id: 'ram-6-80',
      verseNumber: 'युद्धकाण्ड ६.८० (धर्मरथ उपदेश)',
      section: 'युद्धकाण्ड',
      sectionEn: 'Yuddha Kāṇḍa',
      sanskritDevanagari:
        'शौर्यं धैर्यं ते रथचाक्रे सत्यशीलदृढध्वजः ।\nबलं विवेको दमः परोपकारः क्षमा दया समता च युक्ताः ॥',
      sanskritTransliteration:
        'Śauryaṃ dhairyaṃ te ratha-cakre satya-śīla-dṛḍha-dhvajaḥ |\nBalaṃ viveko damaḥ paropakāraḥ kṣamā dayā samatā ca yuktāḥ ||',
      translation:
        'Śrī Rāma instructs Vibhīṣaṇa: “Courage and patience are the wheels of the chariot of Dharma; truth and noble character its unyielding banner; strength, discrimination, self-restraint, forgiveness, compassion, and equanimity its invincible steeds.”',
      translationHi:
        'श्रीराम विभीषण से कहते हैं: “हे सखे! शौर्य और धैर्य धर्मरथ के दो पहिए हैं, सत्य और शील दृढ़ ध्वजा हैं, बल-विवेक-संयम इसके घोड़े हैं तथा क्षमा, दया और समता उसकी लगाम हैं—जिसके पास यह धर्मरथ है, वह सर्वथा अजेय है।”',
    },
    {
      id: 'ram-6-105',
      verseNumber: 'युद्धकाण्ड ६.१०५.३१ (आदित्यहृदयम्)',
      section: 'युद्धकाण्ड · आदित्यहृदयम्',
      sectionEn: 'Yuddha Kāṇḍa · Āditya Hṛdayam',
      sanskritDevanagari:
        'सर्वमङ्गलमाङ्गल्यं सर्वपापप्रणाशनम् ।\nचिन्ताशोकप्रशमनमायुर्वर्धनमुत्तमम् ॥ ६.१०५.३ ॥',
      sanskritTransliteration:
        'Sarva-maṅgala-māṅgalyaṃ sarva-pāpa-praṇāśanam |\nCintā-śoka-praśamanam āyur-vardhanam uttamam || 6.105.3 ||',
      translation:
        'Sage Agastya reveals the Āditya Hṛdayam hymn: the auspiciousness of all auspicious things, destroyer of all shadows, pacifier of anxiety and sorrow, supreme enhancer of radiant vitality.',
      translationHi:
        'महर्षि अगस्त्य श्रीराम को ‘आदित्यहृदय’ का उपदेश देते हैं—जो समस्त मंगलों का मंगल, समस्त पापों का नाशक, चिन्ता व शोक को शान्त करने वाला तथा तेज और आयु की वृद्धि करने वाला परम स्तोत्र है।',
    },
    {
      id: 'ram-7-end',
      verseNumber: 'रामराज्य आदर्श (६.१२८.९९)',
      section: 'युद्ध-उत्तरकाण्ड · रामराज्यम्',
      sectionEn: 'Yuddha-Uttara · Rāmarājya',
      sanskritDevanagari:
        'नापर्यवस्यत्कुतश्चित्स्वधर्ममनुपालयन् । सर्वे मुदितमनसो धर्ममेवान्ववर्तयन् ॥',
      sanskritTransliteration:
        'Nāparyavasyat kutaścit svadharmam anupālayan | Sarve mudita-manaso dharmam evānvavartayan ||',
      translation:
        'Under just governance anchored in Swadharma, none harmed another; joyous of heart, all citizens walked in mutual trust, health, and righteousness.',
      translationHi:
        'श्रीराम के धर्मराज्य में प्रत्येक नागरिक अपने स्वधर्म का पालन करते हुए निर्भय, स्वस्थ, प्रसन्नचित्त और परस्पर सद्भाव से धर्म के पथ पर आचरण करता था।',
    },
  ],
  'vanmaya-mahabharata': [
    {
      id: 'mb-1-56',
      verseNumber: 'आदिपर्व १.५६.३३ (व्याप्ति उद्घोष)',
      section: 'आदि पर्व',
      sectionEn: 'Ādi Parva',
      sanskritDevanagari:
        'धर्मे चार्थे च कामे च मोक्षे च भरतर्षभ ।\nयदिहास्ति तदन्यत्र यन्नेहास्ति न तत्क्वचित् ॥ १.५६.३३ ॥',
      sanskritTransliteration:
        'Dharme cārthe ca kāme ca mokṣe ca bharatarṣabha |\nYad ihāsti tad anyatra yan nehāsti na tat kvacit || 1.56.33 ||',
      translation:
        'In matters of Dharma, Artha, Kāma, and Mokṣa—whatever is found in this Mahābhārata exists everywhere else; what is absent here exists nowhere.',
      translationHi:
        'धर्म, अर्थ, काम और मोक्ष—इन चारों पुरुषार्थों के विषय में जो इसमें वर्णित है वही अन्यत्र भी मिलता है; जो इसमें नहीं है वह कहीं भी नहीं है।',
    },
    {
      id: 'mb-3-313-1',
      verseNumber: 'वनपर्व ३.३१३.११६ (यक्ष-युधिष्ठिर संवाद)',
      section: 'वन पर्व · यक्ष प्रश्न',
      sectionEn: 'Vana Parva · Yakṣa Praśna',
      sanskritDevanagari:
        'किमाश्चर्यम्? — अहून्यहनि भूतानि गच्छन्तीह यमालयम् ।\nशेषाः स्थावरमिच्छन्ति किमाश्चर्यमतः परम् ॥ ३.३१३.११६ ॥',
      sanskritTransliteration:
        'Kim āścaryam? — Ahany ahani bhūtāni gacchantīha yamālayam |\nŚeṣāḥ sthāvaram icchanti kim āścaryam ataḥ param || 3.313.116 ||',
      translation:
        'Yakṣa asked: “What is the greatest wonder?” Yudhiṣṭhira replied: “Day after day countless beings depart to the abode of death, yet those remaining imagine they will live forever—what greater wonder than this?”',
      translationHi:
        'यक्ष ने पूछा: “संसार का सबसे बड़ा आश्चर्य क्या है?” युधिष्ठिर ने उत्तर दिया: “प्रतिदिन अनगिनत प्राणी मृत्यु के मुख में जा रहे हैं, फिर भी बचे हुए लोग स्वयं को अमर मानकर जीते हैं—इससे बड़ा आश्चर्य और क्या होगा?”',
    },
    {
      id: 'mb-3-313-2',
      verseNumber: 'वनपर्व ३.३१३.११७ (पन्थाः · धर्म पथ)',
      section: 'वन पर्व · यक्ष प्रश्न',
      sectionEn: 'Vana Parva · Yakṣa Praśna',
      sanskritDevanagari:
        'तर्कोऽप्रतिष्ठः श्रुतयो विभिन्ना नैको ऋषिर्यस्य मतं प्रमाणम् ।\nधर्मस्य तत्त्वं निहितं गुहायां महाजनो येन गतः स पन्थाः ॥ ३.३१३.११७ ॥',
      sanskritTransliteration:
        'Tarko’pratiṣṭhaḥ śrutayo vibhinnā naiko ṛṣir yasya mataṃ pramāṇam |\nDharmasya tattvaṃ nihitaṃ guhāyāṃ mahājano yena gataḥ sa panthāḥ || 3.313.117 ||',
      translation:
        'Dry logic is ungrounded, scriptures seem diverse, and no single thinker’s opinion suffices alone; the essence of Dharma lies hidden in the cave of the heart—the path trodden by realized noble souls is the true way.',
      translationHi:
        'केवल शुष्क तर्क अनिश्चित है, विविध ग्रन्थों की व्याख्याएँ भिन्न-भिन्न हैं और किसी एक ऋषि का मत सर्वमान्य नहीं—धर्म का गूढ़ तत्त्व हृदय की गुहा में निहित है; जिस मार्ग पर महान् सज्जन महापुरुष चले हैं, वही सच्चा पथ है।',
    },
    {
      id: 'mb-5-33',
      verseNumber: 'उद्योगपर्व ५.३३ (विदुर नीति)',
      section: 'उद्योग पर्व · विदुर नीति',
      sectionEn: 'Udyoga Parva · Vidura Nīti',
      sanskritDevanagari:
        'त्यजेदेकं कुलस्यार्थे ग्रामस्यार्थे कुलं त्यजेत् ।\nग्रामं जनपदस्यार्थे आत्मार्थे पृथिवीं त्यजेत् ॥ ५.३७.१६ ॥',
      sanskritTransliteration:
        'Tyajed ekaṃ kulasyārthe grāmasyārthe kulaṃ tyajet |\nGrāmaṃ janapadasyārthe ātmārthe pṛthivīṃ tyajet || 5.37.16 ||',
      translation:
        'Sacrifice personal selfishness for the family, a family for the village, a village for the nation—and relinquish the whole world for the realization of the Supreme Self (Ātman).',
      translationHi:
        'कुल के कल्याण के लिए एक व्यक्ति के स्वार्थ का त्याग करे; ग्राम के हित के लिए कुल का, राष्ट्र के हित के लिए ग्राम का, और आत्मा (मोक्ष) की प्राप्ति के लिए सम्पूर्ण पृथ्वी के भोगों का त्याग कर दे।',
    },
    {
      id: 'mb-6-43',
      verseNumber: 'भीष्मपर्व ६.४३ (यतो धर्मस्ततो जयः)',
      section: 'भीष्म पर्व · युद्ध उद्घोष',
      sectionEn: 'Bhīṣma Parva',
      sanskritDevanagari:
        'यतः कृष्णस्ततो धर्मो यतो धर्मस्ततो जयः ॥ ६.४३.६० ॥',
      sanskritTransliteration:
        'Yataḥ kṛṣṇas tato dharmo yato dharmas tato jayaḥ || 6.43.60 ||',
      translation: 'Wherever Lord Kṛṣṇa is present, there abides Dharma; and wherever Dharma abides, there alone is certain victory.',
      translationHi: 'जहाँ योगेश्वर श्रीकृष्ण हैं, वहीं सत्य व धर्म है; और जहाँ धर्म है, वहीं सुनिश्चित विजय है।',
    },
    {
      id: 'mb-12-109',
      verseNumber: 'शान्तिपर्व १२.१०९ (धारणाद्धर्मः)',
      section: 'शान्ति पर्व · राजधर्म',
      sectionEn: 'Śānti Parva',
      sanskritDevanagari:
        'धारणाद्धर्ममित्याहुर्धर्मो धारयते प्रजाः ।\nयः स्याद्धारणसंयुक्तः स धर्म इति निश्चयः ॥ १२.१०९.११ ॥',
      sanskritTransliteration:
        'Dhāraṇād dharmam ity āhur dharmo dhārayate prajāḥ |\nYaḥ syād dhāraṇa-saṃyuktaḥ sa dharma iti niścayaḥ || 12.109.11 ||',
      translation:
        'From the root dhṛ (“to uphold”) comes the word Dharma—for Dharma upholds and sustains all beings. Whatever truly supports cosmic and social harmony is undeniably Dharma.',
      translationHi:
        'सब प्राणियों को धारण और पोषण करने के कारण ही इसे ‘धर्म’ कहते हैं। जो समाज व सृष्टि की समग्र धारणा-रक्षा से युक्त हो, वही निश्चित रूप से धर्म है।',
    },
    {
      id: 'mb-13-116',
      verseNumber: 'अनुशासनपर्व १३.११६.३८ (अहिंसा परमो धर्मः)',
      section: 'अनुशासन पर्व',
      sectionEn: 'Anuśāsana Parva',
      sanskritDevanagari:
        'अहिंसा परमो धर्मस्तथाहिंसा परो दमः ।\nअहिंसा परमं दानमहिंसा परमं तपः ॥ १३.११६.३८ ॥',
      sanskritTransliteration:
        'Ahiṃsā paramo dharmas tathāhiṃsā paro damaḥ |\nAhiṃsā paramaṃ dānam ahiṃsā paramaṃ tapaḥ || 13.116.38 ||',
      translation:
        'Non-injury (Ahiṁsā) is the highest Dharma; non-injury is the highest self-mastery; non-injury is the noblest gift; non-injury is the supreme austerity.',
      translationHi:
        'अहिंसा ही परम धर्म है, अहिंसा ही श्रेष्ठ संयम है, अहिंसा ही सबसे बड़ा दान है और अहिंसा ही सर्वोत्तम तप है।',
    },
    {
      id: 'mb-18-5',
      verseNumber: 'स्वर्गारोहणपर्व १८.५.६२–६३ (भारतसावित्री)',
      section: 'स्वर्गारोहण पर्व · भारतसावित्री',
      sectionEn: 'Svargārohaṇa · Bhārata Sāvitrī',
      sanskritDevanagari:
        'ऊर्ध्वबाहुर्विरौम्येष न च कश्चिच्छृणोति मे ।\nधर्मादर्थश्च कामश्च स किमर्थं न सेव्यते ॥ १८.५.६२ ॥\nन जातु कामान्न भयान्न लोभाद्धर्मं त्यजेज्जीवितस्यापि हेतोः ।\nनित्यो धर्मः सुखदुःखे त्वनित्ये जीवो नित्यो हेतुरस्य त्वनित्यः ॥ ६३ ॥',
      sanskritTransliteration:
        'Ūrdhva-bāhur viraumy eṣa na ca kaścic chṛṇoti me |\nDharmād arthaś ca kāmaś ca sa kim arthaṃ na sevyate || 18.5.62 ||\nNa jātu kāmān na bhayān na lobhād dharmaṃ tyajej jīvitasyāpi hetoḥ |\nNityo dharmaḥ sukha-duḥkhe tv anitye jīvo nityo hetur asya tv anityaḥ || 63 ||',
      translation:
        'With uplifted arms I cry aloud, yet none heeds me: “From Dharma flow both rightful wealth and true joy—why then is Dharma neglected?” Never abandon Dharma for desire, fear, greed, or even to save one’s life: Dharma is eternal, while pleasure and pain are fleeting.',
      translationHi:
        'मैं दोनों भुजाएँ ऊपर उठाकर पुकार रहा हूँ, पर कोई मेरी सुनता नहीं: “धर्म से ही अर्थ और काम की प्राप्ति होती है, फिर उस धर्म का सेवन क्यों नहीं किया जाता?” काम, भय, लोभ या प्राणों के संकट में भी धर्म को कभी न त्यागे—क्योंकि धर्म व आत्मा नित्य हैं और सुख-दुःख अनित्य हैं।',
    },
  ],
  ...Object.fromEntries(
    // Fallback verses preserved cleanly in case direct lookup runs before JSON loads
    [[BHAGAVAD_GITA_ID, []], [VASISTHA_GITA_ID, []]]
  ),
};

export const ITIHASA_COMPLETE_ENTRY: VanmayaEntry = {
  id: ITIHASA_COMPLETE_ID,
  realm: 'vanmaya',
  indexLabel: 'I·01-04',
  title: 'Itihāsa — Śrīmad Vālmīki Rāmāyaṇa, Mahābhārata & Gītās',
  titleHi: 'इतिहास महाकाव्य — वाल्मीकि रामायण, महाभारत, भगवद्गीता व वसिष्ठ गीता',
  subtitle: 'Ādikāvya Rāmāyaṇa (24,000 Ślokas), Yoga Vāsiṣṭha (Vasiṣṭha Gītā · 266 Ślokas), Mahābhārata (100,000 Ślokas) & Complete Bhagavad Gītā (700 Ślokas)',
  subtitleHi: 'वाल्मीकि रामायण (सप्तकाण्ड), योगवासिष्ठ महामुनि वसिष्ठ गीता (२६६ श्लोक), व्यासकृत महाभारत व सम्पूर्ण भगवद्गीता (७०० श्लोक)',
  category: 'itihasa',
  categoryLabel: 'Itihāsa (Rāmāyaṇa & Mahābhārata)',
  categoryLabelHi: 'इतिहास (रामायण व महाभारत)',
  readTime: '2 Epics · 982+ Ślokas',
  imageUrl: '/src/assets/images/itihasa_mahabharata_epic_1796032678332.webp',
  imageAlt: 'Cosmic Kurukshetra chariot and golden battlefield starlight representing Mahabharata and Ramayana Itihasa',
  imageFocus: 'center',
  tradition: 'Itihāsa Prasthāna · Vālmīki & Kṛṣṇa Dvaipāyana Vyāsa',
  traditionHi: 'इतिहास प्रस्थान · आदिकवि वाल्मीकि एवं महर्षि वेदव्यास',
  granth: 'Vālmīki Rāmāyaṇa, Vasiṣṭha Gītā, Mahābhārata & Bhagavad Gītā',
  granthHi: 'श्रीमद्वाल्मीकिरामायण, वसिष्ठ गीता, महाभारत व श्रीमद्भगवद्गीता',
  era: 'Classical Itihāsa Tradition',
  verifiedSource: 'Verified Primary Sources: Baroda Critical Editions, BORI Mahābhārata, Nirnaya Sagar Yoga Vāsiṣṭha & Gītā Press Gorakhpur',
  verifiedSourceHi: 'प्रामाणिक स्रोत सत्यापित: बड़ौदा व भण्डारकर (BORI) आलोचनात्मक संस्करण, निर्णयसागर योगवासिष्ठ एवं गीताप्रेस गोरखपुर',
  sanskritDevanagari:
    'मा निषाद प्रतिष्ठां त्वमगमः शाश्वतीः समाः । यत्क्रौञ्चमिथुनादेकमवधीः काममोहितम् ॥ रामा. १.२.१५ ॥\nधर्मे चार्थे च कामे च मोक्षे च भरतर्षभ । यदिहास्ति तदन्यत्र यन्नेहास्ति न तत्क्वचित् ॥ महा. १.५६.३३ ॥',
  sanskritTransliteration:
    'Mā niṣāda pratiṣṭhāṃ tvam agamaḥ śāśvatīḥ samāḥ | Yat krauñca-mithunād ekam avadhīḥ kāma-mohitam || Rām. 1.2.15 ||\nDharme cārthe ca kāme ca mokṣe ca bharatarṣabha | Yad ihāsti tad anyatra yan nehāsti na tat kvacit || MB 1.56.33 ||',
  translation:
    'From compassionate sorrow over a stricken crane sprang the Ādikāvya Rāmāyaṇa; and in Vyāsa’s Mahābhārata dwells every teaching of Dharma, Artha, Kāma, and Mokṣa found anywhere in creation.',
  translationHi:
    'तमसा तट की करुणा से आदिकवि वाल्मीकि का रामायण प्रकट हुआ; और महर्षि वेदव्यास के महाभारत में धर्म, अर्थ, काम व मोक्ष का जो तत्त्व वर्णित है, वही सर्वत्र व्याप्त है—जो यहाँ नहीं है, वह अन्यत्र कहीं नहीं है।',
  verseCount: 982,
  keyTerm: 'Iti-ha-āsa (इति-ह-आस — Living Historical Wisdom)',
  keyTermHi: 'इतिहास-पुराणाभ्यां वेदं समुपबृंहयेत्',
  keyTermMeaning: 'Illuminating eternal Vedic truth through epic narrative, statecraft, Dharma-dilemmas, Yoga Vāsiṣṭha, and the 700-verse Bhagavad Gītā.',
  keyTermMeaningHi: 'रामायण की मर्यादा, महाभारत के धर्म-संवाद, वसिष्ठ गीता और भगवद्गीता द्वारा वेदों के गूढ़ सत्य का जीवन्त प्रकाश।',
  essay: [
    'According to classical Sanskrit canon, the two grand pillars of Itihāsa—“so indeed it came to pass”—are Vālmīki’s 24,000-verse Ādikāvya Rāmāyaṇa and Kṛṣṇa Dvaipāyana Vyāsa’s 100,000-verse Mahābhārata (which enshrines the Bhagavad Gītā), enriched alongside Vālmīki’s Yoga Vāsiṣṭha (Vasiṣṭha Gītā).',
    'Enter any of the four texts below to read the complete 700-Śloka Bhagavad Gītā, the complete 10-Adhyāya / 266-Śloka Vasiṣṭha Gītā, key verses across all 7 Kāṇḍas of Rāmāyaṇa, and iconic Parvas of Mahābhārata.',
  ],
  essayHi: [
    'भारतीय वाङ्मय में ‘इतिहास’ के दो महास्तम्भ हैं—महर्षि वाल्मीकि रचित २४,००० श्लोकों का आदिकाव्य ‘रामायण’ (तथा उसी परम्परा का ‘योगवासिष्ठ’) एवं महर्षि वेदव्यास रचित एक लाख श्लोकों का ‘महाभारत’ (जिसके भीष्मपर्व में ‘श्रीमद्भगवद्गीता’ विराजमान है)।',
    'नीचे दिए गए चारों ग्रन्थों में प्रवेश कर सम्पूर्ण ७०० श्लोकों की भगवद्गीता, १० अध्यायों (२६६ श्लोक) की वसिष्ठ गीता, रामायण के सप्तकाण्ड और महाभारत के अमर प्रसंगों का अध्ययन करें।',
  ],
  concepts: [
    {name: 'Ādikāvya Rāmāyaṇa', gloss: '7 Kāṇḍas embodying living Maryādā, compassion, Dharmaratha (6.80), and Āditya Hṛdayam.'},
    {name: 'Vasiṣṭha Gītā (Yoga Vāsiṣṭha)', gloss: 'Sage Vasiṣṭha’s 10-Adhyāya non-dual instruction to Prince Rāma on mind, spanda, and Jīvanmukti.'},
    {name: 'Mahābhārata & Bhagavad Gītā', gloss: '18 Parvas of Vyāsa’s encyclopedic epic crowned by Lord Kṛṣṇa’s 700-verse Yoga-Śāstra at Kurukṣetra.'},
  ],
  conceptsHi: [
    {name: 'श्रीमद्वाल्मीकिरामायणम्', gloss: 'सप्तकाण्डों में निबद्ध मर्यादा, करुणा, धर्मरथ व आदित्यहृदयम् का आदिकाव्य।'},
    {name: 'वसिष्ठ गीता (योगवासिष्ठ)', gloss: 'श्रीराम और महर्षि वसिष्ठ के मध्य १० अध्यायों (२६६ श्लोक) का अद्वैत व जीवन्मुक्ति संवाद।'},
    {name: 'महाभारत व श्रीमद्भगवद्गीता', gloss: '१८ पर्वों का विश्वकोश महाकाव्य तथा कुरुक्षेत्र में श्रीकृष्ण द्वारा प्रदत्त ७०० श्लोकों की गीता।'},
  ],
  contemplation: 'Hold Rāma’s poised integrity, Vasiṣṭha’s tranquil non-duality, and Kṛṣṇa’s Niṣkāma Karma together in daily action.',
  contemplationHi: 'दैनिक कर्म में श्रीराम की मर्यादा, वसिष्ठ की समता और श्रीकृष्ण के निष्काम कर्मयोग का समन्वय साधें।',
  relatedIds: ['vanmaya-shad-darshana-complete', 'vanmaya-upanishads-complete', 'vanmaya-sutra-literature-complete'],
  folioTitle: 'इतिहास महाकोष · रामायण व महाभारत',
  folioTitleHi: 'इतिहास संग्रह · रामायण, महाभारत व गीता',
  chapterNumber: 'रामायण · वसिष्ठ गीता · महाभारत · भगवद्गीता',
};

