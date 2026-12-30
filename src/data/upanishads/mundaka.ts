import type {SacredVerse} from '../../types/universe';

/**
 * मुण्डकोपनिषद् (Muṇḍaka Upaniṣad) — अथर्ववेद (शौनक शाखा)
 * Verified complete start-to-end text: Śānti Pāṭha + 3 Muṇḍakas / 6 Khaṇḍas (all 64 Mantras).
 * Primary Source: Sanskrit Wikisource (मुण्डकोपनिषद्) & Śaṅkarācārya Bhāṣya Recension.
 */
export const MUNDAKA_VERSES: SacredVerse[] = [
  {
    id: 'mundaka-shanti',
    verseNumber: 'शान्तिपाठः',
    section: 'शान्तिपाठः',
    sectionEn: 'Śānti Pāṭha',
    sanskritDevanagari:
      'ॐ भद्रं कर्णेभिः शृणुयाम देवा भद्रं पश्येमाक्षभिर्यजत्राः ।\nस्थिरैरङ्गैस्तुष्टुवाँसस्तनूभिर्व्यशेम देवहितं यदायुः ॥\nस्वस्ति न इन्द्रो वृद्धश्रवाः स्वस्ति नः पूषा विश्ववेदाः ।\nस्वस्ति नस्तार्क्ष्यो अरिष्टनेमिः स्वस्ति नो बृहस्पतिर्दधातु ॥\nॐ शान्तिः शान्तिः शान्तिः ॥',
    sanskritTransliteration:
      'Om bhadraṃ karṇebhiḥ śṛṇuyāma devā bhadraṃ paśyemākṣabhir yajatrāḥ |\nSthirair aṅgais tuṣṭuvāṃsas tanūbhir vyaśema devahitaṃ yad āyuḥ ||\nSvasti na indro vṛddhaśravāḥ svasti naḥ pūṣā viśvavedāḥ |\nSvasti nas tārkṣyo ariṣṭanemiḥ svasti no bṛhaspatir dadhātu ||\nOm śāntiḥ śāntiḥ śāntiḥ ||',
    translation:
      'Om. May we hear with our ears what is auspicious, O Gods; may we see with our eyes what is auspicious, O Worshipful Ones. With firm limbs and healthy bodies praising the Divine, may we attain the lifespan ordained by the Gods. May Indra of ancient renown, Pūṣan the all-knowing, Garuḍa of unobstructed motion, and Bṛhaspati bestow welfare upon us. Om Peace, Peace, Peace.',
    translationHi:
      'ॐ। हे देवगण! हम अपने कानों से कल्याणकारी (शुभ) वचन सुनें और हे यजनीय देवो! हम अपनी आँखों से कल्याणकारी दृश्य देखें। सुदृढ़ अंगों और स्वस्थ शरीर के साथ आपकी स्तुति करते हुए हम देवताओं द्वारा निर्धारित पूर्ण आयु को प्राप्त करें। महान कीर्ति वाले इन्द्र, सर्वज्ञ पूषा, अविघ्न गति वाले गरुड़ (तार्क्ष्य) तथा बृहस्पति हमारा कल्याण करें। ॐ आध्यात्मिक, आधिदैविक और आधिभौतिक तीनों तापों की शान्ति हो।',
  },

  // ===== प्रथम मुण्डक : प्रथम खण्ड (१.१.१ – १.१.९) =====
  {
    id: 'mundaka-1-1-1',
    verseNumber: 'मन्त्र १.१.१',
    section: 'प्रथम मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 1',
    sanskritDevanagari:
      'ॐ ब्रह्मा देवानां प्रथमः संबभूव विश्वस्य कर्ता भुवनस्य गोप्ता ।\nस ब्रह्मविद्यां सर्वविद्याप्रतिष्ठामथर्वाय ज्येष्ठपुत्राय प्राह ॥ १.१.१ ॥',
    sanskritTransliteration:
      'Om brahmā devānāṃ prathamaḥ sambabhūva viśvasya kartā bhuvanasya goptā |\nSa brahmavidyāṃ sarvavidyāpratiṣṭhām atharvāya jyeṣṭhaputrāya prāha || 1.1.1 ||',
    translation:
      'Brahmā arose as the first among the gods, the creator of the universe and the guardian of the world. He taught the knowledge of Brahman, the foundation of all sciences, to Atharvan, his eldest son.',
    translationHi:
      'विश्व के रचयिता तथा समस्त भुवनों के रक्षक ब्रह्मा देवताओं में सर्वप्रथम प्रकट हुए। उन्होंने समस्त विद्याओं की आधारशिला (प्रतिष्ठा) रूप ब्रह्मविद्या का उपदेश अपने ज्येष्ठ पुत्र अथर्वा को दिया।',
  },
  {
    id: 'mundaka-1-1-2',
    verseNumber: 'मन्त्र १.१.२',
    section: 'प्रथम मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 1',
    sanskritDevanagari:
      'अथर्वणे यां प्रवदेत ब्रह्माऽथर्वा तां पुरोवाचाङ्गिरे ब्रह्मविद्याम् ।\nस भारद्वाजाय सत्यवाहाय प्राह भारद्वाजोऽङ्गिरसे परावराम् ॥ १.१.२ ॥',
    sanskritTransliteration:
      'Atharvaṇe yāṃ pravadeta brahmā’tharvā tāṃ purovācāṅgire brahmavidyām |\nSa bhāradvājāya satyavāhāya prāha bhāradvājo’ṅgirase parāvarām || 1.1.2 ||',
    translation:
      'That knowledge of Brahman which Brahmā declared to Atharvan, Atharvan of old imparted to Aṅgir; Aṅgir taught it to Satyavāha of the Bharadvāja lineage, and Bhāradvāja passed this supreme-and-lower tradition to Aṅgiras.',
    translationHi:
      'ब्रह्माजी ने अथर्वा को जिस ब्रह्मविद्या का उपदेश दिया था, प्राचीन काल में अथर्वा ने वही विद्या अंगिर् ऋषि को कही। उन्होंने भरद्वाज-गोत्री सत्यवाह को दी और भारद्वाज ने गुरु-परम्परा से प्राप्त वह परावर (श्रेष्ठ से अवर क्रम में आई) ब्रह्मविद्या अंगिरा ऋषि को प्रदान की।',
  },
  {
    id: 'mundaka-1-1-3',
    verseNumber: 'मन्त्र १.१.३',
    section: 'प्रथम मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 1',
    sanskritDevanagari:
      'शौनको ह वै महाशालोऽङ्गिरसं विधिवदुपसन्नः पप्रच्छ ।\nकस्मिन्नु भगवो विज्ञाते सर्वमिदं विज्ञातं भवतीति ॥ १.१.३ ॥',
    sanskritTransliteration:
      'Śaunako ha vai mahāśālo’ṅgirasaṃ vidhivad upasannaḥ papraccha |\nKasmin nu bhagavo vijñāte sarvam idaṃ vijñātaṃ bhavatīti || 1.1.3 ||',
    translation:
      'Śaunaka, the great householder, duly approached Aṅgiras according to tradition and asked: "Venerable Sir, what is that by knowing which all this becomes known?"',
    translationHi:
      'महान गृहस्थ (महाशाल) शौनक ऋषि ने शास्त्रोक्त विधि से आचार्य अंगिरा के पास जाकर पूछा— "हे भगवन्! किस एक तत्त्व को जान लेने से यह समस्त जगत् भलीभाँति जाना हुआ हो जाता है?"',
  },
  {
    id: 'mundaka-1-1-4',
    verseNumber: 'मन्त्र १.१.४',
    section: 'प्रथम मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 1',
    sanskritDevanagari:
      'तस्मै स होवाच । द्वे विद्ये वेदितव्ये इति ह स्म यद्ब्रह्मविदो वदन्ति परा चैवापरा च ॥ १.१.४ ॥',
    sanskritTransliteration:
      'Tasmai sa hovāca | Dve vidye veditavye iti ha sma yad brahmavido vadanti parā caivāparā ca || 1.1.4 ||',
    translation:
      'To him Aṅgiras replied: "Two kinds of knowledge are to be known—so declare the knowers of Brahman—the higher (parā) and the lower (aparā)."',
    translationHi:
      'अंगिरा ऋषि ने उनसे कहा— "ब्रह्मवेत्ता ऋषि ऐसा कहते हैं कि दो प्रकार की विद्याएँ जानने योग्य हैं— एक परा विद्या (श्रेष्ठ/आत्मविद्या) और दूसरी अपरा विद्या (लौकिक/शब्दविद्या)।"',
  },
  {
    id: 'mundaka-1-1-5',
    verseNumber: 'मन्त्र १.१.५',
    section: 'प्रथम मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 1',
    sanskritDevanagari:
      'तत्रापरा ऋग्वेदो यजुर्वेदः सामवेदोऽथर्ववेदः शिक्षा कल्पो व्याकरणं निरुक्तं छन्दो ज्योतिषमिति ।\nअथ परा यया तदक्षरमधिगम्यते ॥ १.१.५ ॥',
    sanskritTransliteration:
      'Tatrāparā ṛgvedo yajurvedaḥ sāmavedo’tharvavedaḥ śikṣā kalpo vyākaraṇaṃ niruktaṃ chando jyotiṣam iti |\nAtha parā yayā tad akṣaram adhigamyate || 1.1.5 ||',
    translation:
      'Of these, the lower knowledge comprises the Ṛgveda, Yajurveda, Sāmaveda, Atharvaveda, phonetics, ritual, grammar, etymology, metrics, and astronomy. And the higher knowledge is that by which the Imperishable (Akṣara) is realized.',
    translationHi:
      'उन दोनों में से ऋग्वेद, यजुर्वेद, सामवेद, अथर्ववेद तथा शिक्षा, कल्प, व्याकरण, निरुक्त, छन्द और ज्योतिष (छह वेदांग)— ये सब अपरा विद्या हैं। और परा विद्या वह है जिसके द्वारा उस अविनाशी अक्षर ब्रह्म का साक्षात्कार होता है।',
  },
  {
    id: 'mundaka-1-1-6',
    verseNumber: 'मन्त्र १.१.६',
    section: 'प्रथम मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 1',
    sanskritDevanagari:
      'यत्तददृश्यमग्राह्यमगोत्रमवर्णमचक्षुःश्रोत्रं तदपाणिपादम् ।\nनित्यं विभुं सर्वगतं सुसूक्ष्मं तदव्ययं यद्भूतयोनिं परिपश्यन्ति धीराः ॥ १.१.६ ॥',
    sanskritTransliteration:
      'Yat tad adṛśyam agrāhyam agotram avarṇam acakṣuḥśrotraṃ tad apāṇipādam |\nNityaṃ vibhuṃ sarvagataṃ susūkṣmaṃ tad avyayaṃ yad bhūtayoniṃ paripaśyanti dhīrāḥ || 1.1.6 ||',
    translation:
      'That which is invisible, ungraspable, without lineage or color, without eyes or ears, without hands or feet; eternal, all-pervading, omnipresent, exceedingly subtle, and imperishable—that is the source of all beings which the wise perceive.',
    translationHi:
      'जो अदृश्य (आँखों से न दिखने वाला), अग्राह्य (कर्मेन्द्रियों से न पकड़ा जाने वाला), गोत्ररहित (उत्पत्तिरहित), वर्णरहित, नेत्र-श्रोत्र से रहित और हाथ-पैर से रहित है; जो नित्य, सर्वव्यापी, सर्वगत, अत्यन्त सूक्ष्म और अविनाशी है— उसी को विवेकी ज्ञानीजन समस्त भूतों के कारण (भूतयोनि) रूप में सब ओर देखते हैं।',
  },
  {
    id: 'mundaka-1-1-7',
    verseNumber: 'मन्त्र १.१.७',
    section: 'प्रथम मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 1',
    sanskritDevanagari:
      'यथोर्णनाभिः सृजते गृह्णते च यथा पृथिव्यामोषधयः संभवन्ति ।\nयथा सतः पुरुषात् केशलोमानि तथाऽक्षरात् संभवतीह विश्वम् ॥ १.१.७ ॥',
    sanskritTransliteration:
      'Yathorṇanābhiḥ sṛjate gṛhṇate ca yathā pṛthivyām oṣadhayaḥ sambhavanti |\nYathā sataḥ puruṣāt keśalomāni tathā’kṣarāt sambhavatīha viśvam || 1.1.7 ||',
    translation:
      'As a spider sends forth and draws back its thread, as herbs grow upon the earth, and as hairs grow from a living person, even so does this universe arise from the Imperishable.',
    translationHi:
      'जिस प्रकार मकड़ी अपने भीतर से ही जाला बनाती है और पुनः उसे अपने में समेट लेती है, जिस प्रकार पृथ्वी से नाना औषधियाँ और वनस्पतियाँ उत्पन्न होती हैं, और जिस प्रकार जीवित मनुष्य के शरीर से केश और रोम स्वतः उत्पन्न होते हैं— उसी प्रकार उस अक्षर ब्रह्म से यह सम्पूर्ण विश्व प्रकट होता है।',
  },
  {
    id: 'mundaka-1-1-8',
    verseNumber: 'मन्त्र १.१.८',
    section: 'प्रथम मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 1',
    sanskritDevanagari:
      'तपसा चीयते ब्रह्म ततोऽन्नमभिजायते ।\nअन्नात् प्राणो मनः सत्यं लोकाः कर्मसु चामृतम् ॥ १.१.८ ॥',
    sanskritTransliteration:
      'Tapasā cīyate brahma tato’nnam abhijāyate |\nAnnāt prāṇo manaḥ satyaṃ lokāḥ karmasu cāmṛtam || 1.1.8 ||',
    translation:
      'Through tapas (creative knowledge-brooding) Brahman expands; from that arises food (unmanifest nature); from food come prāṇa, mind, the elements of truth, the worlds, and immortality within actions.',
    translationHi:
      'ज्ञानमय तप (सृजन-संकल्प) के द्वारा ब्रह्म विस्तार को प्राप्त होता है। उससे अन्न (अव्याकृत प्रकृति/प्रथम बीज) उत्पन्न होता है। फिर अन्न से प्राण (हिरण्यगर्भ), मन, पंचमहाभूत रूप सत्य, विभिन्न लोक तथा कर्मों में स्थित अमृत रूप फल प्रकट होते हैं।',
  },
  {
    id: 'mundaka-1-1-9',
    verseNumber: 'मन्त्र १.१.९',
    section: 'प्रथम मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 1',
    sanskritDevanagari:
      'यः सर्वज्ञः सर्वविद्यस्य ज्ञानमयं तपः ।\nतस्मादेतद्ब्रह्म नाम रूपमन्नं च जायते ॥ १.१.९ ॥',
    sanskritTransliteration:
      'Yaḥ sarvajñaḥ sarvavid yasya jñānamayaṃ tapaḥ |\nTasmād etad brahma nāma rūpam annaṃ ca jāyate || 1.1.9 ||',
    translation:
      'From Him who is omniscient and all-knowing, whose austerity consists purely of knowledge, are born this Brahmā (Hiraṇyagarbha), name, form, and food.',
    translationHi:
      'जो सामान्यतः सर्वज्ञ और विशेषतः सर्ववित् (सब कुछ जानने वाले) हैं तथा जिनका तप केवल ज्ञानमय है— उन्हीं अक्षर परब्रह्म से यह कार्यब्रह्म (हिरण्यगर्भ), नाम, रूप और अन्न उत्पन्न होते हैं।',
  },

  // ===== प्रथम मुण्डक : द्वितीय खण्ड (१.२.१ – १.२.१३) =====
  {
    id: 'mundaka-1-2-1',
    verseNumber: 'मन्त्र १.२.१',
    section: 'प्रथम मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 2',
    sanskritDevanagari:
      'तदेतत् सत्यं मन्त्रेषु कर्माणि कवयो यान्यपश्यंस्तानि त्रेतायां बहुधा संततानि ।\nतान्याचरथ नियतं सत्यकामा एष वः पन्थाः सुकृतस्य लोके ॥ १.२.१ ॥',
    sanskritTransliteration:
      'Tad etat satyaṃ mantreṣu karmāṇi kavayo yāny apaśyaṃs tāni tretāyāṃ bahudhā santatāni |\nTāny ācaratha niyataṃ satyakāmā eṣa vaḥ panthāḥ sukṛtasya loke || 1.2.1 ||',
    translation:
      'This is true: the sacred rituals which the seers beheld in the Vedic mantras are manifoldly spread out in the three Vedas. Practice them faithfully, O seekers of true fruit; this is your path to the world of meritorious deeds.',
    translationHi:
      'यह बात सत्य है कि ऋषियों ने वैदिक मन्त्रों में जिन कर्मों (यज्ञों) का साक्षात्कार किया, वे तीनों वेदों (त्रेता) में अनेक प्रकार से विस्तारित हैं। हे सत्य फल की कामना करने वालो! उनका नियमित आचरण करो; इस लोक में तुम्हारे सुकृत (पुण्य-फल) की प्राप्ति का यही मार्ग है।',
  },
  {
    id: 'mundaka-1-2-2',
    verseNumber: 'मन्त्र १.२.२',
    section: 'प्रथम मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 2',
    sanskritDevanagari:
      'यदा लेलायते ह्यर्चिः समिद्धे हव्यवाहने ।\nतदाऽऽज्यभागावन्तरेणाऽऽहुतीः प्रतिपादयेत् ॥ १.२.२ ॥',
    sanskritTransliteration:
      'Yadā lelāyate hy arciḥ samiddhe havyavāhane |\nTadā’’jyabhāgāv antareṇā’’hutīḥ pratipādayet || 1.2.2 ||',
    translation:
      'When the flame flickers brightly in the well-kindled sacrificial fire, then let the sacrificer offer the oblations between the two portions of clarified butter.',
    translationHi:
      'जब समिधाओं से प्रज्वलित हव्यवाहक अग्नि में लपटें चमकती हुई लहराने लगें, तब दोनों आज्यभागों (घी की आहुतियों) के मध्य में श्रद्धापूर्वक प्रधान आहुतियाँ समर्पित करनी चाहिए।',
  },
  {
    id: 'mundaka-1-2-3',
    verseNumber: 'मन्त्र १.२.३',
    section: 'प्रथम मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 2',
    sanskritDevanagari:
      'यस्याग्निहोत्रमदर्शमपौर्णमासमचातुर्मास्यमनाग्रयणमतिथिवर्जितं च ।\nअहुतमवैश्वदेवमविधिना हुतमासप्तमांस्तस्य लोकान् हिनस्ति ॥ १.२.३ ॥',
    sanskritTransliteration:
      'Yasyāgnihotram adarśam apaurṇamāsam acāturmāsyam anāgrayaṇam atithivarjitaṃ ca |\nAhutam avaiśvadevam avidhinā hutam āsaptamāṃs tasya lokān hinasti || 1.2.3 ||',
    translation:
      'He whose Agnihotra lacks the new-moon, full-moon, four-monthly, and harvest offerings, is devoid of guests, unoffered, lacking Vaiśvadeva, or performed without proper rule—that sacrifice destroys his worlds up to the seventh.',
    translationHi:
      'जिसका अग्निहोत्र दर्श (अमावस्या), पौर्णमास (पूर्णिमा), चातुर्मास्य और आग्रयण (नवान्न) कर्मों से रहित हो, अतिथि-सत्कार से शून्य हो, समय पर न किया गया हो, वैश्वदेव से हीन हो अथवा विधिविरुद्ध किया गया हो— वह उसके सात लोकों (पितृ-पुत्रादि परम्परा के पुण्यफल) को नष्ट कर देता है।',
  },
  {
    id: 'mundaka-1-2-4',
    verseNumber: 'मन्त्र १.२.४',
    section: 'प्रथम मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 2',
    sanskritDevanagari:
      'काली कराली च मनोजवा च सुलोहिता या च सुधूम्रवर्णा ।\nस्फुलिङ्गिनी विश्वरुची च देवी लेलायमाना इति सप्त जिह्वाः ॥ १.२.४ ॥',
    sanskritTransliteration:
      'Kālī karālī ca manojavā ca sulohitā yā ca sudhūmravarṇā |\nSphuliṅginī viśvarucī ca devī lelāyamānā iti sapta jihvāḥ || 1.2.4 ||',
    translation:
      'Kālī (the dark), Karālī (the fierce), Manojavā (swift as mind), Sulohitā (deep red), Sudhūmravarṇā (smoke-hued), Sphuliṅginī (spark-emitting), and the shining goddess Viśvarucī (all-radiant)—these are the seven flickering tongues of fire.',
    translationHi:
      'काली, कराली, मनोजवा, सुलोहिता, सुधूम्रवर्णा, स्फुलिङ्गिनी तथा दैदीप्यमान विश्वरुची देवी— ये सात लहराती हुई अग्नि की जिह्वाएँ (ज्वालाएँ) कही गई हैं।',
  },
  {
    id: 'mundaka-1-2-5',
    verseNumber: 'मन्त्र १.२.५',
    section: 'प्रथम मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 2',
    sanskritDevanagari:
      'एतेषु यश्चरते भ्राजमानेषु यथाकालं चाहुतयो ह्याददायन् ।\nतं नयन्त्येताः सूर्यस्य रश्मयो यत्र देवानां पतिरेकोऽधिवासः ॥ १.२.५ ॥',
    sanskritTransliteration:
      'Eteṣu yaś carate bhrājamāneṣu yathākālaṃ cāhutayo hy ādadāyan |\nTaṃ nayanty etāḥ sūryasya raśmayo yatra devānāṃ patir eko’dhivāsaḥ || 1.2.5 ||',
    translation:
      'Whoever performs sacred rites in these shining flames, offering oblations at the right time—him these rays of the sun carry to where the one Lord of the gods dwells.',
    translationHi:
      'जो पुरुष इन दैदीप्यमान अग्नि-जिह्वाओं में यथासमय विधिपूर्वक कर्म करता है और आहुतियाँ अर्पित करता है, उसे ये आहुतियाँ सूर्य की किरणों के रूप में वहाँ ले जाती हैं जहाँ देवताओं के एकमात्र अधिपति इन्द्र निवास करते हैं।',
  },
  {
    id: 'mundaka-1-2-6',
    verseNumber: 'मन्त्र १.२.६',
    section: 'प्रथम मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 2',
    sanskritDevanagari:
      'एह्येहीति तमाहुतयः सुवर्चसः सूर्यस्य रश्मिभिर्यजमानं वहन्ति ।\nप्रियां वाचमभिवदन्त्योऽर्चयन्त्य एष वः पुण्यः सुकृतो ब्रह्मलोकः ॥ १.२.६ ॥',
    sanskritTransliteration:
      'Ehy ehīti tam āhutayaḥ suvarcasaḥ sūryasya raśmibhir yajamānaṃ vahanti |\nPriyāṃ vācam abhivadantyo’rcayantya eṣa vaḥ puṇyaḥ sukṛto brahmalokaḥ || 1.2.6 ||',
    translation:
      '"Come, come!" saying thus, the radiant oblations bear the sacrificer along the rays of the sun, speaking sweet words and honoring him: "This is your holy world of Brahmā, earned by good deeds."',
    translationHi:
      '"आइए, आइए"— इस प्रकार प्रिय वचन कहती हुई और सत्कार करती हुई वे तेजस्वी आहुतियाँ सूर्य की किरणों के माध्यम से यजमान को स्वर्ग ले जाती हैं और कहती हैं: "यह तुम्हारे शुभ कर्मों से अर्जित पुण्यमय ब्रह्मलोक (स्वर्गलोक) है।"',
  },
  {
    id: 'mundaka-1-2-7',
    verseNumber: 'मन्त्र १.२.७',
    section: 'प्रथम मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 2',
    sanskritDevanagari:
      'प्लवा ह्येते अदृढा यज्ञरूपा अष्टादशोक्तमवरं येषु कर्म ।\nएतच्छ्रेयो येऽभिनन्दन्ति मूढा जरामृत्युं ते पुनरेवापि यन्ति ॥ १.२.७ ॥',
    sanskritTransliteration:
      'Plavā hy ete adṛḍhā yajñarūpā aṣṭādaśoktam avaraṃ yeṣu karma |\nEtac chreyo ye’bhinandanti mūḍhā jarāmṛtyuṃ te punar evāpi yanti || 1.2.7 ||',
    translation:
      'Frail indeed are these rafts of sacrifice, in which the eighteenfold inferior ritual is prescribed. Those deluded ones who hail this as the highest good repeatedly undergo old age and death.',
    translationHi:
      'अठारह अंगों (सोलह ऋत्विज तथा यजमान-पत्नी) से सम्पन्न ये अवर सकाम यज्ञरूप नौकाएँ अत्यन्त अस्थिर (अदृढ़) हैं। जो अज्ञानी इन्हें ही परम कल्याण मानकर अभिनन्दन करते हैं, वे बारम्बार बुढ़ापे और मृत्यु के चक्र में पड़ते हैं।',
  },
  {
    id: 'mundaka-1-2-8',
    verseNumber: 'मन्त्र १.२.८',
    section: 'प्रथम मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 2',
    sanskritDevanagari:
      'अविद्यायामन्तरे वर्तमानाः स्वयं धीराः पण्डितं मन्यमानाः ।\nजङ्घन्यमानाः परियन्ति मूढा अन्धेनैव नीयमाना यथान्धाः ॥ १.२.८ ॥',
    sanskritTransliteration:
      'Avidyāyām antare vartamānāḥ svayaṃ dhīrāḥ paṇḍitaṃ manyamānāḥ |\nJaṅghanyamānāḥ pariyanti mūḍhā andhenaiva nīyamānā yathāndhāḥ || 1.2.8 ||',
    translation:
      'Dwelling in the midst of ignorance, yet imagining themselves wise and learned, these fools wander about afflicted and stumbling—like the blind led by the blind.',
    translationHi:
      'अविद्या के गहन अन्धकार में रहते हुए भी स्वयं को बुद्धिमान और पण्डित मानने वाले वे मूढ़जन बार-बार दुःखों की चोट खाते हुए वैसे ही भटकते रहते हैं, जैसे किसी अन्धे के सहारे चलने वाले अन्य अन्धे भटकते हैं।',
  },
  {
    id: 'mundaka-1-2-9',
    verseNumber: 'मन्त्र १.२.९',
    section: 'प्रथम मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 2',
    sanskritDevanagari:
      'अविद्यायां बहुधा वर्तमाना वयं कृतार्था इत्यभिमन्यन्ति बालाः ।\nयत् कर्मिणो न प्रवेदयन्ति रागात्तेनातुराः क्षीणलोकाश्च्यवन्ते ॥ १.२.९ ॥',
    sanskritTransliteration:
      'Avidyāyāṃ bahudhā vartamānā vayaṃ kṛtārthā ity abhimanyanti bālāḥ |\nYat karmiṇo na pravedayanti rāgāt tenāturāḥ kṣīṇalokāś cyavante || 1.2.9 ||',
    translation:
      'Engrossed in ignorance in manifold ways, the immature boast, "We have achieved our goal." Because ritualists fail to perceive truth due to attachment, they fall down afflicted when their earned worlds are exhausted.',
    translationHi:
      'अविद्या में अनेक प्रकार से फँसे हुए अविवेकी जन अभिमान करते हैं कि "हम कृतार्थ हो गए।" चूँकि सकाम कर्मी राग (आसक्ति) के कारण परम सत्य को नहीं जान पाते, इसलिए पुण्यलोक क्षीण होने पर वे दुःखी होकर स्वर्ग से पुनः नीचे गिर पड़ते हैं।',
  },
  {
    id: 'mundaka-1-2-10',
    verseNumber: 'मन्त्र १.२.१०',
    section: 'प्रथम मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 2',
    sanskritDevanagari:
      'इष्टापूर्तं मन्यमाना वरिष्ठं नान्यच्छ्रेयो वेदयन्ते प्रमूढाः ।\nनाकस्य पृष्ठे ते सुकृतेऽनुभूत्वेमं लोकं हीनतरं वा विशन्ति ॥ १.२.१० ॥',
    sanskritTransliteration:
      'Iṣṭāpūrtaṃ manyamānā variṣṭhaṃ nānyac chreyo vedayante pramūḍhāḥ |\nNākasya pṛṣṭhe te sukṛte’nubhūtvemaṃ lokaṃ hīnataraṃ vā viśanti || 1.2.10 ||',
    translation:
      'Deeming sacrifices and charitable works to be supreme, the deeply deluded know no higher good. Having enjoyed their merits on the summit of heaven, they return to this world or an even lower one.',
    translationHi:
      'यज्ञ (इष्ट) और वापी-कूप-दान आदि लोकहितकारी कर्मों (पूर्त) को ही सर्वश्रेष्ठ मानकर वे अत्यन्त मूढ़जन उनसे श्रेष्ठ आत्मज्ञान को नहीं जानते। स्वर्ग के उच्च शिखर पर अपने पुण्यों का भोग करके वे पुनः इस मनुष्य लोक में अथवा इससे भी हीन योनियों में प्रवेश करते हैं।',
  },
  {
    id: 'mundaka-1-2-11',
    verseNumber: 'मन्त्र १.२.११',
    section: 'प्रथम मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 2',
    sanskritDevanagari:
      'तपःश्रद्धे ये ह्युपवसन्त्यरण्ये शान्ता विद्वांसो भैक्ष्यचर्यां चरन्तः ।\nसूर्यद्वारेण ते विरजाः प्रयान्ति यत्रामृतः स पुरुषो ह्यव्ययात्मा ॥ १.२.११ ॥',
    sanskritTransliteration:
      'Tapaḥśraddhe ye hy upavasanty araṇye śāntā vidvāṃso bhaikṣyacaryāṃ carantaḥ |\nSūryadvāreṇa te virajāḥ prayānti yatrāmṛtaḥ sa puruṣo hy avyayātmā || 1.2.11 ||',
    translation:
      'But those tranquil and wise ascetics who dwell in the forest practicing austerity and faith, living on alms, depart free from stain through the gateway of the sun to where abides that immortal, imperishable Puruṣa.',
    translationHi:
      'परन्तु जो शान्तचित्त, ज्ञानी और भिक्षावृत्ति से जीवन निर्वाह करने वाले साधक वन में तप और श्रद्धा की उपासना करते हैं, वे निष्पाप (विरज) होकर सूर्यद्वार (उत्तरायण मार्ग) से उस लोक को जाते हैं जहाँ वह अमृत और अविनाशी पुरुष (हिरण्यगर्भ/ब्रह्म) विराजमान है।',
  },
  {
    id: 'mundaka-1-2-12',
    verseNumber: 'मन्त्र १.२.१२',
    section: 'प्रथम मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 2',
    sanskritDevanagari:
      'परीक्ष्य लोकान् कर्मचितान् ब्राह्मणो निर्वेदमायान्नास्त्यकृतः कृतेन ।\nतद्विज्ञानार्थं स गुरुमेवाभिगच्छेत् समित्पाणिः श्रोत्रियं ब्रह्मनिष्ठम् ॥ १.२.१२ ॥',
    sanskritTransliteration:
      'Parīkṣya lokān karmacitān brāhmaṇo nirvedam āyān nāsty akṛtaḥ kṛtena |\nTadvijñānārthaṃ sa gurum evābhigacchet samitpāṇiḥ śrotriyaṃ brahmaniṣṭham || 1.2.12 ||',
    translation:
      'Having examined the worlds won by action, let a seeker attain dispassion: the Uncreated (eternal Brahman) cannot be attained by created action. To know That, let him approach with fuel in hand a Guru who is well-versed in the scriptures and established in Brahman.',
    translationHi:
      'सकाम कर्मों से संचित होने वाले समस्त लोकों की अनित्यता की भलीभाँति परीक्षा करके विवेकी साधक को वैराग्य (निर्वेद) धारण करना चाहिए, क्योंकि कृत (नश्वर कर्म) के द्वारा अकृत (नित्य मोक्ष/ब्रह्म) की प्राप्ति नहीं हो सकती। उस परम तत्त्व के विज्ञान के लिए उसे हाथ में समिधा लेकर वेदवेत्ता (श्रोत्रिय) और ब्रह्मनिष्ठ सद्गुरु की शरण में ही जाना चाहिए।',
  },
  {
    id: 'mundaka-1-2-13',
    verseNumber: 'मन्त्र १.२.१३',
    section: 'प्रथम मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 1 · Khaṇḍa 2',
    sanskritDevanagari:
      'तस्मै स विद्वानुपसन्नाय सम्यक् प्रशान्तचित्ताय शमान्विताय ।\nयेनाक्षरं पुरुषं वेद सत्यं प्रोवाच तां तत्त्वतो ब्रह्मविद्याम् ॥ १.२.१३ ॥',
    sanskritTransliteration:
      'Tasmai sa vidvān upasannāya samyak praśāntacittāya śamānvitāya |\nYenākṣaraṃ puruṣaṃ veda satyaṃ provāca tāṃ tattvato brahmavidyām || 1.2.13 ||',
    translation:
      'To that seeker who has properly approached him, whose mind is serene and senses subdued, the wise teacher truly imparts that knowledge of Brahman by which one knows the imperishable, true Puruṣa.',
    translationHi:
      'विधिवत् शरण में आए हुए, प्रशान्त चित्त वाले तथा शम-दम (इन्द्रिय-संयम) से युक्त उस अधिकारी शिष्य को वे ज्ञानी गुरु उस ब्रह्मविद्या का तत्त्वतः उपदेश करते हैं, जिसके द्वारा वह सत्य और अक्षर पुरुष को जान लेता है।',
  },

  // ===== द्वितीय मुण्डक : प्रथम खण्ड (२.१.१ – २.१.१०) =====
  {
    id: 'mundaka-2-1-1',
    verseNumber: 'मन्त्र २.१.१',
    section: 'द्वितीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 1',
    sanskritDevanagari:
      'तदेतत् सत्यं यथा सुदीप्तात् पावकाद्विस्फुलिङ्गाः सहस्रशः प्रभवन्ते सरूपाः ।\nतथाऽक्षराद्विविधाः सोम्य भावाः प्रजायन्ते तत्र चैवापि यन्ति ॥ २.१.१ ॥',
    sanskritTransliteration:
      'Tad etat satyaṃ yathā sudīptāt pāvakād visphuliṅgāḥ sahasraśaḥ prabhavante sarūpāḥ |\nTathā’kṣarād vividhāḥ somya bhāvāḥ prajāyante tatra caivāpi yanti || 2.1.1 ||',
    translation:
      'This is the truth: as from a blazing fire thousands of sparks of like nature fly forth, even so, O dear one, manifold beings arise from the Imperishable and return into It alone.',
    translationHi:
      'यह परम सत्य है— हे सौम्य! जिस प्रकार भलीभाँति प्रज्वलित अग्नि से उसी के समान रूप वाली हजारों चिनगारियाँ प्रकट होती हैं, उसी प्रकार उस अक्षर ब्रह्म से विविध प्रकार के प्राणी और पदार्थ उत्पन्न होते हैं तथा अन्त में उसी में विलीन हो जाते हैं।',
  },
  {
    id: 'mundaka-2-1-2',
    verseNumber: 'मन्त्र २.१.२',
    section: 'द्वितीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 1',
    sanskritDevanagari:
      'दिव्यो ह्यमूर्तः पुरुषः स बाह्याभ्यन्तरो ह्यजः ।\nअप्राणो ह्यमनाः शुभ्रो ह्यक्षरात् परतः परः ॥ २.१.२ ॥',
    sanskritTransliteration:
      'Divyo hy amūrtaḥ puruṣaḥ sa bāhyābhyantaro hy ajaḥ |\nAprāṇo hy amanāḥ śubhro hy akṣarāt parataḥ paraḥ || 2.1.2 ||',
    translation:
      'Divine and formless is that Puruṣa; He is within and without, unborn, without breath and without mind, pure, and higher than the highest Imperishable (unmanifest Māyā).',
    translationHi:
      'वह परम पुरुष दिव्य (स्वयंप्रकाश), अमूर्त (आकाररहित), बाहर और भीतर सर्वत्र व्याप्त, अजन्मा, प्राणरहित, मनरहित, परम शुद्ध (शुभ्र) तथा अव्याकृत अक्षर (प्रकृति) से भी अत्यन्त परे है।',
  },
  {
    id: 'mundaka-2-1-3',
    verseNumber: 'मन्त्र २.१.३',
    section: 'द्वितीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 1',
    sanskritDevanagari:
      'एतस्माज्जायते प्राणो मनः सर्वेन्द्रियाणि च ।\nखं वायुर्ज्योतिरापः पृथिवी विश्वस्य धारिणी ॥ २.१.३ ॥',
    sanskritTransliteration:
      'Etasmāj jāyate prāṇo manaḥ sarvendriyāṇi ca |\nKhaṃ vāyur jyotir āpaḥ pṛthivī viśvasya dhāriṇī || 2.1.3 ||',
    translation:
      'From Him are born life-breath (prāṇa), mind, and all the senses, as well as space, air, fire, water, and earth that supports the entire universe.',
    translationHi:
      'इसी परम पुरुष से प्राण, मन और समस्त इन्द्रियाँ उत्पन्न होती हैं; तथा आकाश (खम्), वायु, तेज (अग्नि), जल और समस्त विश्व को धारण करने वाली पृथ्वी भी उसी से प्रकट होती है।',
  },
  {
    id: 'mundaka-2-1-4',
    verseNumber: 'मन्त्र २.१.४',
    section: 'द्वितीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 1',
    sanskritDevanagari:
      'अग्निर्मूर्धा चक्षुषी चन्द्रसूर्यौ दिशः श्रोत्रे वाग् विवृताश्च वेदाः ।\nवायुः प्राणो हृदयं विश्वमस्य पद्भ्यां पृथिवी ह्येष सर्वभूतान्तरात्मा ॥ २.१.४ ॥',
    sanskritTransliteration:
      'Agnir mūrdhā cakṣuṣī candrasūryau diśaḥ śrotre vāg vivṛtāś ca vedāḥ |\nVāyuḥ prāṇo hṛdayaṃ viśvam asya padbhyāṃ pṛthivī hy eṣa sarvabhūtāntarātmā || 2.1.4 ||',
    translation:
      'Fire (heaven) is His head, the moon and sun His eyes, the directions His ears, the revealed Vedas His speech, the wind His breath, the universe His heart; from His feet came the earth—He indeed is the inner Self of all beings.',
    translationHi:
      'द्युलोक (अग्नि) जिसका मस्तक है, चन्द्रमा और सूर्य जिसके दोनों नेत्र हैं, दिशाएँ जिसके कान हैं, प्रकट हुए वेद जिसकी वाणी हैं, वायु जिसका प्राण है, सम्पूर्ण विश्व जिसका हृदय है और जिसके चरणों से पृथ्वी उत्पन्न हुई है— वही यह विराट् पुरुष समस्त भूतों का अन्तरात्मा है।',
  },
  {
    id: 'mundaka-2-1-5',
    verseNumber: 'मन्त्र २.१.५',
    section: 'द्वितीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 1',
    sanskritDevanagari:
      'तस्मादग्निः समिधो यस्य सूर्यः सोमात् पर्जन्य ओषधयः पृथिव्याम् ।\nपुमान् रेतः सिञ्चति योषितायां बह्वीः प्रजाः पुरुषात् संप्रसूताः ॥ २.१.५ ॥',
    sanskritTransliteration:
      'Tasmād agniḥ samidho yasya sūryaḥ somāt parjanya oṣadhayaḥ pṛthivyām |\nPumān retaḥ siñcati yoṣitāyāṃ bahvīḥ prajāḥ puruṣāt samprasūtāḥ || 2.1.5 ||',
    translation:
      'From Him comes the fire whose fuel is the sun; from the moon arises rain, and herbs upon the earth; man pours seed into woman—thus manifold creatures have come forth from the Puruṣa.',
    translationHi:
      'उसी से द्युलोक रूप अग्नि प्रकट हुआ जिसका ईंधन (समिधा) सूर्य है; सोम से वर्षा के मेघ (पर्जन्य) होते हैं और वर्षा से पृथ्वी पर औषधियाँ (अन्न) उत्पन्न होती हैं; अन्न से पुरुष स्त्री में वीर्य का सेचन करता है— इस प्रकार उसी परम पुरुष से अनन्त प्रजाएँ उत्पन्न हुई हैं।',
  },
  {
    id: 'mundaka-2-1-6',
    verseNumber: 'मन्त्र २.१.६',
    section: 'द्वितीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 1',
    sanskritDevanagari:
      'तस्मादृचः साम यजूंषि दीक्षा यज्ञाश्च सर्वे क्रतवो दक्षिणाश्च ।\nसंवत्सरश्च यजमानश्च लोकाः सोमो यत्र पवते यत्र सूर्यः ॥ २.१.६ ॥',
    sanskritTransliteration:
      'Tasmād ṛcaḥ sāma yajūṃṣi dīkṣā yajñāś ca sarve kratavo dakṣiṇāś ca |\nSaṃvatsaraś ca yajamānaś ca lokāḥ somo yatra pavate yatra sūryaḥ || 2.1.6 ||',
    translation:
      'From Him come the Ṛk, Sāman, and Yajus hymns, consecration, all sacrifices, rites, and gifts, the year, the sacrificer, and the worlds sanctified by the moon and illuminated by the sun.',
    translationHi:
      'उसी परमात्मा से ऋक्, साम और यजुः मन्त्र, दीक्षा, समस्त यज्ञ, क्रतु और दक्षिणाएँ, संवत्सर (कालचक्र), यजमान तथा वे समस्त लोक प्रकट हुए हैं जिन्हें चन्द्रमा पवित्र करता है और जहाँ सूर्य प्रकाशित होता है।',
  },
  {
    id: 'mundaka-2-1-7',
    verseNumber: 'मन्त्र २.१.७',
    section: 'द्वितीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 1',
    sanskritDevanagari:
      'तस्माच्च देवा बहुधा संप्रसूताः साध्या मनुष्याः पशवो वयांसि ।\nप्राणापानौ व्रीहियवौ तपश्च श्रद्धा सत्यं ब्रह्मचर्यं विधिश्च ॥ २.१.७ ॥',
    sanskritTransliteration:
      'Tasmāc ca devā bahudhā samprasūtāḥ sādhyā manuṣyāḥ paśavo vayāṃsi |\nPrāṇāpānau vrīhiyavau tapaś ca śraddhā satyaṃ brahmacaryaṃ vidhiś ca || 2.1.7 ||',
    translation:
      'From Him too have manifoldly come forth the gods, the Sādhyas, humans, beasts, birds, the outgoing and incoming breaths, rice and barley, austerity, faith, truth, continence, and sacred law.',
    translationHi:
      'उसी से अनेक प्रकार के देवता, साध्यगण, मनुष्य, पशु, पक्षी, प्राण और अपान वायु, धान और जौ (अन्न), तप, श्रद्धा, सत्य, ब्रह्मचर्य तथा कर्तव्य-विधि उत्पन्न हुए हैं।',
  },
  {
    id: 'mundaka-2-1-8',
    verseNumber: 'मन्त्र २.१.८',
    section: 'द्वितीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 1',
    sanskritDevanagari:
      'सप्त प्राणाः प्रभवन्ति तस्मात् सप्तार्चिषः समिधः सप्त होमाः ।\nसप्त इमे लोका येषु चरन्ति प्राणा गुहाशया निहिताः सप्त सप्त ॥ २.१.८ ॥',
    sanskritTransliteration:
      'Sapta prāṇāḥ prabhavanti tasmāt saptārciṣaḥ samidhaḥ sapta homāḥ |\nSapta ime lokā yeṣu caranti prāṇā guhāśayā nihitāḥ sapta sapta || 2.1.8 ||',
    translation:
      'From Him arise the seven sense-prāṇas, the seven flames, the seven kinds of fuel, the seven oblations, and these seven worlds in which the prāṇas move, placed seven by seven in the cave of the heart.',
    translationHi:
      'उसी से सात प्राण (शीर्ष की सात इन्द्रियाँ), सात ज्वालाएँ (उनकी दीप्तियाँ), सात समिधाएँ (उनके विषय), सात होम (उनके ज्ञान) तथा ये सात लोक (इन्द्रिय-स्थान) प्रकट होते हैं, जिनमें हृदय-गुहा में शयन करने वाले प्राण प्रत्येक प्राणी में सात-सात की संख्या में स्थित होकर विचरण करते हैं।',
  },
  {
    id: 'mundaka-2-1-9',
    verseNumber: 'मन्त्र २.१.९',
    section: 'द्वितीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 1',
    sanskritDevanagari:
      'अतः समुद्रा गिरयश्च सर्वेऽस्मात्स्यन्दन्ते सिन्धवः सर्वरूपाः ।\nअतश्च सर्वा ओषधयो रसश्च येनैष भूतैस्तिष्ठते ह्यन्तरात्मा ॥ २.१.९ ॥',
    sanskritTransliteration:
      'Ataḥ samudrā girayaś ca sarve’smāt syandante sindhavaḥ sarvarūpāḥ |\nAtaś ca sarvā oṣadhayo rasaś ca yenaiṣa bhūtais tiṣṭhate hy antarātmā || 2.1.9 ||',
    translation:
      'From Him come all oceans and mountains; from Him flow rivers of every form; from Him arise all herbs and saps, by which the inner self abides encompassed by the elements.',
    translationHi:
      'उसी परमात्मा से समस्त समुद्र और पर्वत प्रकट हुए हैं; उसी से नाना रूपों वाली नदियाँ प्रवाहित होती हैं; और उसी से समस्त औषधियाँ तथा छह रस उत्पन्न होते हैं, जिनके द्वारा यह सूक्ष्म शरीर रूप अन्तरात्मा पंचमहाभूतों से आवृत होकर स्थित रहता है।',
  },
  {
    id: 'mundaka-2-1-10',
    verseNumber: 'मन्त्र २.१.१०',
    section: 'द्वितीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 1',
    sanskritDevanagari:
      'पुरुष एवेदं विश्वं कर्म तपो ब्रह्म परामृतम् ।\nएतद्यो वेद निहितं गुहायां सोऽविद्याग्रन्थिं विकिरतीह सोम्य ॥ २.१.१० ॥',
    sanskritTransliteration:
      'Puruṣa evedaṃ viśvaṃ karma tapo brahma parāmṛtam |\nEtad yo veda nihitaṃ guhāyāṃ so’vidyāgranthiṃ vikiratīha somya || 2.1.10 ||',
    translation:
      'The Puruṣa alone is all this universe—action, austerity, and the supreme immortal Brahman. He who knows This hidden in the cave of the heart unties the knot of ignorance even here on earth, O dear one.',
    translationHi:
      'यह सम्पूर्ण विश्व, कर्म, ज्ञानमय तप और परम अमृत रूप ब्रह्म— सब कुछ केवल वह परम पुरुष ही है। हे सौम्य! जो साधक हृदय-गुहा में निहित इस परमात्मा को जान लेता है, वह इसी जीवन में अविद्या की गाँठ को छिन्न-भिन्न कर डालता है।',
  },

  // ===== द्वितीय मुण्डक : द्वितीय खण्ड (२.२.१ – २.२.११) =====
  {
    id: 'mundaka-2-2-1',
    verseNumber: 'मन्त्र २.२.१',
    section: 'द्वितीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 2',
    sanskritDevanagari:
      'आविः संनिहितं गुहाचरं नाम महत्पदमत्रैतत् समर्पितम् ।\nएजत्प्राणन्निमिषच्च यदेतज्जानथ सदसद्वरेण्यं परं विज्ञानाद्यद्वरिष्ठं प्रजानाम् ॥ २.२.१ ॥',
    sanskritTransliteration:
      'Āviḥ sannihitaṃ guhācaraṃ nāma mahat padam atraitat samarpitam |\nEjat prāṇan nimiṣac ca yad etaj jānatha sadasad vareṇyaṃ paraṃ vijñānād yad variṣṭhaṃ prajānām || 2.2.1 ||',
    translation:
      'Manifest, near at hand, and moving in the cave of the heart is the great Abode; in It is fixed all that moves, breathes, and winks. Know That as both being and non-being, the supreme object of adoration, beyond human understanding, the highest of all creatures.',
    translationHi:
      'स्वयंप्रकाश (आविः), अत्यन्त समीप स्थित तथा हृदय-गुहा में विचरण करने वाला वह महान पद है, जिसमें यह समस्त चेष्टा करता हुआ, प्राण धारण करता हुआ और पलक झपकाता हुआ जगत् समर्पित है। तुम उसी को स्थूल-सूक्ष्म (सदसत्) रूप, सर्वश्रेष्ठ वरणीय तथा प्राणियों की बुद्धि से परे परम तत्त्व के रूप में जानो।',
  },
  {
    id: 'mundaka-2-2-2',
    verseNumber: 'मन्त्र २.२.२',
    section: 'द्वितीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 2',
    sanskritDevanagari:
      'यदर्चिमद्यदणुभ्योऽणु च यस्मिँल्लोका निहिता लोकिनश्च ।\nतदेतदक्षरं ब्रह्म स प्राणस्तदु वाङ्मनः तदेतत्सत्यं तदमृतं तद्वेद्धव्यं सोम्य विद्धि ॥ २.२.२ ॥',
    sanskritTransliteration:
      'Yad arcimad yad aṇubhyo’ṇu ca yasmiṃl lokā nihitā lokinaś ca |\nTad etad akṣaraṃ brahma sa prāṇas tad u vāṅ manaḥ tad etat satyaṃ tad amṛtaṃ tad veddhavyaṃ somya viddhi || 2.2.2 ||',
    translation:
      'That which is luminous, subtler than the subtle, in which all the worlds and their inhabitants are established—that is this Imperishable Brahman; It is life-breath, It is speech and mind; It is the Real, It is the Immortal; It is the mark to be pierced—penetrate It, O dear one!',
    translationHi:
      'जो ज्योतिर्मय है, जो अणुओं से भी अत्यन्त सूक्ष्म है और जिसमें समस्त लोक तथा लोकवासी प्रतिष्ठित हैं— वही यह अक्षर ब्रह्म है। वही प्राण है, वही वाणी और मन है, वही परम सत्य और अमृत है। हे सौम्य! वही वेधने योग्य परम लक्ष्य है; तुम उसी का वेधन (साक्षात्कार) करो।',
  },
  {
    id: 'mundaka-2-2-3',
    verseNumber: 'मन्त्र २.२.३',
    section: 'द्वितीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 2',
    sanskritDevanagari:
      'धनुर्गृहीत्वौपनिषदं महास्त्रं शरं ह्युपासानिशितं सन्धयीत ।\nआयम्य तद्भावगतेन चेतसा लक्ष्यं तदेवाक्षरं सोम्य विद्धि ॥ २.२.३ ॥',
    sanskritTransliteration:
      'Dhanur gṛhītvaupaniṣadaṃ mahāstraṃ śaraṃ hy upāsāniśitaṃ sandhayīta |\nĀyamya tadbhāvagatena cetasā lakṣyaṃ tad evākṣaraṃ somya viddhi || 2.2.3 ||',
    translation:
      'Taking as a bow the great weapon of the Upaniṣad, fix upon it the arrow sharpened by constant meditation. Drawing it back with a mind absorbed in Its being, pierce that very Imperishable as the target, O dear one.',
    translationHi:
      'उपनिषद् में प्रसिद्ध महान अस्त्र रूप धनुष को ग्रहण करके उस पर उपासना (निरन्तर ध्यान) से तीक्ष्ण किए हुए बाण को चढ़ाना चाहिए। फिर तद्भाव में तल्लीन चित्त से प्रत्यंचा को खींचकर, हे सौम्य! उसी अक्षर ब्रह्म रूप लक्ष्य का वेधन करो।',
  },
  {
    id: 'mundaka-2-2-4',
    verseNumber: 'मन्त्र २.२.४',
    section: 'द्वितीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 2',
    sanskritDevanagari:
      'प्रणवो धनुः शरो ह्यात्मा ब्रह्म तल्लक्ष्यमुच्यते ।\nअप्रमत्तेन वेद्धव्यं शरवत् तन्मयो भवेत् ॥ २.२.४ ॥',
    sanskritTransliteration:
      'Praṇavo dhanuḥ śaro hy ātmā brahma tal lakṣyam ucyate |\nApramattena veddhavyaṃ śaravat tanmayo bhavet || 2.2.4 ||',
    translation:
      'The syllable Om (Praṇava) is the bow, the individual self is the arrow, and Brahman is declared to be the target. It is to be pierced by one who is undistracted; like the arrow, one should become one with the target.',
    translationHi:
      'प्रणव (ॐकार) धनुष है, जीवात्मा बाण है और परब्रह्म उसका लक्ष्य कहा जाता है। प्रमादरहित (अत्यन्त सावधान) होकर उस लक्ष्य को वेधना चाहिए, जिससे साधक बाण की भाँति लक्ष्य में तन्मय (ब्रह्ममय) हो जाए।',
  },
  {
    id: 'mundaka-2-2-5',
    verseNumber: 'मन्त्र २.२.५',
    section: 'द्वितीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 2',
    sanskritDevanagari:
      'यस्मिन् द्यौः पृथिवी चान्तरिक्षमोतं मनः सह प्राणैश्च सर्वैः ।\nतमेवैकं जानथ आत्मानमन्या वाचो विमुञ्चथामृतस्यैष सेतुः ॥ २.२.५ ॥',
    sanskritTransliteration:
      'Yasmin dyauḥ pṛthivī cāntarikṣam otaṃ manaḥ saha prāṇaiś ca sarvaiḥ |\nTam evaikaṃ jānatha ātmānam anyā vāco vimuñcathāmṛtasyaiṣa setuḥ || 2.2.5 ||',
    translation:
      'In whom heaven, earth, and the mid-space are woven, along with the mind and all the life-breaths—know Him alone as the one Self. Give up all other vain talk; this is the bridge to immortality.',
    translationHi:
      'जिसमें द्युलोक, पृथिवीलोक और अन्तरिक्ष तथा समस्त प्राणों सहित मन ओतप्रोत है, उसी एकमात्र आत्मा को जानो। अन्य समस्त व्यर्थ की बातों को त्याग दो, क्योंकि यही अमृतत्व (मोक्ष) तक पहुँचाने वाला सेतु है।',
  },
  {
    id: 'mundaka-2-2-6',
    verseNumber: 'मन्त्र २.२.६',
    section: 'द्वितीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 2',
    sanskritDevanagari:
      'अरा इव रथनाभौ संहता यत्र नाड्यः स एषोऽन्तश्चरते बहुधा जायमानः ।\nओमित्येवं ध्यायथ आत्मानं स्वस्ति वः पाराय तमसः परस्तात् ॥ २.२.६ ॥',
    sanskritTransliteration:
      'Arā iva rathanābhau saṃhatā yatra nāḍyaḥ sa eṣo’ntaś carate bahudhā jāyamānaḥ |\nOm ity evaṃ dhyāyatha ātmānaṃ svasti vaḥ pārāya tamasaḥ parastāt || 2.2.6 ||',
    translation:
      'Where the subtle channels meet like spokes in the hub of a chariot-wheel, He moves within, manifesting in manifold ways. Meditate upon the Self as "Om." May it be well with you as you cross beyond darkness to the farther shore.',
    translationHi:
      'जिस हृदय में रथ के पहिए की नाभि में अरों (तीलियों) के समान समस्त नाड़ियाँ एक साथ जुड़ी हुई हैं, वही यह आत्मा भीतर अनेक रूपों में भासित होता हुआ विचरण करता है। तुम "ॐ" इस प्रकार आत्मा का ध्यान करो। अविद्या के अन्धकार से परे पार जाने के लिए तुम्हारा कल्याण हो।',
  },
  {
    id: 'mundaka-2-2-7',
    verseNumber: 'मन्त्र २.२.७',
    section: 'द्वितीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 2',
    sanskritDevanagari:
      'यः सर्वज्ञः सर्वविद् यस्यैष महिमा भुवि ।\nदिव्ये ब्रह्मपुरे ह्येष व्योम्न्यात्मा प्रतिष्ठितः ॥\nमनोमयः प्राणशरीरनेता प्रतिष्ठितोऽन्ने हृदयं सन्निधाय ।\nतद् विज्ञानेन परिपश्यन्ति धीरा आनन्दरूपममृतं यद् विभाति ॥ २.२.७ ॥',
    sanskritTransliteration:
      'Yaḥ sarvajñaḥ sarvavid yasyaiṣa mahimā bhuvi |\nDivye brahmapure hy eṣa vyomny ātmā pratiṣṭhitaḥ ||\nManomayaḥ prāṇaśarīranetā pratiṣṭhito’nne hṛdayaṃ sannidhāya |\nTad vijñānena paripaśyanti dhīrā ānandarūpam amṛtaṃ yad vibhāti || 2.2.7 ||',
    translation:
      'He who is omniscient and all-knowing, whose glory is manifest on earth—this Self is established in the luminous space of the divine city of Brahman (the heart). Consisting of mind, guiding the life-breath and body, seated in the physical frame with the heart as its dwelling—by supreme knowledge the wise behold everywhere that immortal, blissful Reality that shines forth.',
    translationHi:
      'जो सर्वज्ञ और सर्ववित् हैं तथा जिनकी यह महिमा पृथिवी पर व्याप्त है, वे आत्मा दिव्य ब्रह्मपुर (हृदय) के आकाश में प्रतिष्ठित हैं। वे मनोमय, प्राण और शरीर के संचालक होकर अन्नमय शरीर में हृदय का आश्रय लेकर स्थित हैं। विवेकी धीर पुरुष विशेष ज्ञान द्वारा चारों ओर उसी आनन्दस्वरूप और अमृत तत्त्व का दर्शन करते हैं जो स्वयं प्रकाशित हो रहा है।',
  },
  {
    id: 'mundaka-2-2-8',
    verseNumber: 'मन्त्र २.२.८',
    section: 'द्वितीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 2',
    sanskritDevanagari:
      'भिद्यते हृदयग्रन्थिश्छिद्यन्ते सर्वसंशयाः ।\nक्षीयन्ते चास्य कर्माणि तस्मिन् दृष्टे परावरे ॥ २.२.८ ॥',
    sanskritTransliteration:
      'Bhidyate hṛdayagranthiś chidyante sarvasaṃśayāḥ |\nKṣīyante cāsya karmāṇi tasmin dṛṣṭe parāvare || 2.2.8 ||',
    translation:
      'The knot of the heart is pierced, all doubts are cut asunder, and all one’s karmas are exhausted when That which is both the higher and the lower is beheld.',
    translationHi:
      'उस कार्य-कारण स्वरूप (परावर) परमात्मा का साक्षात्कार हो जाने पर साधक के हृदय की अविद्या-ग्रन्थि (गाँठ) टूट जाती है, समस्त संशय कट जाते हैं और उसके सभी संचित कर्म क्षीण हो जाते हैं।',
  },
  {
    id: 'mundaka-2-2-9',
    verseNumber: 'मन्त्र २.२.९',
    section: 'द्वितीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 2',
    sanskritDevanagari:
      'हिरण्मये परे कोशे विरजं ब्रह्म निष्कलम् ।\nतच्छुभ्रं ज्योतिषां ज्योतिस्तद् यदात्मविदो विदुः ॥ २.२.९ ॥',
    sanskritTransliteration:
      'Hiraṇmaye pare kośe virajaṃ brahma niṣkalam |\nTac chubhraṃ jyotiṣāṃ jyotis tad yad ātmavido viduḥ || 2.2.9 ||',
    translation:
      'In the highest golden sheath dwells the stainless, partless Brahman. Pure is It, the Light of all lights—That which the knowers of the Self realize.',
    translationHi:
      'सर्वोत्कृष्ट ज्योतिर्मय (हिरण्मय) कोश (हृदयाकाश) में अविद्या के मल से रहित (विरज) तथा कलाओं से रहित (निष्कल) ब्रह्म विराजमान है। वही परम शुद्ध और समस्त ज्योतियों की भी ज्योति है, जिसे आत्मज्ञानी पुरुष जानते हैं।',
  },
  {
    id: 'mundaka-2-2-10',
    verseNumber: 'मन्त्र २.२.१०',
    section: 'द्वितीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 2',
    sanskritDevanagari:
      'न तत्र सूर्यो भाति न चन्द्रतारकं नेमा विद्युतो भान्ति कुतोऽयमग्निः ।\nतमेव भान्तमनुभाति सर्वं तस्य भासा सर्वमिदं विभाति ॥ २.२.१० ॥',
    sanskritTransliteration:
      'Na tatra sūryo bhāti na candratārakaṃ nemā vidyuto bhānti kuto’yam agniḥ |\nTam eva bhāntam anubhāti sarvaṃ tasya bhāsā sarvam idaṃ vibhāti || 2.2.10 ||',
    translation:
      'There the sun does not shine, nor the moon and stars, nor do these flashes of lightning shine—how much less this fire! Everything shines only after That shining One; by Its light alone all this is illumined.',
    translationHi:
      'वहाँ न सूर्य प्रकाशित होता है, न चन्द्रमा और तारे चमकते हैं, न ये बिजलियाँ ही चमकती हैं— फिर इस साधारण अग्नि की तो बात ही क्या! उस स्वयंप्रकाश परमात्मा के प्रकाशित होने से ही सब कुछ प्रकाशित होता है; उसी के प्रकाश से यह सम्पूर्ण जगत् भासित हो रहा है।',
  },
  {
    id: 'mundaka-2-2-11',
    verseNumber: 'मन्त्र २.२.११',
    section: 'द्वितीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 2 · Khaṇḍa 2',
    sanskritDevanagari:
      'ब्रह्मैवेदममृतं पुरस्ताद् ब्रह्म पश्चाद् ब्रह्म दक्षिणतश्चोत्तरेण ।\nअधश्चोर्ध्वं च प्रसृतं ब्रह्मैवेदं विश्वमिदं वरिष्ठम् ॥ २.२.११ ॥',
    sanskritTransliteration:
      'Brahmaivedam amṛtaṃ purastād brahma paścād brahma dakṣiṇataś cottareṇa |\nAdhaś cordhvaṃ ca prasṛtaṃ brahmaivedaṃ viśvam idaṃ variṣṭham || 2.2.11 ||',
    translation:
      'This immortal Brahman indeed is in front, Brahman is behind, Brahman is to the right and to the left. It spreads forth below and above; Brahman alone is all this supreme universe.',
    translationHi:
      'यह अमृतस्वरूप ब्रह्म ही आगे है, ब्रह्म ही पीछे है, ब्रह्म ही दाहिनी (दक्षिण) और बाईं (उत्तर) ओर है। नीचे और ऊपर सब ओर वही फैला हुआ है; वास्तव में यह समस्त श्रेष्ठ विश्व ब्रह्म ही है।',
  },

  // ===== तृतीय मुण्डक : प्रथम खण्ड (३.१.१ – ३.१.१०) =====
  {
    id: 'mundaka-3-1-1',
    verseNumber: 'मन्त्र ३.१.१',
    section: 'तृतीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 1',
    sanskritDevanagari:
      'द्वा सुपर्णा सयुजा सखाया समानं वृक्षं परिषस्वजाते ।\nतयोरन्यः पिप्पलं स्वाद्वत्त्यनश्नन्नन्यो अभिचाकशीति ॥ ३.१.१ ॥',
    sanskritTransliteration:
      'Dvā suparṇā sayujā sakhāyā samānaṃ vṛkṣaṃ pariṣasvajāte |\nTayor anyaḥ pippalaṃ svādv atty anaśnann anyo abhicākaśīti || 3.1.1 ||',
    translation:
      'Two birds of beautiful plumage, inseparable companions, cling to the same tree. One of them eats the sweet fruit of the fig tree, while the other looks on without eating.',
    translationHi:
      'सदा साथ रहने वाले और परस्पर सखा रूप दो सुन्दर पंखों वाले पक्षी (जीवात्मा और परमात्मा) एक ही वृक्ष (शरीर) पर आश्रय लिए रहते हैं। उनमें से एक (जीवात्मा) स्वादिष्ट कर्मफलों का भोग करता है और दूसरा (परमात्मा) बिना भोगे ही साक्षी भाव से केवल देखता रहता है।',
  },
  {
    id: 'mundaka-3-1-2',
    verseNumber: 'मन्त्र ३.१.२',
    section: 'तृतीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 1',
    sanskritDevanagari:
      'समाने वृक्षे पुरुषो निमग्नोऽनीशया शोचति मुह्यमानः ।\nजुष्टं यदा पश्यत्यन्यमीशमस्य महिमानमिति वीतशोकः ॥ ३.१.२ ॥',
    sanskritTransliteration:
      'Samāne vṛkṣe puruṣo nimagno’nīśayā śocati muhyamānaḥ |\nJuṣṭaṃ yadā paśyaty anyam īśam asya mahimānam iti vītaśokaḥ || 3.1.2 ||',
    translation:
      'Immersed on the same tree, the embodied soul grieves, deluded by helplessness. When it beholds the other—the worshipped Lord—and His glory, it becomes free from all sorrow.',
    translationHi:
      'उसी शरीर-वृक्ष पर आसक्ति में डूबा हुआ जीवात्मा अपनी दीनता (अनीशता) के कारण मोहित होकर शोक करता रहता है। परन्तु जब वह योगीजनों द्वारा सेवित उस अन्य (अद्वैत) ईश्वर और उसकी महिमा का साक्षात्कार करता है, तब वह समस्त शोक से मुक्त हो जाता है।',
  },
  {
    id: 'mundaka-3-1-3',
    verseNumber: 'मन्त्र ३.१.३',
    section: 'तृतीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 1',
    sanskritDevanagari:
      'यदा पश्यः पश्यते रुक्मवर्णं कर्तारमीशं पुरुषं ब्रह्मयोनिम् ।\nतदा विद्वान् पुण्यपापे विधूय निरञ्जनः परमं साम्यमुपैति ॥ ३.१.३ ॥',
    sanskritTransliteration:
      'Yadā paśyaḥ paśyate rukmavarṇaṃ kartāram īśaṃ puruṣaṃ brahmayonim |\nTadā vidvān puṇyapāpe vidhūya nirañjanaḥ paramaṃ sāmyam upaiti || 3.1.3 ||',
    translation:
      'When the seer beholds the golden-hued Creator, the Lord, the Puruṣa, the source of Brahmā, then that wise one, shaking off both merit and demerit, becomes stainless and attains supreme unity.',
    translationHi:
      'जब साधक (द्रष्टा) सुवर्ण के समान ज्योतिर्मय, विश्व के कर्ता, ईश्वर, परम पुरुष और हिरण्यगर्भ के भी कारण परब्रह्म का दर्शन करता है, तब वह ज्ञानी पुण्य और पाप दोनों को झाड़कर निष्कलंक (निरञ्जन) हो जाता है और परम समत्व (ब्रह्मैक्य) को प्राप्त होता है।',
  },
  {
    id: 'mundaka-3-1-4',
    verseNumber: 'मन्त्र ३.१.४',
    section: 'तृतीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 1',
    sanskritDevanagari:
      'प्राणो ह्येष यः सर्वभूतैर्विभाति विजानन् विद्वान् भवते नातिवादी ।\nआत्मक्रीड आत्मरतिः क्रियावानेष ब्रह्मविदां वरिष्ठः ॥ ३.१.४ ॥',
    sanskritTransliteration:
      'Prāṇo hy eṣa yaḥ sarvabhūtair vibhāti vijānan vidvān bhavate nātivādī |\nĀtmakrīḍa ātmaratiḥ kriyāvān eṣa brahmavidāṃ variṣṭhaḥ || 3.1.4 ||',
    translation:
      'He indeed is the Life-Breath who shines forth in all beings. Knowing Him, the wise one ceases to speak excessively; sporting in the Self, delighting in the Self, and steadfast in spiritual action, he is the foremost among the knowers of Brahman.',
    translationHi:
      'ये परमात्मा ही प्राणरूप हैं जो समस्त प्राणियों के रूप में प्रकाशित हो रहे हैं। इन्हें जानकर ज्ञानी पुरुष व्यर्थ का अतिवादी (वाचाल) नहीं रहता। वह आत्मा में ही क्रीड़ा करने वाला, आत्मा में ही रमण करने वाला और ज्ञान-निष्ठ कर्मशील होकर ब्रह्मवेत्ताओं में सर्वश्रेष्ठ होता है।',
  },
  {
    id: 'mundaka-3-1-5',
    verseNumber: 'मन्त्र ३.१.५',
    section: 'तृतीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 1',
    sanskritDevanagari:
      'सत्येन लभ्यस्तपसा ह्येष आत्मा सम्यग्ज्ञानेन ब्रह्मचर्येण नित्यम् ।\nअन्तःशरीरे ज्योतिर्मयो हि शुभ्रो यं पश्यन्ति यतयः क्षीणदोषाः ॥ ३.१.५ ॥',
    sanskritTransliteration:
      'Satyena labhyas tapasā hy eṣa ātmā samyagjñānena brahmacaryeṇa nityam |\nAntaḥśarīre jyotirmayo hi śubhro yaṃ paśyanti yatayaḥ kṣīṇadoṣāḥ || 3.1.5 ||',
    translation:
      'This Self is ever attainable through truth, austerity, right knowledge, and continence. Luminous and pure within the body, Him the self-controlled ascetics whose impurities have vanished behold.',
    translationHi:
      'यह आत्मा निरन्तर सत्य, तप, सम्यक् ज्ञान और ब्रह्मचर्य के पालन से ही प्राप्त करने योग्य है। शरीर के भीतर स्थित इस ज्योतिर्मय और परम शुद्ध आत्मा का दर्शन वे ही यति (साधक) करते हैं जिनके राग-द्वेषादि दोष क्षीण हो गए हैं।',
  },
  {
    id: 'mundaka-3-1-6',
    verseNumber: 'मन्त्र ३.१.६',
    section: 'तृतीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 1',
    sanskritDevanagari:
      'सत्यमेव जयते नानृतं सत्येन पन्था विततो देवयानः ।\nयेनाऽऽक्रमन्त्यृषयो ह्याप्तकामा यत्र तत् सत्यस्य परमं निधानम् ॥ ३.१.६ ॥',
    sanskritTransliteration:
      'Satyam eva jayate nānṛtaṃ satyena panthā vitato devayānaḥ |\nYenā’’kramanty ṛṣayo hy āptakāmā yatra tat satyasya paramaṃ nidhānam || 3.1.6 ||',
    translation:
      'Truth alone triumphs, not falsehood. By truth is laid out the divine path (Devayāna), along which the desireless seers ascend to where dwells that supreme treasure of Truth.',
    translationHi:
      'सत्य की ही विजय होती है, असत्य की नहीं। सत्य के द्वारा ही देवयान मार्ग विस्तृत होता है, जिस पर चलकर पूर्णकाम (इच्छा-रहित) ऋषिगण वहाँ पहुँचते हैं जहाँ उस परम सत्य का सर्वोच्च निधान (आश्रय) स्थित है।',
  },
  {
    id: 'mundaka-3-1-7',
    verseNumber: 'मन्त्र ३.१.७',
    section: 'तृतीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 1',
    sanskritDevanagari:
      'बृहच्च तद् दिव्यमचिन्त्यरूपं सूक्ष्माच्च तत् सूक्ष्मतरं विभाति ।\nदूरात् सुदूरे तदिहान्तिके च पश्यत्स्विहैव निहितं गुहायाम् ॥ ३.१.७ ॥',
    sanskritTransliteration:
      'Bṛhac ca tad divyam acintyarūpaṃ sūkṣmāc ca tat sūkṣmataraṃ vibhāti |\nDūrāt sudūre tad ihāntike ca paśyatsv ihaiva nihitaṃ guhāyām || 3.1.7 ||',
    translation:
      'Vast is That, divine and of inconceivable form; It shines forth subtler than the subtle. Farther than the far, yet near at hand here—for those who truly see, It rests right here within the cave of the heart.',
    translationHi:
      'वह परम तत्त्व महान, दिव्य और अचिन्त्य रूप वाला है तथा सूक्ष्म से भी अत्यन्त सूक्ष्म होकर प्रकाशित होता है। अज्ञानियों के लिए वह दूर से भी अत्यन्त दूर है और ज्ञानियों के लिए यहीं अत्यन्त समीप है— देखने की दृष्टि रखने वालों के हृदय-गुहा में वह यहीं निहित है।',
  },
  {
    id: 'mundaka-3-1-8',
    verseNumber: 'मन्त्र ३.१.८',
    section: 'तृतीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 1',
    sanskritDevanagari:
      'न चक्षुषा गृह्यते नापि वाचा नान्यैर्देवैस्तपसा कर्मणा वा ।\nज्ञानप्रसादेन विशुद्धसत्त्वस्ततस्तु तं पश्यते निष्कलं ध्यायमानः ॥ ३.१.८ ॥',
    sanskritTransliteration:
      'Na cakṣuṣā gṛhyate nāpi vācā nānyair devais tapasā karmaṇā vā |\nJñānaprasādena viśuddhasattvas tatas tu taṃ paśyate niṣkalaṃ dhyāyamānaḥ || 3.1.8 ||',
    translation:
      'It is not grasped by the eye, nor by speech, nor by the other senses, nor by austerity or ritual action. When one’s mind is purified through the serenity of knowledge, then indeed, meditating, one beholds that Partless One.',
    translationHi:
      'वह परमात्मा न नेत्रों से ग्रहण किया जाता है, न वाणी से, न अन्य इन्द्रियों से, और न ही केवल तप या कर्म से प्राप्त होता है। ज्ञान की निर्मलता (प्रसाद) से जिसका अन्तःकरण विशुद्ध हो गया है, वह ध्यान करता हुआ उस निष्कल (अखण्ड) परब्रह्म का साक्षात्कार करता है।',
  },
  {
    id: 'mundaka-3-1-9',
    verseNumber: 'मन्त्र ३.१.९',
    section: 'तृतीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 1',
    sanskritDevanagari:
      'एषोऽणुरात्मा चेतसा वेदितव्यो यस्मिन् प्राणः पञ्चधा संविवेश ।\nप्राणैश्चित्तं सर्वमोतं प्रजानां यस्मिन् विशुद्धे विभवत्येष आत्मा ॥ ३.१.९ ॥',
    sanskritTransliteration:
      'Eṣo’ṇur ātmā cetasā veditavyo yasmin prāṇaḥ pañcadhā saṃviveśa |\nPrāṇaiś cittaṃ sarvam otaṃ prajānāṃ yasmin viśuddhe vibhavaty eṣa ātmā || 3.1.9 ||',
    translation:
      'This subtle Self is to be known by the purified mind in that body where the life-breath has entered fivefold. The entire consciousness of creatures is interwoven with the senses; when that mind is purified, this Self shines forth.',
    translationHi:
      'जिस शरीर में प्राण पाँच प्रकार (प्राण, अपान, समान, उदान, व्यान) से प्रविष्ट है, उसमें यह सूक्ष्म आत्मा शुद्ध चित्त के द्वारा जानने योग्य है। प्राणियों का सम्पूर्ण चित्त प्राणों (इन्द्रियों) से ओतप्रोत है; जब वह चित्त विशुद्ध हो जाता है, तब यह आत्मा स्वयं प्रकट हो जाता है।',
  },
  {
    id: 'mundaka-3-1-10',
    verseNumber: 'मन्त्र ३.१.१०',
    section: 'तृतीय मुण्डक · प्रथम खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 1',
    sanskritDevanagari:
      'यं यं लोकं मनसा संविभाति विशुद्धसत्त्वः कामयते यांश्च कामान् ।\nतं तं लोकं जयते तांश्च कामांस्तस्मादात्मज्ञं ह्यर्चयेत् भूतिकामः ॥ ३.१.१० ॥',
    sanskritTransliteration:
      'Yaṃ yaṃ lokaṃ manasā saṃvibhāti viśuddhasattvaḥ kāmayate yāṃś ca kāmān |\nTaṃ taṃ lokaṃ jayate tāṃś ca kāmāṃs tasmād ātmajñaṃ hy arcayet bhūtikāmaḥ || 3.1.10 ||',
    translation:
      'Whatever world the one of purified being conceives in his mind, and whatever desires he cherishes, those very worlds and desires he wins. Therefore let one who desires prosperity revere the knower of the Self.',
    translationHi:
      'विशुद्ध अन्तःकरण वाला आत्मज्ञानी पुरुष अपने मन से जिस-जिस लोक का संकल्प करता है और जिन-जिन भोगों की कामना करता है, उन-उन लोकों और कामनाओं को वह प्राप्त कर लेता है। इसलिए ऐश्वर्य (कल्याण) की इच्छा रखने वाले व्यक्ति को आत्मज्ञानी की अर्चना (सेवा-पूजा) करनी चाहिए।',
  },

  // ===== तृतीय मुण्डक : द्वितीय खण्ड (३.२.१ – ३.२.११) =====
  {
    id: 'mundaka-3-2-1',
    verseNumber: 'मन्त्र ३.२.१',
    section: 'तृतीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 2',
    sanskritDevanagari:
      'स वेदैतत् परमं ब्रह्म धाम यत्र विश्वं निहितं भाति शुभ्रम् ।\nउपासते पुरुषं ये ह्यकामास्ते शुक्रमेतदतिवर्तन्ति धीराः ॥ ३.२.१ ॥',
    sanskritTransliteration:
      'Sa vedaitat paramaṃ brahma dhāma yatra viśvaṃ nihitaṃ bhāti śubhram |\nUpāsate puruṣaṃ ye hy akāmās te śukram etad ativartanti dhīrāḥ || 3.2.1 ||',
    translation:
      'He knows that supreme abode of Brahman wherein the universe rests and shines in purity. Those wise ones who worship that Puruṣa without desire transcend this human seed (rebirth).',
    translationHi:
      'वह आत्मज्ञानी उस परम ब्रह्मधाम को जानता है जहाँ यह सम्पूर्ण विश्व आश्रित होकर निर्मल रूप से भासित होता है। जो निष्काम धीर पुरुष उस ब्रह्मज्ञानी (अथवा परम पुरुष) की उपासना करते हैं, वे इस जन्म-मरण रूप शुक्र (बीज) को पार कर जाते हैं।',
  },
  {
    id: 'mundaka-3-2-2',
    verseNumber: 'मन्त्र ३.२.२',
    section: 'तृतीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 2',
    sanskritDevanagari:
      'कामान् यः कामयते मन्यमानः स कामभिर्जायते तत्र तत्र ।\nपर्याप्तकामस्य कृतात्मनस्तु इहैव सर्वे प्रविलीयन्ति कामाः ॥ ३.२.२ ॥',
    sanskritTransliteration:
      'Kāmān yaḥ kāmayate manyamānaḥ sa kāmabhir jāyate tatra tatra |\nParyāptakāmasya kṛtātmanas tu ihaiva sarve pravilīyanti kāmāḥ || 3.2.2 ||',
    translation:
      'He who broods over desires and craves them is born again here and there through those desires. But for one whose desires are fulfilled and whose Self is realized, all desires dissolve even here.',
    translationHi:
      'जो व्यक्ति भोगों का चिन्तन करता हुआ उनकी कामना करता है, वह उन्हीं कामनाओं के वशीभूत होकर भिन्न-भिन्न योनियों में जन्म लेता रहता है। परन्तु जिसने आत्मसाक्षात्कार करके अपने आप को पूर्णकाम बना लिया है, उसकी समस्त कामनाएँ इसी जीवन में विलीन हो जाती हैं।',
  },
  {
    id: 'mundaka-3-2-3',
    verseNumber: 'मन्त्र ३.२.३',
    section: 'तृतीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 2',
    sanskritDevanagari:
      'नायमात्मा प्रवचनेन लभ्यो न मेधया न बहुना श्रुतेन ।\nयमेवैष वृणुते तेन लभ्यस्तस्यैष आत्मा विवृणुते तनूं स्वाम् ॥ ३.२.३ ॥',
    sanskritTransliteration:
      'Nāyam ātmā pravacanena labhyo na medhayā na bahunā śrutena |\nYam evaiṣa vṛṇute tena labhyas tasyaiṣa ātmā vivṛṇute tanūṃ svām || 3.2.3 ||',
    translation:
      'This Self cannot be attained by discourse, nor by intellect, nor by much hearing of scriptures. Only by him whom It chooses (or who earnestly chooses the Self alone) is It attained; to him this Self reveals Its own true nature.',
    translationHi:
      'यह आत्मा केवल बहुत प्रवचन करने से प्राप्त नहीं होता, न केवल तीक्ष्ण बुद्धि (मेधा) से और न ही बहुत शास्त्र सुनने से। साधक केवल इसी आत्मा का वरण करता है (अथवा यह आत्मा जिसका वरण करता है), उसी के द्वारा यह प्राप्त होता है; उसी के समक्ष यह आत्मा अपने यथार्थ स्वरूप को प्रकट कर देता है।',
  },
  {
    id: 'mundaka-3-2-4',
    verseNumber: 'मन्त्र ३.२.४',
    section: 'तृतीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 2',
    sanskritDevanagari:
      'नायमात्मा बलहीनेन लभ्यो न च प्रमादात् तपसो वाप्यलिङ्गात् ।\nएतैरुपायैर्यतते यस्तु विद्वांस्तस्यैष आत्मा विशते ब्रह्मधाम ॥ ३.२.४ ॥',
    sanskritTransliteration:
      'Nāyam ātmā balahīnena labhyo na ca pramādāt tapaso vāpy aliṅgāt |\nEtair upāyair yatate yas tu vidvāṃs tasyaiṣa ātmā viśate brahmadhāma || 3.2.4 ||',
    translation:
      'This Self is not attained by one devoid of inner strength, nor through heedlessness, nor through austerity without renunciation. But the wise one who strives by these right means—his self enters the abode of Brahman.',
    translationHi:
      'यह आत्मा आत्मबल से हीन व्यक्ति द्वारा प्राप्त नहीं होता, न प्रमाद से और न ही संन्यास-रहित (अलिङ्ग) केवल बाह्य तप से। परन्तु जो ज्ञानी पुरुष बल, अप्रमाद और सच्चे संन्यास रूप इन उपायों से प्रयत्न करता है, उसकी यह आत्मा ब्रह्मधाम में प्रवेश कर जाती है।',
  },
  {
    id: 'mundaka-3-2-5',
    verseNumber: 'मन्त्र ३.२.५',
    section: 'तृतीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 2',
    sanskritDevanagari:
      'संप्राप्यैनमृषयो ज्ञानतृप्ताः कृतात्मानो वीतरागाः प्रशान्ताः ।\nते सर्वगं सर्वतः प्राप्य धीरा युक्तात्मानः सर्वमेवाविशन्ति ॥ ३.२.५ ॥',
    sanskritTransliteration:
      'Samprāpyainam ṛṣayo jñānatṛptāḥ kṛtātmāno vītarāgāḥ praśāntāḥ |\nTe sarvagaṃ sarvataḥ prāpya dhīrā yuktātmānaḥ sarvam evāviśanti || 3.2.5 ||',
    translation:
      'Having attained Him, the seers—contented in knowledge, perfected in Self, free from passion, and serene—having realized the All-pervading everywhere, those steadfast, united souls enter into the All itself.',
    translationHi:
      'इस परमात्मा को भलीभाँति प्राप्त करके ज्ञान से तृप्त, कृतार्थ, वीतराग (आसक्तिरहित) और प्रशान्तचित्त ऋषिगण— वे समाहित चित्त वाले धीर पुरुष सर्वव्यापी ब्रह्म को सब ओर से प्राप्त करके सर्वात्मभाव में (समस्त में) प्रवेश कर जाते हैं।',
  },
  {
    id: 'mundaka-3-2-6',
    verseNumber: 'मन्त्र ३.२.६',
    section: 'तृतीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 2',
    sanskritDevanagari:
      'वेदान्तविज्ञानसुनिश्चितार्थाः संन्यासयोगाद् यतयः शुद्धसत्त्वाः ।\nते ब्रह्मलोकेषु परान्तकाले परामृताः परिमुच्यन्ति सर्वे ॥ ३.२.६ ॥',
    sanskritTransliteration:
      'Vedāntavijñānasuniścitārthāḥ sannyāsayogād yatayaḥ śuddhasattvāḥ |\nTe brahmalokeṣu parāntakāle parāmṛtāḥ parimucyanti sarve || 3.2.6 ||',
    translation:
      'Those ascetics who have firmly ascertained the meaning of Vedāntic wisdom and whose hearts are purified through the yoga of renunciation—all of them, becoming wholly immortal in the worlds of Brahman, are completely liberated at the final dissolution of the body.',
    translationHi:
      'वेदान्त-विज्ञान के तत्त्वार्थ को भलीभाँति निश्चय कर लेने वाले तथा संन्यासयोग से शुद्ध अन्तःकरण वाले जो साधक हैं, वे सभी ब्रह्मरूप लोक में शरीर के अन्तिम काल में परम अमृतस्वरूप होकर पूर्णतः मुक्त हो जाते हैं।',
  },
  {
    id: 'mundaka-3-2-7',
    verseNumber: 'मन्त्र ३.२.७',
    section: 'तृतीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 2',
    sanskritDevanagari:
      'गताः कलाः पञ्चदश प्रतिष्ठा देवाश्च सर्वे प्रतिदेवतासु ।\nकर्माणि विज्ञानमयश्च आत्मा परेऽव्यये सर्वे एकीभवन्ति ॥ ३.२.७ ॥',
    sanskritTransliteration:
      'Gatāḥ kalāḥ pañcadaśa pratiṣṭhā devāś ca sarve pratidevatāsu |\nKarmāṇi vijñānamayaś ca ātmā pare’vyaye sarve ekībhavanti || 3.2.7 ||',
    translation:
      'The fifteen constituent parts return to their respective sources, and all the presiding deities of the senses merge into their cosmic deities. One’s actions and the conscious individual self—all become unified in the supreme Imperishable.',
    translationHi:
      'मुक्त पुरुष की पन्द्रह कलाएँ (प्राणादि) अपने-अपने कारणों में लीन हो जाती हैं तथा सभी इन्द्रिय-अधिष्ठाता देव अपने-अपने समष्टि देवताओं (सूर्यादि) में मिल जाते हैं; उसके समस्त कर्म और विज्ञानमय जीवात्मा— ये सब परम अविनाशी ब्रह्म में एकीभाव को प्राप्त हो जाते हैं।',
  },
  {
    id: 'mundaka-3-2-8',
    verseNumber: 'मन्त्र ३.२.८',
    section: 'तृतीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 2',
    sanskritDevanagari:
      'यथा नद्यः स्यन्दमानाः समुद्रेऽस्तं गच्छन्ति नामरूपे विहाय ।\nतथा विद्वान् नामरूपाद्विमुक्तः परात्परं पुरुषमुपैति दिव्यम् ॥ ३.२.८ ॥',
    sanskritTransliteration:
      'Yathā nadyaḥ syandamānāḥ samudre’staṃ gacchanti nāmarūpe vihāya |\nTathā vidvān nāmarūpād vimuktaḥ parātparaṃ puruṣam upaiti divyam || 3.2.8 ||',
    translation:
      'Just as flowing rivers disappear into the ocean, casting off their separate name and form, so too the wise one, freed from name and form, attains the Divine Puruṣa who is higher than the high.',
    translationHi:
      'जिस प्रकार बहती हुई नदियाँ अपने पृथक् नाम और रूप को छोड़कर समुद्र में विलीन हो जाती हैं, उसी प्रकार ब्रह्मज्ञानी पुरुष नाम और रूप के बन्धन से मुक्त होकर परात्पर दिव्य परम पुरुष को प्राप्त हो जाता है।',
  },
  {
    id: 'mundaka-3-2-9',
    verseNumber: 'मन्त्र ३.२.९',
    section: 'तृतीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 2',
    sanskritDevanagari:
      'स यो ह वै तत् परमं ब्रह्म वेद ब्रह्मैव भवति नास्याब्रह्मवित्कुले भवति ।\nतरति शोकं तरति पाप्मानं गुहाग्रन्थिभ्यो विमुक्तोऽमृतो भवति ॥ ३.२.९ ॥',
    sanskritTransliteration:
      'Sa yo ha vai tat paramaṃ brahma veda brahmaiva bhavati nāsyābrahmavit kule bhavati |\nTarati śokaṃ tarati pāpmānaṃ guhāgranthibhyo vimukto’mṛto bhavati || 3.2.9 ||',
    translation:
      'He who truly knows that Supreme Brahman becomes Brahman itself. None ignorant of Brahman is born in his lineage. He crosses beyond sorrow, crosses beyond sin, and freed from the knots of the heart’s cave, becomes immortal.',
    translationHi:
      'जो कोई भी उस परम ब्रह्म को यथार्थ रूप से जान लेता है, वह स्वयं ब्रह्म ही हो जाता है; उसके कुल में कोई ब्रह्मज्ञान से शून्य नहीं होता। वह शोक को पार कर जाता है, पाप को पार कर जाता है और हृदय-गुहा की समस्त ग्रन्थियों से मुक्त होकर अमर हो जाता है।',
  },
  {
    id: 'mundaka-3-2-10',
    verseNumber: 'मन्त्र ३.२.१०',
    section: 'तृतीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 2',
    sanskritDevanagari:
      'तदेतदृचाऽभ्युक्तम् ।\nक्रियावन्तः श्रोत्रिया ब्रह्मनिष्ठाः स्वयं जुह्वत एकर्षिं श्रद्दधन्तः ।\nतेषामेवैतां ब्रह्मविद्यां वदेत शिरोव्रतं विधिवद् यैस्तु चीर्णम् ॥ ३.२.१० ॥',
    sanskritTransliteration:
      'Tad etad ṛcā’bhyuktam |\nKriyāvantaḥ śrotriyā brahmaniṣṭhāḥ svayaṃ juhvata ekarṣiṃ śraddadhantaḥ |\nTeṣām evaitāṃ brahmavidyāṃ vadeta śirovrataṃ vidhivad yais tu cīrṇam || 3.2.10 ||',
    translation:
      'This very rule is declared by the Vedic verse: To those who are devoted to sacred duty, learned in scripture, grounded in Brahman, who themselves offer oblations to the Ekarṣi fire with faith, and who have duly observed the Śirovrata—to them alone should this knowledge of Brahman be imparted.',
    translationHi:
      'इसी विषय में यह ऋचा (वैदिक मन्त्र) कही गई है— जो कर्तव्यनिष्ठ, वेदाध्यायी, ब्रह्मनिष्ठ और श्रद्धापूर्वक स्वयं एकर्षि नामक अग्नि में हवन करने वाले हों तथा जिन्होंने विधिपूर्वक शिरोव्रत का पालन किया हो, केवल उन्हीं अधिकारी शिष्यों को इस ब्रह्मविद्या का उपदेश करना चाहिए।',
  },
  {
    id: 'mundaka-3-2-11',
    verseNumber: 'मन्त्र ३.२.११',
    section: 'तृतीय मुण्डक · द्वितीय खण्ड',
    sectionEn: 'Muṇḍaka 3 · Khaṇḍa 2',
    sanskritDevanagari:
      'तदेतत् सत्यमृषिरङ्गिराः पुरोवाच नैतदचीर्णव्रतोऽधीते ।\nनमः परमऋषिभ्यो नमः परमऋषिभ्यः ॥ ३.२.११ ॥',
    sanskritTransliteration:
      'Tad etat satyam ṛṣir aṅgirāḥ purovāca naitad acīrṇavrato’dhīte |\nNamaḥ paramaṛṣibhyo namaḥ paramaṛṣibhyaḥ || 3.2.11 ||',
    translation:
      'This very truth the sage Aṅgiras declared of old; one who has not observed the vow does not study this. Salutations to the supreme seers! Salutations to the supreme seers!',
    translationHi:
      'यह परम सत्य प्राचीन काल में ऋषि अंगिरा ने कहा था। जिसने व्रत (साधना-अनुशासन) का आचरण नहीं किया है, वह इसका अध्ययन नहीं करता। परम ऋषियों को बारम्बार नमस्कार है! परम ऋषियों को नमस्कार है!',
  },
];
