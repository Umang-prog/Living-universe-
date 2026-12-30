import type {SacredPada} from '../types/universe';

/**
 * Curated, scholarly pāda-by-pāda (line-by-line) literal arth mappings
 * for foundational Vedic, Upaniṣadic, and Gītā mantras.
 * Preserves authentic Sanskrit Devanagari and pairs each pāda directly
 * with its context-specific literal Hindi & English meaning + padārtha.
 */
export const CURATED_PADA_MAP: Record<string, SacredPada[]> = {
  // === ṚGVEDA ===
  'rv-1-1-1': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'अ॒ग्निमी॑ळे पु॒रोहि॑तं',
      transliteration: 'agnim īḷe purohitaṃ',
      arthHi: 'मैं यज्ञ के पुरोहित (अग्रणी संवाहक) अग्निदेव की स्तुति करता हूँ,',
      arthEn: 'I laud Agni, the foremost Priest placed at the front,',
      padarthaHi: 'अग्निम् — अग्निदेव की · ईळे — मैं स्तुति करता हूँ · पुरोहितम् — यज्ञ के अग्रणी पुरोहित',
      padarthaEn: 'agnim — Agni · īḷe — I praise · purohitam — foremost priest',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'य॒ज्ञस्य॑ दे॒वमृ॒त्विज॑म् ।',
      transliteration: 'yajñasya devam ṛtvijam |',
      arthHi: 'जो यज्ञ के दीप्तिमान् देव और प्रत्येक ऋतु में यजन करने वाले ऋत्विक् हैं,',
      arthEn: 'the radiant Deity and timely officiating minister of the sacrifice,',
      padarthaHi: 'यज्ञस्य — यज्ञ के · देवम् — प्रकाशमान देव · ऋत्विजम् — ऋतु-अनुकूल यजनकर्ता',
      padarthaEn: 'yajñasya — of sacrifice · devam — shining deity · ṛtvijam — seasonal priest',
    },
    {
      padaLabel: 'Pāda 3',
      padaLabelHi: 'पाद ३',
      sanskrit: 'होता॑रं रत्न॒धात॑मम् ॥ १ ॥',
      transliteration: 'hotāraṃ ratnadhātamam || 1 ||',
      arthHi: 'जो देवों का आवाहन करने वाले होता और श्रेष्ठतम रत्नों (ऐश्वर्य) के धारक-प्रदाता हैं।',
      arthEn: 'the Invoker (Hotṛ) and supreme bestower of treasures.',
      padarthaHi: 'होतारम् — देवों के आह्वाता · रत्नधातमम् — सर्वाधिक रत्न धारण व प्रदान करने वाले',
      padarthaEn: 'hotāram — invoker · ratnadhātamam — supreme bestower of wealth',
    },
  ],
  'rv-1-1-2': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'अ॒ग्निः पूर्वे॑भि॒र्ऋषि॑भि॒रीड्यो॒ नूत॑नैरु॒त ।',
      transliteration: 'agniḥ pūrvebhir ṛṣibhir īḍyo nūtanair uta |',
      arthHi: 'अग्निदेव प्राचीन ऋषियों द्वारा भी स्तुत्य रहे हैं और नवीन ऋषियों द्वारा भी स्तुति के योग्य हैं;',
      arthEn: 'Agni is worthy of praise by the ancient seers and likewise by the seers of today;',
      padarthaHi: 'पूर्वेभिः ऋषिभिः — प्राचीन ऋषियों द्वारा · ईड्यः — स्तुत्य · नूतनैः उत — और नवीन ऋषियों द्वारा',
      padarthaEn: 'pūrvebhiḥ ṛṣibhiḥ — by ancient seers · īḍyaḥ — praiseworthy · nūtanaiḥ — by new seers',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'स दे॒वाँ एह व॑क्षति ॥ २ ॥',
      transliteration: 'sa devām̐ eha vakṣati || 2 ||',
      arthHi: 'वे अग्निदेव दिव्य देवताओं को इस यज्ञ में यहाँ ले आएँ।',
      arthEn: 'may He convey the shining Devas hither to this offering.',
      padarthaHi: 'सः — वे (अग्नि) · देवान् — देवताओं को · आ इह वक्षति — यहाँ ले आएँ',
      padarthaEn: 'saḥ — he · devān — the gods · ā iha vakṣati — may bring hither',
    },
  ],
  'rv-3-62-10': [
    {
      padaLabel: 'Vyāhṛti',
      padaLabelHi: 'महाव्याहृति',
      sanskrit: 'ॐ भूर्भुवः॒ सुवः॑ ।',
      transliteration: 'Oṃ bhūr bhuvaḥ suvaḥ |',
      arthHi: 'ॐ — प्राणस्वरूप (भूः), दुःखनाशक (भुवः) और सुखस्वरूप (स्वः) परमात्मा का ध्यान करते हुए,',
      arthEn: 'Om — across Earth (bhūḥ), Atmosphere (bhuvaḥ), and Heaven (suvaḥ),',
      padarthaHi: 'भूः — प्राण-आधार · भुवः — क्लेशहर्ता · स्वः — आनन्द-प्रकाश',
      padarthaEn: 'bhūḥ — earth/vitality · bhuvaḥ — midspace · suvaḥ — celestial light',
    },
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'तत्स॑वि॒तुर्वरे॑ण्यं',
      transliteration: 'tat savitur vareṇyaṃ',
      arthHi: 'उस सृष्टि-उत्पादक सविता देव के वरण करने योग्य (श्रेष्ठतम)',
      arthEn: 'that most excellent, adorable splendor of the Divine Sun (Savitṛ)',
      padarthaHi: 'तत् — उस · सवितुः — सविता देव के · वरेण्यम् — सर्वश्रेष्ठ वरण योग्य',
      padarthaEn: 'tat — that · savituḥ — of Savitṛ · vareṇyam — most excellent',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'भर्गो॑ दे॒वस्य॑ धीमहि ।',
      transliteration: 'bhargo devasya dhīmahi |',
      arthHi: 'पापनाशक दिव्य तेज का हम ध्यान (धारण) करते हैं;',
      arthEn: 'radiant spiritual effulgence of the shining Deity we meditate upon;',
      padarthaHi: 'भर्गः — पापनाशक दिव्य तेज · देवस्य — प्रकाशमान देव के · धीमहि — हम ध्यान करें',
      padarthaEn: 'bhargaḥ — radiant light · devasya — of the Deity · dhīmahi — we meditate upon',
    },
    {
      padaLabel: 'Pāda 3',
      padaLabelHi: 'पाद ३',
      sanskrit: 'धियो॒ यो नः॑ प्रचो॒दया॑त् ॥',
      transliteration: 'dhiyo yo naḥ pracodayāt ||',
      arthHi: 'जो हमारी बुद्धियों को सन्मार्ग और ऋत की ओर प्रेरित करें।',
      arthEn: 'may He illumine and inspire our intellects toward truth.',
      padarthaHi: 'धियः — बुद्धियों को · यः — जो (सविता) · नः — हमारी · प्रचोदयात् — सन्मार्ग पर प्रेरित करें',
      padarthaEn: 'dhiyaḥ — intellects · yaḥ — who · naḥ — our · pracodayāt — may inspire',
    },
  ],

  // === ŚUKLA YAJURVEDA (VĀJASANEYI SAṀHITĀ) ===
  'yv-1-1': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'इ॒षे त्वो॒र्जे त्वा॑ वा॒यव॑ स्थ',
      transliteration: 'iṣe tvorje tvā vāyava stha',
      arthHi: 'अन्न-रस की प्राप्ति के लिए तुम्हें और प्राण-ऊर्जा (बल) के लिए तुम्हें ग्रहण करता हूँ; तुम वायु के समान गतिशील व प्राणवान् हो।',
      arthEn: 'Thee for nourishment, thee for vital strength; ye are like the swift, life-giving winds.',
      padarthaHi: 'इषे — अन्न हेतु · त्वा — तुम्हें · ऊर्जे — बल/ऊर्जा हेतु · वायवः स्थ — तुम वायु-सदृश गतिशील हो',
      padarthaEn: 'iṣe — for food · tvā — thee · ūrje — for vigor · vāyavaḥ stha — ye are winds',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'दे॒वो व॑: सवि॒ता प्रार्प॑यतु॒ श्रेष्ठ॑तमाय॒ कर्म॑णे',
      transliteration: 'devo vaḥ savitā prārpayatu śreṣṭhatamāya karmaṇe',
      arthHi: 'प्रकाशमान प्रेरक सविता देव तुम सबको सर्वश्रेष्ठ यज्ञीय कर्म के लिए प्रवृत्त (प्रेरित) करें।',
      arthEn: 'May the radiant Impeller Savitṛ dedicate and impel you to the most noble sacred work.',
      padarthaHi: 'देवः सविता — प्रेरक सविता देव · वः — तुम्हें · प्रार्पयतु — प्रेरित करें · श्रेष्ठतमाय कर्मणे — श्रेष्ठतम कर्म हेतु',
      padarthaEn: 'devaḥ savitā — Lord Savitṛ · vaḥ — you · prārpayatu — impel · śreṣṭhatamāya karmaṇe — to noblest work',
    },
    {
      padaLabel: 'Pāda 3',
      padaLabelHi: 'पाद ३',
      sanskrit: 'आप्या॑यध्व मघ्न्या॒ इन्द्रा॑य भा॒गं प्र॒जाव॑तीरनमी॒वा अ॑य॒क्ष्मा',
      transliteration: 'āpyāyadhvam aghnyā indrāya bhāgaṃ prajāvatīr anamīvā ayakṣmā',
      arthHi: 'हे अहिंसनीय (अघ्न्या) गौओ! तुम इन्द्र के हव्य-भाग हेतु पुष्ट होओ—उत्तम संतति से युक्त, रोगरहित और क्षय-व्याधि से मुक्त रहो।',
      arthEn: 'Grow full and prosperous, O inviolable kine, as Indra’s share—rich in offspring, free from sickness and wasting disease.',
      padarthaHi: 'आप्यायध्वम् — पुष्ट होओ · अघ्न्याः — अवध्य गौएँ · प्रजावतीः — संततियुक्त · अनमीवाः अयक्ष्माः — नीरोग व क्षयमुक्त',
      padarthaEn: 'āpyāyadhvam — flourish · aghnyāḥ — inviolable cows · anamīvāḥ — disease-free',
    },
    {
      padaLabel: 'Pāda 4',
      padaLabelHi: 'पाद ४',
      sanskrit: 'मा व॑ स्ते॒न ई॑शत॒ माघश॑ᳪसो ध्रु॒वा अ॒स्मिन् गोप॑तौ स्यात ब॒ह्वीर्यज॑मानस्य प॒शून्पा॑हि ॥ १ ॥',
      transliteration: 'mā va stena īśata māghaśaṃso dhruvā asmin gopatau syāta bahvīr yajamānasya paśūn pāhi || 1 ||',
      arthHi: 'तुम पर न कोई चोर शासन करे और न कोई पापी; तुम बहुसंख्यक होकर इस गोपति (यजमान) के पास दृढ़ता से स्थिर रहो। हे प्रभो! यजमान के पशुधन की रक्षा करो।',
      arthEn: 'Let neither thief nor evildoer have power over you; abide numerous and steadfast with this guardian of cattle. Protect the herds of the sacrificer.',
      padarthaHi: 'मा स्तेनः ईशत — चोर का वश न चले · मा अघशंसः — न पापी का · ध्रुवाः स्यात — स्थिर रहो · पशून् पाहि — पशुओं की रक्षा करो',
      padarthaEn: 'mā stenaḥ — no thief · aghaśaṃsaḥ — wicked one · dhruvāḥ — steadfast · paśūn pāhi — guard the cattle',
    },
  ],
  'yv-1-2': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'वसो॑: प॒वित्र॑मसि॒ द्यौ॑रसि पृथि॒व्य॒सि मात॒रिश्व॑नो घ॒र्मो॒ऽसि वि॒श्वधा॑ असि ।',
      transliteration: 'vasoḥ pavitram asi dyaur asi pṛthivy asi mātariśvano gharmo’si viśvadhā asi |',
      arthHi: 'तुम वसु (धन/यज्ञ) के पवित्रक हो; तुम द्युलोक स्वरूप हो, पृथिवी स्वरूप हो; तुम वायु (मातरिश्वा) के तेज-घर्म और सबको धारण करने वाले (विश्वधा) हो।',
      arthEn: 'Thou art the purifier of wealth; thou art heaven, thou art earth; thou art the radiant warmth of Mātariśvan (Wind) and the sustainer of all.',
      padarthaHi: 'वसोः पवित्रम् — वसु का शोधक · द्यौः असि — द्युलोक हो · पृथिवी असि — पृथ्वी हो · विश्वधा असि — सबके धारक हो',
      padarthaEn: 'vasoḥ pavitram — purifier of Vasu · dyauḥ — sky · pṛthivī — earth · viśvadhā — all-sustaining',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'पर॒मेण॒ धाम्ना॒ दृᳪह॑स्व॒ मा ह्वा॒र्मा ते॑ य॒ज्ञप॑तिर्ह्वार्षीत् ॥ २ ॥',
      transliteration: 'parameṇa dhāmnā dṛṃhasva mā hvār mā te yajñapatir hvārṣīt || 2 ||',
      arthHi: 'परम तेजस्वी धाम से सुदृढ़ हो जाओ; न तुम कभी विचलित (कुटिल) हो और न तुम्हारा यज्ञपति यजमान कभी डगमगाए।',
      arthEn: 'Be made firm by the highest radiance; waver not, nor let thy Lord of Sacrifice ever falter.',
      padarthaHi: 'परमेण धाम्ना — परम तेज द्वारा · दृंहस्व — सुदृढ़ हो · मा ह्वार् — विचलित न हो · यज्ञपतिः — यजमान',
      padarthaEn: 'parameṇa dhāmnā — by supreme light · dṛṃhasva — be firm · mā hvār — waver not',
    },
  ],
  'yv-1-3': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'वसो॑: प॒वित्र॑मसि श॒तधा॑रं॒ वसो॑: प॒वित्र॑मसि स॒हस्र॑धारम् ।',
      transliteration: 'vasoḥ pavitram asi śatadhāraṃ vasoḥ pavitram asi sahasradhāram |',
      arthHi: 'तुम वसु (यज्ञीय रस) के सौ धाराओं वाले पवित्रक हो; तुम वसु के सहस्र धाराओं वाले परम शोधक हो।',
      arthEn: 'Thou art the hundred-streamed purifier of Vasu; thou art the thousand-streamed purifier of Vasu.',
      padarthaHi: 'शतधारम् — सौ धाराओं वाला · सहस्रधारम् — सहस्र धाराओं वाला · पवित्रम् असि — पवित्रक हो',
      padarthaEn: 'śatadhāram — hundred-streamed · sahasradhāram — thousand-streamed · pavitram — purifier',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'दे॒वस्त्वा॑ सवि॒ता पु॑नातु॒ वसो॑: प॒वित्रे॑ण श॒तधा॑रेण सु॒प्वा काम॑धुक्षः ॥ ३ ॥',
      transliteration: 'devas tvā savitā punātu vasoḥ pavitreṇa śatadhāreṇa supvā kāmadhukṣaḥ || 3 ||',
      arthHi: 'सविता देव तुम्हें वसु के सौ-धारा वाले पवित्रक से शुद्ध करें; सुपावन होकर तुम समस्त शुभ कामनाओं को दुहने (पूर्ण करने) वाली बनो।',
      arthEn: 'May divine Savitṛ purify thee with the hundred-streamed strainer of Vasu; well-purified, yield every noble wish.',
      padarthaHi: 'देवः सविता — सविता देव · त्वा पुनातु — तुम्हें पवित्र करें · कामधुक्षः — कामनाओं की पूरक',
      padarthaEn: 'punātu — may purify · supvā — well-cleansed · kāmadhukṣaḥ — fulfilling wishes',
    },
  ],
  'yv-1-4': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'सा वि॒श्वायु॒: सा वि॒श्वक॑र्मा॒ सा वि॒श्वधा॑याः ।',
      transliteration: 'sā viśvāyuḥ sā viśvakarmā sā viśvadhāyāḥ |',
      arthHi: 'वह (यज्ञ-शक्ति/गौ) सबको आयु देने वाली (विश्वायु), समस्त कर्मों की साधिका (विश्वकर्मा) और सम्पूर्ण विश्व का पोषण करने वाली (विश्वधाया) है।',
      arthEn: 'She is all-life-giving (Viśvāyu), all-working (Viśvakarmā), and all-sustaining (Viśvadhāyā).',
      padarthaHi: 'विश्वायुः — सर्व-आयुदात्री · विश्वकर्मा — सर्वकर्मसाधिका · विश्वधायाः — विश्व की पोषिका',
      padarthaEn: 'viśvāyuḥ — all-life · viśvakarmā — all-action · viśvadhāyāḥ — all-nourishing',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'इन्द्र॑स्य त्वा भा॒गᳪ सोमे॒नात॑नच्मि॒ विष्णो॑ ह॒व्यᳪ र॑क्ष ॥ ४ ॥',
      transliteration: 'indrasya tvā bhāgaṃ somenātanacmi viṣṇo havyaṃ rakṣa || 4 ||',
      arthHi: 'इन्द्र के भाग स्वरूप तुम्हें मैं सोम-रस से अभिसिंचित (जमाता/संस्कारित) करता हूँ; हे सर्वव्यापक विष्णो! इस हव्य की रक्षा कीजिए।',
      arthEn: 'As Indra’s portion I curdle and consecrate thee with Soma; O all-pervading Viṣṇu, guard this sacred oblation.',
      padarthaHi: 'इन्द्रस्य भागम् — इन्द्र का भाग · सोमेन आतनच्मि — सोम से संस्कारित करता हूँ · विष्णो हव्यं रक्ष — हे विष्णु, हव्य की रक्षा करें',
      padarthaEn: 'indrasya bhāgam — Indra’s share · somena — with Soma · viṣṇo havyaṃ rakṣa — O Viṣṇu, protect the offering',
    },
  ],
  'yv-1-5': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'अग्ने॑ व्रतपते व्र॒तं च॑रिष्यामि॒ तच्छ॑केयं॒ तन्मे॑ राध्यताम् ।',
      transliteration: 'agne vratapate vrataṃ cariṣyāmi tac chakeyam tan me rādhyatām |',
      arthHi: 'हे व्रतों के अधिपति अग्निदेव! मैं इस पावन व्रत का आचरण करूँगा; मुझमें इसके निर्वाह की सामर्थ्य हो और यह व्रत मेरे लिए सिद्ध हो।',
      arthEn: 'O Agni, Lord of Vows, I shall observe this sacred vow; may I have strength for it, and may it be fulfilled for me.',
      padarthaHi: 'अग्ने व्रतपते — हे व्रतपति अग्नि · व्रतं चरिष्यामि — व्रत का पालन करूँगा · तत् शकेयम् — समर्थ हो सकूँ · मे राध्यताम् — मेरे लिए सिद्ध हो',
      padarthaEn: 'agne vratapate — O Agni Lord of Vows · vrataṃ cariṣyāmi — I observe the vow · rādhyatām — may it succeed',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'इ॒दम॒हमनृ॑तात्स॒त्यमुपै॑मि ॥ ५ ॥',
      transliteration: 'idam aham anṛtāt satyam upaimi || 5 ||',
      arthHi: 'इस समय मैं असत्य (अनृत) को त्यागकर परम सत्य (ऋत) की शरण में प्रवेश करता हूँ।',
      arthEn: 'Here and now I step forth from falsehood (anṛta) unto Truth (satya).',
      padarthaHi: 'इदम् अहम् — इस क्षण मैं · अनृतात् — असत्य से · सत्यम् उपैमि — सत्य को प्राप्त होता हूँ',
      padarthaEn: 'idam aham — here I · anṛtāt — from untruth · satyam upaimi — enter into Truth',
    },
  ],
  'yv-16-1': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'नम॑स्ते रुद्र म॒न्यव॑ उ॒तो त॒ इष॑वे॒ नमः॑ ।',
      transliteration: 'namas te rudra manyava uto ta iṣave namaḥ |',
      arthHi: 'हे रुद्रदेव! आपके तेजस्वी क्रोध (न्याय-मन्यु) को नमस्कार है, और आपके अमोघ बाण को भी नमस्कार है।',
      arthEn: 'Salutations, O Rudra, to Thy fierce righteous wrath, and salutations also to Thy swift arrow.',
      padarthaHi: 'नमः ते — तुम्हें नमस्कार · रुद्र मन्यवे — हे रुद्र, आपके मन्यु (तेज) को · उतो ते इषवे — और आपके बाण को',
      padarthaEn: 'namaḥ te — homage to thee · manyave — to wrath · iṣave — to the arrow',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'बा॒हुभ्या॑मु॒त ते॒ नमः॑ ॥ १६.१ ॥',
      transliteration: 'bāhubhyām uta te namaḥ || 16.1 ||',
      arthHi: 'तथा आपकी दोनों पराक्रमी भुजाओं को बारम्बार नमस्कार है।',
      arthEn: 'And salutations unto both Thy mighty arms.',
      padarthaHi: 'बाहुभ्याम् — दोनों भुजाओं को · उत ते नमः — और तुम्हें नमस्कार',
      padarthaEn: 'bāhubhyām — to both arms · uta te namaḥ — and homage to thee',
    },
  ],
  'yv-34-1': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'यज्जाग्र॑तो दू॒रमु॒दैति॒ दैवं॒',
      transliteration: 'yaj jāgrato dūram udaiti daivaṃ',
      arthHi: 'जो दिव्य मन जाग्रत् मनुष्य के शरीर से बहुत दूर तक (विचार-गति से) निकल जाता है,',
      arthEn: 'That divine mind which journeys afar from one who is awake,',
      padarthaHi: 'यत् — जो · जाग्रतः — जागते हुए व्यक्ति के · दूरम् उदैति — दूर तक जाता है · दैवम् — दिव्य मन',
      padarthaEn: 'jāgrataḥ — of the waking · dūram udaiti — goes afar · daivam — divine',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'तदु॑ सु॒प्तस्य॒ तथै॒वैति॑ ।',
      transliteration: 'tad u suptasya tathaivaiti |',
      arthHi: 'और वही सुप्तावस्था में सोए हुए व्यक्ति के भीतर उसी प्रकार लौट आता है (सूक्ष्म में विचरता है),',
      arthEn: 'and likewise returns within one who lies asleep,',
      padarthaHi: 'तत् उ — और वही · सुप्तस्य — सोए हुए के · तथा एव एति — वैसे ही लौटता/जाता है',
      padarthaEn: 'suptasya — of the sleeping · tathā eva eti — likewise returns',
    },
    {
      padaLabel: 'Pāda 3',
      padaLabelHi: 'पाद ३',
      sanskrit: 'दू॒र॒ङ्ग॒मं ज्योति॑षां॒ ज्योति॒रेकं॒',
      transliteration: 'dūraṅgamaṃ jyotiṣāṃ jyotir ekaṃ',
      arthHi: 'जो अत्यन्त दूरगामी है और समस्त इन्द्रिय-ज्योतियों की एकमात्र मूल ज्योति (प्रकाशक) है,',
      arthEn: 'far-ranging, the singular Light of all sensory lights,',
      padarthaHi: 'दूरङ्गमम् — दूर तक जाने वाला · ज्योतिषाम् ज्योतिः एकम् — समस्त प्रकाशों की एक ज्योति',
      padarthaEn: 'dūraṅgamam — far-traveling · jyotiṣām jyotiḥ — light of lights',
    },
    {
      padaLabel: 'Pāda 4',
      padaLabelHi: 'पाद ४',
      sanskrit: 'तन्मे॒ मनः॑ शि॒वस॑ङ्क॒ल्पम॑स्तु ॥ ३४.१ ॥',
      transliteration: 'tan me manaḥ śiva-saṅkalpam astu || 34.1 ||',
      arthHi: 'वह मेरा मन कल्याणकारी, शुभ संकल्पों से युक्त हो।',
      arthEn: 'may that mind of mine be filled with auspicious, benevolent resolve.',
      padarthaHi: 'तत् मे मनः — वह मेरा मन · शिवसङ्कल्पम् अस्तु — कल्याणकारी संकल्प वाला हो',
      padarthaEn: 'tat me manaḥ — that mind of mine · śiva-saṅkalpam astu — be of auspicious resolve',
    },
  ],
  'yv-36-17': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'ॐ द्यौः शान्तिरन्तरिक्षं॒ शान्तिः॑ पृथिवी शान्ति॒रापः॒ शान्ति॒रोष॑धयः॒ शान्तिः॑ ।',
      transliteration: 'Om dyauḥ śāntir antarikṣaṃ śāntiḥ pṛthivī śāntir āpaḥ śāntir oṣadhayaḥ śāntiḥ |',
      arthHi: 'द्युलोक में शान्ति हो, अन्तरिक्ष में शान्ति हो, पृथ्वी पर शान्ति हो, जलों में शान्ति हो और औषधियों में शान्ति हो।',
      arthEn: 'May peace abide in the heavens, peace in the mid-space, peace upon the earth, peace in the waters, and peace in the healing herbs.',
      padarthaHi: 'द्यौः — द्युलोक · अन्तरिक्षम् — आकाश · पृथिवी — धरती · आपः — जल · ओषधयः — औषधियाँ',
      padarthaEn: 'dyauḥ — sky · antarikṣam — space · pṛthivī — earth · āpaḥ — waters · oṣadhayaḥ — herbs',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'वन॒स्पत॑यः॒ शान्ति॒र्विश्वे॑ दे॒वाः शान्ति॒र्ब्रह्म॒ शान्तिः॒ सर्वं॒ शान्तिः॒ शान्ति॑रेव॒ शान्तिः॒ सा मा॒ शान्ति॑रेधि ॥',
      transliteration: 'vanaspatayaḥ śāntir viśve devāḥ śāntir brahma śāntiḥ sarvaṃ śāntiḥ śāntir eva śāntiḥ sā mā śāntir edhi ||',
      arthHi: 'वनस्पतियों में शान्ति हो, समस्त देवगणों में शान्ति हो, परब्रह्म में शान्ति हो, सम्पूर्ण जगत् में शान्ति हो; शान्ति ही शान्ति व्याप्त रहे और वह परम शान्ति मुझे भी प्राप्त हो।',
      arthEn: 'Peace in the forests, peace in all divine powers, peace in Brahman, peace in everything; may peace alone be peace, and may that very peace come unto me.',
      padarthaHi: 'वनस्पतयः — वृक्ष-वनस्पति · विश्वे देवाः — समस्त देव · ब्रह्म — परब्रह्म · सा मा शान्तिः एधि — वह शान्ति मुझे प्राप्त हो',
      padarthaEn: 'vanaspatayaḥ — trees · viśve devāḥ — all gods · brahma — Brahman · sā mā śāntir edhi — may that peace reach me',
    },
    {
      padaLabel: 'Pāda 3',
      padaLabelHi: 'पाद ३',
      sanskrit: 'ॐ शान्तिः॒ शान्तिः॒ शान्तिः॑ ॥',
      transliteration: 'Om śāntiḥ śāntiḥ śāntiḥ ||',
      arthHi: 'ॐ आधिदैविक, आधिभौतिक और आध्यात्मिक—तीनों तापों की पूर्ण शान्ति हो।',
      arthEn: 'Om — peace in the cosmic, ecological, and inner realms alike.',
      padarthaHi: 'त्रिवार शान्तिः — आधिदैविक, आधिभौतिक एवं आध्यात्मिक त्रिविध शान्ति',
      padarthaEn: 'threefold śāntiḥ — cosmic, physical, and inner peace',
    },
  ],

  // === KṚṢṆA YAJURVEDA (TAITTIRĪYA SAṀHITĀ) ===
  'kyv-1-1-1': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'इ॒षे त्वो॒र्जे त्वा॑ वा॒यव॑ स्थ',
      transliteration: 'iṣe tvorje tvā vāyava stha',
      arthHi: 'अन्न-रस की प्राप्ति के लिए तुम्हें और प्राण-ऊर्जा के लिए तुम्हें ग्रहण करता हूँ; तुम वायु रूप प्राण-शक्तियाँ हो।',
      arthEn: 'For nourishment thee, for vital energy thee; you are the vital wind-powers.',
      padarthaHi: 'इषे — अन्न हेतु · ऊर्जे — ऊर्जा/बल हेतु · त्वा — तुम्हें · वायवः स्थ — तुम वायु-स्वरूप हो',
      padarthaEn: 'iṣe — for food · ūrje — for energy · vāyavaḥ stha — ye are wind-powers',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'दे॒वो व॑: सवि॒ता प्रार्प॑यतु॒ श्रेष्ठ॑तमाय॒ कर्म॑णः ॥ १.१.१ ॥',
      transliteration: 'devo vaḥ savitā prārpayatu śreṣṭhatamāya karmaṇaḥ || 1.1.1 ||',
      arthHi: 'दिव्य सविता देव तुम सबको सर्वश्रेष्ठ यज्ञीय कर्म की सिद्धि के लिए प्रेरित करें।',
      arthEn: 'May divine Savitṛ impel you onward to the most excellent sacred work.',
      padarthaHi: 'देवः सविता — सविता देव · वः — तुम्हें · प्रार्पयतु — प्रेरित करें · श्रेष्ठतमाय कर्मणे — श्रेष्ठतम कर्म हेतु',
      padarthaEn: 'devaḥ savitā — divine Savitṛ · prārpayatu — impel · śreṣṭhatamāya karmaṇe — noblest work',
    },
  ],
  'kyv-4-5-8': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'नमः॑ श॒म्भवा॑य च मयो॒भवा॑य च॒',
      transliteration: 'namaḥ śambhavāya ca mayobhavāya ca',
      arthHi: 'जो पारलौकिक शान्ति-सुख के उद्गम (शम्भव) और ऐहिक कल्याण के प्रदाता (मयोभव) हैं, उन्हें नमस्कार है;',
      arthEn: 'Salutations to the source of spiritual peace (Śambhava) and the spring of earthly bliss (Mayobhava);',
      padarthaHi: 'शम्भवाय — शान्ति-सुख के उद्गम को · मयोभवाय — सुख-प्रदाता को · नमः — नमस्कार',
      padarthaEn: 'śambhavāya — source of peace · mayobhavāya — source of delight',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'नमः॑ शङ्क॒राय॑ च मयस्क॒राय॑ च॒',
      transliteration: 'namaḥ śaṅkarāya ca mayaskarāya ca',
      arthHi: 'जो प्रत्यक्ष कल्याण करने वाले (शङ्कर) और आनन्द की रचना करने वाले (मयस्कर) हैं, उन्हें नमस्कार है;',
      arthEn: 'salutations to the direct bestower of welfare (Śaṅkara) and creator of joy (Mayaskara);',
      padarthaHi: 'शङ्कराय — कल्याणकर्ता को · मयस्कराय — आनन्द-विधाता को',
      padarthaEn: 'śaṅkarāya — maker of peace · mayaskarāya — maker of bliss',
    },
    {
      padaLabel: 'Pāda 3',
      padaLabelHi: 'पाद ३',
      sanskrit: 'नमः॑ शि॒वाय॑ च शि॒वत॑राय च ॥',
      transliteration: 'namaḥ śivāya ca śivatarāya ca ||',
      arthHi: 'उन परम मंगलमय शिव को और उनसे भी अधिक पावन करने वाले शिवतर परमात्मा को नमस्कार है।',
      arthEn: 'salutations to the auspicious Śiva and to the supremely purifying Śivatara.',
      padarthaHi: 'शिवाय — मंगलस्वरूप शिव को · शिवतराय — परम-कल्याणकारी को',
      padarthaEn: 'śivāya — the auspicious one · śivatarāya — the most auspicious',
    },
  ],
  'kyv-1-1-3': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'ॐ अग्ने॑ नय सु॒पथा॑ रा॒ये अ॒स्मान्विश्वा॑नि देव व॒युना॑नि वि॒द्वान् ।',
      transliteration: 'Om agne naya supathā rāye asmān viśvāni deva vayunāni vidvān |',
      arthHi: 'हे सर्वज्ञ अग्निदेव! आप हमारे समस्त कर्मों और ज्ञान-मार्गों को जानने वाले हैं; अतः हमें कल्याण व आध्यात्मिक ऐश्वर्य के सन्मार्ग से आगे ले चलिए।',
      arthEn: 'O Agni, all-knowing luminous Lord who knows all our deeds and paths, lead us along the righteous path toward true felicity.',
      padarthaHi: 'अग्ने — हे अग्निदेव · नय — ले चलिए · सुपथा — सन्मार्ग से · राये — कल्याण/ऐश्वर्य हेतु · विश्वानि वयुनानि विद्वान् — समस्त कर्म-पथों के ज्ञाता',
      padarthaEn: 'agne — O Agni · naya — lead · supathā — by the good path · rāye — to felicity · vayunāni vidvān — knower of all ways',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'यु॒यो॒ध्य॑स्मज्जु॑हुरा॒णमेनो॒ भूयि॑ष्ठां ते॒ नम॑ उक्तिं विधेम ॥',
      transliteration: 'yuyodhy asmaj juhurāṇam eno bhūyiṣṭhāṃ te nama uktiṃ vidhema ||',
      arthHi: 'हमसे कुटिल और भटकाने वाले पाप (दोष) को दूर हटाइए; हम आपको बारम्बार अनन्य नमस्कार-वचन अर्पित करते हैं।',
      arthEn: 'Ward off from us every crooked, misleading sin; unto Thee we offer our fullest words of reverent salutation.',
      padarthaHi: 'युयोधि — दूर कीजिए · अस्मत् — हमसे · जुहुराणम् एनः — कुटिल पाप को · भूयिष्ठां नमः उक्तिं विधेम — बारम्बार नमस्कार-वचन अर्पित करते हैं',
      padarthaEn: 'yuyodhi — remove · juhurāṇam enaḥ — crooked sin · bhūyiṣṭhāṃ nama uktim — abundant words of homage',
    },
  ],

  // === UPANIṢADS ===
  'isha-shanti': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'ॐ पूर्णमदः पूर्णमिदं',
      transliteration: 'Om pūrṇam adaḥ pūrṇam idaṃ',
      arthHi: 'ॐ — वह परब्रह्म (अदः) सर्वथा पूर्ण है और यह प्रत्यक्ष दृश्य जगत् (इदम्) भी पूर्ण है;',
      arthEn: 'Om — That transcendent Brahman is infinite wholeness, and this manifest cosmos is also wholeness;',
      padarthaHi: 'अदः — वह परब्रह्म · पूर्णम् — परिपूर्ण है · इदम् — यह जगत्',
      padarthaEn: 'adaḥ — That · pūrṇam — whole · idam — this',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'पूर्णात्पूर्णमुदच्यते ।',
      transliteration: 'pūrṇāt pūrṇam udacyate |',
      arthHi: 'उस पूर्ण (परब्रह्म) से ही यह पूर्ण (सृष्टि) प्रकट होता है।',
      arthEn: 'from that Whole arises this Whole.',
      padarthaHi: 'पूर्णात् — पूर्ण से · पूर्णम् — पूर्ण · उदच्यते — उत्पन्न/प्रकट होता है',
      padarthaEn: 'pūrṇāt — from the Whole · udacyate — emanates',
    },
    {
      padaLabel: 'Pāda 3',
      padaLabelHi: 'पाद ३',
      sanskrit: 'पूर्णस्य पूर्णमादाय पूर्णमेवावशिष्यते ॥',
      transliteration: 'pūrṇasya pūrṇam ādāya pūrṇam evāvaśiṣyate ||',
      arthHi: 'उस पूर्ण में से पूर्ण को निकाल लेने पर भी पूर्ण ही शेष रहता है।',
      arthEn: 'Taking the Whole from the Whole, the Whole alone remains.',
      padarthaHi: 'पूर्णस्य — पूर्ण का · पूर्णम् आदाय — पूर्ण ग्रहण करके · पूर्णम् एव अवशिष्यते — पूर्ण ही शेष रहता है',
      padarthaEn: 'ādāya — taking away · eva avaśiṣyate — alone remains',
    },
    {
      padaLabel: 'Pāda 4',
      padaLabelHi: 'पाद ४',
      sanskrit: 'ॐ शान्तिः शान्तिः शान्तिः ॥',
      transliteration: 'Om śāntiḥ śāntiḥ śāntiḥ ||',
      arthHi: 'ॐ त्रिविध (आधिदैविक, आधिभौतिक, आध्यात्मिक) तापों की शान्ति हो।',
      arthEn: 'Om Peace, Peace, Peace.',
      padarthaHi: 'शान्तिः — त्रिविध तापों की शान्ति',
      padarthaEn: 'śāntiḥ — threefold peace',
    },
  ],
  'isha-1': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'ॐ ईशा वास्यमिदँ सर्वं यत्किञ्च जगत्यां जगत् ।',
      transliteration: 'Om īśā vāsyam idaṃ sarvaṃ yat kiñca jagatyāṃ jagat |',
      arthHi: 'इस गतिशील ब्रह्माण्ड में जो कुछ भी जड़-चेतन जगत् है, वह सब का सब परमेश्वर से व्याप्त (आच्छादित) है।',
      arthEn: 'All this—whatsoever moves within this ever-moving universe—is enveloped and indwelt by the Supreme Lord.',
      padarthaHi: 'ईशा — ईश्वर द्वारा · वास्यम् — व्याप्त/आच्छादित · इदं सर्वम् — यह सब · जगत्यां जगत् — गतिशील संसार में जो कुछ है',
      padarthaEn: 'īśā — by the Lord · vāsyam — enveloped · jagatyāṃ jagat — moving world',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'तेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम् ॥ १ ॥',
      transliteration: 'tena tyaktena bhuñjīthā mā gṛdhaḥ kasya svid dhanam || 1 ||',
      arthHi: 'अतः त्यागभाव (अनासक्ति) के साथ इसका उपभोग करो; लोभ मत करो, क्योंकि यह धन वास्तव में किसका है? (किसी का नहीं, केवल ईश्वर का)।',
      arthEn: 'Therefore enjoy through renunciation; do not covet, for whose indeed is wealth?',
      padarthaHi: 'तेन त्यक्तेन — उस त्यागभाव से · भुञ्जीथाः — उपभोग करो · मा गृधः — लोभ न करो · कस्य स्वित् धनम् — धन किसका है?',
      padarthaEn: 'tyaktena — through renunciation · bhuñjīthāḥ — enjoy · mā gṛdhaḥ — covet not · kasya svid dhanam — whose is wealth?',
    },
  ],

  // === BHAGAVAD GĪTĀ ===
  'bg-2-47': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।',
      transliteration: 'karmaṇy evādhikāras te mā phaleṣu kadācana |',
      arthHi: 'तेरा अधिकार केवल कर्तव्य-कर्म करने में ही है, उसके फलों में कभी नहीं।',
      arthEn: 'Your right is to action alone, and never at any time to its fruits.',
      padarthaHi: 'कर्मणि एव — केवल कर्म में · अधिकारः ते — तुम्हारा अधिकार है · मा फलेषु कदाचन — फलों में कभी नहीं',
      padarthaEn: 'karmaṇi eva — in action alone · adhikāraḥ — right · mā phaleṣu — never in fruits',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥ २.४७ ॥',
      transliteration: 'mā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi || 2.47 ||',
      arthHi: 'तू कर्मफल का हेतु (लोभी कर्ता) मत बन, और तेरी आसक्ति अकर्म (कर्म त्याग) में भी न हो।',
      arthEn: 'Let not the fruit of action be your motive, nor let your attachment be to inaction.',
      padarthaHi: 'मा कर्मफलहेतुः भूः — कर्मफल की कामना का हेतु न बन · मा ते सङ्गः अस्तु अकर्मणि — अकर्मण्यता में भी आसक्ति न हो',
      padarthaEn: 'mā hetuḥ bhūḥ — be not motivated by fruit · mā saṅgaḥ akarmaṇi — nor attached to inaction',
    },
  ],

  // === SĀMAVEDA ===
  'sv-1-1-1': [
    {
      padaLabel: 'Pāda 1',
      padaLabelHi: 'पाद १',
      sanskrit: 'अग्न॒ आ या॑हि वी॒तये॑ गृणा॒नो ह॒व्यदा॑तये ।',
      transliteration: 'Agna ā yāhi vītaye gṛṇāno havyadātaye |',
      arthHi: 'हे पावक अग्निदेव! हमारी स्तुतियों द्वारा आहूत होकर, हव्य ग्रहण करने तथा यज्ञ-रसास्वादन के लिए पधारिए;',
      arthEn: 'O Agni, lauded by our chants, come hither to the sacred feast to receive the oblations;',
      padarthaHi: 'अग्ने — हे अग्नि · आ याहि — आइए · वीतये — आस्वादन हेतु · गृणानः — स्तुति किए जाते हुए · हव्यदातये — हव्य-दान हेतु',
      padarthaEn: 'agne — O Agni · ā yāhi — come · gṛṇānaḥ — praised · havyadātaye — for offering',
    },
    {
      padaLabel: 'Pāda 2',
      padaLabelHi: 'पाद २',
      sanskrit: 'नि होता॑ सत्सि ब॒र्हिषि॑ ॥ १.१.१ ॥',
      transliteration: 'Ni hotā satsi barhiṣi || 1.1.1 ||',
      arthHi: 'और यज्ञ की कुशा रूपी वेदी (बर्हिः) पर मुख्य होता के रूप में विराजमान होइए।',
      arthEn: 'take thy seat as the foremost invoking Priest (Hotṛ) upon the sacred strewn grass.',
      padarthaHi: 'नि सत्सि — विराजमान होइए · होता — मुख्य आह्वाता पुरोहित · बर्हिषि — कुश-आसन पर',
      padarthaEn: 'ni satsi — sit down · hotā — priest · barhiṣi — on the sacred grass',
    },
  ],
};

