import type {
  ArchiveEntry,
  RealmType,
  ScienceEntry,
  VanmayaEntry,
} from '../types/universe';
import {
  BRAHMANA_ARANYAKA_COMPLETE_ID,
} from './brahmanaAranyaka';
import {
  ITIHASA_COMPLETE_ID,
} from './itihasa';
import {
  SHAD_DARSHANA_COMPLETE_ID,
} from './shadDarshana';
import {
  SUTRA_LITERATURE_COMPLETE_ID,
} from './sutraLiterature';
import {
  UPANISHADS_COMPLETE_ID,
} from './upanishads';
import {
  VEDANGAS_COMPLETE_ID,
} from './vedangas';
import {
  VEDAS_ARANYAKAS_COMPLETE_ID,
} from './vedas';
import {
  YOGA_TANTRA_COMPLETE_ID,
} from './yogaTantra';

export interface DualLensTopicBridge {
  id: string;
  indexLabel: string;
  titleEn: string;
  titleHi: string;
  questionEn: string;
  questionHi: string;
  bridgeNoteEn: string;
  bridgeNoteHi: string;
  vanmayaEntryId: string;
  scienceEntryId: string;
  vanmayaAngleEn: string;
  vanmayaAngleHi: string;
  scienceAngleEn: string;
  scienceAngleHi: string;
}

export interface DualLensResolvedTopic {
  bridge: DualLensTopicBridge;
  vanmayaEntry: VanmayaEntry;
  scienceEntry: ScienceEntry;
  /** Preserve the exact sub-entry if the user launched Dual-Lens while inside a Vāṇmaya sub-granth */
  selectedSourceEntry?: ArchiveEntry;
}

/**
 * Curated scholarly Dual-Lens pairings across the Living Universe archive.
 * Each topic preserves complete methodological integrity: Vāṇmaya is presented
 * through authentic primary Sanskrit/darśana sources, while Science is presented
 * through peer-reviewed empirical physics, cosmology, neuroscience, and biology.
 */
