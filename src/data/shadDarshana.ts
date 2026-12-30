import type {SacredVerse, VanmayaEntry} from '../types/universe';
import yogaSutras195Data from './darsana/yogaSutras195.json';

export const SHAD_DARSHANA_COMPLETE_ID = 'vanmaya-shad-darshana-complete';

export const SHAD_DARSHANA_SUB_ENTRIES: VanmayaEntry[] = [
  {
    id: 'vanmaya-darshana-sankhya',
    realm: 'vanmaya',
    indexLabel: 'D·01',
    title: 'Sāṅkhya Darśana — Maharṣi Kapila & Īśvarakṛṣṇa',
    titleHi: 'सांख्य दर्शन — महर्षि कपिल एवं सांख्यकारिका (२५ तत्त्व विवेक)',
    subtitle: 'Dualism of pure witnessing Puruṣa & evolving Prakṛti across 25 Tattvas and Tri-Guṇa equilibrium',
    subtitleHi: 'प्रकृति-पुरुष विवेक, पञ्चविंशति तत्त्व, त्रिगुण-साम्यावस्था व सत्कार्यवाद का मूल दर्शन',
    category: 'shad_darshana',
    categoryLabel: 'Ṣaḍ Darśana',
    categoryLabelHi: 'षड्दर्शन',
    readTime: '12 min · 5 Kārikās',
    imageUrl: '/src/assets/images/sankhya_darshana_art_1796035578444.webp',
    artVariant: 'darshana-sankhya',
    imageAlt: 'Luminous witnessing Purusha orb hovering above swirling tri-guna cosmic waves of Prakriti for Sankhya Darshana',
    imageFocus: 'center',
    tradition: 'Sāṅkhya Darśana · Maharṣi Kapila Tradition',
    traditionHi: 'सांख्य दर्शन · महर्षि कपिल, आसुरि व ईश्वरकृष्ण परम्परा',
    granth: 'Sāṅkhya Kārikā & Sāṅkhya Pravacana Sūtra',
    granthHi: 'सांख्यकारिका एवं सांख्यप्रवचनसूत्र',
    era: 'c. 600 BCE–400 CE',
    verifiedSource: 'Verified Primary Sources: Īśvarakṛṣṇa Sāṅkhya Kārikā (72 Kārikās), Gauḍapāda Bhāṣya & Vācaspati Miśra Tattvakaumudī',
    verifiedSourceHi: 'प्रामाणिक स्रोत सत्यापित: ईश्वरकृष्ण सांख्यकारिका (७२ कारिकाएँ), गौडपाद भाष्य एवं वाचस्पति मिश्र की तत्त्वकौमुदी',
    sanskritDevanagari:
      'मूलप्रकृतिरविकृतिर्महदाद्याः प्रकृतिविकृतयः सप्त ।\nषोडशकस्तु विकारो न प्रकृतिर्न विकृतिः पुरुषः ॥ ३ ॥',
    sanskritTransliteration:
      'Mūla-prakṛtir avikṛtir mahad-ādyāḥ prakṛti-vikṛtayaḥ sapta |\nṢoḍaśakas tu vikāro na prakṛtir na vikṛtiḥ puruṣaḥ || 3 ||',
    translation:
      'Root Primordial Nature (Prakṛti) is uncreated; the seven beginning with Intellect (Mahat, Ahaṅkāra, and five Tanmātrās) are both cause and effect; the sixteen (mind, ten senses, five gross elements) are modifications only; while Puruṣa (pure consciousness) is neither cause nor effect.',
    translationHi:
      'मूल प्रकृति किसी का विकार (कार्य) नहीं है अपितु सबका कारण है; महत्तत्त्व (बुद्धि), अहंकार और पाँच तन्मात्राएँ—ये सात कारण व कार्य दोनों हैं; मन, दस इन्द्रियाँ और पाँच महाभूत—ये सोलह केवल विकार हैं; तथा पुरुष (चेतन आत्मा) न किसी की प्रकृति है और न किसी का विकार।',
    verseCount: 5,
    keyTerm: 'Satkāryavāda & Puruṣa-Prakṛti Viveka (सत्कार्यवाद व विवेक)',
    keyTermHi: 'सत्कार्यवाद एवं प्रकृति-पुरुष विवेक',
    keyTermMeaning: 'Effects pre-exist potentially within their material cause; liberation arises when Consciousness ceases to misidentify with Nature.',
    keyTermMeaningHi: 'कार्य अपने कारण में पहले से सूक्ष्म रूप में विद्यमान रहता है; तथा जड़ प्रकृति से चेतन पुरुष की पृथकता का ज्ञान ही मोक्ष है।',
    essay: [
      'Recognized as the oldest systematic philosophical school of India founded by Maharṣi Kapila, Sāṅkhya derives its name from enumerating (saṅkhyā) the twenty-five fundamental ontological principles (Tattvas) constituting empirical existence and transcendent awareness.',
      'Rather than invoking mythological creation ex nihilo, Sāṅkhya articulates Satkāryavāda (conservation of causal substance) and traces cosmic evolution from the disturbance of equilibrium among the three Guṇas—Sattva (luminosity), Rajas (dynamism), and Tamas (inertia)—exclusively for the experiential reflection and eventual emancipation (Kaivalya) of pure witnessing Puruṣa.',
    ],
    essayHi: [
      'महर्षि कपिल द्वारा प्रवर्तित सांख्य दर्शन भारत का प्राचीनतम सुव्यवस्थित तत्त्व-शास्त्र है। ‘संख्या’ अर्थात् पच्चीस तत्त्वों के परिगणन व सम्यक् विवेक के कारण यह ‘सांख्य’ कहलाता है।',
      'सांख्य दर्शन ‘सत्कार्यवाद’ की वैज्ञानिक स्थापना करता है कि किसी भी वस्तु का अभाव से जन्म नहीं होता, अपितु वह अपने कारण में सूक्ष्म रूप से विद्यमान रहती है। सत्त्व, रज और तम—इन तीन गुणों की साम्यावस्था भंग होने पर प्रकृति से सृष्टि का क्रमशः विकास होता है और विवेक-ज्ञान द्वारा पुरुष कैवल्य (मुक्ति) प्राप्त करता है।',
    ],
    concepts: [
      {name: '25 Tattvas (पञ्चविंशति तत्त्व)', gloss: 'Prakṛti (1) + Evolutes (23: Buddhi, Ahaṅkāra, Manas, 10 Indriyas, 5 Tanmātrās, 5 Mahābhūtas) + Puruṣa (1).'},
      {name: 'Tri-Guṇa Dynamics (त्रिगुण)', gloss: 'Sattva (clarity), Rajas (kinetic activity), and Tamas (mass/restraint) weaving all physical and mental phenomena.'},
    ],
    conceptsHi: [
      {name: '२५ तत्त्वों का क्रम', gloss: 'मूल प्रकृति, बुद्धि, अहंकार, मन, १० इन्द्रियाँ, ५ तन्मात्राएँ, ५ महाभूत तथा साक्षी चेतन पुरुष।'},
      {name: 'त्रिगुणात्मक सृष्टि', gloss: 'सत्त्व (प्रकाश), रज (क्रिया) और तम (स्थिति) की परस्पर गति से सम्पूर्ण मानसिक व भौतिक जगत् की रचना।'},
    ],
    contemplation: 'Observe emotions, fatigue, or mental agitation passing like clouds across a clear sky; the sky itself remains untouched Puruṣa.',
    contemplationHi: 'अपने भीतर उठने वाले सुख, दुःख और मोह के बादलों को प्रकृति की गति समझकर देखें—उनको देखने वाला साक्षी आकाश ही निर्लिप्त पुरुष है।',
    relatedIds: ['vanmaya-darshana-yoga', 'vanmaya-darshana-vedanta'],
    folioTitle: 'सांख्य दर्शन · षड्दर्शन पत्र १',
    folioTitleHi: 'सांख्य दर्शन · सांख्यकारिका संहिता',
    chapterNumber: '२५ तत्त्व व त्रिगुण विवेक',
  },
  {
    id: 'vanmaya-darshana-yoga',
    realm: 'vanmaya',
    indexLabel: 'D·02',
    title: 'Yoga Darśana — Pātañjala Yoga Sūtra',
    titleHi: 'योग दर्शन — महर्षि पतञ्जलि योगसूत्र (अष्टाङ्ग योग)',
    subtitle: 'Four Pādas & 195 Sūtras on Citta-Vṛtti-Nirodha, Kriyā Yoga, Aṣṭāṅga Sādhanā & Kaivalya',
    subtitleHi: 'योगश्चित्तवृत्तिनिरोधः — समाधि, साधन, विभूति व कैवल्य पाद के १९५ सूत्र व अष्टाङ्ग योग',
    category: 'shad_darshana',
    categoryLabel: 'Ṣaḍ Darśana',
    categoryLabelHi: 'षड्दर्शन',
    readTime: '45 min · 195 Sūtras',
    imageUrl: '/src/assets/images/yoga_darshana_art_1796035232400.webp',
    artVariant: 'darshana-yoga',
    imageAlt: 'Himalayan midnight cave meditation with seven luminous lotus nodes aligned in starlight for Patanjali Yoga Darshana',
    imageFocus: 'center',
    tradition: 'Yoga Darśana · Maharṣi Patañjali & Vyāsa Bhāṣya',
    traditionHi: 'योग दर्शन · महर्षि पतञ्जलि व महर्षि व्यास भाष्य',
    granth: 'Pātañjala Yoga Sūtra (4 Pādas · 195 Sūtras)',
    granthHi: 'पातञ्जल योगसूत्र (समाधि, साधन, विभूति व कैवल्य पाद)',
    era: 'c. 400 BCE–200 CE',
    verifiedSource: 'Verified Primary Sources: Pātañjala Yoga Sūtra (195 Sūtras), Vyāsa Bhāṣya, Vācaspati Miśra Tattvavaiśāradī',
    verifiedSourceHi: 'प्रामाणिक स्रोत सत्यापित: पातञ्जल योगसूत्र (१९५ सूत्र), व्यास भाष्य एवं वाचस्पति मिश्र की तत्त्ववैशारदी',
    sanskritDevanagari:
      'अथ योगानुशासनम् ॥ १.१ ॥\nयोगश्चित्तवृत्तिनिरोधः ॥ १.२ ॥\nतदा द्रष्टुः स्वरूपेऽवस्थानम् ॥ १.३ ॥',
    sanskritTransliteration:
      'Atha yogānuśāsanam || 1.1 ||\nYogaś citta-vṛtti-nirodhaḥ || 1.2 ||\nTadā draṣṭuḥ svarūpe’vasthānam || 1.3 ||',
    translation:
      'Now begins the authentic instruction on Yoga. Yoga is the complete stilling of the patterned fluctuations of mind-consciousness. Then the Seer abides established in its own pristine nature.',
    translationHi:
      'अब योग का प्रामाणिक अनुशासन आरम्भ होता है। चित्त की समस्त वृत्तियों (विचार-तरंगों) का पूर्ण निरोध ही योग है। उस निरोध-काल में द्रष्टा (साक्षी आत्मा) अपने वास्तविक दिव्य स्वरूप में स्थित हो जाता है।',
    verseCount: 195,
    keyTerm: 'Aṣṭāṅga Yoga & Abhyāsa-Vairāgya (अष्टाङ्ग योग व अभ्यास-वैराग्य)',
    keyTermHi: 'अष्टाङ्ग योग तथा अभ्यास-वैराग्य',
    keyTermMeaning: 'Sustained contemplative discipline paired with non-attachment across the eight limbs from Yama/Niyama to Samādhi.',
    keyTermMeaningHi: 'यम, नियम, आसन, प्राणायाम, प्रत्याहार, धारणा, ध्यान और समाधि के आठ अंगों द्वारा चित्त-निरोध।',
    essay: [
      'Sister discipline (Samāna-tantra) to Sāṅkhya metaphysics, Maharṣi Patañjali’s Yoga Sūtra serves as the world’s definitive treatise on empirical consciousness psychology. Divided into Samādhi Pāda, Sādhana Pāda, Vibhūti Pāda, and Kaivalya Pāda, its 195 razor-sharp aphorisms map both the obstacles of mind (Kleśas) and the precise architecture of meditative clarity.',
      'Rather than forcing suppression, Patañjali prescribes Abhyāsa (patient repetition), Vairāgya (calm non-clinging), the four emotional attitudes (Maitrī, Karuṇā, Muditā, Upekṣā), and the eightfold limb-path (Aṣṭāṅga Yoga) purifying ethics, posture, breath, perception, and focus until consciousness rests luminous in Kaivalya.',
    ],
    essayHi: [
      'सांख्य के ‘समान-तन्त्र’ रूप में महर्षि पतञ्जलि प्रणीत योगसूत्र मानव चित्त के मनोविज्ञान का विश्व-सर्वोच्च ग्रन्थ है। समाधि, साधन, विभूति और कैवल्य—इन चार पादों के १९५ सूत्रों में पञ्चक्लेश (अविद्या, अस्मिता, राग, द्वेष, अभिनिवेश) के नाश व समाधि-लाभ की वैज्ञानिक विधि वर्णित है।',
      'यम-नियम-आसन-प्राणायाम-प्रत्याहार-धारणा-ध्यान-समाधि रूपी ‘अष्टाङ्ग योग’, ‘अभ्यास-वैराग्य’ तथा मैत्री-करुणा-मुदिता-उपेक्षा की चित्तप्रसादन भावना द्वारा साधक चित्तवृत्तियों को शान्त कर आत्म-स्वरूप में प्रतिष्ठित होता है।',
    ],
    concepts: [
      {name: 'Pañca-Vṛtti & Pañca-Kleśa', gloss: 'The five cognitive movements and five root afflictions beginning with Avidyā (ignorance).'},
      {name: 'Citta-Prasādana (1.33)', gloss: 'Cultivating friendliness to the happy, compassion to the suffering, joy toward virtue, and equanimity toward vice.'},
    ],
    conceptsHi: [
      {name: 'पञ्चवृत्ति व पञ्चक्लेश', gloss: 'प्रमाण-विपर्यय-विकल्प-निद्रा-स्मृति ये पाँच वृत्तियाँ तथा अविद्या आदि पाँच क्लेश।'},
      {name: 'चित्तप्रसादन (१.३३)', gloss: 'मैत्री, करुणा, मुदिता और उपेक्षा भाव से मन की सहज निर्मलता व शान्ति।'},
    ],
    contemplation: 'Notice the silence right between two thoughts; rest effortlessly without clinging or pushing away.',
    contemplationHi: 'दो विचारों के मध्य जो स्वाभाविक मौन अवकाश है, बिना किसी तनाव के उस शान्त साक्षी भाव में विश्राम करें।',
    relatedIds: ['vanmaya-darshana-sankhya', 'vanmaya-darshana-vedanta'],
    folioTitle: 'योग दर्शन · षड्दर्शन पत्र २',
    folioTitleHi: 'योग दर्शन · पातञ्जल योगसूत्रम्',
    chapterNumber: '४ पाद · १९५ योगसूत्र',
  },
  {
    id: 'vanmaya-darshana-nyaya',
    realm: 'vanmaya',
    indexLabel: 'D·03',
    title: 'Nyāya Darśana — Akṣapāda Gautama Nyāya Sūtra',
    titleHi: 'न्याय दर्शन — महर्षि गौतम न्यायसूत्र (प्रमाण मीमांसा)',
    subtitle: 'Fourfold Pramāṇa epistemology, 16 Padārthas & five-membered logical syllogism (Pañcāvayava)',
    subtitleHi: 'प्रत्यक्ष, अनुमान, उपमान व शब्द प्रमाण — सोलह पदार्थ, पञ्चावयव न्याय व निग्रहस्थान',
    category: 'shad_darshana',
    categoryLabel: 'Ṣaḍ Darśana',
    categoryLabelHi: 'षड्दर्शन',
    readTime: '12 min · 5 Sūtras',
    imageUrl: '/src/assets/images/nyaya_darshana_art_1796035862281.webp',
    artVariant: 'darshana-nyaya',
    imageAlt: 'Carved sandstone philosophical assembly hall illuminated by central golden Anvikshiki lamp for Gautama Nyaya Darshana',
    imageFocus: 'center',
    tradition: 'Nyāya Darśana · Ānvīkṣikī (Logic & Epistemology)',
    traditionHi: 'न्याय दर्शन · महर्षि अक्षपाद गौतम व वात्स्यायन भाष्य',
    granth: 'Nyāya Sūtra (5 Adhyāyas) & Nyāya Bhāṣya',
    granthHi: 'न्यायसूत्र (पाँच अध्याय) व वात्स्यायन भाष्य',
    era: 'c. 500 BCE–200 CE',
    verifiedSource: 'Verified Primary Sources: Akṣapāda Gautama Nyāya Sūtra (5 Adhyāyas), Vātsyāyana Bhāṣya, Udayana Nyāyakusumāñjali',
    verifiedSourceHi: 'प्रामाणिक स्रोत सत्यापित: अक्षपाद गौतम न्यायसूत्र (५ अध्याय), वात्स्यायन भाष्य एवं उदयनाचार्य की न्यायकुसुमाञ्जलि',
    sanskritDevanagari:
      'प्रमाणप्रमेयसंशयप्रयोजनदृष्टान्तसिद्धान्तावयवतर्कनिर्णयवादजल्पवितण्डाहेत्वाभासच्छलजातिनिग्रहस्थानानां तत्त्वज्ञानान्निःश्रेयसाधिगमः ॥ १.१.१ ॥',
    sanskritTransliteration:
      'Pramāṇa-prameya-saṃśaya-prayojana-dṛṣṭānta-siddhāntāvayava-tarka-nirṇaya-vāda-jalpa-vitaṇḍā-hetvābhāsa-chala-jāti-nigrahasthānānāṃ tattva-jñānān niḥśreyasādhigamaḥ || 1.1.1 ||',
    translation:
      'Supreme liberation (Niḥśreyasa) is attained through accurate knowledge of the sixteen categories: valid means of knowledge, objects of knowledge, doubt, purpose, example, doctrine, syllogistic limbs, reasoning, ascertainment, truth-seeking debate, disputation, destructive cavil, fallacies, equivocation, futile rejoinders, and points of defeat.',
    translationHi:
      'प्रमाण, प्रमेय, संशय, प्रयोजन, दृष्टान्त, सिद्धान्त, अवयव, तर्क, निर्णय, वाद, जल्प, वितण्डा, हेत्वाभास, छल, जाति और निग्रहस्थान—इन सोलह पदार्थों के यथार्थ तत्त्वज्ञान से परम मोक्ष (निःश्रेयस) की प्राप्ति होती है।',
    verseCount: 5,
    keyTerm: 'Caturvidha Pramāṇa (चतुर्विध प्रमाण)',
    keyTermHi: 'प्रत्यक्ष, अनुमान, उपमान व शब्द प्रमाण',
    keyTermMeaning: 'The four rigorous instruments of valid knowledge: direct perception, logical inference, comparison, and reliable testimony.',
    keyTermMeaningHi: 'यथार्थ ज्ञान के चार प्रमाण—इन्द्रिय प्रत्यक्ष, व्याप्ति आधारित अनुमान, सादृश्य उपमान और आप्त शब्द प्रमाण।',
    essay: [
      'Revered as Ānvīkṣikī—the lamp illuminating all branches of knowledge—Akṣapāda Gautama’s Nyāya Sūtra establishes the formal architecture of Indian logic, critical epistemology, and ethical debate.',
      'By rigorously distinguishing Vāda (truth-seeking dialogue between teacher and student) from Jalpa (victory-seeking debate) and Vitaṇḍā (purely destructive criticism), and defining every fallacy (Hetvābhāsa) and five-step deduction (Pratijñā, Hetu, Udāharaṇa, Upanaya, Nigamana), Nyāya trains intellect to dismantle cognitive error—leading step-by-step from clearing false belief (Mithyājñāna) to emancipation.',
    ],
    essayHi: [
      '‘आन्वीक्षिकी’ अर्थात् समस्त विद्याओं का प्रदीप कहलाने वाला महर्षि अक्षपाद गौतम का न्याय दर्शन भारतीय तर्कशास्त्र और प्रमाणमीमांसा का आधार-स्तम्भ है। यह स्पष्ट करता है कि दुःख का मूल मिथ्याज्ञान है और उसकी निवृत्ति यथार्थ प्रमाण-परीक्षण से ही होती है।',
      'न्यायसूत्र में चार प्रमाण (प्रत्यक्ष, अनुमान, उपमान, शब्द), बारह प्रमेय, पञ्चावयव अनुमान (प्रतिज्ञा, हेतु, उदाहरण, उपनय, निगमन), वाद-जल्प-वितण्डा की मर्यादा तथा हेत्वाभासों का सूक्ष्म विश्लेषण तर्कबुद्धि को परिष्कृत कर निःश्रेयस (मोक्ष) की ओर ले जाता है।',
    ],
    concepts: [
      {name: 'Pañcāvayava Syllogism', gloss: 'Thesis (Pratijñā), Reason (Hetu), Universal Rule+Example (Udāharaṇa), Application (Upanaya), Conclusion (Nigamana).'},
      {name: 'Apavarga Chain (1.1.2)', gloss: 'Dismantling error removes aversion/attachment, ending karmic bondage, rebirth, and suffering.'},
    ],
    conceptsHi: [
      {name: 'पञ्चावयव न्याय-वाक्य', gloss: 'प्रतिज्ञा, हेतु, उदाहरण, उपनय और निगमन—परार्थानुमान के पाँच तार्किक चरण।'},
      {name: 'अपवर्ग की शृंखला (१.१.२)', gloss: 'मिथ्याज्ञान के नाश से दोष, प्रवृत्ति, जन्म व दुःख की क्रमिक निवृत्ति।'},
    ],
    contemplation: 'Before accepting or rejecting a strong belief, trace its Pramāṇa: is it direct observation, sound inference, or unverified assumption?',
    contemplationHi: 'किसी भी विचार को मानने से पहले उसका प्रमाण जाँचें: क्या यह प्रत्यक्ष अनुभव है, युक्तिसंगत अनुमान है या केवल निराधार कल्पना?',
    relatedIds: ['vanmaya-darshana-vaisheshika', 'vanmaya-darshana-mimamsa'],
    folioTitle: 'न्याय दर्शन · षड्दर्शन पत्र ३',
    folioTitleHi: 'न्याय दर्शन · महर्षि गौतम न्यायसूत्रम्',
    chapterNumber: '१६ पदार्थ व चतुर्विध प्रमाण',
  },
  {
    id: 'vanmaya-darshana-vaisheshika',
    realm: 'vanmaya',
    indexLabel: 'D·04',
    title: 'Vaiśeṣika Darśana — Maharṣi Kaṇāda Sūtras',
    titleHi: 'वैशेषिक दर्शन — महर्षि कणाद सूत्र (परमाणुवाद व षट्पदार्थ)',
    subtitle: 'Atomic realism (Paramāṇuvāda), six Padārthas (Dravya, Guṇa, Karma…) & unified Abhyudaya-Niḥśreyasa',
    subtitleHi: 'द्रव्य, गुण, कर्म, सामान्य, विशेष व समवाय — महर्षि कणाद का अणुवाद, अभ्युदय व निःश्रेयस',
    category: 'shad_darshana',
    categoryLabel: 'Ṣaḍ Darśana',
    categoryLabelHi: 'षड्दर्शन',
    readTime: '12 min · 5 Sūtras',
    imageUrl: '/src/assets/images/vaisheshika_kanada_art_1796035578256.webp',
    artVariant: 'darshana-vaisheshika',
    imageAlt: 'Glowing golden and cyan paramanu atoms connected by crystalline lattice filaments above an observatory temple for Kanada Vaisheshika Darshana',
    imageFocus: 'center',
    tradition: 'Vaiśeṣika Darśana · Maharṣi Kaṇāda & Praśastapāda',
    traditionHi: 'वैशेषिक दर्शन · महर्षि कणाद व प्रशस्तपाद भाष्य',
    granth: 'Vaiśeṣika Sūtra (10 Adhyāyas) & Padārthadharma-saṅgraha',
    granthHi: 'वैशेषिकसूत्र (१० अध्याय) एवं पदार्थधर्मसंग्रह',
    era: 'c. 600–200 BCE',
    verifiedSource: 'Verified Primary Sources: Kaṇāda Vaiśeṣika Sūtra (10 Adhyāyas · 370 Sūtras), Praśastapāda Bhāṣya',
    verifiedSourceHi: 'प्रामाणिक स्रोत सत्यापित: महर्षि कणाद वैशेषिकसूत्र (१० अध्याय · ३७० सूत्र) व प्रशस्तपाद भाष्य',
    sanskritDevanagari:
      'अथातो धर्मं व्याख्यास्यामः ॥ १.१.१ ॥\nयतोऽभ्युदयनिःश्रेयससिद्धिः स धर्मः ॥ १.१.२ ॥',
    sanskritTransliteration:
      'Athāto dharmaṃ vyākhyāsyāmaḥ || 1.1.1 ||\nYato’bhyudaya-niḥśreyasa-siddhiḥ sa dharmaḥ || 1.1.2 ||',
    translation:
      'Now we shall expound Dharma. That from which follow both worldly elevation (Abhyudaya) and supreme spiritual liberation (Niḥśreyasa) is Dharma.',
    translationHi:
      'अब हम धर्म की व्याख्या करेंगे। जिससे लौकिक उन्नति (अभ्युदय) और परम आध्यात्मिक कल्याण (निःश्रेयस—मोक्ष) दोनों की सिद्धि होती है, वही यथार्थ धर्म है।',
    verseCount: 5,
    keyTerm: 'Ṣaṭ-Padārtha & Paramāṇuvāda (षट्पदार्थ व परमाणुवाद)',
    keyTermHi: 'षट्पदार्थ एवं महर्षि कणाद परमाणुवाद',
    keyTermMeaning: 'All physical & experiential reality analyzed into six categories (Substance, Quality, Action, Universal, Particular, Inherence) & indivisible atoms.',
    keyTermMeaningHi: 'समग्र ब्रह्माण्ड का द्रव्य, गुण, कर्म, सामान्य, विशेष व समवाय में वर्गीकरण तथा अविनाशी परमाणु-तत्त्व।',
    essay: [
      'Founded by Maharṣi Kaṇāda (Ulūka), the Vaiśeṣika school stands among humanity’s earliest systematic philosophies of physics, cosmology, and ontology. Long before modern chemistry, Kaṇāda reasoned that finite divisibility must culminate in eternal, spherical, partless atoms (Paramāṇu / Parimaṇḍala) of Earth, Water, Fire, and Air.',
      'Crucially, Vaiśeṣika refuses to divorce science from ethics: its opening aphorisms define Dharma as integrating material flourishing (Abhyudaya) with final liberation (Niḥśreyasa), cataloguing nine substances (five elements + Space, Time, Soul, Mind), qualities, laws of motion (Vegasaṁskāra), and causality.',
    ],
    essayHi: [
      'महर्षि कणाद (उलूक) द्वारा स्थापित वैशेषिक दर्शन प्राचीन भारत का प्रमुख भौतिक, तात्त्विक व परमाणु-विज्ञान प्रधान दर्शन है। यह स्पष्ट करता है कि दृश्य जगत् के किसी भी पदार्थ को विभाजित करते जाने पर जो अन्तिम अविभाज्य नित्य कण शेष रहता है, वही ‘परमाणु’ है।',
      'इसकी विशेषता ‘अभ्युदय’ (भौतिक प्रगति) और ‘निःश्रेयस’ (मोक्ष) का अद्वितीय समन्वय है। नौ द्रव्य (पृथ्वी, जल, तेज, वायु, आकाश, काल, दिक्, आत्मा, मन), २४ गुण और ५ कर्मों के माध्यम से वैशेषिक प्रकृति व आत्मा के नियमों का यथार्थ विश्लेषण करता है।',
    ],
    concepts: [
      {name: 'Nine Dravyas (नव द्रव्य)', gloss: 'Earth, Water, Fire, Air, Ether (Ākāśa), Time (Kāla), Space (Dik), Self (Ātman), and Mind (Manas).'},
      {name: 'Paramāṇu & Dvyaṇuka', gloss: 'Indivisible eternal atoms combining in dyads and triads to form perceptible matter.'},
    ],
    conceptsHi: [
      {name: 'नव द्रव्य (९ मूल तत्त्व)', gloss: 'पृथ्वी, अप्, तेज, वायु, आकाश, काल, दिक्, आत्मा और मन—इन नौ से ही समस्त जगत् निर्मित है।'},
      {name: 'परमाणु व द्व्यणुक संयोग', gloss: 'अविभाज्य नित्य परमाणुओं के संयोग से द्व्यणुक, त्र्यणुक व स्थूल पदार्थों का निर्माण।'},
    ],
    contemplation: 'Every material form around you is an impermanent arrangement of enduring elements held by consciousness.',
    contemplationHi: 'अपने चारों ओर के प्रत्येक स्थूल आकार को परमाणुओं का अस्थायी संयोग और भीतर की चेतना को नित्य द्रव्य के रूप में देखें।',
    relatedIds: ['vanmaya-darshana-nyaya', 'vanmaya-darshana-sankhya'],
    folioTitle: 'वैशेषिक दर्शन · षड्दर्शन पत्र ४',
    folioTitleHi: 'वैशेषिक दर्शन · महर्षि कणाद सूत्रम्',
    chapterNumber: 'षट्पदार्थ व परमाणुवाद',
  },
  {
    id: 'vanmaya-darshana-mimamsa',
    realm: 'vanmaya',
    indexLabel: 'D·05',
    title: 'Pūrva Mīmāṁsā — Maharṣi Jaimini Mīmāṁsā Sūtra',
    titleHi: 'पूर्व मीमांसा दर्शन — महर्षि जैमिनि सूत्र (धर्म व शब्द प्रमाण)',
    subtitle: 'Twelve Adhyāyas on Vedic hermeneutics (Vākyārtha), Apūrva, eternal Śabda & ethical Dharma inquiry',
    subtitleHi: 'अथातो धर्मजिज्ञासा — १२ अध्यायों में वेदवाक्य मीमांसा, नित्य शब्द, अपूर्व व कर्तव्य धर्म',
    category: 'shad_darshana',
    categoryLabel: 'Ṣaḍ Darśana',
    categoryLabelHi: 'षड्दर्शन',
    readTime: '12 min · 5 Sūtras',
    imageUrl: '/src/assets/images/topic_bg_vedas_dawn_1795930626869.webp',
    artVariant: 'darshana-mimamsa',
    imageAlt: 'Radiant golden Vedic observatory dawn and concentric acoustic ripples symbolizing eternal Shabda and Karma in Purva Mimamsa',
    imageFocus: 'center',
    tradition: 'Pūrva Mīmāṁsā · Jaimini, Śabara, Kumārila & Prabhākara',
    traditionHi: 'पूर्व मीमांसा · महर्षि जैमिनि, शबरस्वामी, कुमारिल भट्ट व प्रभाकर',
    granth: 'Mīmāṁsā Sūtra (12 Adhyāyas · ~2,700 Sūtras)',
    granthHi: 'जैमिनीय मीमांसासूत्र (१२ अध्याय · शाबर भाष्य)',
    era: 'c. 400 BCE–100 CE',
    verifiedSource: 'Verified Primary Sources: Jaimini Mīmāṁsā Sūtra (12 Adhyāyas), Śabara Bhāṣya, Kumārila Bhaṭṭa Ślokavārttika',
    verifiedSourceHi: 'प्रामाणिक स्रोत सत्यापित: महर्षि जैमिनि मीमांसासूत्र (१२ अध्याय), शबरस्वामी भाष्य एवं कुमारिल भट्ट का श्लोकवार्त्तिक',
    sanskritDevanagari:
      'अथातो धर्मजिज्ञासा ॥ १.१.१ ॥\nचोदनालक्षणोऽर्थो धर्मः ॥ १.१.२ ॥',
    sanskritTransliteration:
      'Athāto dharma-jijñāsā || 1.1.1 ||\nCodanā-lakṣaṇo’rtho dharmaḥ || 1.1.2 ||',
    translation:
      'Now, therefore, begins the systematic inquiry into Dharma (ethical and sacred duty). Dharma is that auspicious, purposeful good which is revealed and enjoined by authoritative Vedic imperative.',
    translationHi:
      'अब यहाँ से धर्म की तात्विक जिज्ञासा (विवेचना) आरम्भ होती है। वेद-वाक्यों की कल्याणकारी प्रेरणा (चोदना) द्वारा जो कर्तव्य और परम श्रेय लक्षित होता है, वही धर्म है।',
    verseCount: 5,
    keyTerm: 'Svataḥ-Prāmāṇya & Apūrva (स्वतःप्रामाण्य व अपूर्व)',
    keyTermHi: 'शब्द-नित्यता, स्वतःप्रामाण्य एवं अपूर्व सिद्धान्त',
    keyTermMeaning: 'Cognition is self-validating until falsified; ethical action generates an unseen moral potency (Apūrva) ripening later.',
    keyTermMeaningHi: 'ज्ञान अपने उद्गम में स्वतः प्रमाणित होता है; तथा निष्ठापूर्वक किया गया शुभ कर्म ‘अपूर्व’ शक्ति बन कर कालान्तर में फल देता है।',
    essay: [
      'Containing over 2,700 aphorisms across twelve books, Jaimini’s Mīmāṁsā Sūtra is the foundational Indian treatise on philosophy of language, legal/hermeneutic interpretation (Mīmāṁsā Nyāyas), and ritual ethics.',
      'Because later Indian jurisprudence, grammar debates, and even Vedānta exegesis adopt Mīmāṁsā’s principles of textual coherence (Upakrama-Upasaṁhāra, Śruti-Liṅga-Vākya-Prakaraṇa), Pūrva Mīmāṁsā functions as the interpretive grammar of entire classical Hindu scholarship.',
    ],
    essayHi: [
      'बारह अध्यायों और २,७०० से अधिक सूत्रों में निबद्ध महर्षि जैमिनि का पूर्व-मीमांसा दर्शन भाषा-शास्त्र, अर्थ-निर्णय के न्याय और कर्तव्य-कर्म के विज्ञान का विश्वकोष है।',
      'कुमारिल भट्ट और प्रभाकर जैसे आचार्यों ने ‘स्वतःप्रामाण्य’ (ज्ञान की स्वतः सत्यता), नित्य शब्द-तत्त्व और ‘अपूर्व’ (कर्मफल का सूक्ष्म संस्कार) जैसे गहन सिद्धान्त प्रतिपादित किए। बाद के समग्र धर्मशास्त्र, न्यायशास्त्र व वेदान्त ने मीमांसा के वाक्य-निर्णय नियमों को ही अपनाया।',
    ],
    concepts: [
      {name: 'Autpattika Śabda (1.1.5)', gloss: 'The intrinsic, natural relationship between word-sound and meaning, independent of arbitrary convention.'},
      {name: 'Six Hermeneutic Criteria', gloss: 'Śruti, Liṅga, Vākya, Prakaraṇa, Sthāna, and Samākhyā for exact textual interpretation.'},
    ],
    conceptsHi: [
      {name: 'औत्पत्तिक शब्द-अर्थ सम्बन्ध (१.१.५)', gloss: 'शब्द और उसके अर्थ का स्वाभाविक एवं नित्य सम्बन्ध, न कि केवल कृत्रिम संकेत।'},
      {name: 'षट्प्रमाण वाक्य-निर्णय', gloss: 'श्रुति, लिङ्ग, वाक्य, प्रकरण, स्थान व समाख्या—शास्त्र-अर्थ निर्णय के छह नियम।'},
    ],
    contemplation: 'Every conscientious action performed with integrity creates an invisible luminous momentum (Apūrva) outlasting the moment.',
    contemplationHi: 'सत्य और कर्तव्यभाव से किया गया प्रत्येक कर्म ‘अपूर्व’ पुण्य-संस्कार बनकर भविष्य को आलोकित करता है।',
    relatedIds: ['vanmaya-darshana-vedanta', 'vanmaya-darshana-nyaya'],
    folioTitle: 'पूर्व मीमांसा · षड्दर्शन पत्र ५',
    folioTitleHi: 'पूर्व मीमांसा · महर्षि जैमिनि सूत्रम्',
    chapterNumber: '१२ अध्याय · धर्म व शब्द मीमांसा',
  },
  {
    id: 'vanmaya-darshana-vedanta',
    realm: 'vanmaya',
    indexLabel: 'D·06',
    title: 'Vedānta (Uttara Mīmāṁsā) — Bādarāyaṇa Brahma Sūtra',
    titleHi: 'वेदान्त दर्शन (उत्तर मीमांसा) — बादरायण ब्रह्मसूत्र (चतुःसूत्री)',
    subtitle: '555 Brahma Sūtras synthesizing the Upaniṣads into non-dual Brahman across Advaita, Viśiṣṭādvaita & Dvaita',
    subtitleHi: 'अथातो ब्रह्मजिज्ञासा — ५५५ ब्रह्मसूत्रों में उपनिषद् समन्वय, जगत् कारण व मोक्ष-प्रतिपादन',
    category: 'shad_darshana',
    categoryLabel: 'Ṣaḍ Darśana',
    categoryLabelHi: 'षड्दर्शन',
    readTime: '14 min · 5 Sūtras',
    imageUrl: '/src/assets/images/vedanta_brahmasutra_art_1796035579876.webp',
    artVariant: 'darshana-vedanta',
    imageAlt: 'Snowy Himalayan Badarikashrama hermitage illuminated by a radiant golden cosmic lotus sun for Badarayana Brahma Sutra Vedanta',
    imageFocus: 'center',
    tradition: 'Uttara Mīmāṁsā (Vedānta) · Vyāsa / Bādarāyaṇa, Śaṅkara, Rāmānuja & Madhva',
    traditionHi: 'वेदान्त दर्शन · महर्षि बादरायण, आद्य शङ्कराचार्य, रामानुज व मध्वाचार्य',
    granth: 'Brahma Sūtra (Śārīraka Mīmāṁsā · 4 Adhyāyas · 555 Sūtras)',
    granthHi: 'ब्रह्मसूत्र (शारीरक मीमांसा · ४ अध्याय · ५५५ सूत्र)',
    era: 'c. 400 BCE–200 CE',
    verifiedSource: 'Verified Primary Sources: Bādarāyaṇa Brahma Sūtra (555 Sūtras), Ādi Śaṅkarācārya Brahma-Sūtra Bhāṣya (Catuḥsūtrī), Śrībhāṣya',
    verifiedSourceHi: 'प्रामाणिक स्रोत सत्यापित: महर्षि बादरायण ब्रह्मसूत्र (५५५ सूत्र), आद्य शङ्कराचार्य भाष्य (चतुःसूत्री) व श्रीभाष्य',
    sanskritDevanagari:
      'अथातो ब्रह्मजिज्ञासा ॥ १.१.१ ॥\nजन्माद्यस्य यतः ॥ १.१.२ ॥\nशास्त्रयोनित्वात् ॥ १.१.३ ॥\nतत्तु समन्वयात् ॥ १.१.४ ॥',
    sanskritTransliteration:
      'Athāto brahma-jijñāsā || 1.1.1 ||\nJanmādy asya yataḥ || 1.1.2 ||\nŚāstra-yonitvāt || 1.1.3 ||\nTat tu samanvayāt || 1.1.4 ||',
    translation:
      'Now, therefore, arises the inquiry into Brahman. Brahman is That from which the origin, sustenance, and dissolution of this cosmos proceed; who is the source of omniscient Scripture and established through the unified harmony (Samanvaya) of all Upaniṣadic texts.',
    translationHi:
      'अब (साधन-चतुष्टय सम्पन्न होने पर) ब्रह्म की जिज्ञासा की जाती है। जिससे इस समग्र विश्व की उत्पत्ति, स्थिति और प्रलय होता है, जो सर्वज्ञ शास्त्रों का उद्गम है तथा समस्त उपनिषदों के तात्पर्य-समन्वय (एकवाक्यता) से प्रतिपादित होता है—वही परब्रह्म है।',
    verseCount: 5,
    keyTerm: 'Catuḥsūtrī & Samanvaya (चतुःसूत्री व समन्वय)',
    keyTermHi: 'ब्रह्मसूत्र चतुःसूत्री एवं सर्व-उपनिषद् समन्वय',
    keyTermMeaning: 'The opening four sūtras uniting all Upaniṣadic revelations in One Infinite Consciousness-Reality.',
    keyTermMeaningHi: 'प्रथम चार सूत्रों द्वारा समस्त उपनिषदों के गूढ़ वाक्यों का एक अद्वितीय परब्रह्म में समन्वय।',
    essay: [
      'Known as the Nyāya-Prasthāna of India’s triple canon (Prasthānatrayī alongside the Upaniṣads and Bhagavad Gītā), Bādarāyaṇa Vyāsa’s 555 Brahma Sūtras arrange the philosophical insights of all Principal Upaniṣads into four chapters: Samanvaya (Harmony), Avirodha (Non-Contradiction), Sādhana (Means), and Phala (Liberation).',
      'Its celebrated opening Catuḥsūtrī (1.1.1–4) was immortalized by Ādi Śaṅkarācārya’s Advaita commentary, Rāmānujācārya’s Viśiṣṭādvaita Śrībhāṣya, and Madhvācārya’s Dvaita Bhāṣya—making Vedānta the towering synthesis of all six Darśanas.',
    ],
    essayHi: [
      'प्रस्थानत्रयी (उपनिषद्, ब्रह्मसूत्र, भगवद्गीता) का ‘न्याय-प्रस्थान’ कहलाने वाला महर्षि बादरायण का ब्रह्मसूत्र चार अध्यायों (समन्वय, अविरोध, साधन, फल) व ५५५ सूत्रों में सम्पूर्ण उपनिषद् दर्शन को पिरोता है।',
      'इसके प्रथम चार सूत्र ‘चतुःसूत्री’ नाम से विख्यात हैं। इन्हीं पर आद्य शङ्कराचार्य (अद्वैत), रामानुजाचार्य (विशिष्टाद्वैत) व मध्वाचार्य (द्वैत) ने विश्वविख्यात भाष्य रचे, तथा “अनावृत्तिः शब्दात्” (४.४.२२) में अपुनरावृत्ति मोक्ष की घोषणा हुई।',
    ],
    concepts: [
      {name: 'Sādhana Catuṣṭaya', gloss: 'Discrimination, dispassion, six mental virtues, and yearning for freedom qualifying one for Brahman inquiry.'},
      {name: 'Anāvṛttiḥ Śabdāt (4.4.22)', gloss: 'The closing declaration of final liberation—no return to the wheel of conditioned rebirth.'},
    ],
    conceptsHi: [
      {name: 'साधन-चतुष्टय (‘अथ’ शब्द का अर्थ)', gloss: 'नित्यानित्यवस्तुविवेक, वैराग्य, शमादि षट्-सम्पत्ति व मुमुक्षुत्व—ब्रह्मजिज्ञासा के चार अधिकारी गुण।'},
      {name: 'अनावृत्तिः शब्दात् (४.४.२२)', gloss: 'ब्रह्मसूत्र का अन्तिम महासूत्र—ब्रह्म-प्राप्ति के बाद पुनः संसार-बन्धन में न लौटने का आश्वासन।'},
    ],
    contemplation: 'Inquire directly beneath every shifting perception: “Who is this silent Awareness in which the entire cosmos appears?”',
    contemplationHi: 'प्रत्येक बदलते अनुभव के भीतर यह प्रश्न जगाएँ: “वह कौन-सी शाश्वत सत्ता है जिसमें यह समस्त ब्रह्माण्ड उदित और लीन होता है?”',
    relatedIds: ['vanmaya-darshana-mimamsa', 'vanmaya-darshana-yoga'],
    folioTitle: 'वेदान्त दर्शन · षड्दर्शन पत्र ६',
    folioTitleHi: 'वेदान्त दर्शन · बादरायण ब्रह्मसूत्रम्',
    chapterNumber: 'चतुःसूत्री · ५५५ ब्रह्मसूत्र',
  },
];

