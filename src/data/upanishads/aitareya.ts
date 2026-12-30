import type {SacredVerse} from '../../types/universe';

/**
 * ऐतरेयोपनिषद् (Aitareya Upaniṣad) — ऋग्वेद (ऐतरेय आरण्यक २.४–२.६)
 * Verified complete start-to-end text: Śānti Pāṭha + all 3 Adhyāyas / 5 Khaṇḍas, all 33 Mantras.
 * Primary Source: Sanskrit Wikisource (ऐतरेयोपनिषद्) & Śaṅkarācārya Bhāṣya Recension.
 */
export const AITAREYA_VERSES: SacredVerse[] = [
  {
    id: 'ait-shanti',
    verseNumber: 'शान्तिपाठः',
    section: 'शान्तिपाठः',
    sectionEn: 'Śānti Pāṭha',
    sanskritDevanagari:
      'ॐ वाङ्मे मनसि प्रतिष्ठिता मनो मे वाचि प्रतिष्ठितमाविरावीर्म एधि ।\nवेदस्य म आणीस्थः श्रुतं मे मा प्रहासीरनेनाधीतेनाहोरात्रान् सन्दधाम्यृतं वदिष्यामि सत्यं वदिष्यामि ।\nतन्मामवतु तद्वक्तारमवत्ववतु मामवतु वक्तारमवतु वक्तारम् ॥\nॐ शान्तिः शान्तिः शान्तिः ॥',
    sanskritTransliteration:
      'Om vāṅ me manasi pratiṣṭhitā mano me vāci pratiṣṭhitam āvir āvīr ma edhi |\nVedasya ma āṇīsthaḥ śrutaṃ me mā prahāsīr anenādhītenāhorātrān sandadhāmy ṛtaṃ vadiṣyāmi satyaṃ vadiṣyāmi |\nTan mām avatu tad vaktāram avatv avatu mām avatu vaktāram avatu vaktāram ||\nOm śāntiḥ śāntiḥ śāntiḥ ||',
    translation:
      'Om. May my speech be established in my mind, and my mind in my speech. O Self-luminous One, reveal Yourself to me! May both (mind and speech) bring the truth of the Vedas to me; may what I have heard never forsake me. By this study I join day and night; I shall speak the cosmic right (ṛtam), I shall speak the truth (satyam). May That protect me; may That protect the teacher. Om Peace, Peace, Peace.',
    translationHi:
      'ॐ। मेरी वाणी मन में प्रतिष्ठित हो और मेरा मन वाणी में प्रतिष्ठित हो। हे स्वयंप्रकाश परब्रह्म! आप मेरे लिए प्रकट होइए। हे मन और वाणी! आप दोनों मेरे लिए वेदज्ञान के संवाहक बनें; मेरा सुना हुआ ज्ञान मुझे कभी न छोड़े। इस स्वाध्याय से मैं दिन-रात को सार्थक करूँ। मैं ऋत बोलूँगा, मैं सत्य बोलूँगा। वह परम सत्य मेरी रक्षा करे, वह आचार्य की रक्षा करे। ॐ शान्तिः शान्तिः शान्तिः।',
  },
  // ── प्रथमाध्यायः · प्रथमः खण्डः (1.1.1 – 1.1.4) ──
  {
    id: 'ait-1-1-1',
    verseNumber: '१.१.१',
    section: 'अध्याय १ · खण्ड १',
    sectionEn: 'Adhyāya 1.1',
    sanskritDevanagari:
      'आत्मा वा इदमेक एवाग्र आसीन्नान्यत्किञ्चन मिषत् । स ईक्षत लोकान्नु सृजा इति ॥ १.१.१ ॥',
    sanskritTransliteration:
      'Ātmā vā idam eka evāgra āsīn nānyat kiñcana miṣat | Sa īkṣata lokān nu sṛjā iti || 1.1.1 ||',
    translation:
      'In the beginning, all this was verily the One Self alone; nothing else whatsoever blinked or stirred. He beheld and willed: “Let Me now create the worlds.”',
    translationHi:
      'सृष्टि के आरम्भ में यह सब कुछ केवल एक अद्वितीय ‘आत्मा’ ही था; उसके अतिरिक्त पलक झपकाने वाला (क्रियाशील) कुछ भी अन्य न था। उस परमात्मा ने संकल्प किया—“अब मैं लोकों की रचना करूँ।”',
  },
  {
    id: 'ait-1-1-2',
    verseNumber: '१.१.२',
    section: 'अध्याय १ · खण्ड १',
    sectionEn: 'Adhyāya 1.1',
    sanskritDevanagari:
      'स इमाँल्लोकानसृजत । अम्भो मरीचीर्मरमापोऽदोऽम्भः परेण दिवं द्यौः प्रतिष्ठाऽन्तरिक्षं मरीचयः ।\nपृथिवी मरो या अधस्तात्ता आपः ॥ १.१.२ ॥',
    sanskritTransliteration:
      'Sa imāṃl lokān asṛjata | Ambho marīcīr maram āpo’do’mbhaḥ pareṇa divaṃ dyauḥ pratiṣṭhā’ntarikṣaṃ marīcayaḥ |\nPṛthivī maro yā adhastāt tā āpaḥ || 1.1.2 ||',
    translation:
      'He created these four worlds: Ambhas (celestial waters), Marīci (rays of mid-space), Mara (the mortal earth), and Āpas (the waters beneath). Ambhas is beyond heaven, with heaven as its support; the mid-space is Marīci; the earth is Mara; and the waters below are Āpas.',
    translationHi:
      'उन्होंने इन लोकों की रचना की—अम्भः, मरीचि, मर और आपः। द्युलोक से परे का लोक ‘अम्भः’ है जिसकी प्रतिष्ठा द्युलोक है; अन्तरिक्ष ‘मरीचि’ है; यह मर्त्य पृथ्वी ‘मर’ है और इसके नीचे जो जल-लोक है, वह ‘आपः’ है।',
  },
  {
    id: 'ait-1-1-3',
    verseNumber: '१.१.३',
    section: 'अध्याय १ · खण्ड १',
    sectionEn: 'Adhyāya 1.1',
    sanskritDevanagari:
      'स ईक्षतेमे नु लोका लोकपालान्नु सृजा इति । सोऽद्भ्य एव पुरुषं समुद्धृत्यामूर्छयत् ॥ १.१.३ ॥',
    sanskritTransliteration:
      'Sa īkṣateme nu lokā lokapālān nu sṛjā iti | So’dbhya eva puruṣaṃ samuddhṛtyāmūrchayat || 1.1.3 ||',
    translation:
      'He reflected: “Here indeed are the worlds; let Me now create the guardians of the worlds.” Drawing forth a cosmic Person (Puruṣa) from the primal waters themselves, He gave Him form.',
    translationHi:
      'उन्होंने संकल्प किया—“ये लोक तो बन गए, अब मैं लोकपालों (इनका संचालन करने वाले देवों) की रचना करूँ।” तब उन्होंने उन्हीं पञ्चभूत रूपी जलों से एक विराट् पुरुष (पिण्ड) को निकालकर आकार दिया।',
  },
  {
    id: 'ait-1-1-4',
    verseNumber: '१.१.४',
    section: 'अध्याय १ · खण्ड १',
    sectionEn: 'Adhyāya 1.1',
    sanskritDevanagari:
      'तमभ्यतपत्तस्याभितप्तस्य मुखं निरभिद्यत यथाऽण्डं मुखाद्वाग्वाचोऽग्निर्नासिके निरभिद्येतां नासिकाभ्यां प्राणः प्राणाद्वायुरक्षिणी निरभिद्येतामक्षिभ्यां चक्षुश्चक्षुष आदित्यः कर्णौ निरभिद्येतां कर्णाभ्यां श्रोत्रं श्रोत्राद्दिशस्त्वङ्निरभिद्यत त्वचो लोमानि लोमभ्य ओषधिवनस्पतयो हृदयं निरभिद्यत हृदयान्मनो मनसश्चन्द्रमा नाभिर्निरभिद्यत नाभ्या अपानोऽपानान्मृत्युः शिश्नं निरभिद्यत शिश्नाद्रेतो रेतस आपः ॥ १.१.४ ॥',
    sanskritTransliteration:
      'Tam abhyatapat tasyābhitaptasya mukhaṃ nirabhidyata yathā’ṇḍaṃ mukhād vāg vāco’gnir nāsike nirabhidyetāṃ nāsikābhyāṃ prāṇaḥ prāṇād vāyur akṣiṇī nirabhidyetām akṣibhyāṃ cakṣuś cakṣuṣa ādityaḥ karṇau nirabhidyetāṃ karṇābhyāṃ śrotraṃ śrotrād diśas tvaṅ nirabhidyata tvaco lomāni lomabhya oṣadhi-vanaspatayo hṛdayaṃ nirabhidyata hṛdayān mano manasaś candramā nābhir nirabhidyata nābhyā apāno’pānān mṛtyuḥ śiśnaṃ nirabhidyata śiśnād reto retasa āpaḥ || 1.1.4 ||',
    translation:
      'He brooded over Him with creative heat. As He was brooded over, a mouth opened like an egg; from the mouth came speech, from speech Fire. Nostrils opened; from nostrils came breath, from breath Air. Eyes opened; from eyes came sight, from sight the Sun. Ears opened; from ears came hearing, from hearing the Directions. Skin emerged; from skin came hairs, from hairs herbs and trees. The heart emerged; from the heart came mind, from mind the Moon. The navel emerged; from the navel came apāna, from apāna Death. The generative organ emerged; from it seed, from seed the Waters.',
    translationHi:
      'परमात्मा ने उस पिण्ड पर ज्ञान-तप (संकल्प) किया। तप्त होने पर अण्डे के समान उसका मुख प्रकट हुआ; मुख से वाक् इन्द्रिय और वाणी से अग्निदेव उत्पन्न हुए। दोनों नासिकाएँ प्रकट हुईं; उनसे प्राण और प्राण से वायुदेव हुए। नेत्र प्रकट हुए; उनसे दृष्टि और दृष्टि से सूर्यदेव हुए। कान प्रकट हुए; उनसे श्रोत्र और श्रोत्र से दिशाएँ हुईं। त्वचा प्रकट हुई; उससे रोम और रोमों से औषधियाँ व वनस्पतियाँ हुईं। हृदय प्रकट हुआ; उससे मन और मन से चन्द्रमा हुए। नाभि प्रकट हुई; उससे अपान और अपान से मृत्युदेव हुए। जननेन्द्रिय प्रकट हुई; उससे वीर्य और वीर्य से जल की उत्पत्ति हुई।',
  },
  // ── प्रथमाध्यायः · द्वितीयः खण्डः (1.2.1 – 1.2.5) ──
  {
    id: 'ait-1-2-1',
    verseNumber: '१.२.१',
    section: 'अध्याय १ · खण्ड २',
    sectionEn: 'Adhyāya 1.2',
    sanskritDevanagari:
      'ता एता देवताः सृष्टा अस्मिन्महत्यर्णवे प्रापतन् । तमशनायापिपासाभ्यामन्ववार्जत् ।\nता एनमब्रुवन्नायतनं नः प्रजानीहि यस्मिन्प्रतिष्ठिता अन्नमदामेति ॥ १.२.१ ॥',
    sanskritTransliteration:
      'Tā etā devatāḥ sṛṣṭā asmin mahaty arṇave prāpatan | Tam aśanāyā-pipāsābhyām anvavārjat |\nTā enam abruvann āyatanaṃ naḥ prajānīhi yasmin pratiṣṭhitā annam adāmeti || 1.2.1 ||',
    translation:
      'Those deities thus created fell into this vast ocean of cosmic existence. He subjected that Person to hunger and thirst. Then the deities said to Him: “Assign us an abode wherein established we may partake of food.”',
    translationHi:
      'वे सभी उत्पन्न हुए देवता इस संसार रूपी महासागर में आ पड़े। परमात्मा ने उस विराट् पुरुष को भूख और प्यास से संयुक्त कर दिया। तब उन देवताओं ने परमात्मा से कहा—“हमारे लिए कोई ऐसा निवास-स्थान (शरीर) निश्चित कीजिए जिसमें स्थित होकर हम अन्न का भोग कर सकें।”',
  },
  {
    id: 'ait-1-2-2',
    verseNumber: '१.२.२',
    section: 'अध्याय १ · खण्ड २',
    sectionEn: 'Adhyāya 1.2',
    sanskritDevanagari:
      'ताभ्यो गामानयत्ता अब्रुवन्न वै नोऽयमलमिति । ताभ्योऽश्वमानयत्ता अब्रुवन्न वै नोऽयमलमिति ॥ १.२.२ ॥',
    sanskritTransliteration:
      'Tābhyo gām ānayat tā abruvanna vai no’yam alam iti | Tābhyo’śvam ānayat tā abruvanna vai no’yam alam iti || 1.2.2 ||',
    translation:
      'He brought them a cow; they said: “This is surely not sufficient for us.” He brought them a horse; they said: “This too is not sufficient for us.”',
    translationHi:
      'परमात्मा ने उनके समक्ष गौ का शरीर प्रस्तुत किया; देवताओं ने कहा—“यह हमारे लिए पर्याप्त नहीं है।” तब उन्होंने अश्व का शरीर प्रस्तुत किया; देवताओं ने कहा—“यह भी हमारे लिए पर्याप्त नहीं है।”',
  },
  {
    id: 'ait-1-2-3',
    verseNumber: '१.२.३',
    section: 'अध्याय १ · खण्ड २',
    sectionEn: 'Adhyāya 1.2',
    sanskritDevanagari:
      'ताभ्यः पुरुषमानयत्ता अब्रुवन् सुकृतं बतेति पुरुषो वाव सुकृतम् ।\nता अब्रवीद्यथायतनं प्रविशतेति ॥ १.२.३ ॥',
    sanskritTransliteration:
      'Tābhyaḥ puruṣam ānayat tā abruvan sukṛtaṃ bateti puruṣo vāva sukṛtam |\nTā abravīd yathāyatanaṃ praviśateti || 1.2.3 ||',
    translation:
      'Then He brought them the human form (Puruṣa). They exclaimed: “Ah, well-fashioned indeed!” Verily, the human being is wonderfully fashioned. He said to them: “Enter into your respective abodes.”',
    translationHi:
      'तब उन्होंने उनके समक्ष ‘मनुष्य’ का शरीर प्रस्तुत किया। देवताओं ने हर्षित होकर कहा—“अहा! यह अत्यन्त सुन्दर रचना (सुकृतम्) है!” सचमुच मनुष्य देह सर्वोत्कृष्ट रचना है। तब परमात्मा ने उनसे कहा—“अब अपने-अपने निर्धारित स्थानों में प्रवेश करो।”',
  },
  {
    id: 'ait-1-2-4',
    verseNumber: '१.२.४',
    section: 'अध्याय १ · खण्ड २',
    sectionEn: 'Adhyāya 1.2',
    sanskritDevanagari:
      'अग्निर्वाग्भूत्वा मुखं प्राविशद्वायुः प्राणो भूत्वा नासिके प्राविशदादित्यश्चक्षुर्भूत्वाऽक्षिणी प्राविशद्दिशः श्रोत्रं भूत्वा कर्णौ प्राविशन्नोषधिवनस्पतयो लोमानि भूत्वा त्वचं प्राविशंश्चन्द्रमा मनो भूत्वा हृदयं प्राविशन्मृत्युरपानो भूत्वा नाभिं प्राविशदापो रेतो भूत्वा शिश्नं प्राविशन् ॥ १.२.४ ॥',
    sanskritTransliteration:
      'Agnir vāg bhūtvā mukhaṃ prāviśad vāyuḥ prāṇo bhūtvā nāsike prāviśad ādityaś cakṣur bhūtvā’kṣiṇī prāviśad diśaḥ śrotraṃ bhūtvā karṇau prāviśann oṣadhi-vanaspatayo lomāni bhūtvā tvacaṃ prāviśaṃś candramā mano bhūtvā hṛdayaṃ prāviśan mṛtyur apāno bhūtvā nābhiṃ prāviśad āpo reto bhūtvā śiśnaṃ prāviśan || 1.2.4 ||',
    translation:
      'Fire became speech and entered the mouth; Air became breath and entered the nostrils; the Sun became sight and entered the eyes; the Directions became hearing and entered the ears; herbs and trees became hairs and entered the skin; the Moon became mind and entered the heart; Death became apāna and entered the navel; the Waters became seed and entered the generative organ.',
    translationHi:
      'अग्नि वाणी बनकर मुख में प्रविष्ट हुए; वायु प्राण बनकर नासिका में प्रविष्ट हुए; सूर्य दृष्टि बनकर नेत्रों में प्रविष्ट हुए; दिशाएँ श्रोत्र बनकर कानों में प्रविष्ट हुईं; औषधियाँ और वनस्पतियाँ रोम बनकर त्वचा में प्रविष्ट हुईं; चन्द्रमा मन बनकर हृदय में प्रविष्ट हुए; मृत्यु अपान बनकर नाभि में प्रविष्ट हुए और जल वीर्य बनकर जननेन्द्रिय में प्रविष्ट हुए।',
  },
  {
    id: 'ait-1-2-5',
    verseNumber: '१.२.५',
    section: 'अध्याय १ · खण्ड २',
    sectionEn: 'Adhyāya 1.2',
    sanskritDevanagari:
      'तमशनायापिपासे अब्रूतामावाभ्यामभिप्रजानीहीति ।\nते अब्रवीदेतास्वेव वां देवतास्वाभजाम्येतासु भागिन्यौ करोमीति ।\nतस्माद्यस्यै कस्यै च देवतायै हविर्गृह्यते भागिन्यावेवास्यामशनायापिपासे भवतः ॥ १.२.५ ॥',
    sanskritTransliteration:
      'Tam aśanāyā-pipāse abrūtām āvābhyām abhiprajānīhīti |\nTe abravīd etāsveva vāṃ devatāsv ābhajāmy etāsu bhāginyau karomīti |\nTasmād yasyai kasyai ca devatāyai havir gṛhyate bhāginyāv evāsyām aśanāyā-pipāse bhavataḥ || 1.2.5 ||',
    translation:
      'Then Hunger and Thirst said to Him: “Assign an abode to us two as well.” He answered them: “I allot you a share among these very deities; I make you co-sharers in them.” Therefore, to whichever deity an offering is made, Hunger and Thirst become sharers in it.',
    translationHi:
      'तब भूख और प्यास ने परमात्मा से कहा—“हमारे लिए भी स्थान निश्चित कीजिए।” उन्होंने कहा—“मैं तुम दोनों को इन्हीं देवताओं में भागीदार बनाता हूँ।” इसीलिए जिस किसी भी देवता को हवि अर्पित की जाती है, उसमें भूख और प्यास दोनों स्वभावतः भागीदार होते हैं।',
  },
  // ── प्रथमाध्यायः · तृतीयः खण्डः (1.3.1 – 1.3.14) ──
  {
    id: 'ait-1-3-1',
    verseNumber: '१.३.१',
    section: 'अध्याय १ · खण्ड ३',
    sectionEn: 'Adhyāya 1.3',
    sanskritDevanagari:
      'स ईक्षतेमे नु लोकाश्च लोकपालाश्चान्नमेभ्यः सृजा इति ॥ १.३.१ ॥',
    sanskritTransliteration:
      'Sa īkṣateme nu lokāś ca lokapālāś cānnam ebhyaḥ sṛjā iti || 1.3.1 ||',
    translation:
      'He reflected: “Here now are the worlds and the guardians of the worlds; let Me create food for them.”',
    translationHi:
      'परमात्मा ने विचार किया—“अब ये लोक और लोकपाल दोनों बन चुके हैं, अतः इनके पालन के लिए मैं अन्न की रचना करूँ।”',
  },
  {
    id: 'ait-1-3-2',
    verseNumber: '१.३.२',
    section: 'अध्याय १ · खण्ड ३',
    sectionEn: 'Adhyāya 1.3',
    sanskritDevanagari:
      'सोऽपोऽभ्यतपत्ताभ्योऽभितप्ताभ्यो मूर्तिरजायत । या वै सा मूर्तिरजायतान्नं वै तत् ॥ १.३.२ ॥',
    sanskritTransliteration:
      'So’po’bhyatapat tābhyo’bhitaptābhyo mūrtir ajāyata | Yā vai sā mūrtir ajāyatānnaṃ vai tat || 1.3.2 ||',
    translation:
      'He brooded over the waters; from the waters thus heated, a solid form was born. That form which was born is verily Food.',
    translationHi:
      'उन्होंने जलों (पञ्चभूतों) पर संकल्प-तप किया; उस तप्त जल से एक मूर्त (ठोस) आकार प्रकट हुआ। जो वह मूर्त पदार्थ उत्पन्न हुआ, वही निश्चय ही ‘अन्न’ है।',
  },
  {
    id: 'ait-1-3-3',
    verseNumber: '१.३.३',
    section: 'अध्याय १ · खण्ड ३',
    sectionEn: 'Adhyāya 1.3',
    sanskritDevanagari:
      'तदेनत्सृष्टं पराङ्त्यजिघांसत्तद्वाचाऽजिघृक्षत् तन्नाशक्नोद्वाचा ग्रहीतुम् ।\nस यद्धैनद्वाचाऽग्रहैष्यदभिव्याहृत्य हैवान्नमत्रप्स्यत् ॥ १.३.३ ॥',
    sanskritTransliteration:
      'Tad enat sṛṣṭaṃ parāṅ tyajighāṃsat tad vācā’jighṛkṣat tan nāśaknod vācā grahītum |\nSa yad dhainad vācā’grahaiṣyad abhivyāhṛtya haivānnam atrapsyat || 1.3.3 ||',
    translation:
      'That food, once created, sought to flee away. The Person tried to grasp it with speech, but could not grasp it with speech. Had he grasped it with speech, one would be satisfied merely by speaking of food.',
    translationHi:
      'वह उत्पन्न हुआ अन्न दूर भागना चाहता था। पुरुष ने उसे वाणी से पकड़ना चाहा, किन्तु वाणी से न पकड़ सका। यदि वह वाणी से ग्रहण हो जाता, तो केवल अन्न का नाम बोलने मात्र से ही तृप्ति हो जाती।',
  },
  {
    id: 'ait-1-3-4',
    verseNumber: '१.३.४',
    section: 'अध्याय १ · खण्ड ३',
    sectionEn: 'Adhyāya 1.3',
    sanskritDevanagari:
      'तत्प्राणेनाजिघृक्षत् तन्नाशक्नोत्प्राणेन ग्रहीतुम् ।\nस यद्धैनत्प्राणेनाग्रहैष्यदभिप्राण्य हैवान्नमत्रप्स्यत् ॥ १.३.४ ॥',
    sanskritTransliteration:
      'Tat prāṇenājighṛkṣat tan nāśaknot prāṇena grahītum |\nSa yad dhainat prāṇenāgrahaiṣyad abhiprāṇya haivānnam atrapsyat || 1.3.4 ||',
    translation:
      'He tried to grasp it with breath (smell), but could not grasp it with breath. Had he grasped it with breath, one would be satisfied merely by smelling food.',
    translationHi:
      'उसने अन्न को प्राण (घ्राणेन्द्रिय) से ग्रहण करना चाहा, किन्तु न कर सका। यदि प्राण से ग्रहण हो जाता, तो केवल सूँघने मात्र से ही मनुष्य तृप्त हो जाता।',
  },
  {
    id: 'ait-1-3-5',
    verseNumber: '१.३.५',
    section: 'अध्याय १ · खण्ड ३',
    sectionEn: 'Adhyāya 1.3',
    sanskritDevanagari:
      'तच्चक्षुषाऽजिघृक्षत् तन्नाशक्नोच्चक्षुषा ग्रहीतुम् ।\nस यद्धैनच्चक्षुषाऽग्रहैष्यद्दृष्ट्वा हैवान्नमत्रप्स्यत् ॥ १.३.५ ॥',
    sanskritTransliteration:
      'Tac cakṣuṣā’jighṛkṣat tan nāśaknoc cakṣuṣā grahītum |\nSa yad dhainac cakṣuṣā’grahaiṣyad dṛṣṭvā haivānnam atrapsyat || 1.3.5 ||',
    translation:
      'He tried to grasp it with the eye, but could not grasp it with the eye. Had he grasped it with the eye, one would be satisfied merely by seeing food.',
    translationHi:
      'उसने अन्न को नेत्र से पकड़ना चाहा, किन्तु नेत्र से न पकड़ सका। यदि नेत्र से ग्रहण हो जाता, तो केवल अन्न को देखने मात्र से तृप्ति हो जाती।',
  },
  {
    id: 'ait-1-3-6',
    verseNumber: '१.३.६',
    section: 'अध्याय १ · खण्ड ३',
    sectionEn: 'Adhyāya 1.3',
    sanskritDevanagari:
      'तच्छ्रोत्रेणाजिघृक्षत् तन्नाशक्नोच्छ्रोत्रेण ग्रहीतुम् ।\nस यद्धैनच्छ्रोत्रेणाग्रहैष्यच्छ्रुत्वा हैवान्नमत्रप्स्यत् ॥ १.३.६ ॥',
    sanskritTransliteration:
      'Tac chrotreṇājighṛkṣat tan nāśaknoc chrotreṇa grahītum |\nSa yad dhainac chrotreṇāgrahaiṣyac chrutvā haivānnam atrapsyat || 1.3.6 ||',
    translation:
      'He tried to grasp it with the ear, but could not grasp it with the ear. Had he grasped it with the ear, one would be satisfied merely by hearing about food.',
    translationHi:
      'उसने अन्न को कान से पकड़ना चाहा, किन्तु न पकड़ सका। यदि कान से ग्रहण हो जाता, तो अन्न के विषय में सुनने मात्र से तृप्ति हो जाती।',
  },
  {
    id: 'ait-1-3-7',
    verseNumber: '१.३.७',
    section: 'अध्याय १ · खण्ड ३',
    sectionEn: 'Adhyāya 1.3',
    sanskritDevanagari:
      'तत्त्वचाऽजिघृक्षत् तन्नाशक्नोत्त्वचा ग्रहीतुम् ।\nस यद्धैनत्त्वचाऽग्रहैष्यत्स्पृष्ट्वा हैवान्नमत्रप्स्यत् ॥ १.३.७ ॥',
    sanskritTransliteration:
      'Tat tvacā’jighṛkṣat tan nāśaknot tvacā grahītum |\nSa yad dhainat tvacā’grahaiṣyat spṛṣṭvā haivānnam atrapsyat || 1.3.7 ||',
    translation:
      'He tried to grasp it with the skin (touch), but could not grasp it with touch. Had he grasped it with touch, one would be satisfied merely by touching food.',
    translationHi:
      'उसने अन्न को त्वचा से पकड़ना चाहा, किन्तु न पकड़ सका। यदि त्वचा से ग्रहण हो जाता, तो स्पर्श मात्र से ही अन्न की तृप्ति हो जाती।',
  },
  {
    id: 'ait-1-3-8',
    verseNumber: '१.३.८',
    section: 'अध्याय १ · खण्ड ३',
    sectionEn: 'Adhyāya 1.3',
    sanskritDevanagari:
      'तन्मनसाऽजिघृक्षत् तन्नाशक्नोन्मनसा ग्रहीतुम् ।\nस यद्धैनन्मनसाऽग्रहैष्यद्ध्यात्वा हैवान्नमत्रप्स्यत् ॥ १.३.८ ॥',
    sanskritTransliteration:
      'Tan manasā’jighṛkṣat tan nāśaknon manasā grahītum |\nSa yad dhainan manasā’grahaiṣyad dhyātvā haivānnam atrapsyat || 1.3.8 ||',
    translation:
      'He tried to grasp it with the mind, but could not grasp it with the mind. Had he grasped it with the mind, one would be satisfied merely by thinking of food.',
    translationHi:
      'उसने अन्न को मन से ग्रहण करना चाहा, किन्तु न कर सका। यदि मन से ग्रहण हो जाता, तो केवल ध्यान (चिन्तन) करने मात्र से ही पेट भर जाता।',
  },
  {
    id: 'ait-1-3-9',
    verseNumber: '१.३.९',
    section: 'अध्याय १ · खण्ड ३',
    sectionEn: 'Adhyāya 1.3',
    sanskritDevanagari:
      'तच्छिश्नेनाजिघृक्षत् तन्नाशक्नोच्छिश्नेन ग्रहीतुम् ।\nस यद्धैनच्छिश्नेनाग्रहैष्यद्विसृज्य हैवान्नमत्रप्स्यत् ॥ १.३.९ ॥',
    sanskritTransliteration:
      'Tac chiśnenājighṛkṣat tan nāśaknoc chiśnena grahītum |\nSa yad dhainac chiśnenāgrahaiṣyad visṛjya haivānnam atrapsyat || 1.3.9 ||',
    translation:
      'He tried to grasp it with the generative organ, but could not grasp it thus. Had he grasped it so, one would be satisfied merely by emission.',
    translationHi:
      'उसने अन्न को उपस्थेन्द्रिय से ग्रहण करना चाहा, किन्तु उससे भी न कर सका। यदि उससे ग्रहण हो जाता, तो विसर्जन मात्र से ही तृप्ति हो जाती।',
  },
  {
    id: 'ait-1-3-10',
    verseNumber: '१.३.१०',
    section: 'अध्याय १ · खण्ड ३',
    sectionEn: 'Adhyāya 1.3',
    sanskritDevanagari:
      'तदपानेनाजिघृक्षत् तदावयत् । सैषोऽन्नस्य ग्रहो यद्वायुरन्नायुर्वा एष यद्वायुः ॥ १.३.१० ॥',
    sanskritTransliteration:
      'Tad apānenājighṛkṣat tad āvayat | Saiṣo’nnasya graho yad vāyur annāyur vā eṣa yad vāyuḥ || 1.3.10 ||',
    translation:
      'Then he sought to grasp it with Apāna (the downward digestive breath), and he seized it! Therefore this vital air (Apāna) is the grasper of food; indeed, this vital air depends on food for life.',
    translationHi:
      'अन्त में उसने अन्न को ‘अपान’ (मुख से भीतर खींचकर पचाने वाले प्राणवायु) से ग्रहण करना चाहा, तब वह ग्रहण हो गया! अतः यह अपान वायु ही अन्न का ग्राहक है और अन्न पर आश्रित जीवन (अन्नायु) है।',
  },
  {
    id: 'ait-1-3-11',
    verseNumber: '१.३.११',
    section: 'अध्याय १ · खण्ड ३',
    sectionEn: 'Adhyāya 1.3',
    sanskritDevanagari:
      'स ईक्षत कथं न्विदं मदृते स्यादिति । स ईक्षत कतरेण प्रपद्या इति ।\nस ईक्षत यदि वाचाऽभिव्याहृतं यदि प्राणेनाभिप्राणितं यदि चक्षुषा दृष्टं यदि श्रोत्रेण श्रुतं यदि त्वचा स्पृष्टं यदि मनसा ध्यातं यद्यपानेनाभ्यपानितं यदि शिश्नेन विसृष्टमथ कोऽहमिति ॥ १.३.११ ॥',
    sanskritTransliteration:
      'Sa īkṣata kathaṃ nv idaṃ mad-ṛte syād iti | Sa īkṣata katareṇa prapadyā iti |\nSa īkṣata yadi vācā’bhivyāhṛtaṃ yadi prāṇenābhiprāṇitaṃ yadi cakṣuṣā dṛṣṭaṃ yadi śrotreṇa śrutaṃ yadi tvacā spṛṣṭaṃ yadi manasā dhyātaṃ yady apānenābhyapānitaṃ yadi śiśnena visṛṣṭam atha ko’ham iti || 1.3.11 ||',
    translation:
      'Then the Supreme Self reflected: “How indeed can this body exist without Me? By which way shall I enter it?” He reflected: “If speech utters, breath breathes, eye sees, ear hears, skin touches, mind thinks, apāna digests, and organ generates—then who am I (without entering to witness and animate them)?”',
    translationHi:
      'तब परमात्मा ने विचार किया—“मेरे बिना यह शरीर-नगर कैसे चल सकेगा? मैं किस द्वार से इसमें प्रवेश करूँ?” उन्होंने सोचा—“यदि वाणी बोलती है, प्राण श्वास लेता है, नेत्र देखते हैं, कान सुनते हैं, त्वचा स्पर्श करती है, मन चिन्तन करता है, अपान पचाता है और उपस्थ विसर्जन करता है—तो फिर इन सबका साक्षी व स्वामी ‘मैं’ कौन हूँ?”',
  },
  {
    id: 'ait-1-3-12',
    verseNumber: '१.३.१२',
    section: 'अध्याय १ · खण्ड ३',
    sectionEn: 'Adhyāya 1.3',
    sanskritDevanagari:
      'स एतमेव सीमानं विदार्यैतया द्वारा प्रापद्यत ।\nसैषा विदृतिर्नाम द्वाः । तदेतन्नान्दनम् ।\nतस्य त्रय आवसथास्त्रयः स्वप्ना अयमावसथोऽयमावसथोऽयमावसथ इति ॥ १.३.१२ ॥',
    sanskritTransliteration:
      'Sa etam eva sīmānaṃ vidāryaitayā dvārā prāpadyata |\nSaiṣā vidṛtir nāma dvāḥ | Tad etan nāndanam |\nTasya traya āvasathās trayaḥ svapnā ayam āvasatho’yam āvasatho’yam āvasatha iti || 1.3.12 ||',
    translation:
      'Cleaving open the very crown of the head (Brahmarandhra), He entered through that door. That door is called Vidṛti (the cleft), and it is the place of supreme bliss (Nāndana). He has three abodes (waking/eye, dream/mind, deep sleep/heart)—three dream-like states: “This is an abode, this is an abode, this is an abode.”',
    translationHi:
      'वे परमात्मा मस्तक के शीर्ष-भाग (ब्रह्मरन्ध्र रूपी सीमा) को विदीर्ण करके उसी द्वार से शरीर में प्रविष्ट हो गए। वह द्वार ‘विदृति’ कहलाता है और वही परम आनन्द का द्वार (नान्दन) है। देह में उस आत्मा के तीन निवास-स्थान (जाग्रत् में नेत्र, स्वप्न में अन्तःकरण, सुषुप्ति में हृदयाकाश) हैं, जो अज्ञान की दृष्टि से तीन स्वप्न ही हैं।',
  },
  {
    id: 'ait-1-3-13',
    verseNumber: '१.३.१३',
    section: 'अध्याय १ · खण्ड ३',
    sectionEn: 'Adhyāya 1.3',
    sanskritDevanagari:
      'स जातो भूतान्यभिव्यैख्यत् किमिहान्यं वावदिषदिति ।\nस एतमेव पुरुषं ब्रह्म ततममपश्यत् । इदमदर्शमिती३ ॥ १.३.१३ ॥',
    sanskritTransliteration:
      'Sa jāto bhūtāny abhivyaikhyat kim ihānyaṃ vāvadiṣad iti |\nSa etam eva puruṣaṃ brahma tatamam apaśyat | Idam adarśam itī || 1.3.13 ||',
    translation:
      'Having entered (and awakening to wisdom), He surveyed all beings, asking: “What else could one speak of here?” He beheld this very Puruṣa as the all-pervading Brahman and exclaimed: “This have I seen (Idam adarśam)!”',
    translationHi:
      'शरीर में जीव रूप से प्रकट होकर जब आत्मा ने समस्त भूतों का विचार किया कि यहाँ आत्मा के अतिरिक्त और किसका वर्णन किया जाए, तब उसने इस समस्त देह में व्याप्त पुरुष को ही परिपूर्ण ब्रह्म के रूप में साक्षात् देखा और कहा—“इदम् अदर्शम् (मैंने इस परम सत्य को देख लिया)!”',
  },
  {
    id: 'ait-1-3-14',
    verseNumber: '१.३.१४',
    section: 'अध्याय १ · खण्ड ३',
    sectionEn: 'Adhyāya 1.3',
    sanskritDevanagari:
      'तस्मादिदन्द्रो नामेदन्द्रो ह वै नाम । तमिदन्द्रं सन्तमिन्द्र इत्याचक्षते परोक्षेण ।\nपरोक्षप्रिया इव हि देवाः परोक्षप्रिया इव हि देवाः ॥ १.३.१४ ॥',
    sanskritTransliteration:
      'Tasmād idandro nāmedandro ha vai nāma | Tam idandraṃ santam indra ity ācakṣate parokṣeṇa |\nParokṣa-priyā iva hi devāḥ parokṣa-priyā iva hi devāḥ || 1.3.14 ||',
    translation:
      'Therefore His name is Idandra (“Seer of This”); verily Idandra is His name. Though He is Idandra, they mysteriously call Him Indra—for the gods indeed love the veiled and indirect, yes, the gods love the veiled.',
    translationHi:
      'इसी कारण उस परमात्मा का नाम ‘इदन्द्र’ है—सचमुच इदन्द्र ही उनका यथार्थ नाम है। वे इदन्द्र होते हुए भी परोक्ष रूप से ‘इन्द्र’ कहलाते हैं; क्योंकि देवगण परोक्ष (गूढ़) नाम के प्रेमी होते हैं, निश्चय ही परोक्ष-प्रिय होते हैं।',
  },
  // ── द्वितीयाध्यायः (2.1.1 – 2.1.6: तीन जन्म एवं वामदेव ऋषि) ──
  {
    id: 'ait-2-1-1',
    verseNumber: '२.१.१',
    section: 'अध्याय २ (त्रिजन्म विद्या)',
    sectionEn: 'Adhyāya 2',
    sanskritDevanagari:
      'पुरुषे ह वा अयमादितो गर्भो भवति यदेतद्रेतः ।\nतदेतत्सर्वेभ्योऽङ्गेभ्यस्तेजः सम्भूतमात्मन्येवाऽऽत्मानं बिभर्ति ।\nतद्यदा स्त्रियां सिञ्चत्यथैनज्जनयति तदस्य प्रथमं जन्म ॥ २.१.१ ॥',
    sanskritTransliteration:
      'Puruṣe ha vā ayam ādito garbho bhavati yad etad retaḥ |\nTad etat sarvebhyo’ṅgebhyas tejaḥ sambhūtam ātmany evā’’tmānaṃ bibharti |\nTad yadā striyāṃ siñcaty athainaj janayati tad asya prathamaṃ janma || 2.1.1 ||',
    translation:
      'In the father first this life becomes an embryo as seed. This essence, gathered as radiance from every limb of the body, he bears as himself within himself. When he imparts it to the mother, he causes it to be born—that is its first birth.',
    translationHi:
      'प्रथम तो यह जीव पिता के भीतर तेज रूपी बीज के रूप में रहता है। वह तेज शरीर के समस्त अंगों का सार है जिसे पिता अपने भीतर आत्मा रूप में धारण करता है। जब वह माता के गर्भ में स्थापित होता है, तब वह उसका ‘प्रथम जन्म’ होता है।',
  },
  {
    id: 'ait-2-1-2',
    verseNumber: '२.१.२',
    section: 'अध्याय २ (त्रिजन्म विद्या)',
    sectionEn: 'Adhyāya 2',
    sanskritDevanagari:
      'तत्स्त्रिया आत्मभूयं गच्छति यथा स्वमङ्गं तथा ।\nतस्मादेनां न हिनस्ति । साऽस्यैतमात्मानमत्र गतं भावयति ॥ २.१.२ ॥',
    sanskritTransliteration:
      'Tat striyā ātmabhūyaṃ gacchati yathā svam aṅgaṃ tathā |\nTasmād enāṃ na hinasti | Sā’syaitam ātmānam atra gataṃ bhāvayati || 2.1.2 ||',
    translation:
      'It becomes one with the woman’s own self, just like her own limb; therefore it does not injure her. She nourishes and cherishes this self of his that has entered into her.',
    translationHi:
      'वह गर्भ माता के अपने ही अंग के समान उसके साथ एकात्म हो जाता है, अतः माता को पीड़ा (हिंसा) नहीं पहुँचाता। माता अपने गर्भ में आए हुए उस जीव का प्रेमपूर्वक पोषण करती है।',
  },
  {
    id: 'ait-2-1-3',
    verseNumber: '२.१.३',
    section: 'अध्याय २ (त्रिजन्म विद्या)',
    sectionEn: 'Adhyāya 2',
    sanskritDevanagari:
      'सा भावयित्री भावयितव्या भवति । तं स्त्री गर्भं बिभर्ति ।\nसोऽग्र एव कुमारं जन्मनोऽग्रेऽधिभावयति ।\nस यत्कुमारं जन्मनोऽग्रेऽधिभावयत्यात्मानमेव तद्भावयत्येषां लोकानां सन्तत्या ।\nएवं सन्तता हीमे लोकास्तदस्य द्वितीयं जन्म ॥ २.१.३ ॥',
    sanskritTransliteration:
      'Sā bhāvayitrī bhāvayitavyā bhavati | Taṃ strī garbhaṃ bibharti |\nSo’gra eva kumāraṃ janmano’gre’dhibhāvayati |\nSa yat kumāraṃ janmano’gre’dhibhāvayaty ātmānam eva tad bhāvayaty eṣāṃ lokānāṃ santatyā |\nEvaṃ santatā hīme lokās tad asya dvitīyaṃ janma || 2.1.3 ||',
    translation:
      'She, the nourisher, deserves to be cherished and protected. The mother bears the child in her womb. The father cares for the child before and after birth. In nourishing the child, he truly nourishes his own self for the continuity of these worlds—for thus are these worlds sustained. That (birth of the child) is his second birth.',
    translationHi:
      'गर्भ का पोषण करने वाली वह माता स्वयं रक्षणीय एवं सम्माननीय होती है। माता उस गर्भ को धारण करती है और पिता जन्म से पूर्व व पश्चात् शिशु का संस्कार-पोषण करता है। बालक के जन्म के रूप में ही इन लोकों की अविच्छिन्न परम्परा बनी रहती है—यही मनुष्य का ‘द्वितीय जन्म’ है।',
  },
  {
    id: 'ait-2-1-4',
    verseNumber: '२.१.४',
    section: 'अध्याय २ (त्रिजन्म विद्या)',
    sectionEn: 'Adhyāya 2',
    sanskritDevanagari:
      'सोऽस्यायमात्मा पुण्येभ्यः कर्मभ्यः प्रतिधीयते ।\nअथास्यायमितर आत्मा कृतकृत्यो वयोगतः प्रैति ।\nस इतः प्रयन्नेव पुनर्जायते तदस्य तृतीयं जन्म ॥ २.१.४ ॥',
    sanskritTransliteration:
      'So’syāyam ātmā puṇyebhyaḥ karmabhyaḥ pratidhīyate |\nAthāsyāyam itara ātmā kṛtakṛtyo vayogataḥ praiti |\nSa itaḥ prayann eva punar jāyate tad asya tṛtīyaṃ janma || 2.1.4 ||',
    translation:
      'This self of his (the offspring) is placed in his stead for the performance of noble, virtuous deeds. Then this other self of his (the father), having fulfilled his duties and reached full age, departs. Departing from here, he is born again—that is his third birth.',
    translationHi:
      'पुत्र रूपी वह आत्मा पुण्य-कर्मों के निर्वाह के लिए पिता के प्रतिनिधि के रूप में प्रतिष्ठित होता है। तत्पश्चात् पिता अपने कर्तव्य पूर्ण कर वृद्धावस्था को प्राप्त हो इस लोक से प्रयाण करता है और अपने कर्मों के अनुसार पुनः जन्म लेता है—यही उसका ‘तृतीय जन्म’ है।',
  },
  {
    id: 'ait-2-1-5',
    verseNumber: '२.१.५',
    section: 'अध्याय २ (त्रिजन्म विद्या)',
    sectionEn: 'Adhyāya 2',
    sanskritDevanagari:
      'तदुक्तमृषिणा—\nगर्भे नु सन्नन्वेषामवेदमहं देवानां जनिमानि विश्वा ।\nशतं मा पुर आयसीररक्षन्नधः श्येनो जवसा निरदीयमिति ।\nगर्भ एवैतच्छयानो वामदेव एवमुवाच ॥ २.१.५ ॥',
    sanskritTransliteration:
      'Tad uktam ṛṣiṇā—\nGarbhe nu sann anveṣām avedam ahaṃ devānāṃ janimāni viśvā |\nŚataṃ mā pura āyasīr arakṣann adhaḥ śyeno javasā niradīyam iti |\nGarbha evaitac chayāno vāmadeva evam uvāca || 2.1.5 ||',
    translation:
      'This was declared by the sage: “Even while dwelling in the womb, I came to know all the births of these gods. A hundred iron fortresses (bodies) held me confined; yet like a falcon I swiftly burst forth and soared free.” While still resting in the womb, Sage Vāmadeva spoke thus.',
    translationHi:
      'इसी सत्य को ऋषि वामदेव ने कहा है—“गर्भ में स्थित रहते हुए ही मैंने इन समस्त देवताओं के जन्मों (तत्त्वों) को जान लिया। लोहे के सौ दुर्गों (सैकड़ों देह-बन्धनों) ने मुझे घेर रखा था, किन्तु मैं बाज पक्षी की भाँति आत्मज्ञान के वेग से उन सबको तोड़कर मुक्त हो गया।” गर्भ में ही शयन करते हुए महर्षि वामदेव ने यह आत्म-अनुभूति कही थी।',
  },
  {
    id: 'ait-2-1-6',
    verseNumber: '२.१.६',
    section: 'अध्याय २ (त्रिजन्म विद्या)',
    sectionEn: 'Adhyāya 2',
    sanskritDevanagari:
      'स एवं विद्वानस्माच्छरीरभेदादूर्ध्व उत्क्रम्यामुष्मिन्स्वर्गे लोके सर्वान्कामानाप्त्वाऽमृतः समभवत्समभवत् ॥ २.१.६ ॥',
    sanskritTransliteration:
      'Sa evaṃ vidvān asmāc charīra-bhedād ūrdhva utkramyāmuṣmin svarge loke sarvān kāmān āptvā’mṛtaḥ samabhavat samabhavat || 2.1.6 ||',
    translation:
      'Knowing thus, upon the dissolution of the body, he ascended upward, attained all fulfillment in that supreme blissful realm of the Self, and became immortal—yea, became immortal.',
    translationHi:
      'उस परम तत्त्व को इस प्रकार जानने वाले महर्षि वामदेव इस शरीर के छूटने पर ऊर्ध्व गति को प्राप्त होकर उस परम आनन्दमय आत्मलोक में समस्त कामनाओं से पूर्ण (आप्तकाम) होकर अमर हो गए, निश्चय ही अमर हो गए।',
  },
  // ── तृतीयाध्यायः (3.1.1 – 3.1.4: प्रज्ञानं ब्रह्म महावाक्य) ──
  {
    id: 'ait-3-1-1',
    verseNumber: '३.१.१',
    section: 'अध्याय ३ (प्रज्ञानं ब्रह्म)',
    sectionEn: 'Adhyāya 3',
    sanskritDevanagari:
      'कोऽयमात्मेति वयमुपास्महे कतरः स आत्मा ।\nयेन वा पश्यति येन वा शृणोति येन वा गन्धानाजिघ्रति येन वा वाचं व्याकरोति येन वा स्वादु चास्वादु च विजानाति ॥ ३.१.१ ॥',
    sanskritTransliteration:
      'Ko’yam ātmeti vayam upāsmahe kataraḥ sa ātmā |\nYena vā paśyati yena vā śṛṇoti yena vā gandhān ājighrati yena vā vācaṃ vyākaroti yena vā svādu cāsvādu ca vijānāti || 3.1.1 ||',
    translation:
      'Who is this Self whom we meditate upon? Which one is that Self? Is it that by which one sees, or by which one hears, or by which one smells fragrances, or by which one articulates speech, or by which one distinguishes the sweet and the unsweet?',
    translationHi:
      'यह आत्मा कौन है जिसकी हम उपासना करते हैं? वह कौन-सा आत्मा है—क्या वह है जिसके द्वारा मनुष्य देखता है, सुनता है, गन्ध सूँघता है, वाणी बोलता है अथवा स्वादिष्ट व अस्वादिष्ट रस का अनुभव करता है?',
  },
  {
    id: 'ait-3-1-2',
    verseNumber: '३.१.२',
    section: 'अध्याय ३ (प्रज्ञानं ब्रह्म)',
    sectionEn: 'Adhyāya 3',
    sanskritDevanagari:
      'यदेतद्धृदयं मनश्चैतत् । सञ्ज्ञानमाज्ञानं विज्ञानं प्रज्ञानं मेधा दृष्टिर्धृतिर्मतिर्मनीषा जूतिः स्मृतिः सङ्कल्पः क्रतुरसुः कामो वश इति ।\nसर्वाण्येवैतानि प्रज्ञानस्य नामधेयानि भवन्ति ॥ ३.१.२ ॥',
    sanskritTransliteration:
      'Yad etad hṛdayaṃ manaś caitat | Sañjñānam ājñānaṃ vijñānaṃ prajñānaṃ medhā dṛṣṭir dhṛtir matir manīṣā jūtiḥ smṛtiḥ saṅkalpaḥ kratur asuḥ kāmo vaśa iti |\nSarvāṇy evaitāni prajñānasya nāmadheyāni bhavanti || 3.1.2 ||',
    translation:
      'That which is this heart and this mind—awareness, command, discernment, pure intelligence (prajñāna), retentive wisdom, insight, steadfastness, thought, independent reflection, impulse, memory, resolve, purpose, vitality, desire, and mastery—all these are verily names of Pure Consciousness (Prajñāna).',
    translationHi:
      'यह जो हृदय (बुद्धि) और मन है—संज्ञान, आज्ञान, विज्ञान, प्रज्ञान, मेधा, दृष्टि, धृति (धैर्य), मति, मनीषा, जूति (वेग), स्मृति, संकल्प, क्रतु (निश्चय), असु (प्राणचेष्टा), काम और वश (इच्छा)—ये सभी एक ही शुद्ध ‘प्रज्ञान’ (चेतना) के विविध नाम हैं।',
  },
  {
    id: 'ait-3-1-3',
    verseNumber: '३.१.३ (महावाक्य)',
    section: 'अध्याय ३ (प्रज्ञानं ब्रह्म)',
    sectionEn: 'Adhyāya 3',
    sanskritDevanagari:
      'एष ब्रह्मैष इन्द्र एष प्रजापतिरेते सर्वे देवा इमानि च पञ्चमहाभूतानि पृथिवी वायुराकाश आपो ज्योतींषीत्येतानीमानि च क्षुद्रमिश्राणीव ।\nबीजानीतराणि चेतराणि चाण्डजानि च जारुजानि च स्वेदजानि चोद्भिज्जानि चाश्वा गावः पुरुषा हस्तिनो यत्किञ्चेदं प्राणि जङ्गमं च पतत्रि च यच्च स्थावरं सर्वं तत्प्रज्ञानेत्रं प्रज्ञाने प्रतिष्ठितं प्रज्ञानेत्रो लोकः प्रज्ञा प्रतिष्ठा प्रज्ञानं ब्रह्म ॥ ३.१.३ ॥',
    sanskritTransliteration:
      'Eṣa brahmaiṣa indra eṣa prajāpatir ete sarve devā imāni ca pañcamahābhūtāni pṛthivī vāyur ākāśa āpo jyotīṃṣīty etānīmāni ca kṣudra-miśrāṇīva |\nBījānītarāṇi cetarāṇi cāṇḍajāni ca jārujāni ca svedajāni codbhijjāni cāśvā gāvaḥ puruṣā hastino yat kiñcedaṃ prāṇi jaṅgamaṃ ca patatri ca yac ca sthāvaraṃ sarvaṃ tat prajñānetraṃ prajñāne pratiṣṭhitaṃ prajñānetro lokaḥ prajñā pratiṣṭhā prajñānaṃ brahma || 3.1.3 ||',
    translation:
      'He is Brahmā, He is Indra, He is Prajāpati, He is all these gods; and these five great elements—earth, air, space, water, and fire; and all tiny creatures, seeds of every kind—born from eggs, wombs, warmth, and sprouts; horses, cattle, humans, elephants; whatsoever breathes, moves, flies, or stands still—all of it is guided by Consciousness, established in Consciousness. The universe has Consciousness as its eye; Consciousness is its foundation. Consciousness is Brahman (Prajñānaṃ Brahma)!',
    translationHi:
      'यही आत्मा ब्रह्मा हैं, यही इन्द्र हैं, यही प्रजापति हैं, यही समस्त देवगण हैं; ये पृथ्वी, वायु, आकाश, जल और अग्नि रूपी पञ्चमहाभूत, छोटे-बड़े समस्त जीव, अण्डज, जरायुज, स्वेदज और उद्भिज्ज प्राणी, घोड़े, गाय, मनुष्य, हाथी—चलने वाले, उड़ने वाले तथा स्थावर (वृक्ष आदि) जो कुछ भी प्राणीजगत् है, वह सब प्रज्ञान (चेतना) द्वारा ही संचालित है और प्रज्ञान में ही प्रतिष्ठित है। सम्पूर्ण लोक का नेत्र प्रज्ञान है, प्रज्ञान ही सबकी प्रतिष्ठा है—निश्चय ही ‘प्रज्ञानं ब्रह्म’ (शुद्ध चेतना ही ब्रह्म है)!',
    commentaryHi:
      'ऋग्वेद का परम महावाक्य “प्रज्ञानं ब्रह्म”—सम्पूर्ण जड़-चेतन ब्रह्माण्ड शुद्ध चैतन्य की ही अभिव्यक्ति है।',
  },
  {
    id: 'ait-3-1-4',
    verseNumber: '३.१.४',
    section: 'अध्याय ३ (प्रज्ञानं ब्रह्म)',
    sectionEn: 'Adhyāya 3',
    sanskritDevanagari:
      'स एतेन प्राज्ञेनाऽऽत्मनाऽस्माल्लोकादुत्क्रम्यामुष्मिन्स्वर्गे लोके सर्वान्कामानाप्त्वाऽमृतः समभवत्समभवत् ॥ ३.१.४ ॥',
    sanskritTransliteration:
      'Sa etena prājñenā’’tmanā’smāl lokād utkramyāmuṣmin svarge loke sarvān kāmān āptvā’mṛtaḥ samabhavat samabhavat || 3.1.4 ||',
    translation:
      'Through this Self of Pure Consciousness, ascending beyond this mortal realm, attaining all fulfillment in that supreme blissful abode, he became immortal—yea, became immortal.',
    translationHi:
      'वे ज्ञानी (महर्षि वामदेव व समस्त ब्रह्मवेत्ता) इसी प्रज्ञानमय आत्मा के द्वारा इस मर्त्य लोक से ऊपर उठकर उस परम स्वर्ग रूपी आनन्दमय ब्रह्मलोक में सम्पूर्ण कामनाओं से परिपूर्ण होकर अमर हो गए, निश्चय ही अमर हो गए।',
    commentaryHi: '॥ इति ऐतरेयोपनिषत् समाप्ता ॥ ॐ वाङ्मे मनसि प्रतिष्ठिता... ॐ शान्तिः शान्तिः शान्तिः ॥',
  },
];