export const DUAL_LENS_TOPICS: DualLensTopicBridge[] = [
  {
    id: 'dual-origin-vacuum',
    indexLabel: 'DL·01',
    titleEn: 'The Primordial Ground & Quantum Vacuum',
    titleHi: 'आदि मूलतत्त्व एवं क्वांटम निर्वात',
    questionEn: 'Is apparent emptiness truly barren, or is it the most fertile substrate of existence?',
    questionHi: 'क्या दिखने वाला शून्य वास्तव में रिक्त है, अथवा वही सृष्टि का सबसे ऊर्जावान आधार है?',
    bridgeNoteEn:
      'Vedic cosmogony (Nāsadīya Sūkta, Ṛgveda 10.129) contemplates existence before duality ("neither non-being nor being"); Quantum Field Theory measures a non-zero vacuum brimming with Casimir forces and zero-point fluctuations.',
    bridgeNoteHi:
      'वैदिक नासदीय सूक्त (ऋग्वेद १०.१२९) द्वैत से पूर्व के आदि आधार का चिन्तन करता है; वहीं क्वांटम फील्ड थ्योरी शून्य-बिन्दु ऊर्जा और कैसिमिर बल के माध्यम से निर्वात की सक्रियता मापती है।',
    vanmayaEntryId: VEDAS_ARANYAKAS_COMPLETE_ID,
    scienceEntryId: 'science-quantum-vacuum',
    vanmayaAngleEn: 'Ṛgveda Nāsadīya Sūkta & Ṛta cosmic order',
    vanmayaAngleHi: 'ऋग्वेद नासदीय सूक्त व ऋत ब्रह्माण्डीय व्यवस्था',
    scienceAngleEn: 'Zero-point energy, Casimir effect & QED vacuum',
    scienceAngleHi: 'शून्य-बिन्दु ऊर्जा, कैसिमिर प्रभाव व QED निर्वात',
  },
  {
    id: 'dual-consciousness-brain',
    indexLabel: 'DL·02',
    titleEn: 'Witnessing Awareness & The Predictive Brain',
    titleHi: 'साक्षी चैतन्य एवं पूर्वानुमान मस्तिष्क',
    questionEn: 'How does the mind construct a stable sense of self and inner experience?',
    questionHi: 'मन आत्म-बोध और अनुभव की निरन्तर धारा का निर्माण कैसे करता है?',
    bridgeNoteEn:
      'The 108 Upaniṣads investigate the Turīya witness behind waking, dreaming, and deep sleep; computational neuroscience models how cortical hierarchies and the Default Mode Network continuously infer self and world.',
    bridgeNoteHi:
      'उपनिषद् जाग्रत्, स्वप्न और सुषुप्ति के पार स्थित साक्षी चैतन्य (तुरीय) की मीमांसा करते हैं; वहीं तंत्रिका विज्ञान बताता है कि प्रमस्तिष्क नेटवर्क अनुभव और आत्म-मॉडल का अनुमान कैसे लगाता है।',
    vanmayaEntryId: UPANISHADS_COMPLETE_ID,
    scienceEntryId: 'science-predictive-brain',
    vanmayaAngleEn: 'Māṇḍūkya & Bṛhadāraṇyaka inquiry into Ātman',
    vanmayaAngleHi: 'माण्डूक्य व बृहदारण्यक में आत्म-चेतना मीमांसा',
    scienceAngleEn: 'Predictive coding, cortical loops & DMN dynamics',
    scienceAngleHi: 'पूर्वानुमान कोडिंग, कॉर्टिकल लूप व DMN गतिशीलता',
  },
  {
    id: 'dual-nonlocality-darshana',
    indexLabel: 'DL·03',
    titleEn: 'Interconnected Reality & Quantum Non-Locality',
    titleHi: 'अद्वैत सम्बन्ध एवं क्वांटम गैर-स्थानिकता',
    questionEn: 'Are distant parts of the universe fundamentally separate, or deeply correlated?',
    questionHi: 'क्या ब्रह्माण्ड के दूरस्थ कण पूर्णतः पृथक् हैं, या वे गहरे सहसम्बन्ध से जुड़े हैं?',
    bridgeNoteEn:
      'Ṣaḍ Darśana schools—from Vaiśeṣika atomism to Advaita Vedānta—debate substance, causality, and non-dual unity; Bell’s Theorem and Aspect’s experiments experimentally rule out local hidden variables.',
    bridgeNoteHi:
      'षड्दर्शन (वैशेषिक परमाणुवाद से अद्वैत वेदान्त तक) कारणता और एकत्व पर विचार करते हैं; बेल प्रमेय और क्वांटम उलझाव के प्रयोग स्थानीय पृथक्ता की सीमाएँ सिद्ध करते हैं।',
    vanmayaEntryId: SHAD_DARSHANA_COMPLETE_ID,
    scienceEntryId: 'science-quantum-entanglement',
    vanmayaAngleEn: 'Six Darśanas on substance, causality & unity',
    vanmayaAngleHi: 'षड्दर्शन में द्रव्य, कारणता और एकत्व का विवेचन',
    scienceAngleEn: 'Bell inequalities, entanglement & non-local correlations',
    scienceAngleHi: 'बेल असमानता, क्वांटम उलझाव व गैर-स्थानिक सहसम्बन्ध',
  },
  {
    id: 'dual-geometry-morphogenesis',
    indexLabel: 'DL·04',
    titleEn: 'Sacred Proportion & Biological Morphogenesis',
    titleHi: 'शुल्व ज्यामिति एवं जैव आकारजनन',
    questionEn: 'How do simple mathematical rules generate harmonious form across altars and living organisms?',
    questionHi: 'सरल गणितीय नियम वेदियों और जीवित प्राणियों में सुसंगत आकृतियाँ कैसे रचते हैं?',
    bridgeNoteEn:
      'Baudhāyana and Āpastamba Śulba Sūtras formalize geometric transformations (a² + b² = c², circle-square equivalence) for ritual architecture; developmental biology uncovers Turing reaction-diffusion and auxin spiral phyllotaxis.',
    bridgeNoteHi:
      'बौधायन शुल्व सूत्र ज्यामितीय रचनाओं व अनुपातों का सूत्रबद्ध वर्णन करते हैं; वहीं आधुनिक जीवविज्ञान ट्यूरिंग प्रतिरूप और ऑक्सिन सर्पिल द्वारा जीवों के आकारजनन को स्पष्ट करता है।',
    vanmayaEntryId: SUTRA_LITERATURE_COMPLETE_ID,
    scienceEntryId: 'science-morphogenesis',
    vanmayaAngleEn: 'Śulba Sūtra cord geometry & precise construction',
    vanmayaAngleHi: 'शुल्व सूत्र रज्जु ज्यामिति व आनुपातिक रचना',
    scienceAngleEn: 'Turing patterns, phyllotaxis & self-organization',
    scienceAngleHi: 'ट्यूरिंग प्रतिरूप, स्वर्णिम सर्पिल व स्वतः-संगठन',
  },
  {
    id: 'dual-time-spacetime',
    indexLabel: 'DL·05',
    titleEn: 'Cosmic Timekeeping & Relativistic Spacetime',
    titleHi: 'वेदाङ्ग ज्योतिष एवं आपेक्षिक दिक्-काल',
    questionEn: 'How do we measure time, celestial cycles, and the architecture of space itself?',
    questionHi: 'समय के चक्रों, आकाशीय गतियों और दिक्-काल की संरचना को कैसे समझा जाता है?',
    bridgeNoteEn:
      'The Six Vedāṅgas (especially Lagadha’s Jyotiṣa, Piṅgala’s Chandas, and Pāṇini’s grammar) establish rigorous cyclic astronomy and formal combinatorics; General Relativity describes spacetime curvature and gravitational lensing.',
    bridgeNoteHi:
      'षड्वेदाङ्ग (ज्योतिष, छन्द और व्याकरण) कालगणना और खगोलीय चक्रों का सूक्ष्म गणित रचते हैं; सामान्य सापेक्षता दिक्-काल की वक्रता व गुरुत्वीय लेंसिंग को उद्घाटित करती है।',
    vanmayaEntryId: VEDANGAS_COMPLETE_ID,
    scienceEntryId: 'science-spacetime-lensing',
    vanmayaAngleEn: 'Vedāṅga Jyotiṣa cycles, prosody & formal precision',
    vanmayaAngleHi: 'वेदाङ्ग ज्योतिष कालगणना, छन्द व व्याकरण सटीकता',
    scienceAngleEn: 'Einsteinian curvature, geodesics & gravitational lensing',
    scienceAngleHi: 'आइंस्टीन वक्रता, जियोडेसिक्स व गुरुत्वीय लेंसिंग',
  },
  {
    id: 'dual-prana-bioenergetics',
    indexLabel: 'DL·06',
    titleEn: 'Breath, Inner Fire & Cellular Bioenergetics',
    titleHi: 'प्राण-तत्त्व एवं कोशिकीय जैव-ऊर्जा',
    questionEn: 'What sustains the continuous metabolic flame of a living organism?',
    questionHi: 'जीवित शरीर में ऊर्जा और प्राण के निरन्तर प्रवाह को कौन-सी प्रक्रियाएँ संचालित करती हैं?',
    bridgeNoteEn:
      'Śiva Svarodaya and Vijñāna Bhairava map subtle respiratory rhythms (prāṇa, iḍā-piṅgalā) and somatic stillness; biochemistry traces life’s energy currency to mitochondrial proton gradients and ATP synthase turbines.',
    bridgeNoteHi:
      'शिव स्वरोदय और विज्ञान भैरव श्वास लय, प्राण और शरीर-चेतना का सूक्ष्म अध्ययन करते हैं; वहीं जैवरसायन माइटोकॉन्ड्रियल प्रोटॉन प्रवणता और ATP ऊर्जा चक्र को मापता है।',
    vanmayaEntryId: YOGA_TANTRA_COMPLETE_ID,
    scienceEntryId: 'science-cellular-energetics',
    vanmayaAngleEn: 'Svarodaya breath rhythms & Vijñāna Bhairava',
    vanmayaAngleHi: 'स्वरोदय श्वास-लय एवं विज्ञान भैरव धारणाएँ',
    scienceAngleEn: 'Mitochondrial chemiosmosis & ATP synthase motors',
    scienceAngleHi: 'माइटोकॉन्ड्रियल प्रोटॉन प्रवणता व ATP ऊर्जा संश्लेषण',
  },
  {
    id: 'dual-yajna-cosmic-web',
    indexLabel: 'DL·07',
    titleEn: 'Reciprocal Cosmos & The Filamentary Web',
    titleHi: 'यज्ञ-चक्र एवं ब्रह्माण्डीय तन्तु-जाल',
    questionEn: 'How do large-scale cosmic exchanges bind matter, light, and structure across vast scales?',
    questionHi: 'विराट् ब्रह्माण्ड में ऊर्जा, पदार्थ और संरचना का परस्पर विनिमय किस महाजाल में बँधा है?',
    bridgeNoteEn:
      'Brāhmaṇa and Āraṇyaka treatises frame Yajña as cosmic reciprocity and dynamic sustenance ("Caraiveti" — keep moving forward); observational cosmology maps galaxies distributed along dark-matter filaments spanning hundreds of megaparsecs.',
    bridgeNoteHi:
      'ब्राह्मण व आरण्यक ग्रन्थ यज्ञ को ब्रह्माण्डीय सह-अस्तित्व और सतत गति ("चरैवेति") के रूप में देखते हैं; खगोलिकी आकाशगंगाओं को विशाल डार्क-मैटर तन्तु-जाल में बँधा दिखाती है।',
    vanmayaEntryId: BRAHMANA_ARANYAKA_COMPLETE_ID,
    scienceEntryId: 'science-cosmic-web',
    vanmayaAngleEn: 'Aitareya & Śatapatha cosmic reciprocity',
    vanmayaAngleHi: 'ऐतरेय व शतपथ ब्राह्मण में सृष्टि-यज्ञ चक्र',
    scienceAngleEn: 'Dark matter filaments, voids & supercluster nodes',
    scienceAngleHi: 'डार्क मैटर तन्तु, महाशून्य व आकाशगंगा समूह',
  },
  {
    id: 'dual-dharma-psychology',
    indexLabel: 'DL·08',
    titleEn: 'Moral Choice, Memory & Human Psychology',
    titleHi: 'धर्म-विवेक, स्मृति एवं मानव मनोविज्ञान',
    questionEn: 'How do memory, impulse, and ethical discernment govern human action under pressure?',
    questionHi: 'स्मृति, आवेग और विवेक कठिन परिस्थितियों में मानव के निर्णय को कैसे दिशा देते हैं?',
    bridgeNoteEn:
      'Itihāsa epics—Rāmāyaṇa, Mahābhārata, and the Bhagavad Gītā—examine ethical clarity, emotional mastery, and steadiness of mind; cognitive neuroscience studies synaptic engrams, systems consolidation, and prefrontal-amygdala control.',
    bridgeNoteHi:
      'इतिहास महाकाव्य (रामायण, महाभारत, भगवद्गीता) संकट के समय विवेक और स्थितप्रज्ञता की परीक्षा करते हैं; संज्ञानात्मक विज्ञान सिनेप्टिक एनग्राम और मस्तिष्कीय नियंत्रण की व्याख्या करता है।',
    vanmayaEntryId: ITIHASA_COMPLETE_ID,
    scienceEntryId: 'science-cognitive-memory',
    vanmayaAngleEn: 'Bhagavad Gītā & Itihāsa psychology of action',
    vanmayaAngleHi: 'भगवद्गीता एवं इतिहास में कर्म व चित्त-विवेक',
    scienceAngleEn: 'Synaptic engrams, hippocampal replay & memory',
    scienceAngleHi: 'सिनेप्टिक एनग्राम, हिप्पोकैम्पल रिप्ले व स्मृति',
  },
  {
    id: 'dual-shadow-neurobiology',
    indexLabel: 'DL·09',
    titleEn: 'Shadow Impulses & Social Neurobiology',
    titleHi: 'आसुरी प्रवृत्तियाँ एवं सामाजिक तंत्रिका विज्ञान',
    questionEn: 'What distinguishes empathetic restraint from manipulative impulse in human behavior?',
    questionHi: 'मानव व्यवहार में करुणापूर्ण संयम और स्वार्थपूर्ण आवेग के बीच क्या अन्तर है?',
    bridgeNoteEn:
      'Chapter 16 of the Bhagavad Gītā and Mahābhārata statecraft analyze pride, deception, and self-governance; affective neuroscience maps prefrontal-amygdala connectivity underlying empathy deficits and strategic predation.',
    bridgeNoteHi:
      'भगवद्गीता (दैवासुर सम्पद्विभाग) और महाभारत नीतिशास्त्र अहंकार व आत्मसंयम का विश्लेषण करते हैं; आधुनिक तंत्रिका विज्ञान प्रीफ्रंटल-एमीग्डाला परिपथों में सामाजिक व्यवहार को परखता है।',
    vanmayaEntryId: ITIHASA_COMPLETE_ID,
    scienceEntryId: 'science-dark-triad-neurobiology',
    vanmayaAngleEn: 'Daivāsura discernment in Gītā & Mahābhārata',
    vanmayaAngleHi: 'गीता व महाभारत में दैवासुर प्रवृत्ति विवेक',
    scienceAngleEn: 'Prefrontal-amygdala circuits & dark triad traits',
    scienceAngleHi: 'प्रीफ्रंटल-एमीग्डाला परिपथ व सामाजिक व्यवहार विज्ञान',
  },
  {
    id: 'dual-resilience-crispr',
    indexLabel: 'DL·10',
    titleEn: 'Vedic Healing Lore & Adaptive Molecular Defense',
    titleHi: 'अथर्ववेदीय भैषज्य एवं आणविक प्रतिरक्षा (CRISPR)',
    questionEn: 'How does life preserve its integrity and adapt across hostile environments?',
    questionHi: 'विषम परिस्थितियों में जीवन अपनी रक्षा और अनुकूलन की क्षमता कैसे विकसित करता है?',
    bridgeNoteEn:
      'The Atharvaveda and Vedic Saṁhitās preserve humanity’s earliest systematic botanical and protective healing hymns; microbiology uncovers extremophiles and CRISPR-Cas genetic memory systems defending single cells.',
    bridgeNoteHi:
      'अथर्ववेद में प्राचीनतम औषधीय वनस्पतियों और रोग-निवारण का विवरण मिलता है; वहीं आधुनिक सूक्ष्मजीविकी चरम-जीवों और CRISPR-Cas आणविक प्रतिरक्षा तंत्र को उजागर करती है।',
    vanmayaEntryId: VEDAS_ARANYAKAS_COMPLETE_ID,
    scienceEntryId: 'science-extremophile-crispr',
    vanmayaAngleEn: 'Atharvaveda Bhaiṣajya & living vitality',
    vanmayaAngleHi: 'अथर्ववेद भैषज्य सूक्त व प्राण-रक्षा विद्या',
    scienceAngleEn: 'Extremophile biology & CRISPR-Cas immunity',
    scienceAngleHi: 'चरम-जीव सूक्ष्मजीविकी व CRISPR-Cas प्रतिरक्षा',
  },
  {
    id: 'dual-abyssal-ocean',
    indexLabel: 'DL·11',
    titleEn: 'Primordial Waters & The Hadal Abyss',
    titleHi: 'सलिल-तत्त्व एवं गहन हेडल महासागर',
    questionEn: 'What hidden worlds thrive beneath crushing darkness beyond the reach of sunlight?',
    questionHi: 'सूर्य के प्रकाश से दूर गहन अन्धकार और अत्यधिक दाब के नीचे जीवन कैसे पनपता है?',
    bridgeNoteEn:
      'Vedic hymns to Āpaḥ (primordial waters) and Varuṇa contemplate the fathomless cosmic ocean harboring unseen life; deep-sea oceanography explores Mariana Trench piezophiles powered by abyssal chemosynthesis.',
    bridgeNoteHi:
      'वैदिक आपः सूक्त और वरुण-स्तवन अगम्य जल-निधि में निहित जीवन की कल्पना करते हैं; गहन समुद्र विज्ञान मरियाना गर्त में उच्च-दाब पीजोबायोलॉजी व कीमोसिंथेसिस का अन्वेषण करता है।',
    vanmayaEntryId: BRAHMANA_ARANYAKA_COMPLETE_ID,
    scienceEntryId: 'science-hadal-oceanography',
    vanmayaAngleEn: 'Āpaḥ primordial waters & inner depth symbolism',
    vanmayaAngleHi: 'आपः सलिल तत्त्व व आरण्यक गहन चिन्तन',
    scienceAngleEn: 'Hadal trench piezobiology & hydrothermal vents',
    scienceAngleHi: 'हेडल गर्त पीजोबायोलॉजी व अतल कीमोसिंथेसिस',
  },
  {
    id: 'dual-milky-way-jyotisha',
    indexLabel: 'DL·12',
    titleEn: 'Celestial Cycles & The Galactic Core',
    titleHi: 'नक्षत्र चक्र एवं आकाशगंगा केन्द्र',
    questionEn: 'How do gravitational centers orchestrate the motion of stars across cosmic epochs?',
    questionHi: 'गुरुत्वीय केन्द्र करोड़ों तारों और आकाशगंगाओं की परिक्रमा को कैसे संचालित करते हैं?',
    bridgeNoteEn:
      'Vedāṅga Jyotiṣa and Upaniṣadic metaphors of the cosmic wheel trace luminous orbital order around an unseen axis; modern astrophysics tracks stellar orbits whipping around the supermassive black hole Sagittarius A*.',
    bridgeNoteHi:
      'वेदाङ्ग ज्योतिष और उपनिषदों का कालचक्र एक अदृश्य धुरी के चारों ओर नक्षत्रीय गति का बोध कराता है; खगोल भौतिकी सैजिटेरियस ए* ब्लैक होल के चारों ओर तारों की कक्षाओं को मापती है।',
    vanmayaEntryId: VEDANGAS_COMPLETE_ID,
    scienceEntryId: 'science-milky-way-astrophysics',
    vanmayaAngleEn: 'Nakṣatra astronomy & Vedāṅga orbital harmony',
    vanmayaAngleHi: 'नक्षत्र खगोल एवं वेदाङ्ग कालचक्र गणित',
    scienceAngleEn: 'Milky Way rotation & Sagittarius A* event horizon',
    scienceAngleHi: 'आकाशगंगा घूर्णन व सैजिटेरियस ए* सिंगुलैरिटी',
  },
];