export const SHAD_DARSHANA_VERSES_MAP: Record<string, SacredVerse[]> = {
  [SHAD_DARSHANA_COMPLETE_ID]: [
    {
      id: 'sd-ov-1',
      verseNumber: 'सांख्यकारिका ३',
      section: 'षड्दर्शन महावाक्य (१–६)',
      sectionEn: 'Six Classical Schools Overview',
      sanskritDevanagari:
        'मूलप्रकृतिरविकृतिर्महदाद्याः प्रकृतिविकृतयः सप्त ।\nषोडशकस्तु विकारो न प्रकृतिर्न विकृतिः पुरुषः ॥ ३ ॥',
      sanskritTransliteration:
        'Mūla-prakṛtir avikṛtir mahad-ādyāḥ prakṛti-vikṛtayaḥ sapta |\nṢoḍaśakas tu vikāro na prakṛtir na vikṛtiḥ puruṣaḥ || 3 ||',
      translation:
        'Root Prakṛti is uncaused; seven evolutes are both cause and effect; sixteen are modifications; the conscious Witness Puruṣa is neither.',
      translationHi:
        'मूल प्रकृति अविकृत है; महदादि सात प्रकृति-विकृति दोनों हैं; सोलह केवल विकार हैं; तथा चेतन पुरुष न प्रकृति है न विकृति।',
    },
    {
      id: 'sd-ov-2',
      verseNumber: 'योगसूत्र १.२–३',
      section: 'षड्दर्शन महावाक्य (१–६)',
      sectionEn: 'Six Classical Schools Overview',
      sanskritDevanagari: 'योगश्चित्तवृत्तिनिरोधः ॥ १.२ ॥ तदा द्रष्टुः स्वरूपेऽवस्थानम् ॥ १.३ ॥',
      sanskritTransliteration: 'Yogaś citta-vṛtti-nirodhaḥ || 1.2 || Tadā draṣṭuḥ svarūpe’vasthānam || 1.3 ||',
      translation: 'Yoga is the stilling of the mind’s fluctuations. Then the Witness rests in its true nature.',
      translationHi: 'योग चित्त की वृत्तियों का निरोध है। तब द्रष्टा अपने वास्तविक स्वरूप में स्थित होता है।',
    },
    {
      id: 'sd-ov-3',
      verseNumber: 'न्यायसूत्र १.१.१',
      section: 'षड्दर्शन महावाक्य (१–६)',
      sectionEn: 'Six Classical Schools Overview',
      sanskritDevanagari:
        'प्रमाणप्रमेयसंशयप्रयोजनदृष्टान्तसिद्धान्तावयवतर्कनिर्णयवादजल्पवितण्डाहेत्वाभासच्छलजातिनिग्रहस्थानानां तत्त्वज्ञानान्निःश्रेयसाधिगमः ॥ १.१.१ ॥',
      sanskritTransliteration:
        'Pramāṇa-prameya-saṃśaya-prayojana-dṛṣṭānta-siddhāntāvayava-tarka-nirṇaya-vāda-jalpa-vitaṇḍā-hetvābhāsa-chala-jāti-nigrahasthānānāṃ tattva-jñānān niḥśreyasādhigamaḥ || 1.1.1 ||',
      translation: 'Through true knowledge of the sixteen categories of logic and debate, supreme liberation is attained.',
      translationHi: 'प्रमाण आदि सोलह पदार्थों के तत्त्वज्ञान से परम निःश्रेयस (मोक्ष) प्राप्त होता है।',
    },
    {
      id: 'sd-ov-4',
      verseNumber: 'वैशेषिकसूत्र १.१.२',
      section: 'षड्दर्शन महावाक्य (१–६)',
      sectionEn: 'Six Classical Schools Overview',
      sanskritDevanagari: 'यतोऽभ्युदयनिःश्रेयससिद्धिः स धर्मः ॥ १.१.२ ॥',
      sanskritTransliteration: 'Yato’bhyudaya-niḥśreyasa-siddhiḥ sa dharmaḥ || 1.1.2 ||',
      translation: 'That which accomplishes both worldly prosperity and supreme liberation is Dharma.',
      translationHi: 'जिससे अभ्युदय (लौकिक उन्नति) और निःश्रेयस (मोक्ष) दोनों की सिद्धि हो, वही धर्म है।',
    },
    {
      id: 'sd-ov-5',
      verseNumber: 'मीमांसासूत्र १.१.१–२',
      section: 'षड्दर्शन महावाक्य (१–६)',
      sectionEn: 'Six Classical Schools Overview',
      sanskritDevanagari: 'अथातो धर्मजिज्ञासा ॥ १.१.१ ॥ चोदनालक्षणोऽर्थो धर्मः ॥ १.१.२ ॥',
      sanskritTransliteration: 'Athāto dharma-jijñāsā || 1.1.1 || Codanā-lakṣaṇo’rtho dharmaḥ || 1.1.2 ||',
      translation: 'Now the inquiry into Dharma—the auspicious duty revealed by Vedic imperative.',
      translationHi: 'अब धर्म की जिज्ञासा है; वेद-चोदना से लक्षित कल्याणकारी कर्तव्य ही धर्म है।',
    },
    {
      id: 'sd-ov-6',
      verseNumber: 'ब्रह्मसूत्र १.१.१–२',
      section: 'षड्दर्शन महावाक्य (१–६)',
      sectionEn: 'Six Classical Schools Overview',
      sanskritDevanagari: 'अथातो ब्रह्मजिज्ञासा ॥ १.१.१ ॥ जन्माद्यस्य यतः ॥ १.१.२ ॥',
      sanskritTransliteration: 'Athāto brahma-jijñāsā || 1.1.1 || Janmādy asya yataḥ || 1.1.2 ||',
      translation: 'Now the inquiry into Brahman—from whom originate creation, sustenance, and dissolution of the cosmos.',
      translationHi: 'अब ब्रह्म की जिज्ञासा आरम्भ होती है—जिससे इस जगत् का जन्म, स्थिति और लय होता है।',
    },
  ],
  'vanmaya-darshana-sankhya': [
    {
      id: 'sk-1',
      verseNumber: 'सांख्यकारिका १ (दुःखत्रय जिज्ञासा)',
      section: 'सांख्यकारिका',
      sectionEn: 'Sāṅkhya Kārikā',
      sanskritDevanagari:
        'दुःखत्रयाभिघाताज्जिज्ञासा तदपघातके हेतौ ।\nदृष्टे सापार्था चेन्नैकान्त्यात्यन्ततोऽभावात् ॥ १ ॥',
      sanskritTransliteration:
        'Duḥkha-trayābhighātāj jijñāsā tad-apaghātake hetau |\nDṛṣṭe sāpārthā cen naikāntyātyantato’bhāvāt || 1 ||',
      translation:
        'Due to the affliction of threefold suffering, there arises an inquiry into the means of ending it. If visible worldly remedies are deemed sufficient, that fails because they lack certainty and finality.',
      translationHi:
        'आध्यात्मिक, आधिभौतिक व आधिदैविक—इन तीन प्रकार के दुःखों के आघात से उनके पूर्ण निवारण की जिज्ञासा जगती है। लौकिक उपाय इस जिज्ञासा को व्यर्थ नहीं करते, क्योंकि वे न निश्चित हैं और न स्थायी।',
    },
    {
      id: 'sk-3',
      verseNumber: 'सांख्यकारिका ३ (२५ तत्त्व)',
      section: 'सांख्यकारिका',
      sectionEn: 'Sāṅkhya Kārikā',
      sanskritDevanagari:
        'मूलप्रकृतिरविकृतिर्महदाद्याः प्रकृतिविकृतयः सप्त ।\nषोडशकस्तु विकारो न प्रकृतिर्न विकृतिः पुरुषः ॥ ३ ॥',
      sanskritTransliteration:
        'Mūla-prakṛtir avikṛtir mahad-ādyāḥ prakṛti-vikṛtayaḥ sapta |\nṢoḍaśakas tu vikāro na prakṛtir na vikṛtiḥ puruṣaḥ || 3 ||',
      translation:
        'Root Nature is uncreated; the seven beginning with Intellect are both cause and effect; the sixteen are modifications only; while Puruṣa is neither cause nor effect.',
      translationHi:
        'मूल प्रकृति किसी का कार्य नहीं; महदादि सात कारण व कार्य दोनों हैं; सोलह तत्त्व केवल विकार हैं; और चेतन पुरुष न प्रकृति है न विकृति।',
    },
    {
      id: 'sk-17',
      verseNumber: 'सांख्यकारिका १७ (पुरुष सिद्धि)',
      section: 'सांख्यकारिका',
      sectionEn: 'Sāṅkhya Kārikā',
      sanskritDevanagari:
        'सङ्घातपरार्थत्वात् त्रिगुणादिविपर्ययादधिष्ठानात् ।\nपुरुषोऽस्ति भोक्तृभावात् कैवल्यार्थं प्रवृत्तेश्च ॥ १७ ॥',
      sanskritTransliteration:
        'Saṅghāta-parārthatvāt triguṇādi-viparyayād adhiṣṭhānāt |\nPuruṣo’sti bhoktṛ-bhāvāt kaivalyārthaṃ pravṛtteś ca || 17 ||',
      translation:
        'Conscious Spirit (Puruṣa) exists because composite material structures serve another’s purpose, require an opposite beyond the three Guṇas, need a conscious presiding witness, imply an experiencer, and reveal universal striving for liberation.',
      translationHi:
        'संघात (शरीरादि रचना) किसी अन्य चेतन के लिए होने से, त्रिगुणातीत तत्त्व की अपेक्षा से, अधिष्ठाता होने से, भोक्ता भाव से और कैवल्य-प्रवृत्ति से चेतन पुरुष का अस्तित्व सिद्ध होता है।',
    },
    {
      id: 'sk-19',
      verseNumber: 'सांख्यकारिका १९ (साक्षी धर्म)',
      section: 'सांख्यकारिका',
      sectionEn: 'Sāṅkhya Kārikā',
      sanskritDevanagari:
        'तस्माच्च विपर्यासात् सिद्धं साक्षित्वमस्य पुरुषस्य ।\nकैवल्यं माध्यस्थ्यं द्रष्टृत्वमकर्तृभावश्च ॥ १९ ॥',
      sanskritTransliteration:
        'Tasmāc ca viparyāsāt siddhaṃ sākṣitvam asya puruṣasya |\nKaivalyaṃ mādhyasthyaṃ draṣṭṛtvam akartṛbhāvaś ca || 19 ||',
      translation:
        'From its radical distinction from Nature are proved Puruṣa’s nature as Witness (Sākṣī), solitary freedom (Kaivalya), neutrality, seership, and non-doership.',
      translationHi:
        'प्रकृति से भिन्न होने के कारण ही इस पुरुष का साक्षित्व, कैवल्य, माध्यस्थ्य (तटस्थता), द्रष्टापन तथा अकर्तापन सिद्ध होता है।',
    },
    {
      id: 'sk-64',
      verseNumber: 'सांख्यकारिका ६४ (नास्मि न मे)',
      section: 'सांख्यकारिका',
      sectionEn: 'Sāṅkhya Kārikā',
      sanskritDevanagari:
        'एवं तत्त्वाभ्यासान्नास्मि न मे नाहमित्यपरिशेषम् ।\nअविपरितं विशुद्धं केवलमुत्पद्यते ज्ञानम् ॥ ६४ ॥',
      sanskritTransliteration:
        'Evaṃ tattvābhyāsān nāsmi na me nāham ity apariśeṣam |\nAviparitaṃ viśuddhaṃ kevalam utpadyate jñānam || 64 ||',
      translation:
        'Thus from steady contemplation of the Tattvas arises pure, unerring, absolute knowledge: “I am not this body-mind, nothing here belongs to me, the ego is not I.”',
      translationHi:
        'इस प्रकार पच्चीस तत्त्वों के निरन्तर अभ्यास से “मैं यह जड़ रूप नहीं हूँ, यह मेरा नहीं है, मैं अहंकार नहीं हूँ”—ऐसा संशय-रहित, विशुद्ध कैवल्य ज्ञान उत्पन्न होता है।',
    },
  ],
  'vanmaya-darshana-yoga': yogaSutras195Data as unknown as SacredVerse[],
  'vanmaya-darshana-nyaya': [
    {
      id: 'ny-1-1',
      verseNumber: 'न्यायसूत्र १.१.१ (षोडश पदार्थ)',
      section: 'अध्याय १ · प्रमाण प्रकरण',
      sectionEn: 'Adhyāya 1 · Sixteen Categories',
      sanskritDevanagari:
        'प्रमाणप्रमेयसंशयप्रयोजनदृष्टान्तसिद्धान्तावयवतर्कनिर्णयवादजल्पवितण्डाहेत्वाभासच्छलजातिनिग्रहस्थानानां तत्त्वज्ञानान्निःश्रेयसाधिगमः ॥ १.१.१ ॥',
      sanskritTransliteration:
        'Pramāṇa-prameya-saṃśaya-prayojana-dṛṣṭānta-siddhāntāvayava-tarka-nirṇaya-vāda-jalpa-vitaṇḍā-hetvābhāsa-chala-jāti-nigrahasthānānāṃ tattva-jñānān niḥśreyasādhigamaḥ || 1.1.1 ||',
      translation:
        'Through accurate philosophical knowledge of the sixteen categories of valid inquiry and logic, supreme liberation (Niḥśreyasa) is realized.',
      translationHi:
        'प्रमाण आदि सोलह पदार्थों के यथार्थ तत्त्वज्ञान से परम निःश्रेयस (मोक्ष) की प्राप्ति होती है।',
    },
    {
      id: 'ny-1-2',
      verseNumber: 'न्यायसूत्र १.१.२ (अपवर्ग क्रम)',
      section: 'अध्याय १ · प्रमाण प्रकरण',
      sectionEn: 'Adhyāya 1 · Sixteen Categories',
      sanskritDevanagari:
        'दुःखजन्मप्रवृत्तिदोषमिथ्याज्ञानानामुत्तरोत्तरापाये तदनन्तरापायादपवर्गः ॥ १.१.२ ॥',
      sanskritTransliteration:
        'Duḥkha-janma-pravṛtti-doṣa-mithyājñānānām uttarottarāpāye tad-anantarāpāyād apavargaḥ || 1.1.2 ||',
      translation:
        'When false knowledge vanishes, defects cease; thereby conditioned activity stops, ending rebirth and suffering—yielding complete emancipation (Apavarga).',
      translationHi:
        'दुःख, जन्म, प्रवृत्ति, दोष और मिथ्याज्ञान—इनमें से प्रत्येक उत्तरोत्तर के नष्ट होने पर उसके अनन्तर पूर्व-पूर्व के नष्ट हो जाने से मोक्ष (अपवर्ग) प्राप्त होता है।',
    },
    {
      id: 'ny-1-3',
      verseNumber: 'न्यायसूत्र १.१.३ (चतुर्विध प्रमाण)',
      section: 'अध्याय १ · प्रमाण प्रकरण',
      sectionEn: 'Adhyāya 1 · Sixteen Categories',
      sanskritDevanagari: 'प्रत्यक्षानुमानोपमानशब्दाः प्रमाणानि ॥ १.१.३ ॥',
      sanskritTransliteration: 'Pratyakṣānumānopamāna-śabdāḥ pramāṇāni || 1.1.3 ||',
      translation: 'Perception (Pratyakṣa), inference (Anumāna), analogy (Upamāna), and authoritative testimony (Śabda) are the four valid means of knowledge.',
      translationHi: 'प्रत्यक्ष, अनुमान, उपमान और शब्द—ये चार यथार्थ ज्ञान के प्रमाण हैं।',
    },
    {
      id: 'ny-1-4',
      verseNumber: 'न्यायसूत्र १.१.४ (प्रत्यक्ष लक्षण)',
      section: 'अध्याय १ · प्रमाण प्रकरण',
      sectionEn: 'Adhyāya 1 · Sixteen Categories',
      sanskritDevanagari:
        'इन्द्रियार्थसन्निकर्षोत्पन्नं ज्ञानमव्यपदेश्यमव्यभिचारि व्यवसायात्मकं प्रत्यक्षम् ॥ १.१.४ ॥',
      sanskritTransliteration:
        'Indriyārtha-sannikarṣotpannaṃ jñānam avyapadeśyam avyabhicāri vyavasāyātmakaṃ pratyakṣam || 1.1.4 ||',
      translation:
        'Perception is that cognition arising from sense-object contact which is non-verbalized, unerring, and determinately ascertained.',
      translationHi:
        'इन्द्रिय और विषय के सन्निकर्ष से उत्पन्न होने वाला जो अव्यपदेश्य (शब्दरहित निर्विकल्प), अव्यभिचारी (भ्रमरहित) और निश्चयात्मक ज्ञान है, वही प्रत्यक्ष प्रमाण है।',
    },
    {
      id: 'ny-1-32',
      verseNumber: 'न्यायसूत्र १.१.३२ (पञ्चावयव न्याय)',
      section: 'अध्याय १ · तर्क-अवयव',
      sectionEn: 'Adhyāya 1 · Five-Member Syllogism',
      sanskritDevanagari: 'प्रतिज्ञाहेतूदाहरणोपनयनिगमनान्यवयवाः ॥ १.१.३२ ॥',
      sanskritTransliteration: 'Pratijñā-hetūdāharaṇopanaya-nigamanāny avayavāḥ || 1.1.32 ||',
      translation:
        'Thesis (Pratijñā), Reason (Hetu), Universal Example (Udāharaṇa), Application (Upanaya), and Conclusion (Nigamana) constitute the five limbs of sound syllogism.',
      translationHi:
        'प्रतिज्ञा, हेतु, उदाहरण, उपनय और निगमन—ये पाँच तार्किक न्याय-वाक्य के अवयव (अंग) हैं।',
    },
  ],
  'vanmaya-darshana-vaisheshika': [
    {
      id: 'vs-1-1',
      verseNumber: 'वैशेषिकसूत्र १.१.१–२ (धर्म लक्षण)',
      section: 'अध्याय १ · पदार्थ प्रकरण',
      sectionEn: 'Adhyāya 1 · Categories',
      sanskritDevanagari:
        'अथातो धर्मं व्याख्यास्यामः ॥ १ ॥\nयतोऽभ्युदयनिःश्रेयससिद्धिः स धर्मः ॥ २ ॥',
      sanskritTransliteration:
        'Athāto dharmaṃ vyākhyāsyāmaḥ || 1 ||\nYato’bhyudaya-niḥśreyasa-siddhiḥ sa dharmaḥ || 2 ||',
      translation:
        'Now we explain Dharma. Dharma is that from which accrue both material prosperity (Abhyudaya) and supreme spiritual beatitude (Niḥśreyasa).',
      translationHi:
        'अब हम धर्म की व्याख्या करेंगे। जिससे लौकिक उन्नति (अभ्युदय) और परम आध्यात्मिक कल्याण (निःश्रेयस) दोनों की सिद्धि हो, वही धर्म है।',
    },
    {
      id: 'vs-1-4',
      verseNumber: 'वैशेषिकसूत्र १.१.४ (षट्पदार्थ)',
      section: 'अध्याय १ · पदार्थ प्रकरण',
      sectionEn: 'Adhyāya 1 · Categories',
      sanskritDevanagari:
        'धर्मविशेषप्रसूताद् द्रव्यगुणकर्मसामान्यविशेषसमवायानां पदार्थानां साधर्म्यवैधर्म्याभ्यां तत्त्वज्ञानान्निःश्रेयसम् ॥ ४ ॥',
      sanskritTransliteration:
        'Dharma-viśeṣa-prasūtād dravya-guṇa-karma-sāmānya-viśeṣa-samavāyānāṃ padārthānāṃ sādharmya-vaidharmyābhyāṃ tattva-jñānān niḥśreyasam || 4 ||',
      translation:
        'Born of awakened Dharma, supreme liberation arises through discerning the similarities and distinctions among the six Padārthas: substance, quality, action, universal, particular, and inherence.',
      translationHi:
        'विशिष्ट धर्म से उत्पन्न द्रव्य, गुण, कर्म, सामान्य, विशेष और समवाय—इन छह पदार्थों के साधर्म्य व वैधर्म्य के तत्त्वज्ञान से निःश्रेयस (मोक्ष) प्राप्त होता है।',
    },
    {
      id: 'vs-1-5',
      verseNumber: 'वैशेषिकसूत्र १.१.५ (नव द्रव्य)',
      section: 'अध्याय १ · पदार्थ प्रकरण',
      sectionEn: 'Adhyāya 1 · Categories',
      sanskritDevanagari: 'पृथिव्यापस्तेजो वायुराकाशं कालो दिगात्मा मन इति द्रव्याणि ॥ ५ ॥',
      sanskritTransliteration: 'Pṛthivy āpas tejo vāyur ākāśaṃ kālo dig ātmā mana iti dravyāṇi || 5 ||',
      translation: 'Earth, Water, Fire, Air, Ether (Ākāśa), Time, Space, Self (Ātman), and Mind (Manas) are the nine fundamental substances.',
      translationHi: 'पृथ्वी, जल, तेज, वायु, आकाश, काल, दिक्, आत्मा और मन—ये नौ मूल द्रव्य हैं।',
    },
    {
      id: 'vs-4-1',
      verseNumber: 'वैशेषिकसूत्र ४.१.१ (नित्य अणु)',
      section: 'अध्याय ४ · परमाणु विज्ञान',
      sectionEn: 'Adhyāya 4 · Atomic Physics',
      sanskritDevanagari: 'सदकारणवन्नित्यम् ॥ ४.१.१ ॥',
      sanskritTransliteration: 'Sad akāraṇavan nityam || 4.1.1 ||',
      translation: 'That which exists (Sat) yet possesses no constituent material cause (such as the ultimate indivisible Paramāṇu) is eternal.',
      translationHi: 'जो सत् (अस्तित्ववान्) होते हुए भी किसी कारण से निर्मित नहीं है (अर्थात् अन्तिम अविभाज्य परमाणु), वह नित्य है।',
    },
    {
      id: 'vs-7-20',
      verseNumber: 'वैशेषिकसूत्र ७.१.२० (परिमण्डल अणु)',
      section: 'अध्याय ७ · परमाणु परिमाण',
      sectionEn: 'Adhyāya 7 · Atomic Measure',
      sanskritDevanagari: 'नित्यं परिमण्डलम् ॥ ७.१.२० ॥',
      sanskritTransliteration: 'Nityaṃ parimaṇḍalam || 7.1.20 ||',
      translation: 'The infinitesimal spherical magnitude (Parimaṇḍala) of the primal atoms is eternal and indestructible.',
      translationHi: 'सूक्ष्मतम परमाणुओं का ‘परिमण्डल’ (अणु) परिमाण नित्य और अविनाशी होता है।',
    },
  ],
  'vanmaya-darshana-mimamsa': [
    {
      id: 'mm-1-1',
      verseNumber: 'मीमांसासूत्र १.१.१–२ (धर्म जिज्ञासा)',
      section: 'अध्याय १ · धर्म प्रमाण',
      sectionEn: 'Adhyāya 1 · Dharma Inquiry',
      sanskritDevanagari:
        'अथातो धर्मजिज्ञासा ॥ १ ॥\nचोदनालक्षणोऽर्थो धर्मः ॥ २ ॥',
      sanskritTransliteration:
        'Athāto dharma-jijñāsā || 1 ||\nCodanā-lakṣaṇo’rtho dharmaḥ || 2 ||',
      translation:
        'Now begins the inquiry into Dharma. Dharma is that highest purposeful duty known exclusively through Vedic injunction.',
      translationHi:
        'अब धर्म की जिज्ञासा आरम्भ होती है। वेद-वाक्यों की प्रेरणा (चोदना) द्वारा लक्षित कल्याणकारी कर्तव्य ही धर्म है।',
    },
    {
      id: 'mm-1-4',
      verseNumber: 'मीमांसासूत्र १.१.४ (प्रत्यक्ष से परे धर्म)',
      section: 'अध्याय १ · धर्म प्रमाण',
      sectionEn: 'Adhyāya 1 · Dharma Inquiry',
      sanskritDevanagari:
        'सत्संप्रयोगे पुरुषस्येन्द्रियाणां बुद्धिजन्म तत्प्रत्यक्षमनिमित्तं विद्यमानोपलम्भनत्वात् ॥ ४ ॥',
      sanskritTransliteration:
        'Sat-saṃprayoge puruṣasyendriyāṇāṃ buddhi-janma tat pratyakṣam animittaṃ vidyamānopalambhanatvāt || 4 ||',
      translation:
        'Sense-perception apprehends only existing present physical objects, and therefore cannot alone adjudicate transcendent ethical Dharma.',
      translationHi:
        'इन्द्रियों का सन्निकर्ष केवल वर्तमान स्थूल वस्तु को ही ग्रहण करता है; अतः त्रिकालव्यापी धर्म के ज्ञान का वह पूर्ण साधन नहीं, इसके लिए शब्द प्रमाण अपेक्षित है।',
    },
    {
      id: 'mm-1-5',
      verseNumber: 'मीमांसासूत्र १.१.५ (नित्य शब्द)',
      section: 'अध्याय १ · शब्द नित्यता',
      sectionEn: 'Adhyāya 1 · Eternal Śabda',
      sanskritDevanagari:
        'औत्पत्तिकस्तु शब्दस्यार्थेन सम्बन्धस्तस्य ज्ञानमुपदेशोऽव्यतिरेकश्चार्थेऽनुपलब्धे तत्प्रमाणं बादरायणस्यानपेक्षत्वात् ॥ ५ ॥',
      sanskritTransliteration:
        'Autpattikas tu śabdasyārthena sambandhaḥ tasya jñānam upadeśo’vyatirekaś cārthe’nupalabdhe tat-pramāṇaṃ bādarāyaṇasyānapekṣatvāt || 5 ||',
      translation:
        'The connection of word and meaning is intrinsic and eternal; Vedic instruction is unerring and self-validating regarding truths beyond sensory reach.',
      translationHi:
        'शब्द और अर्थ का सम्बन्ध स्वाभाविक (नित्य) है; अतीन्द्रिय विषयों में वेद का उपदेश अव्यभिचारी और स्वतः प्रमाण है—ऐसा महर्षि बादरायण का भी मत है।',
    },
    {
      id: 'mm-1-2',
      verseNumber: 'मीमांसासूत्र १.२.१ (क्रियार्थता)',
      section: 'अध्याय १ · वाक्य समन्वय',
      sectionEn: 'Adhyāya 1 · Hermeneutics',
      sanskritDevanagari: 'आम्नायस्य क्रियार्थत्वादनानर्थक्यमतदर्थानां तस्मादनित्यमुच्यते ॥ १.२.१ ॥',
      sanskritTransliteration: 'Āmnāyasya kriyārthatvād anānarthakyam atad-arthānāṃ tasmād anityam ucyate || 1.2.1 ||',
      translation:
        'Because Scripture aims at purposeful right action (Kriyārtha), any passage that appears merely descriptive serves to inspire or clarify ethical action.',
      translationHi:
        'वेद का मुख्य तात्पर्य सार्थक कर्तव्य-कर्म की प्रेरणा देना है; अतः स्तुति-वाक्य (अर्थवाद) भी कर्म की महिमा बढ़ाने हेतु सार्थक हैं।',
    },
    {
      id: 'mm-2-1',
      verseNumber: 'मीमांसासूत्र २.१.५ (अपूर्व सिद्धान्त)',
      section: 'अध्याय २ · अपूर्व प्रकरण',
      sectionEn: 'Adhyāya 2 · Apūrva Potency',
      sanskritDevanagari: 'चोदना पुनरारम्भः ॥ २.१.५ ॥',
      sanskritTransliteration: 'Codanā punar ārambhaḥ || 2.1.5 ||',
      translation:
        'Sacred injunction initiates a subtle unseen causal efficacy (Apūrva) bridging transient action today with its future fruit.',
      translationHi:
        'विधि-वाक्य एक नूतन कर्मफल-जनक ‘अपूर्व’ शक्ति का आरम्भ करता है जो क्षणिक कर्म और भविष्य के फल के मध्य सेतु बनता है।',
    },
  ],
  'vanmaya-darshana-vedanta': [
    {
      id: 'bs-1-1',
      verseNumber: 'ब्रह्मसूत्र १.१.१ (ब्रह्मजिज्ञासा)',
      section: 'चतुःसूत्री (अध्याय १)',
      sectionEn: 'Catuḥsūtrī (Ch. 1)',
      sanskritDevanagari: 'अथातो ब्रह्मजिज्ञासा ॥ १.१.१ ॥',
      sanskritTransliteration: 'Athāto brahma-jijñāsā || 1.1.1 ||',
      translation: 'Now, therefore (after cultivating spiritual discrimination), begins the inquiry into Brahman.',
      translationHi: 'अब (साधन-चतुष्टय की सिद्धि के अनन्तर) परब्रह्म के स्वरूप को जानने की जिज्ञासा की जाती है।',
    },
    {
      id: 'bs-1-2',
      verseNumber: 'ब्रह्मसूत्र १.१.२ (तटस्थ लक्षण)',
      section: 'चतुःसूत्री (अध्याय १)',
      sectionEn: 'Catuḥsūtrī (Ch. 1)',
      sanskritDevanagari: 'जन्माद्यस्य यतः ॥ १.१.२ ॥',
      sanskritTransliteration: 'Janmādy asya yataḥ || 1.1.2 ||',
      translation: 'Brahman is That from whom proceed the birth, sustenance, and dissolution of this entire universe.',
      translationHi: 'जिस सर्वज्ञ सर्वशक्तिमान् चेतन तत्त्व से इस समग्र जगत् की उत्पत्ति, स्थिति और लय होता है, वही ब्रह्म है।',
    },
    {
      id: 'bs-1-3',
      verseNumber: 'ब्रह्मसूत्र १.१.३ (शास्त्रयोनित्व)',
      section: 'चतुःसूत्री (अध्याय १)',
      sectionEn: 'Catuḥsūtrī (Ch. 1)',
      sanskritDevanagari: 'शास्त्रयोनित्वात् ॥ १.१.३ ॥',
      sanskritTransliteration: 'Śāstra-yonitvāt || 1.1.3 ||',
      translation: 'Because Brahman is the supreme source of omniscient Scripture (and Scripture alone reveals Brahman).',
      translationHi: 'क्योंकि परब्रह्म ही समस्त ऋग्वेद आदि शास्त्रों का मूल कारण है, तथा शास्त्र ही ब्रह्म-ज्ञान के प्रमाण हैं।',
    },
    {
      id: 'bs-1-4',
      verseNumber: 'ब्रह्मसूत्र १.१.४ (समन्वय)',
      section: 'चतुःसूत्री (अध्याय १)',
      sectionEn: 'Catuḥsūtrī (Ch. 1)',
      sanskritDevanagari: 'तत्तु समन्वयात् ॥ १.१.४ ॥',
      sanskritTransliteration: 'Tat tu samanvayāt || 1.1.4 ||',
      translation: 'That Brahman is undeniably established as the ultimate import because all Upaniṣads harmonize in Him.',
      translationHi: 'परन्तु वह ब्रह्म समस्त वेदान्त वाक्यों के पूर्ण तात्पर्य-समन्वय (एकवाक्यता) से प्रतिपादित होता है।',
    },
    {
      id: 'bs-4-22',
      verseNumber: 'ब्रह्मसूत्र ४.४.२२ (अनावृत्ति मोक्ष)',
      section: 'फल पाद (अध्याय ४)',
      sectionEn: 'Phala Pāda (Ch. 4)',
      sanskritDevanagari: 'अनावृत्तिः शब्दादनावृत्तिः शब्दात् ॥ ४.४.२२ ॥',
      sanskritTransliteration: 'Anāvṛttiḥ śabdād anāvṛttiḥ śabdāt || 4.4.22 ||',
      translation: 'For the liberated Self there is no return to worldly bondage—so declares Scripture; indeed, no return.',
      translationHi: 'ब्रह्मज्ञानी मुक्त आत्माओं का पुनः जन्म-मरण चक्र में आवागमन नहीं होता—ऐसा श्रुति प्रमाणित करती है; निश्चय ही अनावृत्ति (परम मोक्ष) सिद्ध है।',
    },
  ],
};