/**
 * Normalize Sanskrit Devanagari by removing Vedic accent marks, whitespace,
 * and punctuation so curated pādas can also match entry-level hero mantras
 * whose IDs differ from verse IDs (e.g., `vanmaya-yajurveda` hero Śānti Pāṭha).
 */
export function normalizeSanskritFingerprint(text: string): string {
  return text
    .replace(/[\u0951-\u0954\u1CD0-\u1CFF\uA8E0-\uA8FF]/g, '')
    .replace(/[ॐ\s।॥|0-9०-९.,;:\-—()[\]ᳪꣳ]/g, '')
    .slice(0, 28);
}

const FINGERPRINT_INDEX: Map<string, SacredPada[]> = new Map();
for (const padas of Object.values(CURATED_PADA_MAP)) {
  const joined = padas.map((p) => p.sanskrit).join('');
  const fp = normalizeSanskritFingerprint(joined);
  if (fp.length >= 10) {
    FINGERPRINT_INDEX.set(fp, padas);
  }
}

export function lookupCuratedPadas(id: string | undefined, sanskrit: string): SacredPada[] | null {
  if (id && CURATED_PADA_MAP[id]) {
    return CURATED_PADA_MAP[id];
  }
  const fp = normalizeSanskritFingerprint(sanskrit);
  if (fp.length >= 10 && FINGERPRINT_INDEX.has(fp)) {
    return FINGERPRINT_INDEX.get(fp)!;
  }
  return null;
}
