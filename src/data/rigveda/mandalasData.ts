import type {SacredVerse} from '../../types/universe';

export interface RigvedaSuktaInfo {
  suktaNumber: number;
  titleEn: string;
  titleHi: string;
  devataEn: string;
  devataHi: string;
  rishiEn: string;
  rishiHi: string;
  verses: SacredVerse[];
}

export type RigvedaArtVariant =
  | 'varuna-rta'
  | 'kanva-pragatha'
  | 'pavamana-soma'
  | 'nasadiya-hiranyagarbha';

export interface RigvedaMandalaInfo {
  mandalaNumber: number;
  titleEn: string;
  titleHi: string;
  rishiTraditionEn: string;
  rishiTraditionHi: string;
  suktaCount: number;
  mantraCount: number;
  descriptionEn: string;
  descriptionHi: string;
  imageUrl?: string;
  imageAlt: string;
  artVariant?: RigvedaArtVariant;
}

export const RIGVEDA_MANDALAS: RigvedaMandalaInfo[] = [
  {
    mandalaNumber: 1,
    titleEn: 'Maṇḍala 1 — 191 Sūktas',
    titleHi: 'प्रथम मण्डल — १९१ सूक्त (मधुच्छन्दादि ऋषि)',
    rishiTraditionEn: 'Madhucchandas, Medhātithi, Dīrghatamas & Agastya',
    rishiTraditionHi: 'मधुच्छन्दा, मेधातिथि, दीर्घतमा व अगस्त्य ऋषि',
    suktaCount: 191,
    mantraCount: 2006,
    descriptionEn: 'The grand opening book encompassing 191 Sūktas, Agni hymns, Asyavāmīya Sūkta (1.164) and Agastya hymns.',
    descriptionHi: 'समग्र प्रथम मण्डल जिसमें १९१ सूक्त, अग्निमीळे सूक्त, अस्यवामीय सूक्त (१.१६४) तथा अगस्त्य सूक्त संकलित हैं।',
    imageUrl: '/src/assets/images/rigveda_m1_agni_1795929282212.webp',
    imageAlt: 'Sacred Vedic Agni Yajna altar beneath a starry temple sky and twelve-spoked cosmic solar wheel',
  },
  {
    mandalaNumber: 2,
    titleEn: 'Maṇḍala 2 — 43 Sūktas',
    titleHi: 'द्वितीय मण्डल — ४३ सूक्त (गृत्समद ऋषि)',
    rishiTraditionEn: 'Gṛtsamada Śaunaka Lineage',
    rishiTraditionHi: 'गृत्समद शौनक ऋषि परिवार',
    suktaCount: 43,
    mantraCount: 429,
    descriptionEn: 'Revealed primarily to Ṛṣi Gṛtsamada and his lineage, renowned for powerful Agni and Indra hymns.',
    descriptionHi: 'महर्षि गृत्समद तथा उनके शिष्यों द्वारा दृष्ट, जो अग्नि और इन्द्र के ओजस्वी मन्त्रों के लिए प्रसिद्ध है।',
    imageUrl: '/src/assets/images/rigveda_m2_gritsamada_1795929282582.webp',
    imageAlt: 'Ancient sage Gritsamada meditating beside sacred fire while golden thunderbolts illuminate Himalayan storm peaks',
  },
  {
    mandalaNumber: 3,
    titleEn: 'Maṇḍala 3 — 62 Sūktas',
    titleHi: 'तृतीय मण्डल — ६२ सूक्त (विश्वामित्र ऋषि)',
    rishiTraditionEn: 'Viśvāmitra Gāthina Lineage (includes Gāyatrī Mantra 3.62.10)',
    rishiTraditionHi: 'विश्वामित्र गोत्र (जिसमें गायत्री मन्त्र ३.६२.१० समाहित है)',
    suktaCount: 62,
    mantraCount: 617,
    descriptionEn: 'Composed by Viśvāmitra and the Viśvāmitras, housing the eternal Gāyatrī Mantra (3.62.10) and Agni hymns.',
    descriptionHi: 'महर्षि विश्वामित्र और उनके वंशजों द्वारा रचित, जिसमें महामन्त्र गायत्री (३.६२.१०) प्रतिष्ठित है।',
    imageUrl: '/src/assets/images/rigveda_m3_gayatri_1795929282313.webp',
    imageAlt: 'Radiant Savitr golden sun rising over Himalayan rivers illuminating Sage Vishvamitra in dawn reverence',
  },
  {
    mandalaNumber: 4,
    titleEn: 'Maṇḍala 4 — 58 Sūktas',
    titleHi: 'चतुर्थ मण्डल — ५८ सूक्त (वामदेव ऋषि)',
    rishiTraditionEn: 'Vāmadeva Gautama Lineage',
    rishiTraditionHi: 'वामदेव गौतम ऋषि परिवार',
    suktaCount: 58,
    mantraCount: 589,
    descriptionEn: 'Revealed to Vāmadeva, featuring profound cosmic bird imagery and awakening hymns.',
    descriptionHi: 'ऋषि वामदेव द्वारा दृष्ट, जिसमें दिव्य पक्षी, उषा और प्रकाश के उद्बोधक मन्त्र हैं।',
    imageUrl: '/src/assets/images/rigveda_m4_vamadeva_1795929284126.webp',
    imageAlt: 'Radiant divine golden falcon Suparna soaring across twilight mountain clouds carrying celestial light',
  },
  {
    mandalaNumber: 5,
    titleEn: 'Maṇḍala 5 — 87 Sūktas',
    titleHi: 'पञ्चम मण्डल — ८७ सूक्त (अत्रि ऋषि)',
    rishiTraditionEn: 'Atri Bhauma Lineage',
    rishiTraditionHi: 'अत्रि भौम ऋषि परिवार (विश्वेदेवा व अग्नि)',
    suktaCount: 87,
    mantraCount: 727,
    descriptionEn: 'Composed by the Atris, invoking Agni, Mitra-Varuṇa, and the Maruts with transcendent lyricism.',
    descriptionHi: 'अत्रि वंश के ऋषियों द्वारा रचित, जो अग्नि, मित्रावरुण और मरुद्गण की स्तुतियों के लिए विख्यात है।',
    imageUrl: '/src/assets/images/rigveda_m5_maruts_1795929284900.webp',
    imageAlt: 'Celestial golden storm chariots of the Maruts gliding across sapphire-black storm clouds and amber lightning',
  },
  {
    mandalaNumber: 6,
    titleEn: 'Maṇḍala 6 — 75 Sūktas',
    titleHi: 'षष्ठ मण्डल — ७५ सूक्त (भरद्वाज ऋषि)',
    rishiTraditionEn: 'Bharadvāja Bārhaspatya Lineage',
    rishiTraditionHi: 'भरद्वाज बार्हस्पत्य ऋषि परिवार',
    suktaCount: 75,
    mantraCount: 765,
    descriptionEn: 'Revealed to Bharadvāja and his lineage, celebrated for martial protection and vigorous Agni-Indra hymns.',
    descriptionHi: 'महर्षि भरद्वाज द्वारा दृष्ट, जो राष्ट्र-संरक्षण, ओज और इन्द्र-अग्नि के बलदायक मन्त्रों का संग्रह है।',
    imageUrl: '/src/assets/images/rigveda_m6_bharadvaja_1795929285577.webp',
    imageAlt: 'Eternal sacred flame Agni Vaishvanara burning inside a carved black-granite Vedic temple sanctum',
  },
  {
    mandalaNumber: 7,
    titleEn: 'Maṇḍala 7 — 104 Sūktas',
    titleHi: 'सप्तम मण्डल — १०४ सूक्त (वसिष्ठ ऋषि)',
    rishiTraditionEn: 'Vasiṣṭha Maitrāvaruṇi Lineage (includes Varuṇa hymns)',
    rishiTraditionHi: 'ब्रह्मर्षि वसिष्ठ मैत्रावरुणि ऋषि परिवार (वरुण व मित्र स्तुतियाँ)',
    suktaCount: 104,
    mantraCount: 841,
    descriptionEn: 'Composed by Vasiṣṭha and his family, featuring sublime hymns to Varuṇa, moral law (Ṛta) and dawn.',
    descriptionHi: 'ब्रह्मर्षि वसिष्ठ और उनके वंशजों द्वारा रचित, जिसमें वरुण देव, ऋत (नैतिक नियम) और उषा के दिव्य सूक्त हैं।',
    imageUrl: '/src/assets/images/rigveda_m7_varuna_rta_1795968565000.webp',
    imageAlt: 'Cosmic starry ocean and intersecting golden rings of Rta cosmic law under rose-gold dawn',
    artVariant: 'varuna-rta',
  },
  {
    mandalaNumber: 8,
    titleEn: 'Maṇḍala 8 — 103 Sūktas',
    titleHi: 'अष्टम मण्डल — १०३ सूक्त (कण्व ऋषि व प्रागाथ)',
    rishiTraditionEn: 'Kaṇva & Aṅgirasa Lineage (Prāgatha)',
    rishiTraditionHi: 'कण्व एवं आङ्गिरस ऋषि परिवार (प्रागाथ गोत्र)',
    suktaCount: 103,
    mantraCount: 1716,
    descriptionEn: 'Revealed primarily to Kaṇva and pragatha strophic chanters, noted for melodious hymns and Indra praise.',
    descriptionHi: 'कण्व ऋषि और उनके शिष्यों द्वारा दृष्ट, जो संगीतमय प्रगाथ छन्दों और इन्द्र-स्तुति के लिए प्रसिद्ध है।',
    imageUrl: '/src/assets/images/rigveda_m8_kanva_pragatha_1795968566220.webp',
    imageAlt: 'Harmonic golden acoustic meter waves and resonance mandala honoring Pragatha Vedic chanting',
    artVariant: 'kanva-pragatha',
  },
  {
    mandalaNumber: 9,
    titleEn: 'Maṇḍala 9 — 114 Sūktas',
    titleHi: 'नवम मण्डल — ११४ सूक्त (पवमान सोम)',
    rishiTraditionEn: 'Pavamāna Soma Ṛṣis (All dedicated to Soma)',
    rishiTraditionHi: 'पवमान सोम ऋषिगण (समग्र मण्डल सोम देवता को समर्पित)',
    suktaCount: 114,
    mantraCount: 1108,
    descriptionEn: 'Entirely dedicated to Pavamāna Soma—the celestial elixir of divine inspiration, clarity and immortal joy.',
    descriptionHi: 'समग्र मण्डल पवमान सोम (दिव्य अमृत, प्रेरणा और चेतना के सोमरस) को समर्पित ११४ सूक्तों का दिव्य पुष्पहार है।',
    imageUrl: '/src/assets/images/rigveda_m9_pavamana_soma_1795968567287.webp',
    imageAlt: 'Luminous golden Soma elixir drops pouring into a cosmic lotus chalice over starry ripples',
    artVariant: 'pavamana-soma',
  },
  {
    mandalaNumber: 10,
    titleEn: 'Maṇḍala 10 — 191 Sūktas',
    titleHi: 'दशम मण्डल — १९१ सूक्त (नासदीय, पुरुष, हिरण्यगर्भ सूक्त)',
    rishiTraditionEn: 'Mahānārāyaṇa, Yama, Vāc, Hiraṇyagarbha, Prajāpati & Sūktas',
    rishiTraditionHi: 'महानायण, यम, वाक्, हिरण्यगर्भ, प्रजापति व नासदीय सूक्त द्रष्टारिषि',
    suktaCount: 191,
    mantraCount: 1754,
    descriptionEn: 'The concluding philosophical masterpiece encompassing the Nāsadīya Sūkta, Puruṣa Sūkta, Hiraṇyagarbha Sūkta and Vāc Sūkta.',
    descriptionHi: 'दार्शनिक शिखर मण्डल जिसमें नासदीय सूक्त (१०.१२९), पुरुष सूक्त, हिरण्यगर्भ सूक्त तथा विवाह-संस्कार सूक्त संकलित हैं।',
    imageUrl: '/src/assets/images/rigveda_m10_nasadiya_1795968566881.webp',
    imageAlt: 'Radiant golden Hiranyagarbha cosmic womb glowing inside primordial unmanifest deep space of Nasadiya Sukta',
    artVariant: 'nasadiya-hiranyagarbha',
  },
];