export const SHAD_DARSHANA_COMPLETE_ENTRY: VanmayaEntry = {
  id: SHAD_DARSHANA_COMPLETE_ID,
  realm: 'vanmaya',
  indexLabel: 'D·01-06',
  title: 'Ṣaḍ Darśana — The Six Orthodox Philosophical Systems',
  titleHi: 'षड्दर्शन — सांख्य, योग, न्याय, वैशेषिक, मीमांसा व वेदान्त',
  subtitle: 'Complete classical Āstika systems: Sāṅkhya, Yoga, Nyāya, Vaiśeṣika, Pūrva Mīmāṁsā & Vedānta (Brahma Sūtras)',
  subtitleHi: 'कपिल का सांख्य, पतञ्जलि का योग, गौतम का न्याय, कणाद का वैशेषिक, जैमिनि की मीमांसा व बादरायण का वेदान्त',
  category: 'shad_darshana',
  categoryLabel: 'Ṣaḍ Darśana',
  categoryLabelHi: 'षड्दर्शन',
  readTime: '6 Systems · 31 Key Sūtras',
  imageUrl: '/src/assets/images/shad_darshana_pillars_1796032678095.webp',
  imageAlt: 'Six classical sandstone temple pillars illuminated beneath cosmic philosophy starlight',
  imageFocus: 'center',
  tradition: 'Ṣaḍ Darśana · Six Āstika Schools of Indian Philosophy',
  traditionHi: 'षड्दर्शन · छह आस्तिक भारतीय दर्शन सम्प्रदाय',
  granth: 'Sāṅkhya, Yoga, Nyāya, Vaiśeṣika, Pūrva Mīmāṁsā & Vedānta',
  granthHi: 'सांख्य, योग, न्याय, वैशेषिक, पूर्व मीमांसा व वेदान्त (ब्रह्मसूत्र)',
  era: 'c. 600 BCE–400 CE',
  verifiedSource: 'Verified Primary Sources: Sāṅkhya Kārikā, Yoga Sūtra, Nyāya Sūtra, Vaiśeṣika Sūtra, Mīmāṁsā Sūtra & Brahma Sūtra',
  verifiedSourceHi: 'प्रामाणिक स्रोत सत्यापित: सांख्यकारिका, योगसूत्र, न्यायसूत्र, वैशेषिकसूत्र, मीमांसासूत्र एवं बादरायण ब्रह्मसूत्र',
  sanskritDevanagari:
    'योगश्चित्तवृत्तिनिरोधः ॥ तदा द्रष्टुः स्वरूपेऽवस्थानम् ॥\nअथातो ब्रह्मजिज्ञासा ॥ जन्माद्यस्य यतः ॥',
  sanskritTransliteration:
    'Yogaś citta-vṛtti-nirodhaḥ || Tadā draṣṭuḥ svarūpe’vasthānam ||\nAthāto brahma-jijñāsā || Janmādy asya yataḥ ||',
  translation:
    'Yoga is the stilling of the fluctuations of the mind; then the Witness rests in its true nature. Now begins the inquiry into Brahman—from whom cosmic birth, sustenance, and dissolution arise.',
  translationHi:
    'योग चित्त की वृत्तियों का पूर्ण निरोध है; तब द्रष्टा अपने वास्तविक स्वरूप में स्थित होता है। अब उस परब्रह्म की जिज्ञासा आरम्भ होती है जिससे इस जगत् की उत्पत्ति, स्थिति और प्रलय होता है।',
  verseCount: 31,
  keyTerm: 'Pramāṇa, Viveka & Brahma-Jijñāsā (प्रमाण, विवेक व ब्रह्मजिज्ञासा)',
  keyTermHi: 'प्रमाण, विवेक एवं ब्रह्मजिज्ञासा',
  keyTermMeaning: 'Unified dialogue across ontology, meditative psychology, logic, atomic physics, hermeneutics, and non-dual Vedānta.',
  keyTermMeaningHi: 'सांख्य विवेक, योग समाधि, न्याय प्रमाण, कणाद परमाणुवाद, मीमांसा कर्तव्य और वेदान्त अद्वैत का समग्र समन्वय।',
  essay: [
    'India’s six classical orthodox schools (Ṣaḍ Darśana) pair into three luminous dialogues: Sāṅkhya–Yoga (25 cosmic principles & meditative mastery), Nyāya–Vaiśeṣika (rigorous logic & atomic ontology), and Pūrva–Uttara Mīmāṁsā (Dharma interpretation & non-dual Vedānta).',
  ],
  essayHi: [
    'भारतीय दर्शन के छह आस्तिक सम्प्रदाय तीन परस्पर पूरक युगलों में प्रतिष्ठित हैं: सांख्य-योग (तत्त्व-विवेक व समाधि विज्ञान), न्याय-वैशेषिक (तर्क-प्रमाण व परमाणु-भौतिकी), तथा पूर्व-उत्तर मीमांसा (धर्म-मीमांसा व ब्रह्मसूत्र वेदान्त)।',
  ],
  concepts: [],
  contemplation: 'Hold inquiry, observation, ethical clarity, and meditative silence together as one unified vision (Darśana).',
  contemplationHi: 'तर्क-शुद्धि, भौतिक सत्य, कर्तव्य-निष्ठा और ध्यानात्मक मौन को एक ही समग्र ‘दर्शन’ के रूप में आत्मसात् करें।',
  relatedIds: ['vanmaya-upanishads-complete', 'vanmaya-itihasa-complete', 'vanmaya-sutra-literature-complete'],
  folioTitle: 'षड्दर्शन महाकोष · ६ आस्तिक दर्शन',
  folioTitleHi: 'षड्दर्शन संहिता · छह आस्तिक दर्शन',
  chapterNumber: 'सांख्य, योग, न्याय, वैशेषिक, मीमांसा व वेदान्त',
};