/** Maps Vāṇmaya sub-entry IDs to their most relevant Dual-Lens bridge ID */
const SUB_ENTRY_TO_BRIDGE_ID: Record<string, string> = {
  'vanmaya-rigveda-samhita': 'dual-origin-vacuum',
  'vanmaya-rigveda-mandala-1': 'dual-origin-vacuum',
  'vanmaya-yajurveda': 'dual-yajna-cosmic-web',
  'vanmaya-krishna-yajurveda': 'dual-yajna-cosmic-web',
  'vanmaya-samaveda': 'dual-prana-bioenergetics',
  'vanmaya-atharvaveda': 'dual-resilience-crispr',
  'vanmaya-atharvaveda-paippalada': 'dual-resilience-crispr',
  'vanmaya-aitareya-brahmana': 'dual-yajna-cosmic-web',
  'vanmaya-shatapatha-brahmana': 'dual-yajna-cosmic-web',
  'vanmaya-other-brahmanas': 'dual-abyssal-ocean',
  'vanmaya-aranyakas': 'dual-abyssal-ocean',
  'vanmaya-vedanga-shiksha': 'dual-prana-bioenergetics',
  'vanmaya-vedanga-kalpa': 'dual-geometry-morphogenesis',
  'vanmaya-vedanga-vyakarana': 'dual-time-spacetime',
  'vanmaya-vedanga-nirukta': 'dual-time-spacetime',
  'vanmaya-vedanga-chanda': 'dual-geometry-morphogenesis',
  'vanmaya-vedanga-jyotisha': 'dual-milky-way-jyotisha',
  'vanmaya-darshana-sankhya': 'dual-origin-vacuum',
  'vanmaya-darshana-yoga': 'dual-consciousness-brain',
  'vanmaya-darshana-nyaya': 'dual-nonlocality-darshana',
  'vanmaya-darshana-vaisheshika': 'dual-origin-vacuum',
  'vanmaya-darshana-mimamsa': 'dual-yajna-cosmic-web',
  'vanmaya-darshana-vedanta': 'dual-nonlocality-darshana',
  'vanmaya-shrauta-sutras': 'dual-yajna-cosmic-web',
  'vanmaya-grihya-sutras': 'dual-dharma-psychology',
  'vanmaya-dharma-sutras': 'dual-dharma-psychology',
  'vanmaya-sulba-sutras': 'dual-geometry-morphogenesis',
  'vanmaya-ramayana': 'dual-dharma-psychology',
  'vanmaya-mahabharata': 'dual-shadow-neurobiology',
  'vanmaya-bhagavad-gita': 'dual-dharma-psychology',
  'vanmaya-vasistha-gita': 'dual-consciousness-brain',
  'vanmaya-svarodaya-vigyan': 'dual-prana-bioenergetics',
  'vanmaya-vijnana-bhairava': 'dual-consciousness-brain',
};