export const NASADIYA_VERSES: SacredVerse[] = [
  {
    id: 'rv-10-129-1',
    verseNumber: '१०.१२९.१',
    section: 'सूक्त १२९ · भाववृत्तम् (नासदीय सूक्त)',
    sectionEn: 'Sūkta 129 · Creation Hymn (Nāsadīya Sūkta)',
    sanskritDevanagari:
      'नास॑दासी॒न्नो सदा॑सीत्त॒दानीं॒ नासी॒द्रजो॒ नो व्यो॑मा प॒रो यत् । किमाव॑रीवः॒ कुह॒ कस्य॒ शर्म॒न्नंभः॒ किमा॑सी॒द्गह॑नं गभी॒रं ॥ १ ॥',
    sanskritTransliteration:
      'nāsad āsīn no sad āsīt tadānīṁ nāsīd rajo no vyomā paro yat |\nkim āvarīvaḥ kuha kasya śarmann ambhaḥ kim āsīd gahanaṁ gabhīram ||',
    anvayaHi:
      'न । अस॑त् । आ॒सी॒त् । नो इति॑ । सत् । आ॒सी॒त् । त॒दानी॑म् । न । आ॒सी॒त् । रजः॑ । नो इति॑ । विऽओ॑म । प॒रः । यत् । किम् । आ । अ॒व॒री॒व॒रिति॑ । कुह॑ । कस्य॑ । शर्म॑न् । अम्भः॑ । किम् । आ॒सी॒त् । गह॑नम् । ग॒भी॒रम् ॥',
    translationHi:
      'उस समय या प्रलयकाल में असत् नहीं था। जो सत् (जीवात्मा आदि) है, वह भी नहीं था। पृथ्वी भी नहीं थी और आकाश तथा आकाश में विद्यमान सातों भुवन भी नहीं थे। आवरण (ब्रह्माण्ड) भी कहाँ था? किसका कहाँ स्थान था? क्या दुर्गम और गंभीर जल उस समय था?',
    translation:
      'THEN was not non-existent nor existent: there was no realm of air, no sky beyond it. What covered in, and where? and what gave shelter? Was water there, unfathomed depth of water?',
    commentaryHi:
      'शाकल संहिता के इस अद्वितीय नासदीय सूक्त के प्रथम मन्त्र में सृष्टि के पूर्व की अवाक्नीय, अद्वैत एवं अनिर्वाच्य अवस्था का वर्णन है जहाँ सत् और असत् दोनों से परे शुद्ध चेतना का अस्तित्व था।',
  },
  {
    id: 'rv-10-129-2',
    verseNumber: '१०.१२९.२',
    section: 'सूक्त १२९ · भाववृत्तम् (नासदीय सूक्त)',
    sectionEn: 'Sūkta 129 · Creation Hymn (Nāsadīya Sūkta)',
    sanskritDevanagari:
      'न मृ॒त्युरा॑सीद॒मृतं॒ न तर्हि॒ न रात्र्या॒ अह्न॑ आसीत्प्रके॒तः । आनी॑दवा॒तं स्व॒धया॒ तदेकं॒ तस्मा॑द्धा॒न्यन्न प॒रः किं च॒नास॑ ॥ २ ॥',
    sanskritTransliteration:
      'na mṛtyur āsīd amṛtaṁ na tarhi na rātryā ahna āsīt praketaḥ |\nānīd avātaṁ svadhayā tad ekaṁ tasmād dhānyan na paraḥ kiṁ canāsa ||',
    anvayaHi:
      'न । मृ॒त्युः । आ॒सी॒त् । अ॒मृत॑म् । न । तर्हि॑ । न । रात्र्याः॑ । अह्नः॑ । आ॒सी॒त् । प्र॒ऽके॒तः । आनी॑त् । अ॒वा॒तम् । स्व॒धया॑ । तत् । एक॑म् । तस्मा॑त् । ह॒ । अ॒न्यत् । न । प॒रः । किम् । च॒न । आ॒स॒ ॥',
    translationHi:
      'उस समय मृत्यु नहीं थी, अमरता भी नहीं थी, रात और दिन का भेद भी नहीं था। वायु-शून्य और आत्मावलम्बन से श्वास-प्रश्वास युक्त केवल एक ब्रह्म थे। उनके अतिरिक्त और कुछ भी नहीं था।',
    translation:
      "Death was not then, nor was there aught immortal: no sign was there, the day's and night's divider. That One Thing, breathless, breathed by its own nature: apart from it was nothing whatsoever.",
    commentaryHi:
      'यहाँ ‘स्वधा’ अर्थात् अपनी ही स्वयंप्रभ शक्ति से धारण करने वाले निर्वात ऊर्जा स्वरूप ब्रह्म का निरूपण है।',
  },
  {
    id: 'rv-10-129-3',
    verseNumber: '१०.१२९.३',
    section: 'सूक्त १२९ · भाववृत्तम् (नासदीय सूक्त)',
    sectionEn: 'Sūkta 129 · Creation Hymn (Nāsadīya Sūkta)',
    sanskritDevanagari:
      'तम॑ आसी॒त्तम॑सा गू॒ळ्हमग्रे॑ऽप्रके॒तं स॑लि॒लं सर्व॑मा इ॒दं । तु॒च्छ्येना॒भ्वपि॑हितं॒ यदासी॒त्तप॑स॒स्तन्म॑हि॒नाजा॑य॒तैकं॑ ॥ ३ ॥',
    sanskritTransliteration:
      "tama āsīt tamasā gūḻham agre 'praketaṁ salilaṁ sarvam ā idam |\ntucchyenābhv apihitaṁ yad āsīt tapasas tan mahinājāyataikam ||",
    anvayaHi:
      'तमः॑ । आ॒सी॒त् । तम॑सा । गू॒ळ्हम् । अग्रे॑ । अ॒प्र॒ऽके॒तम् । स॒लि॒लम् । सर्व॑म् । आः॒ । इ॒दम् । तु॒च्छ्येन॑ । आ॒भु । अपि॑ऽहितम् । यत् । आसी॑त् । तप॑सः । तत् । म॒हि॒ना । अ॒जा॒य॒त॒ । एक॑म् ॥',
    translationHi:
      'सृष्टि के प्रथम अन्धकार (या माया-रूपी अज्ञान) से अन्धकार (या जगत्कारण) ढका हुआ था। सभी अज्ञात और सब जलमय (या अविभक्त) था। अविद्यमान वस्तु के द्वारा वह सर्वव्यापी आच्छन्न था। तपस्या के प्रभाव से वही एक तत्त्व उत्पन्न हुआ।',
    translation:
      'Darkness there was: at first concealed in darkness this All was indiscriminate chaos. All that existed then was void and formless: by the great power of Warmth was born that Unit.',
    commentaryHi:
      '‘तपसस्तन्महिनाजायतैकम्’ — तप अर्थात् चेतना के संकोच-विकास और ऊष्मीय संकल्प से ब्रह्माण्ड का प्रस्फुटन हुआ।',
  },
  {
    id: 'rv-10-129-4',
    verseNumber: '१०.१२९.४',
    section: 'सूक्त १२९ · भाववृत्तम् (नासदीय सूक्त)',
    sectionEn: 'Sūkta 129 · Creation Hymn (Nāsadīya Sūkta)',
    sanskritDevanagari:
      'काम॒स्तदग्रे॒ सम॑वर्त॒ताधि॒ मन॑सो॒ रेतः॑ प्रथ॒मं यदासी॑त् । स॒तो बंधु॒मस॑ति॒ निर॑विंदन्हृ॒दि प्र॒तीष्या॑ क॒वयो॑ मनी॒षा ॥ ४ ॥',
    sanskritTransliteration:
      'kāmas tad agre sam avartatādhi manaso retaḥ prathamaṁ yad āsīt |\nsato bandhum asati nir avindan hṛdi pratīṣyā kavayo manīṣā ||',
    anvayaHi:
      'कामः॑ । तत् । अग्रे॑ । सम् । अ॒व॒र्त॒त॒ । अधि॑ । मन॑सः । रेतः॑ । प्र॒थ॒मम् । यत् । आसी॑त् । स॒तः । बन्धु॑म् । अस॑ति । निः । अ॒वि॒न्द॒न् । हृ॒दि । प्र॒ति॒ऽइष्य॑ । क॒वयः॑ । म॒नी॒षा ॥',
    translationHi:
      'सर्व-प्रथम परमात्मा के मन में काम (सृष्टि की इच्छा) उत्पन्न हुआ। उससे सर्व प्रथम बीज (उत्पत्ति कारण) निकला। बुद्धिमानों ने विद्यमान बुद्धि के द्वारा अपने अन्तःकरण में विचार करके अविद्यमान वस्तु से वस्तु का उत्पत्ति-स्थान निरूपित किया।',
    translation:
      "Thereafter rose Desire in the beginning, Desire, the primal seed and germ of Spirit. Sages who searched with their heart's thought discovered the existent's kinship in the non-existent.",
  },
  {
    id: 'rv-10-129-5',
    verseNumber: '१०.१२९.५',
    section: 'सूक्त १२९ · भाववृत्तम् (नासदीय सूक्त)',
    sectionEn: 'Sūkta 129 · Creation Hymn (Nāsadīya Sūkta)',
    sanskritDevanagari:
      'ति॒र॒श्चीनो॒ वित॑तो र॒श्मिरे॑षाम॒धः स्वि॑दा॒सी३दु॒परि॑ स्विदासी३त् । रे॒तो॒धा आ॑सन्महि॒मान॑ आसन्त्स्व॒धा अ॒वस्ता॒त्प्रय॑तिः प॒रस्ता॑त् ॥ ५ ॥',
    sanskritTransliteration:
      'tiraścīno vitato raśmir eṣām adhaḥ svid āsī3d upari svid āsī3t |\nretodhā āsan mahimāna āsan svadhā avastāt prayatiḥ parastāt ||',
    anvayaHi:
      'ति॒र॒श्चीनः॑ । विऽत॑तः । र॒श्मिः । ए॒षा॒म् । अ॒धः । स्वि॒त् । आ॒सी॒३त् । उ॒परि॑ । स्वि॒त् । आ॒सी॒३त् । रे॒तः॒ऽधाः । आ॒स॒न् । म॒हि॒मानः॑ । आ॒स॒न् । स्व॒धा । अ॒वस्ता॑त् । प्रऽय॑तिः । प॒रस्ता॑त् ॥',
    translationHi:
      'बीज-धारक पुरुष उत्पन्न हुए। महिमायें उत्पन्न हुई। उनका कार्य-कलाप दोनों पाश्चों (नीचे और ऊपर) विस्तृत हुआ। नीचे स्वधा (अन्न) रहा और ऊपर प्रयति (भोक्ता) अवस्थित हुआ।',
    translation:
      'Transversely was their severing line extended: what was above it then, and what below it? There were begetters, there were mighty forces, free action here and energy up yonder.',
  },
  {
    id: 'rv-10-129-6',
    verseNumber: '१०.१२९.६',
    section: 'सूक्त १२९ · भाववृत्तम् (नासदीय सूक्त)',
    sectionEn: 'Sūkta 129 · Creation Hymn (Nāsadīya Sūkta)',
    sanskritDevanagari:
      'को अ॒द्धा वे॑द॒ क इ॒ह प्र वो॑च॒त्कुत॒ आजा॑ता॒ कुत॑ इ॒यं विसृ॑ष्टिः । अ॒र्वाग्दे॒वा अ॒स्य वि॒सर्ज॑ने॒नाथा॒ को वे॑द॒ यत॑ आब॒भूव॑ ॥ ६ ॥',
    sanskritTransliteration:
      "ko addhā veda ka iha pra vocat kuta ājātā kuta iyaṁ visṛṣṭiḥ |\narvāg devā asya visarjanenāthā ko veda yata ābabhūva ||",
    anvayaHi:
      'कः । अ॒द्धा । वे॒द॒ । कः । इ॒ह । प्र । वो॒च॒त् । कुतः॑ । आऽजा॑ता । कुतः॑ । इ॒यम् । विऽसृ॑ष्टिः । अ॒र्वाक् । दे॒वाः । अ॒स्य । वि॒ऽसर्ज॑नेन । अथ॑ । कः । वे॒द॒ । यतः॑ । आ॒ऽब॒भूव॑ ॥',
    translationHi:
      'प्रकृत तत्त्व को कौन जानता है? कौन उसका वर्णन करे? यह सृष्टि किस उपादान कारण से हुई? किस निमित्त कारण से विविध सृष्टियाँ हुईं? देवता लोग इन सृष्टियों के अनन्तर उत्पन्न हुए है। कहाँ से सृष्टि हुई, यह कौन जानता है?',
    translation:
      "Who verily knows and who can here declare it, whence it was born and whence comes this creation? The Gods are later than this world's production. Who knows then whence it first came into being?",
  },
  {
    id: 'rv-10-129-7',
    verseNumber: '१०.१२९.७',
    section: 'सूक्त १२९ · भाववृत्तम् (नासदीय सूक्त)',
    sectionEn: 'Sūkta 129 · Creation Hymn (Nāsadīya Sūkta)',
    sanskritDevanagari:
      'इ॒यं विसृ॑ष्टि॒र्यत॑ आब॒भूव॒ यदि॑ वा द॒धे यदि॑ वा॒ न । यो अ॒स्याध्य॑क्षः पर॒मे व्यो॑म॒न्त्सो अं॒ग वे॒द॒ यदि॑ वा॒ न वेद॑ ॥ ७ ॥',
    sanskritTransliteration:
      'iyaṁ visṛṣṭir yata ābabhūva yadi vā dadhe yadi vā na |\nyo asyādhyakṣaḥ parame vyoman so aṅga veda yadi vā na veda ||',
    anvayaHi:
      'इ॒यम् । विऽसृ॑ष्टिः । यतः॑ । आ॒ऽब॒भूव॑ । यदि॑ । वा॒ । द॒धे । यदि॑ । वा॒ । न । यः । अ॒स्य॒ । अधि॑ऽअक्षः । प॒र॒मे । विऽओ॑मन् । सः । अ॒ङ्ग । वे॒द॒ । यदि॑ । वा॒ । न । वेद॑ ॥',
    translationHi:
      'ये नाना सृष्टियाँ कहाँ से हुई, किसने सृष्टियाँ की और किसने नहीं कीं, यह सब वे ही जानें, जो इनके स्वामी परम धाम में निवास करते हैं। हो सकता है कि वे भी यह सब नहीं जानते हों।',
    translation:
      'He, the first origin of this creation, whether he formed it all or did not form it, Whose eye controls this world in highest heaven, he verily knows it, or perhaps he knows not.',
    commentaryHi:
      'नासदीय सूक्त का यह अंतिम मन्त्र विज्ञान और अध्यात्म के चरम विस्मय का प्रतीक है, जहाँ परम सत्य को अतिगहन रहस्य के रूप में स्वीकार किया गया है।',
  },
];
