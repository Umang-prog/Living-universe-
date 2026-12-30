import type {SacredVerse} from '../../types/universe';

/**
 * केनोपनिषद् (Kena / Talavakāra Upaniṣad) — सामवेद (तलवकार ब्राह्मण)
 * Verified complete start-to-end text: Śānti Pāṭha + 4 Khaṇḍas, all 35 Mantras (1.1–1.9, 2.1–2.5, 3.1–3.12, 4.1–4.9).
 * Primary Source: Sanskrit Wikisource (केनोपनिषद्) & Śaṅkarācārya Bhāṣya Recension.
 */
export const KENA_VERSES: SacredVerse[] = [
  {
    id: 'kena-shanti',
    verseNumber: 'शान्तिपाठः',
    section: 'शान्तिपाठः',
    sectionEn: 'Śānti Pāṭha',
    sanskritDevanagari:
      'ॐ आप्यायन्तु ममाङ्गानि वाक्प्राणश्चक्षुः श्रोत्रमथो बलमिन्द्रियाणि च सर्वाणि ।\nसर्वं ब्रह्मौपनिषदं माऽहं ब्रह्म निराकुर्यां मा मा ब्रह्म निराकरोदनिराकरणमस्त्वनिराकरणं मेऽस्तु ।\nतदात्मनि निरते य उपनिषत्सु धर्मास्ते मयि सन्तु ते मयि सन्तु ॥\nॐ शान्तिः शान्तिः शान्तिः ॥',
    sanskritTransliteration:
      'Om āpyāyantu mamāṅgāni vāk prāṇaś cakṣuḥ śrotram atho balam indriyāṇi ca sarvāṇi |\nSarvaṃ brahmaupaniṣadaṃ mā’haṃ brahma nirākuryāṃ mā mā brahma nirākarod anirākaraṇam astv anirākaraṇaṃ me’stu |\nTad ātmani nirate ya upaniṣatsu dharmās te mayi santu te mayi santu ||\nOm śāntiḥ śāntiḥ śāntiḥ ||',
    translation:
      'Om. May my limbs, speech, life-breath, sight, hearing, strength, and all senses grow vigorous. All is the Brahman taught in the Upaniṣads. May I never deny Brahman; may Brahman never disown me. Let there be no rejection; let there be unbroken union for me. May all the virtues taught in the Upaniṣads abide in me who am devoted to the Self. Om Peace, Peace, Peace.',
    translationHi:
      'ॐ। मेरे समस्त अंग, वाणी, प्राण, नेत्र, श्रोत्र, बल तथा सभी इन्द्रियाँ पुष्ट हों। यह सब कुछ उपनिषदों में प्रतिपादित ब्रह्म ही है। मैं कभी ब्रह्म का तिरस्कार न करूँ और ब्रह्म भी कभी मेरा त्याग न करे; हम दोनों में अटूट अद्वैत सम्बन्ध बना रहे। आत्मा में निरत मुझ साधक में उपनिषदों के समस्त सद्गुण प्रतिष्ठित हों। ॐ शान्तिः शान्तिः शान्तिः।',
  },
  // ── प्रथमः खण्डः (1.1 – 1.9) ──
  {
    id: 'kena-1-1',
    verseNumber: '१.१',
    section: 'प्रथमः खण्डः',
    sectionEn: 'Khaṇḍa 1',
    sanskritDevanagari:
      'ॐ केनेषितं पतति प्रेषितं मनः केन प्राणः प्रथमः प्रैति युक्तः ।\nकेनेषितां वाचमिमां वदन्ति चक्षुः श्रोत्रं क उ देवो युनक्ति ॥ १.१ ॥',
    sanskritTransliteration:
      'Om keneṣitaṃ patati preṣitaṃ manaḥ kena prāṇaḥ prathamaḥ praiti yuktaḥ |\nKeneṣitāṃ vācam imāṃ vadanti cakṣuḥ śrotraṃ ka u devo yunakti || 1.1 ||',
    translation:
      'Willed and directed by whom does the mind speed toward its objects? Commanded by whom does the foremost vital breath move forth? Willed by whom do people utter this speech? And what shining power directs the eye and the ear?',
    translationHi:
      'शिष्य पूछता है: किसकी इच्छा और प्रेरणा से यह मन अपने विषयों की ओर दौड़ता है? किसके द्वारा नियुक्त होकर मुख्य प्राण अपना कार्य करता है? किसकी प्रेरणा से मनुष्य यह वाणी बोलते हैं? और कौन-सा प्रकाशमान देव नेत्र तथा कान को उनके विषयों में नियुक्त करता है?',
  },
  {
    id: 'kena-1-2',
    verseNumber: '१.२',
    section: 'प्रथमः खण्डः',
    sectionEn: 'Khaṇḍa 1',
    sanskritDevanagari:
      'श्रोत्रस्य श्रोत्रं मनसो मनो यद्वाचो ह वाचं स उ प्राणस्य प्राणः ।\nचक्षुषश्चक्षुरतिमुच्य धीराः प्रेत्यास्माल्लोकादमृता भवन्ति ॥ १.२ ॥',
    sanskritTransliteration:
      'Śrotrasya śrotraṃ manaso mano yad vāco ha vācaṃ sa u prāṇasya prāṇaḥ |\nCakṣuṣaś cakṣur atimucya dhīrāḥ pretyāsmāl lokād amṛtā bhavanti || 1.2 ||',
    translation:
      'It is the Ear of the ear, the Mind of the mind, the Speech of speech, the Life-breath of the breath, and the Eye of the eye. Stepping free from identification with these, the wise, departing from this world, become immortal.',
    translationHi:
      'गुरु उत्तर देते हैं: वह जो कान का भी कान है, मन का भी मन है, वाणी की भी वाणी है, प्राण का भी प्राण है और नेत्र का भी नेत्र है—धीर ज्ञानी पुरुष इन्द्रियों के अहंकार को त्यागकर इस संसार से ऊपर उठकर अमर हो जाते हैं।',
  },
  {
    id: 'kena-1-3',
    verseNumber: '१.३',
    section: 'प्रथमः खण्डः',
    sectionEn: 'Khaṇḍa 1',
    sanskritDevanagari:
      'न तत्र चक्षुर्गच्छति न वाग्गच्छति नो मनः ।\nन विद्मो न विजानीमो यथैतदनुशिष्यात् ॥ १.३ ॥',
    sanskritTransliteration:
      'Na tatra cakṣur gacchati na vāg gacchati no manaḥ |\nNa vidmo na vijānīmo yathaitad anuśiṣyāt || 1.3 ||',
    translation:
      'There the eye does not go, nor speech, nor mind. We do not know, nor do we comprehend how one could instruct about It.',
    translationHi:
      'उस परम ब्रह्म तक न तो नेत्र की पहुँच है, न वाणी वहाँ जाती है और न ही मन वहाँ पहुँच पाता है। अतः हम लौकिक रूप से उसे नहीं जानते और न ही यह जानते हैं कि शब्दों द्वारा उसका उपदेश कैसे दिया जाए।',
  },
  {
    id: 'kena-1-4',
    verseNumber: '१.४',
    section: 'प्रथमः खण्डः',
    sectionEn: 'Khaṇḍa 1',
    sanskritDevanagari:
      'अन्यदेव तद्विदितादथो अविदितादधि ।\nइति शुश्रुम पूर्वेषां ये नस्तद्व्याचचक्षिरे ॥ १.४ ॥',
    sanskritTransliteration:
      'Anyad eva tad viditād atho aviditād adhi |\nIti śuśruma pūrveṣāṃ ye nas tad vyācacakṣire || 1.4 ||',
    translation:
      'It is verily other than the known, and moreover above the unknown. Thus have we heard from the ancient teachers who clearly expounded It to us.',
    translationHi:
      'वह ब्रह्म समस्त ज्ञात पदार्थों से सर्वथा भिन्न है और अज्ञात (अव्यक्त) से भी परे है। ऐसा हमने अपने पूर्ववर्ती ब्रह्मवेत्ता आचार्यों से सुना है जिन्होंने हमें उस तत्त्व की व्याख्या की थी।',
  },
  {
    id: 'kena-1-5',
    verseNumber: '१.५',
    section: 'प्रथमः खण्डः',
    sectionEn: 'Khaṇḍa 1',
    sanskritDevanagari:
      'यद्वाचाऽनभ्युदितं येन वागभ्युद्यते ।\nतदेव ब्रह्म त्वं विद्धि नेदं यदिदमुपासते ॥ १.५ ॥',
    sanskritTransliteration:
      'Yad vācā’nabhyuditaṃ yena vāg abhyudyate |\nTad eva brahma tvaṃ viddhi nedaṃ yad idam upāsate || 1.5 ||',
    translation:
      'That which cannot be expressed by speech, yet by which speech itself is expressed—know That alone to be Brahman, and not this limited object that people worship here.',
    translationHi:
      'जो वाणी के द्वारा प्रकाशित नहीं किया जा सकता, बल्कि जिसकी सत्ता से वाणी स्वयं बोलती है—तू उसी को ब्रह्म जान; यह नहीं जिसकी लोग बाह्य वस्तु के रूप में उपासना करते हैं।',
  },
  {
    id: 'kena-1-6',
    verseNumber: '१.६',
    section: 'प्रथमः खण्डः',
    sectionEn: 'Khaṇḍa 1',
    sanskritDevanagari:
      'यन्मनसा न मनुते येनाहुर्मनो मतम् ।\nतदेव ब्रह्म त्वं विद्धि नेदं यदिदमुपासते ॥ १.६ ॥',
    sanskritTransliteration:
      'Yan manasā na manute yenāhur mano matam |\nTad eva brahma tvaṃ viddhi nedaṃ yad idam upāsate || 1.6 ||',
    translation:
      'That which one cannot think with the mind, yet by which, they say, the mind itself is thought—know That alone to be Brahman, not this which people worship here.',
    translationHi:
      'जिसे मनुष्य मन से मनन नहीं कर सकता, बल्कि जिसके द्वारा मन स्वयं जाना जाता है—तू उसी को ब्रह्म जान; वह नहीं जिसकी लोग सीमित रूप में उपासना करते हैं।',
  },
  {
    id: 'kena-1-7',
    verseNumber: '१.७',
    section: 'प्रथमः खण्डः',
    sectionEn: 'Khaṇḍa 1',
    sanskritDevanagari:
      'यच्चक्षुषा न पश्यति येन चक्षूँषि पश्यति ।\nतदेव ब्रह्म त्वं विद्धि नेदं यदिदमुपासते ॥ १.७ ॥',
    sanskritTransliteration:
      'Yac cakṣuṣā na paśyati yena cakṣūṃṣi paśyati |\nTad eva brahma tvaṃ viddhi nedaṃ yad idam upāsate || 1.7 ||',
    translation:
      'That which one cannot see with the eye, yet by which one sees the very functioning of the eyes—know That alone to be Brahman, not this which people worship here.',
    translationHi:
      'जिसे मनुष्य आँखों से नहीं देख पाता, बल्कि जिसके चैतन्य से आँखें रूप को देखती हैं—तू उसी को ब्रह्म जान; वह नहीं जिसकी लोग बाह्य रूप में उपासना करते हैं।',
  },
  {
    id: 'kena-1-8',
    verseNumber: '१.८',
    section: 'प्रथमः खण्डः',
    sectionEn: 'Khaṇḍa 1',
    sanskritDevanagari:
      'यच्छ्रोत्रेण न शृणोति येन श्रोत्रमिदँ श्रुतम् ।\nतदेव ब्रह्म त्वं विद्धि नेदं यदिदमुपासते ॥ १.८ ॥',
    sanskritTransliteration:
      'Yac chrotreṇa na śṛṇoti yena śrotram idaṃ śrutam |\nTad eva brahma tvaṃ viddhi nedaṃ yad idam upāsate || 1.8 ||',
    translation:
      'That which one cannot hear with the ear, yet by which this ear itself is heard (enabled to hear)—know That alone to be Brahman, not this which people worship here.',
    translationHi:
      'जिसे मनुष्य कान से नहीं सुन सकता, बल्कि जिसके द्वारा यह कान स्वयं सुनने में समर्थ होता है—तू उसी को ब्रह्म जान; वह नहीं जिसकी लोग सीमित रूप में उपासना करते हैं।',
  },
  {
    id: 'kena-1-9',
    verseNumber: '१.९',
    section: 'प्रथमः खण्डः',
    sectionEn: 'Khaṇḍa 1',
    sanskritDevanagari:
      'यत्प्राणेन न प्राणिति येन प्राणः प्रणीयते ।\nतदेव ब्रह्म त्वं विद्धि नेदं यदिदमुपासते ॥ १.९ ॥',
    sanskritTransliteration:
      'Yat prāṇena na prāṇiti yena prāṇaḥ praṇīyate |\nTad eva brahma tvaṃ viddhi nedaṃ yad idam upāsate || 1.9 ||',
    translation:
      'That which does not breathe by breath, yet by which breath itself is led forth—know That alone to be Brahman, not this which people worship here.',
    translationHi:
      'जो प्राण के द्वारा जीवित या गतिमान नहीं होता, बल्कि जिसकी शक्ति से प्राण स्वयं संचालित होता है—तू उसी को ब्रह्म जान; वह नहीं जिसकी लोग सीमित विषय के रूप में उपासना करते हैं।',
  },
  // ── द्वितीयः खण्डः (2.1 – 2.5) ──
  {
    id: 'kena-2-1',
    verseNumber: '२.१',
    section: 'द्वितीयः खण्डः',
    sectionEn: 'Khaṇḍa 2',
    sanskritDevanagari:
      'यदि मन्यसे सुवेदेति दहरमेवापि नूनं त्वं वेत्थ ब्रह्मणो रूपम् ।\nयदस्य त्वं यदस्य देवेष्वथ नु मीमाँस्यमेव ते मन्ये विदितम् ॥ २.१ ॥',
    sanskritTransliteration:
      'Yadi manyase suvedeti daharam evāpi nūnaṃ tvaṃ vettha brahmaṇo rūpam |\nYad asya tvaṃ yad asya deveṣv atha nu mīmāṃsyam eva te manye viditam || 2.1 ||',
    translation:
      'If you think “I know Brahman well,” then indeed you know only a tiny fragment of Its form—what belongs to you and what belongs to the gods. Therefore, It is still to be deeply inquired into by you. (The disciple responds:) I think It is known.',
    translationHi:
      'गुरु कहते हैं: यदि तुम समझते हो कि “मैं ब्रह्म को भलीभाँति जानता हूँ”, तो निश्चय ही तुमने ब्रह्म का अत्यन्त अल्प अंश ही जाना है—जो तुम्हारे देह में और जो देवताओं में व्यक्त है। अतः तुम्हें अभी और गहन मीमांसा करनी चाहिए। (तब मनन कर शिष्य कहता है:) अब मैं समझता हूँ कि मैंने उसे जान लिया है।',
  },
  {
    id: 'kena-2-2',
    verseNumber: '२.२',
    section: 'द्वितीयः खण्डः',
    sectionEn: 'Khaṇḍa 2',
    sanskritDevanagari:
      'नाहं मन्ये सुवेदेति नो न वेदेति वेद च ।\nयो नस्तद्वेद तद्वेद नो न वेदेति वेद च ॥ २.२ ॥',
    sanskritTransliteration:
      'Nāhaṃ manye suvedeti no na vedeti veda ca |\nYo nas tad veda tad veda no na vedeti veda ca || 2.2 ||',
    translation:
      'I do not think “I know It well,” nor do I think “I do not know It”; I know It too. Whosoever among us understands the meaning of “neither do I not know It, yet I know It”—he truly knows It.',
    translationHi:
      'शिष्य कहता है: मैं ऐसा नहीं मानता कि मैं उसे (किसी वस्तु की तरह) भलीभाँति जानता हूँ, और न ही ऐसा है कि मैं उसे नहीं जानता—मैं उसे जानता भी हूँ। हममें से जो “मैं नहीं जानता ऐसा भी नहीं, और जानता भी हूँ” इस रहस्य को समझता है, वही वास्तव में ब्रह्म को जानता है।',
  },
  {
    id: 'kena-2-3',
    verseNumber: '२.३',
    section: 'द्वितीयः खण्डः',
    sectionEn: 'Khaṇḍa 2',
    sanskritDevanagari:
      'यस्यामतं तस्य मतं मतं यस्य न वेद सः ।\nअविज्ञातं विजानतां विज्ञातमविजानताम् ॥ २.३ ॥',
    sanskritTransliteration:
      'Yasyāmataṃ tasya mataṃ mataṃ yasya na veda saḥ |\nAvijñātaṃ vijānatāṃ vijñātam avijānatām || 2.3 ||',
    translation:
      'By whom It is not thought (as a finite object), by him It is truly known; by whom It is thought (as a finite object), he knows It not. It is unknown to those who claim to know, and known to those who know It cannot be objectified.',
    translationHi:
      'जिसका मत है कि ब्रह्म बुद्धि से जाना हुआ विषय नहीं है, उसी ने उसे यथार्थतः जाना है; और जो मानता है कि मैंने उसे विषय रूप में जान लिया, वह उसे नहीं जानता। वस्तुतः तत्त्वज्ञानियों के लिए वह ‘अविज्ञात’ (अज्ञेय-विषय) है और अज्ञानियों के अभिमान में वह ‘विज्ञात’ है।',
  },
  {
    id: 'kena-2-4',
    verseNumber: '२.४',
    section: 'द्वितीयः खण्डः',
    sectionEn: 'Khaṇḍa 2',
    sanskritDevanagari:
      'प्रतिबोधविदितं मतममृतत्वं हि विन्दते ।\nआत्मना विन्दते वीर्यं विद्यया विन्दतेऽमृतम् ॥ २.४ ॥',
    sanskritTransliteration:
      'Pratibodha-viditaṃ matam amṛtatvaṃ hi vindate |\nĀtmanā vindate vīryaṃ vidyayā vindate’mṛtam || 2.4 ||',
    translation:
      'When realized as the witnessing awareness in every single act of cognition (pratibodha), It is truly known; for then one attains immortality. Through the Self one gains spiritual strength, and through Wisdom one attains immortality.',
    translationHi:
      'प्रत्येक बोध (प्रत्येक अनुभव और ज्ञान-वृत्ति) में साक्षी के रूप में प्रत्यक्ष अनुभव किया गया ब्रह्म ही यथार्थतः जाना हुआ है—इसी से साधक अमरत्व प्राप्त करता है। आत्मा के बल से वीर्य (आध्यात्मिक सामर्थ्य) मिलता है और ब्रह्मविद्या से अमरत्व की प्राप्ति होती है।',
  },
  {
    id: 'kena-2-5',
    verseNumber: '२.५',
    section: 'द्वितीयः खण्डः',
    sectionEn: 'Khaṇḍa 2',
    sanskritDevanagari:
      'इह चेदवेदीदथ सत्यमस्ति न चेदिहावेदीन्महती विनष्टिः ।\nभूतेषु भूतेषु विचित्य धीराः प्रेत्यास्माल्लोकादमृता भवन्ति ॥ २.५ ॥',
    sanskritTransliteration:
      'Iha ced avedīd atha satyam asti na ced ihāvedīn mahatī vinaṣṭiḥ |\nBhūteṣu bhūteṣu vicitya dhīrāḥ pretyāsmāl lokād amṛtā bhavanti || 2.5 ||',
    translation:
      'If one has realized It here in this life, then there is truth and fulfillment; if one has not realized It here, great is the loss. Discerning the One Self in every single being, the wise, departing from this world, become immortal.',
    translationHi:
      'यदि इस मानव जीवन में रहते हुए उस सत्य को जान लिया, तब तो जीवन की सार्थकता है; और यदि यहाँ न जाना, तो महान् क्षति है। धीर ज्ञानी प्रत्येक प्राणी में उसी एक आत्मतत्त्व का साक्षात्कार करके इस जगत् से विमुक्त होकर अमर हो जाते हैं।',
  },
  // ── तृतीयः खण्डः (3.1 – 3.12: यक्ष-उपाख्यान) ──
  {
    id: 'kena-3-1',
    verseNumber: '३.१',
    section: 'तृतीयः खण्डः (यक्ष कथा)',
    sectionEn: 'Khaṇḍa 3',
    sanskritDevanagari:
      'ब्रह्म ह देवेभ्यो विजिग्ये तस्य ह ब्रह्मणो विजये देवा अमहीयन्त ॥ ३.१ ॥',
    sanskritTransliteration:
      'Brahma ha devebhyo vijigye tasya ha brahmaṇo vijaye devā amahīyanta || 3.1 ||',
    translation:
      'Brahman, indeed, won a victory for the gods; and in that victory of Brahman, the gods gloried in pride.',
    translationHi:
      'एक बार परब्रह्म ने देवताओं के निमित्त असुरों पर विजय प्राप्त की। किन्तु उस ब्रह्म की विजय से देवता स्वयं ही अभिमान करने लगे।',
  },
  {
    id: 'kena-3-2',
    verseNumber: '३.२',
    section: 'तृतीयः खण्डः (यक्ष कथा)',
    sectionEn: 'Khaṇḍa 3',
    sanskritDevanagari:
      'त ऐक्षन्तास्माकमेवायं विजयोऽस्माकमेवायं महिमेति ।\nतद्धैषां विजज्ञौ तेभ्यो ह प्रादुर्बभूव तन्न व्यजानत किमिदं यक्षमिति ॥ ३.२ ॥',
    sanskritTransliteration:
      'Ta aikṣantāsmākam evāyaṃ vijayo’smākam evāyaṃ mahimeti |\nTad dhaiṣāṃ vijajñau tebhyo ha prādurbabhūva tan na vyajānata kim idaṃ yakṣam iti || 3.2 ||',
    translation:
      'They thought: “Ours alone is this victory, ours alone is this glory.” Brahman perceived their conceit and appeared before them; they could not recognize what wondrous Spirit (Yakṣa) this was.',
    translationHi:
      'देवताओं ने सोचा—“यह विजय हमारी ही है, यह महिमा हमारी ही है।” परब्रह्म ने उनके इस मिथ्या अभिमान को जान लिया और उनके समक्ष एक अद्भुत ‘यक्ष’ (तेजोमय पूज्य रूप) के रूप में प्रकट हुए। देवता यह न पहचान सके कि यह यक्ष कौन है।',
  },
  {
    id: 'kena-3-3',
    verseNumber: '३.३',
    section: 'तृतीयः खण्डः (यक्ष कथा)',
    sectionEn: 'Khaṇḍa 3',
    sanskritDevanagari:
      'तेऽग्निमब्रुवन् जातवेद एतद्विजानीहि किमिदं यक्षमिति तथेति ॥ ३.३ ॥',
    sanskritTransliteration:
      'Te’gnim abruvan jātaveda etad vijānīhi kim idaṃ yakṣam iti tatheti || 3.3 ||',
    translation:
      'They said to Agni (Fire): “O Jātavedas, find out what this wondrous Yakṣa is.” “So be it,” said Agni.',
    translationHi:
      'देवताओं ने अग्निदेव से कहा—“हे जातवेदा! आप जाकर पता लगाइए कि यह अद्भुत यक्ष क्या है?” अग्नि ने कहा—“अच्छा, जाता हूँ।”',
  },
  {
    id: 'kena-3-4',
    verseNumber: '३.४',
    section: 'तृतीयः खण्डः (यक्ष कथा)',
    sectionEn: 'Khaṇḍa 3',
    sanskritDevanagari:
      'तदभ्यद्रवत्तमभ्यवदत्कोऽसीत्यग्निर्वा अहमस्मीत्यब्रवीज्जातवेदा वा अहमस्मीति ॥ ३.४ ॥',
    sanskritTransliteration:
      'Tad abhyadravat tam abhyavadat ko’sīty agnir vā aham asmīty abravīj jātavedā vā aham asmīti || 3.4 ||',
    translation:
      'He hastened toward It. It asked him: “Who are you?” “I am Agni indeed,” he replied, “I am Jātavedas.”',
    translationHi:
      'अग्नि उस यक्ष के पास दौड़कर गए। यक्ष ने उनसे पूछा—“तुम कौन हो?” अग्नि ने कहा—“मैं प्रसिद्ध अग्नि हूँ, मैं ही जातवेदा हूँ।”',
  },
  {
    id: 'kena-3-5',
    verseNumber: '३.५',
    section: 'तृतीयः खण्डः (यक्ष कथा)',
    sectionEn: 'Khaṇḍa 3',
    sanskritDevanagari:
      'तस्मिँस्त्वयि किं वीर्यमित्यपीदँ सर्वं दहेयं यदिदं पृथिव्यामिति ॥ ३.५ ॥',
    sanskritTransliteration:
      'Tasmiṃs tvayi kiṃ vīryam ity apīdaṃ sarvaṃ daheyaṃ yad idaṃ pṛthivyām iti || 3.5 ||',
    translation:
      '“What power resides in such a one as you?” It asked. “I can burn up everything whatever exists upon this earth,” replied Agni.',
    translationHi:
      'यक्ष ने पूछा—“ऐसे प्रसिद्ध तुममें क्या सामर्थ्य है?” अग्नि ने उत्तर दिया—“इस पृथ्वी पर जो कुछ भी है, मैं उस सबको भस्म कर सकता हूँ।”',
  },
  {
    id: 'kena-3-6',
    verseNumber: '३.६',
    section: 'तृतीयः खण्डः (यक्ष कथा)',
    sectionEn: 'Khaṇḍa 3',
    sanskritDevanagari:
      'तस्मै तृणं निदधावेतद्दहेति ।\nतदुपप्रेयाय सर्वजवेन तन्न शशाक दग्धुं स तत एव निववृते नैतदशकं विज्ञातुं यदेतद्यक्षमिति ॥ ३.६ ॥',
    sanskritTransliteration:
      'Tasmai tṛṇaṃ nidadhāv etad daheti |\nTad upapreyāya sarvajavena tan na śaśāka dagdhuṃ sa tata eva nivavṛte naitad aśakaṃ vijñātuṃ yad etad yakṣam iti || 3.6 ||',
    translation:
      'It placed a blade of grass before him and said: “Burn this.” Agni rushed upon it with all his might, yet could not burn it. Thereupon he turned back and told the gods: “I could not ascertain what this Yakṣa is.”',
    translationHi:
      'यक्ष ने उनके सामने एक सूखा तिनका रख दिया और कहा—“इसे जलाओ।” अग्नि अपने सम्पूर्ण वेग से उस पर झपटे, किन्तु उस एक तिनके को भी न जला सके। वे लज्जित होकर वहीं से लौट आए और देवताओं से बोले—“मैं यह नहीं जान सका कि यह यक्ष कौन है।”',
  },
  {
    id: 'kena-3-7',
    verseNumber: '३.७',
    section: 'तृतीयः खण्डः (यक्ष कथा)',
    sectionEn: 'Khaṇḍa 3',
    sanskritDevanagari:
      'अथ वायुमब्रुवन्वायवेतद्विजानीहि किमेतद्यक्षमिति तथेति ॥ ३.७ ॥',
    sanskritTransliteration:
      'Atha vāyum abruvan vāyav etad vijānīhi kim etad yakṣam iti tatheti || 3.7 ||',
    translation:
      'Then they said to Vāyu (Wind): “O Vāyu, find out what this Yakṣa is.” “So be it,” he replied.',
    translationHi:
      'तब देवताओं ने वायुदेव से कहा—“हे वायु! आप जानकर आइए कि यह यक्ष क्या है?” वायु ने कहा—“ठीक है।”',
  },
  {
    id: 'kena-3-8',
    verseNumber: '३.८',
    section: 'तृतीयः खण्डः (यक्ष कथा)',
    sectionEn: 'Khaṇḍa 3',
    sanskritDevanagari:
      'तदभ्यद्रवत्तमभ्यवदत्कोऽसीति वायुर्वा अहमस्मीत्यब्रवीन्मातरिश्वा वा अहमस्मीति ॥ ३.८ ॥',
    sanskritTransliteration:
      'Tad abhyadravat tam abhyavadat ko’sīti vāyur vā aham asmīty abravīn mātariśvā vā aham asmīti || 3.8 ||',
    translation:
      'He hastened toward It. It asked him: “Who are you?” “I am Vāyu indeed,” he answered, “I am Mātariśvā (mover in space).”',
    translationHi:
      'वायु यक्ष के पास गए। यक्ष ने पूछा—“तुम कौन हो?” उन्होंने कहा—“मैं वायु हूँ, मैं ही अन्तरिक्ष में विचरने वाला मातरिश्वा हूँ।”',
  },
  {
    id: 'kena-3-9',
    verseNumber: '३.९',
    section: 'तृतीयः खण्डः (यक्ष कथा)',
    sectionEn: 'Khaṇḍa 3',
    sanskritDevanagari:
      'तस्मिँस्त्वयि किं वीर्यमित्यपीदँ सर्वमाददीय यदिदं पृथिव्यामिति ॥ ३.९ ॥',
    sanskritTransliteration:
      'Tasmiṃs tvayi kiṃ vīryam ity apīdaṃ sarvam ādadīya yad idaṃ pṛthivyām iti || 3.9 ||',
    translation:
      '“What power resides in such a one as you?” It asked. “I can sweep away everything whatever exists upon this earth,” said Vāyu.',
    translationHi:
      'यक्ष ने पूछा—“तुममें क्या शक्ति है?” वायु ने उत्तर दिया—“इस पृथ्वी पर जो कुछ है, मैं उस सबको उड़ा ले जा सकता हूँ।”',
  },
  {
    id: 'kena-3-10',
    verseNumber: '३.१०',
    section: 'तृतीयः खण्डः (यक्ष कथा)',
    sectionEn: 'Khaṇḍa 3',
    sanskritDevanagari:
      'तस्मै तृणं निदधावेतदादत्स्वेति तदुपप्रेयाय सर्वजवेन तन्न शशाकादातुम् ।\nस तत एव निववृते नैतदशकं विज्ञातुं यदेतद्यक्षमिति ॥ ३.१० ॥',
    sanskritTransliteration:
      'Tasmai tṛṇaṃ nidadhāv etad ādatsveti tad upapreyāya sarvajavena tan na śaśākādātum |\nSa tata eva nivavṛte naitad aśakaṃ vijñātuṃ yad etad yakṣam iti || 3.10 ||',
    translation:
      'It placed a blade of grass before him and said: “Lift this.” Vāyu rushed upon it with all his force, yet could not budge it. He too returned and said: “I could not ascertain what this Yakṣa is.”',
    translationHi:
      'यक्ष ने उनके सामने वही तिनका रखकर कहा—“इसे उठाओ।” वायु अपने सम्पूर्ण वेग से झपटे, किन्तु उसे हिला तक न सके। वे भी वहीं से लौट आए और बोले—“मैं नहीं जान सका कि यह यक्ष कौन है।”',
  },
  {
    id: 'kena-3-11',
    verseNumber: '३.११',
    section: 'तृतीयः खण्डः (यक्ष कथा)',
    sectionEn: 'Khaṇḍa 3',
    sanskritDevanagari:
      'अथेन्द्रमब्रुवन्मघवन्नेतद्विजानीहि किमेतद्यक्षमिति तथेति तदभ्यद्रवत्तस्मात्तिरोदधे ॥ ३.११ ॥',
    sanskritTransliteration:
      'Athendram abruvan maghavann etad vijānīhi kim etad yakṣam iti tatheti tad abhyadravat tasmāt tirodadhe || 3.11 ||',
    translation:
      'Then they said to Indra: “O Maghavan, find out what this Yakṣa is.” “So be it,” he said, and hastened toward It; but It vanished from his sight.',
    translationHi:
      'तब देवताओं ने देवराज इन्द्र से कहा—“हे मघवन्! आप जानकर आइए कि यह यक्ष क्या है?” “अच्छा” कहकर इन्द्र यक्ष की ओर दौड़े, किन्तु उनके पहुँचते ही वह यक्ष वहीं अन्तर्धान हो गया।',
  },
  {
    id: 'kena-3-12',
    verseNumber: '३.१२',
    section: 'तृतीयः खण्डः (यक्ष कथा)',
    sectionEn: 'Khaṇḍa 3',
    sanskritDevanagari:
      'स तस्मिन्नेवाकाशे स्त्रियमाजगाम बहुशोभमानामुमाँ हैमवतीं ताँ होवाच किमेतद्यक्षमिति ॥ ३.१२ ॥',
    sanskritTransliteration:
      'Sa tasminn evākāśe striyam ājagāma bahuśobhamānām umāṃ haimavatīṃ tāṃ hovāca kim etad yakṣam iti || 3.12 ||',
    translation:
      'In that very region of the sky he came upon a woman of radiant splendor—Umā, daughter of the Himalayas (Brahmavidyā personified). To her he asked: “What was that wondrous Yakṣa?”',
    translationHi:
      'इन्द्र अहंकार छोड़कर वहीं आकाश में रुके रहे; तभी उन्होंने उसी आकाश में अत्यन्त शोभायमान, हिमवान् की पुत्री भगवती उमा (ब्रह्मविद्या) के दर्शन किए। उन्होंने उनसे पूछा—“हे देवि! वह अद्भुत यक्ष कौन था?”',
  },
  // ── चतुर्थः खण्डः (4.1 – 4.9) ──
  {
    id: 'kena-4-1',
    verseNumber: '४.१',
    section: 'चतुर्थः खण्डः',
    sectionEn: 'Khaṇḍa 4',
    sanskritDevanagari:
      'सा ब्रह्मेति होवाच ब्रह्मणो वा एतद्विजये महीयध्वमिति ततो हैव विदाञ्चकार ब्रह्मेति ॥ ४.१ ॥',
    sanskritTransliteration:
      'Sā brahmeti hovāca brahmaṇo vā etad vijaye mahīyadhvam iti tato haiva vidāñcakāra brahmeti || 4.1 ||',
    translation:
      'She replied: “It was Brahman indeed! In that victory of Brahman alone have you all attained glory.” Only then did Indra truly know that It was Brahman.',
    translationHi:
      'भगवती उमा ने कहा—“वे साक्षात् परब्रह्म थे! उस परब्रह्म की विजय से ही तुम सब महिमान्वित हुए हो।” उन्हीं के उपदेश से इन्द्र ने जाना कि वह यक्ष परब्रह्म ही थे।',
  },
  {
    id: 'kena-4-2',
    verseNumber: '४.२',
    section: 'चतुर्थः खण्डः',
    sectionEn: 'Khaṇḍa 4',
    sanskritDevanagari:
      'तस्माद्वा एते देवा अतितरामिवान्यान्देवान्यदग्निर्वायुरिन्द्रस्ते ह्येनन्नेदिष्ठं पस्पर्शुस्ते ह्येनत्प्रथमो विदाञ्चकार ब्रह्मेति ॥ ४.२ ॥',
    sanskritTransliteration:
      'Tasmād vā ete devā atitarām ivānyān devān yad agnir vāyur indras te hy enan nediṣṭhaṃ pasparśus te hy enat prathamo vidāñcakāra brahmeti || 4.2 ||',
    translation:
      'Therefore these three deities—Agni, Vāyu, and Indra—excel all other deities, as it were; for they touched Brahman most closely and were the first to come to know It as Brahman.',
    translationHi:
      'इसी कारण अग्नि, वायु और इन्द्र—ये तीन देवता अन्य देवताओं की अपेक्षा अत्यधिक श्रेष्ठ हैं, क्योंकि इन्होंने परब्रह्म का सबसे निकट से साक्षात् स्पर्श किया और सर्वप्रथम उसे ब्रह्म रूप में जाना।',
  },
  {
    id: 'kena-4-3',
    verseNumber: '४.३',
    section: 'चतुर्थः खण्डः',
    sectionEn: 'Khaṇḍa 4',
    sanskritDevanagari:
      'तस्माद्वा इन्द्रोऽतितरामिवान्यान्देवान्स ह्येनन्नेदिष्ठं पस्पर्श स ह्येनत्प्रथमो विदाञ्चकार ब्रह्मेति ॥ ४.३ ॥',
    sanskritTransliteration:
      'Tasmād vā indro’titarām ivānyān devān sa hy enan nediṣṭhaṃ pasparśa sa hy enat prathamo vidāñcakāra brahmeti || 4.3 ||',
    translation:
      'And therefore Indra excels all other deities, as it were; for he touched Brahman most intimately and he was the very first to know It as Brahman.',
    translationHi:
      'और उनमें भी इन्द्र समस्त देवताओं में सर्वोपरि हैं, क्योंकि उन्होंने सबसे निकट से ब्रह्म का साक्षात्कार किया और सर्वप्रथम उसे ब्रह्म रूप में जाना।',
  },
  {
    id: 'kena-4-4',
    verseNumber: '४.४',
    section: 'चतुर्थः खण्डः',
    sectionEn: 'Khaṇḍa 4',
    sanskritDevanagari:
      'तस्यैष आदेशो यदेतद्विद्युतो व्यद्युतदा३ इतीन् न्यमीमिषदा३ इत्यधिदैवतम् ॥ ४.४ ॥',
    sanskritTransliteration:
      'Tasyaiṣa ādeśo yad etad vidyuto vyadyutad ā itīn nyamīmiṣad ā ity adhidaivatam || 4.4 ||',
    translation:
      'Of that Brahman, this is the instruction by analogy: it is like the sudden flash of lightning, or like the swift winking of the eye—this is its cosmic (Adhidaivata) illustration.',
    translationHi:
      'उस ब्रह्म का (दृष्टान्त रूप) उपदेश यह है—जैसे आकाश में क्षणभर के लिए बिजली कौंध जाती है अथवा जैसे पलक झपकती है—उसी प्रकार उसका दिव्य आभास होता है। यह उसका आधिदैविक पक्ष है।',
  },
  {
    id: 'kena-4-5',
    verseNumber: '४.५',
    section: 'चतुर्थः खण्डः',
    sectionEn: 'Khaṇḍa 4',
    sanskritDevanagari:
      'अथाध्यात्मं यदेतद्गच्छतीव च मनोऽनेन चैतदुपस्मरत्यभीक्ष्णँ सङ्कल्पः ॥ ४.५ ॥',
    sanskritTransliteration:
      'Athādhyātmaṃ yad etad gacchatīva ca mano’nena caitad upasmaraty abhīkṣṇaṃ saṅkalpaḥ || 4.5 ||',
    translation:
      'Now regarding the inner self (Adhyātma): that toward which the mind seems to move instantaneously, and by which the mind continually remembers and resolves—that is the inner pointer to Brahman.',
    translationHi:
      'अब आध्यात्मिक पक्ष यह है कि यह मन मानो तत्क्षण जिसकी ओर जाता है और जिसके द्वारा साधक बारम्बार उसका स्मरण और संकल्प करता है—वही चेतन सत्ता ब्रह्म है।',
  },
  {
    id: 'kena-4-6',
    verseNumber: '४.६',
    section: 'चतुर्थः खण्डः',
    sectionEn: 'Khaṇḍa 4',
    sanskritDevanagari:
      'तद्ध तद्वनं नाम तद्वनमित्युपासितव्यं स य एतदेवं वेदाभि हैनँ सर्वाणि भूतानि संवाञ्छन्ति ॥ ४.६ ॥',
    sanskritTransliteration:
      'Tad dha tadvanaṃ nāma tadvanam ity upāsitavyaṃ sa ya etad evaṃ vedābhi hainaṃ sarvāṇi bhūtāni saṃvāñchanti || 4.6 ||',
    translation:
      'That Brahman is verily called Tadvana (the Adorable Goal of all beings); as Tadvana It should be meditated upon. He who knows It thus—him indeed all beings cherish and love.',
    translationHi:
      'वह ब्रह्म निश्चय ही ‘तद्वन’ (सबका परम प्रिय व भजनीय) कहलाता है; अतः ‘तद्वन’ रूप से उसकी उपासना करनी चाहिए। जो इसे इस प्रकार जानता है, उससे समस्त प्राणी प्रेम करते हैं और उसकी अभिलाषा करते हैं।',
  },
  {
    id: 'kena-4-7',
    verseNumber: '४.७',
    section: 'चतुर्थः खण्डः',
    sectionEn: 'Khaṇḍa 4',
    sanskritDevanagari:
      'उपनिषदं भो ब्रूहीत्युक्ता त उपनिषद्ब्राह्मीं वाव त उपनिषदमब्रूमेति ॥ ४.७ ॥',
    sanskritTransliteration:
      'Upaniṣadaṃ bho brūhīty uktā ta upaniṣad brāhmīṃ vāva ta upaniṣadam abrūmeti || 4.7 ||',
    translation:
      '“O Master, tell me the secret teaching (Upaniṣad)!” “The Upaniṣad has indeed been told to you; verily we have taught you the Upaniṣad of Brahman.”',
    translationHi:
      'शिष्य ने कहा—“हे भगवन्! मुझे उपनिषद् (रहस्य विद्या) बताइए।” गुरु ने उत्तर दिया—“तुम्हें उपनिषद् बता दी गई; निश्चय ही हमने तुम्हें परब्रह्म-सम्बन्धी उपनिषद् का ही उपदेश दिया है।”',
  },
  {
    id: 'kena-4-8',
    verseNumber: '४.८',
    section: 'चतुर्थः खण्डः',
    sectionEn: 'Khaṇḍa 4',
    sanskritDevanagari:
      'तस्यै तपो दमः कर्मेति प्रतिष्ठा वेदाः सर्वाङ्गानि सत्यमायतनम् ॥ ४.८ ॥',
    sanskritTransliteration:
      'Tasyai tapo damaḥ karmeti pratiṣṭhā vedāḥ sarvāṅgāni satyam āyatanam || 4.8 ||',
    translation:
      'Of this Upaniṣad, austerity (tapas), self-restraint (dama), and selfless action (karma) are the firm foundation; the Vedas are all its limbs; and Truth is its supreme abode.',
    translationHi:
      'इस ब्रह्मविद्या की प्रतिष्ठा (आधारशिला) तप, दम (इन्द्रिय-संयम) और निष्काम कर्म हैं; चारों वेद इसके समस्त अंग हैं; तथा ‘सत्य’ इसका परम निवास-स्थान (आयतन) है।',
  },
  {
    id: 'kena-4-9',
    verseNumber: '४.९',
    section: 'चतुर्थः खण्डः',
    sectionEn: 'Khaṇḍa 4',
    sanskritDevanagari:
      'यो वा एतामेवं वेदापहत्य पाप्मानमनन्ते स्वर्गे लोके ज्येये प्रतितिष्ठति प्रतितिष्ठति ॥ ४.९ ॥',
    sanskritTransliteration:
      'Yo vā etām evaṃ vedāpahatya pāpmānam anante svarge loke jyeye pratitiṣṭhati pratitiṣṭhati || 4.9 ||',
    translation:
      'He who truly knows this Upaniṣad thus, casting off all sin and evil, becomes firmly established in the infinite, supreme, blissful realm of Brahman—yes, firmly established.',
    translationHi:
      'जो साधक इस उपनिषद् को इस प्रकार यथार्थतः जान लेता है, वह समस्त पापों और अज्ञान को नष्ट करके अनन्त, सर्वश्रेष्ठ, परम आनन्दमय ब्रह्मलोक (मोक्षपद) में सदा के लिए प्रतिष्ठित हो जाता है, निश्चय ही प्रतिष्ठित हो जाता है।',
    commentaryHi: '॥ इति केनोपनिषत् समाप्ता ॥ ॐ आप्यायन्तु ममाङ्गानि... ॐ शान्तिः शान्तिः शान्तिः ॥',
  },
];