/**
 * Resolves any Dual-Lens bridge ID into real Vāṇmaya + Science archive entries.
 */
export function resolveDualLensByTopicId(
  topicId: string,
  vanmayaEntries: VanmayaEntry[],
  scienceEntries: ScienceEntry[],
): DualLensResolvedTopic | null {
  if (vanmayaEntries.length === 0 || scienceEntries.length === 0) return null;

  const bridge =
    DUAL_LENS_TOPICS.find((item) => item.id === topicId) || DUAL_LENS_TOPICS[0];

  const vanmayaEntry =
    vanmayaEntries.find((v) => v.id === bridge.vanmayaEntryId) || vanmayaEntries[0];
  const scienceEntry =
    scienceEntries.find((s) => s.id === bridge.scienceEntryId) || scienceEntries[0];

  return {
    bridge,
    vanmayaEntry,
    scienceEntry,
  };
}

/**
 * Resolves ANY selected ArchiveEntry (top-level or sub-entry, Vāṇmaya or Science)
 * into a complete Dual-Lens context so users can toggle between Vāṇmaya and Science
 * perspectives seamlessly on any topic in the Living Universe app.
 */
export function resolveDualLensForEntry(
  entry: ArchiveEntry,
  vanmayaEntries: VanmayaEntry[],
  scienceEntries: ScienceEntry[],
): {resolved: DualLensResolvedTopic; initialLens: RealmType} | null {
  if (vanmayaEntries.length === 0 || scienceEntries.length === 0) return null;

  let matchedBridge: DualLensTopicBridge | undefined;

  if (entry.realm === 'science') {
    matchedBridge = DUAL_LENS_TOPICS.find((b) => b.scienceEntryId === entry.id);
  } else {
    const mappedId = SUB_ENTRY_TO_BRIDGE_ID[entry.id];
    if (mappedId) {
      matchedBridge = DUAL_LENS_TOPICS.find((b) => b.id === mappedId);
    }
    if (!matchedBridge) {
      matchedBridge = DUAL_LENS_TOPICS.find((b) => b.vanmayaEntryId === entry.id);
    }
    // Category-based fallback for any Upaniṣad or unmapped Vāṇmaya sub-entry
    if (!matchedBridge) {
      if (entry.category === 'upanishads') {
        matchedBridge = DUAL_LENS_TOPICS.find((b) => b.id === 'dual-consciousness-brain');
      } else if (entry.category === 'vedas' || entry.category === 'atharvaveda') {
        matchedBridge = DUAL_LENS_TOPICS.find((b) => b.id === 'dual-origin-vacuum');
      } else if (entry.category === 'vedangas') {
        matchedBridge = DUAL_LENS_TOPICS.find((b) => b.id === 'dual-time-spacetime');
      } else if (entry.category === 'shad_darshana') {
        matchedBridge = DUAL_LENS_TOPICS.find((b) => b.id === 'dual-nonlocality-darshana');
      } else if (entry.category === 'sutra_literature') {
        matchedBridge = DUAL_LENS_TOPICS.find((b) => b.id === 'dual-geometry-morphogenesis');
      } else if (entry.category === 'itihasa') {
        matchedBridge = DUAL_LENS_TOPICS.find((b) => b.id === 'dual-dharma-psychology');
      } else if (entry.category === 'yoga_tantra') {
        matchedBridge = DUAL_LENS_TOPICS.find((b) => b.id === 'dual-prana-bioenergetics');
      }
    }
  }

  const bridge = matchedBridge || DUAL_LENS_TOPICS[0];

  const vanmayaEntry: VanmayaEntry =
    entry.realm === 'vanmaya'
      ? entry
      : vanmayaEntries.find((v) => v.id === bridge.vanmayaEntryId) || vanmayaEntries[0];

  const scienceEntry: ScienceEntry =
    entry.realm === 'science'
      ? entry
      : scienceEntries.find((s) => s.id === bridge.scienceEntryId) || scienceEntries[0];

  return {
    resolved: {
      bridge,
      vanmayaEntry,
      scienceEntry,
      selectedSourceEntry: entry,
    },
    initialLens: entry.realm,
  };
}
