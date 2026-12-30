import {useEffect, useState} from 'react';
import type {
  ArchiveEntry,
  SacredVerse,
  SamavedaArchikaData,
  ScienceCategory,
  ScienceEntry,
  VanmayaCategory,
  VanmayaEntry,
} from '../types/universe';
import {SACRED_GRANTH_VERSES} from './sacredGranthVerses';
import {
  VEDAS_ARANYAKAS_COMPLETE_ENTRY,
  VEDAS_VERSES_MAP,
} from './vedas';
import {BRAHMANA_ARANYAKA_COMPLETE_ENTRY, BRAHMANA_ARANYAKA_VERSES_MAP} from './brahmanaAranyaka';
import {UPANISHADS_COMPLETE_ENTRY, UPANISHAD_VERSES_MAP} from './upanishads';
import {VEDANGAS_COMPLETE_ENTRY, VEDANGAS_VERSES_MAP} from './vedangas';
import {SHAD_DARSHANA_COMPLETE_ENTRY, SHAD_DARSHANA_VERSES_MAP} from './shadDarshana';
import {SUTRA_LITERATURE_COMPLETE_ENTRY, SUTRA_LITERATURE_VERSES_MAP} from './sutraLiterature';
import {ITIHASA_COMPLETE_ENTRY, ITIHASA_VERSES_MAP} from './itihasa';
import {YOGA_TANTRA_COMPLETE_ENTRY, YOGA_TANTRA_VERSES_MAP} from './yogaTantra';

export const WORLD_BACKDROPS = {
  home: {
    imageUrl: '/src/assets/images/vedic_futuristic_sanctum_1795796749073.webp',
    imageAlt:
      'Ancient carved Vedic temple glowing with inlaid brass sacred geometry framed by sleek obsidian futuristic arches with luminous cyan light filaments',
  },
  vanmaya: {
    imageUrl: '/src/assets/images/realm_vanmaya_sanctum_1795795155245.webp',
    imageAlt:
      'Golden shafts of sunlight piercing incense mist inside an ancient Indian stone sanctum library of palm-leaf granths',
  },
  science: {
    imageUrl: '/src/assets/images/science_quantum_observatory_1795796746052.webp',
    imageAlt:
      'Sleek futuristic obsidian scientific observatory with luminous cyan and pale gold interferometry rings suspended in shadow',
  },
  saved: {
    imageUrl: '/src/assets/images/world_unified_horizon_1795795153093.webp',
    imageAlt:
      'Ancient Himalayan stone observatory glowing warmly beneath the Milky Way',
  },
  library: {
    imageUrl: '/src/assets/images/topic_bg_library_archive_1795930627588.webp',
    imageAlt:
      'Expansive astral Cyber-Vedic sanctuary library blending amber manuscript alcoves with floating cyan holographic star spheres',
  },
} as const;

export const TOPIC_BACKDROPS: Record<
  string,
  {imageUrl: string; imageAlt: string}
> = {
  'vanmaya:all': WORLD_BACKDROPS.vanmaya,
  'vanmaya:vedas': {
    imageUrl: '/src/assets/images/topic_bg_vedas_dawn_1795930626869.webp',
    imageAlt:
      'Radiant golden Vedic dawn breaking over ancient stone observatory arches and concentric acoustic water ripples',
  },
  'vanmaya:atharvaveda': {
    imageUrl: '/src/assets/images/atharvaveda_samhita_art_1796378193594.webp',
    imageAlt:
      'Sacred Vedic temple sanctum with glowing bronze yajna fire altar, medicinal herbs, lotus leaves, bhojpatra manuscripts, and golden yantra geometry beneath a starry night sky',
  },
  'vanmaya:brahmana_aranyaka': {
    imageUrl: '/src/assets/images/brahmana_aranyaka_yajna_1796032674519.webp',
    imageAlt:
      'Ancient Vedic sages gathered around a sacred sunlit forest sacrificial fire altar',
  },
  'vanmaya:upanishads': {
    imageUrl: '/src/assets/images/topic_bg_upanishads_1795930625127.webp',
    imageAlt:
      'Illuminated Himalayan forest hermitage at twilight with golden mist, dawn rays, and serene lotus pond',
  },
  'vanmaya:vedangas': {
    imageUrl: '/src/assets/images/vedangas_cosmic_astrolabe_1796032677361.webp',
    imageAlt:
      'Cosmic astrolabe armillary sphere and golden Sanskrit geometry grids representing the Six Vedangas',
  },
  'vanmaya:shad_darshana': {
    imageUrl: '/src/assets/images/shad_darshana_pillars_1796032678095.webp',
    imageAlt:
      'Six classical sandstone temple pillars illuminated beneath cosmic philosophy starlight',
  },
  'vanmaya:sutra_literature': {
    imageUrl: '/src/assets/images/sutra_sulba_geometry_1796032679342.webp',
    imageAlt:
      'Golden falcon-shaped Syenaciti brick fire altar and geometric square-circle cord diagram from the Sulba Sutras',
  },
  'vanmaya:itihasa': {
    imageUrl: '/src/assets/images/itihasa_mahabharata_epic_1796032678332.webp',
    imageAlt:
      'Cosmic Kurukshetra chariot and golden battlefield starlight representing Mahabharata and Ramayana Itihasa',
  },
  'vanmaya:yoga_tantra': {
    imageUrl: '/src/assets/images/topic_bg_yoga_tantra_1795930626081.webp',
    imageAlt:
      'Luminous golden-amber cosmic prana light currents rising above tranquil nocturnal Himalayan waters',
  },
  'science:all': WORLD_BACKDROPS.science,
  'science:quantum': WORLD_BACKDROPS.science,
  'science:cosmos': {
    imageUrl: '/src/assets/images/topic_bg_relativity_lensing_1795930626075.webp',
    imageAlt:
      'Deep-space gravitational lensing Einstein ring bending cyan and gold starlight around curved spacetime',
  },
  'science:neuroscience': {
    imageUrl: '/src/assets/images/topic_consciousness_mind_1795795156434.webp',
    imageAlt:
      'Luminous neural filaments radiating across still reflective obsidian water',
  },
  'science:biology': {
    imageUrl: '/src/assets/images/topic_bg_bioenergetics_1795930627168.webp',
    imageAlt:
      'Bioluminescent cellular bioenergetics with glowing cyan and gold proton currents across crystalline membranes',
  },
  'science:psychology': {
    imageUrl: '/src/assets/images/dark_triad_predation_neuro_1795944764807.webp',
    imageAlt:
      'Scientific dual-state functional neuroimaging visualization of prefrontal cortex and amygdala neural tracts in dark psychology and social cognition',
  },
  'science:oceanography': {
    imageUrl: '/src/assets/images/deep_hadal_mariana_ocean_1795944766550.webp',
    imageAlt:
      'Deep ocean hadal zone Mariana Trench Challenger Deep abyssal hydrothermal vents and piezophilic bioluminescence',
  },
  'library:all': {
    imageUrl: '/src/assets/images/topic_bg_library_archive_1795930627588.webp',
    imageAlt:
      'Expansive astral Cyber-Vedic sanctuary library blending amber manuscript alcoves with floating cyan holographic star spheres',
  },
  'library:vanmaya': WORLD_BACKDROPS.vanmaya,
  'library:science': WORLD_BACKDROPS.science,
  'saved:all': WORLD_BACKDROPS.saved,
  'saved:vanmaya': {
    imageUrl: '/src/assets/images/topic_bg_upanishads_1795930625127.webp',
    imageAlt:
      'Illuminated Himalayan forest hermitage at twilight for personal contemplative reading',
  },
  'saved:science': {
    imageUrl: '/src/assets/images/topic_bg_relativity_lensing_1795930626075.webp',
    imageAlt:
      'Deep-space gravitational lensing Einstein ring backdrop for saved science briefs',
  },
};

export const VANMAYA_CATEGORIES: {
  key: VanmayaCategory;
  label: string;
  labelHi: string;
}[] = [
  {key: 'all', label: 'All Granths', labelHi: 'समग्र वाङ्मय'},
  {key: 'vedas', label: '4 Vedas', labelHi: 'चतुर्वेद'},
  {key: 'brahmana_aranyaka', label: 'Brāhmaṇa & Āraṇyaka', labelHi: 'ब्राह्मण व आरण्यक'},
  {key: 'upanishads', label: 'Upaniṣads (13)', labelHi: 'उपनिषद् (१३)'},
  {key: 'vedangas', label: 'Six Vedāṅgas', labelHi: 'षड्वेदाङ्ग'},
  {key: 'shad_darshana', label: 'Six Darśanas', labelHi: 'षड्दर्शन'},
  {key: 'sutra_literature', label: 'Sūtra Literature', labelHi: 'सूत्र साहित्य'},
  {key: 'itihasa', label: 'Itihāsa Epics', labelHi: 'इतिहास महाकाव्य'},
  {key: 'yoga_tantra', label: 'Yoga & Tantra', labelHi: 'स्वर व तन्त्र'},
];

export const SCIENCE_CATEGORIES: {
  key: ScienceCategory;
  label: string;
  labelHi: string;
}[] = [
  {key: 'all', label: 'All Fields', labelHi: 'समग्र विज्ञान'},
  {key: 'quantum', label: 'Quantum Physics', labelHi: 'क्वांटम भौतिकी'},
  {key: 'cosmos', label: 'Cosmos & Milky Way', labelHi: 'ब्रह्माण्ड व आकाशगंगा'},
  {key: 'neuroscience', label: 'Mind & Brain', labelHi: 'मस्तिष्क व चेतना'},
  {key: 'psychology', label: 'Psychology & Dark Mind', labelHi: 'मनोविज्ञान व व्यवहार'},
  {key: 'biology', label: 'Microbiology & Life', labelHi: 'सूक्ष्मजीविकी व जैविकी'},
  {key: 'oceanography', label: 'Deep Ocean Science', labelHi: 'गहन महासागर विज्ञान'},
];

export const VANMAYA_LINEAGES = [
  {
    name: '4 Vedas (Saṁhitās)',
    nameHi: 'चतुर्वेद संहिता',
    meta: 'Ṛg (10 Maṇḍalas) · Śukla & Kṛṣṇa Yajur · Sāma · Atharva',
    focus: 'Complete Ṛgveda (all 10 Maṇḍalas), Vājasaneyi & Taittirīya Yajurveda, Sāmaveda & Atharvaveda',
    focusHi: 'सम्पूर्ण ऋग्वेद (१० मण्डल), शुक्ल (वाजसनेयि) व कृष्ण (तैत्तिरीय) यजुर्वेद, सामवेद व अथर्ववेद',
    imageUrl: '/src/assets/images/topic_bg_vedas_dawn_1795930626869.webp',
    imageAlt: 'Vedic dawn ritual sanctuary glowing with golden ceremonial firelight',
  },
  {
    name: 'Brāhmaṇa & Āraṇyakas',
    nameHi: 'ब्राह्मण एवं आरण्यक ग्रन्थ',
    meta: 'Aitareya · Śatapatha · Taittirīya · Gopatha · Forest Texts',
    focus: 'Yajña prose expositions (Caraiveti, Pañca-Mahāyajña) and contemplative Āraṇyaka inner-sacrifice wisdom',
    focusHi: 'ऐतरेय, शतपथ, तैत्तिरीय, पञ्चविंश, गोपथ ब्राह्मण एवं ऐतरेय-तैत्तिरीय आरण्यक अन्तर्यज्ञ',
    imageUrl: '/src/assets/images/brahmana_aranyaka_yajna_1796032674519.webp',
    imageAlt: 'Ancient Vedic sages gathered around a sacred sunlit forest sacrificial fire altar',
  },
  {
    name: '108 Canonical Upaniṣads',
    nameHi: '१०८ सम्पूर्ण प्रामाणिक उपनिषद्',
    meta: '108 Upanishads · 6421+ Verses',
    focus: 'All 108 Upanishads of the Muktikā canon with complete Sanskrit text & Hindi meanings',
    focusHi: 'मुक्तिका उपनिषद् १०८ ग्रंथों का संपूर्ण मूल संस्कृत पाठ व हिन्दी अर्थ',
    imageUrl: '/src/assets/images/topic_bg_upanishads_1795930625127.webp',
    imageAlt: 'Illuminated Upanishadic forest retreat beneath starry Himalayan sky',
  },
  {
    name: 'Six Vedāṅgas & Sūtras',
    nameHi: 'षड्वेदाङ्ग एवं सूत्र साहित्य',
    meta: 'Śikṣā to Jyotiṣa · Śrauta, Gṛhya, Dharma & Śulba',
    focus: 'Six auxiliary Vedic sciences (Pāṇini, Yāska, Piṅgala, Lagadha) and the fourfold Kalpa Sūtra canon',
    focusHi: 'शिक्षा, कल्प, व्याकरण, निरुक्त, छन्द, ज्योतिष तथा श्रौत, गृह्य, धर्म व शुल्व सूत्र साहित्य',
    imageUrl: '/src/assets/images/vedangas_cosmic_astrolabe_1796032677361.webp',
    imageAlt: 'Cosmic astrolabe armillary sphere and golden Sanskrit geometry grids',
  },
  {
    name: 'Ṣaḍ Darśana Schools',
    nameHi: 'षड्दर्शन (६ आस्तिक दर्शन)',
    meta: 'Sāṅkhya · Yoga · Nyāya · Vaiśeṣika · Mīmāṁsā · Vedānta',
    focus: 'Primary Sanskrit Sūtras of Kapila, Patañjali, Gautama, Kaṇāda, Jaimini & Bādarāyaṇa',
    focusHi: 'कपिल, पतञ्जलि, गौतम, कणाद, जैमिनि व बादरायण के मूल दर्शन सूत्र हिन्दी अर्थ सहित',
    imageUrl: '/src/assets/images/shad_darshana_pillars_1796032678095.webp',
    imageAlt: 'Six classical sandstone temple pillars illuminated beneath cosmic philosophy starlight',
  },
  {
    name: 'Itihāsa & Gītā Epics',
    nameHi: 'इतिहास महाकाव्य व गीताएँ',
    meta: 'Rāmāyaṇa · Mahābhārata · Bhagavad & Vasiṣṭha Gītās',
    focus: 'Ādikāvya Vālmīki Rāmāyaṇa, Vyāsa Mahābhārata, complete 700-Śloka Bhagavad Gītā & 266-Śloka Vasiṣṭha Gītā',
    focusHi: 'वाल्मीकि रामायण, महाभारत, सम्पूर्ण ७०० श्लोक भगवद्गीता एवं २६६ श्लोक वसिष्ठ गीता',
    imageUrl: '/src/assets/images/itihasa_mahabharata_epic_1796032678332.webp',
    imageAlt: 'Cosmic Kurukshetra chariot representing Mahabharata and Ramayana Itihasa',
  },
  {
    name: 'Sūtra Applied Sciences',
    nameHi: 'वैदिक सूत्र व शुल्व ज्यामिति',
    meta: 'Śrauta · Gṛhya · Dharma · Baudhāyana Śulba',
    focus: 'Three sacred fires, sixteen household saṁskāras, civic ethics, and Baudhāyana geometry (a²+b²=c², √2)',
    focusHi: 'त्रेताग्नि यज्ञ, षोडश संस्कार, धर्मनीति तथा बौधायन शुल्व सूत्र प्रमेय',
    imageUrl: '/src/assets/images/sutra_sulba_geometry_1796032679342.webp',
    imageAlt: 'Falcon fire altar and geometric square-circle cord diagram from the Sulba Sutras',
  },
  {
    name: 'Yoga & Tantra Shastra',
    nameHi: 'शिव स्वरोदय व तन्त्र विज्ञान',
    meta: 'c. 600–900 CE',
    focus: 'Breath prāṇa rhythms, Iḍā-Piṅgalā channels, and Vijñāna Bhairava’s 112 Dhāraṇās',
    focusHi: 'स्वर मर्म, नाड़ी विज्ञान, श्वास तत्त्व एवं विज्ञान भैरव तन्त्र की ११२ धारणाएँ',
    imageUrl: '/src/assets/images/topic_bg_yoga_tantra_1795930626081.webp',
    imageAlt: 'Subtle prana channels and nocturnal Kashmiri Shaiva meditative sanctuary',
  },
];

export const SCIENCE_PILLARS = [
  {
    name: 'Quantum Fields',
    nameHi: 'क्वांटम क्षेत्र एवं निर्वात',
    meta: '10⁻⁴⁴ s',
    focus: 'Zero-point energy, wave-function interference, and vacuum dynamics',
    focusHi: 'शून्य-बिन्दु निर्वात ऊर्जा, तरंग फलन व मूलभूत क्वांटम क्षेत्र',
    imageUrl: '/src/assets/images/science_quantum_observatory_1795796746052.webp',
    imageAlt: 'Quantum field interference ripples in a luminous dark laboratory',
  },
  {
    name: 'Astrophysics',
    nameHi: 'खगोल भौतिकी व ब्रह्माण्ड जाल',
    meta: '13.8 Gyr',
    focus: 'Filamentary dark matter web, gravitational lensing, and cosmic evolution',
    focusHi: 'अदृश्य द्रव्य तन्तु, गुरुत्वीय लेंसिंग व आकाशगंगाओं का महाजाल',
    imageUrl: '/src/assets/images/milky_way_galactic_core_1795944767199.webp',
    imageAlt: 'Milky Way galactic core and deep-space gravitational cosmic structure',
  },
  {
    name: 'Neuroscience',
    nameHi: 'तंत्रिका विज्ञान व अंतःकरण',
    meta: '86B neurons',
    focus: 'Predictive cortical processing, default mode modulation, and synchrony',
    focusHi: 'पूर्वानुमान मस्तिष्क मॉडल, प्रमस्तिष्क नेटवर्क व गामा समकालिकता',
    imageUrl: '/src/assets/images/synaptic_memory_engram_1795944763247.webp',
    imageAlt: 'Bioluminescent cortical synaptic pathways and neural engram networks',
  },
  {
    name: 'Morphogenesis',
    nameHi: 'आकारजनन व जैव ऊर्जा',
    meta: '137.508°',
    focus: 'Auxin transport spirals, Turing patterns, and mitochondrial bioenergetics',
    focusHi: 'ट्यूरिंग प्रतिरूप, स्वर्णिम अनुपात जैविकी व माइटोकॉन्ड्रियल ऊर्जा चक्र',
    imageUrl: '/src/assets/images/topic_bg_bioenergetics_1795930627168.webp',
    imageAlt: 'Bioluminescent cellular morphogenesis geometry and bioenergetic membranes',
  },
];

export const VANMAYA_STARTERS = [
  '4 Vedas — Ṛgveda (10 Maṇḍalas), Śukla & Kṛṣṇa Yajurveda, Sāmaveda & Atharvaveda',
  'Brāhmaṇas & Āraṇyakas — Aitareya “Caraiveti”, Śatapatha & Inner Yajña',
  'All 108 Canonical Upaniṣads — Muktikā Canon #1 to #108 Complete Collection',
  'Six Vedāṅgas & Sūtras — Pāṇini, Yāska, Piṅgala, Lagadha & Baudhāyana Śulba',
  'Ṣaḍ Darśana — Sāṅkhya, Yoga, Nyāya, Vaiśeṣika, Mīmāṁsā & Brahma Sūtras',
  'Itihāsa — Vālmīki Rāmāyaṇa, Mahābhārata, Bhagavad Gītā & Vasiṣṭha Gītā',
];

export const VANMAYA_STARTERS_HI = [
  'चतुर्वेद संहिता — ऋग्वेद (१० मण्डल), शुक्ल व कृष्ण यजुर्वेद, सामवेद व अथर्ववेद',
  'ब्राह्मण एवं आरण्यक ग्रन्थ — ऐतरेय चरैवेति, शतपथ व अन्तर्यज्ञ विद्या',
  '१०८ सम्पूर्ण प्रामाणिक उपनिषद् — मुक्तिका संग्रह क्र. १ से १०८',
  'षड्वेदाङ्ग एवं सूत्र साहित्य — शिक्षा से ज्योतिष व बौधायन शुल्व प्रमेय',
  'षड्दर्शन — सांख्य, योग, न्याय, वैशेषिक, मीमांसा व ब्रह्मसूत्र वेदान्त',
  'इतिहास महाकाव्य — वाल्मीकि रामायण, महाभारत, भगवद्गीता व वसिष्ठ गीता',
];

export const SCIENCE_STARTERS = [
  'How zero-point vacuum energy works in quantum physics',
  'Gravitational lensing and dark matter filaments',
  'How the Default Mode Network shapes self-awareness',
  'Auxin transport & Fibonacci spirals in living systems',
  'Mitochondrial proton gradients & ATP bioenergetics',
];

export const SCIENCE_STARTERS_HI = [
  'क्वांटम भौतिकी में शून्य-बिन्दु निर्वात ऊर्जा कैसे कार्य करती है',
  'गुरुत्वीय लेंसिंग और डार्क मैटर के ब्रह्माण्डीय तन्तु',
  'डिफ़ॉल्ट मोड नेटवर्क आत्म-बोध और ध्यान को कैसे प्रभावित करता है',
  'जीवित पादपों में ऑक्सिन प्रवाह और फिबोनाची सर्पिल',
  'माइटोकॉन्ड्रियल प्रोटॉन प्रवणता और एटीपी जैव ऊर्जा',
];

const RAW_VANMAYA_ENTRIES: VanmayaEntry[] = [
  VEDAS_ARANYAKAS_COMPLETE_ENTRY,
  BRAHMANA_ARANYAKA_COMPLETE_ENTRY,
  UPANISHADS_COMPLETE_ENTRY,
  VEDANGAS_COMPLETE_ENTRY,
  SHAD_DARSHANA_COMPLETE_ENTRY,
  SUTRA_LITERATURE_COMPLETE_ENTRY,
  ITIHASA_COMPLETE_ENTRY,
  YOGA_TANTRA_COMPLETE_ENTRY,
];

export const VANMAYA_ENTRIES: VanmayaEntry[] = RAW_VANMAYA_ENTRIES.map((entry) => ({
  ...entry,
  verses:
    entry.verses && entry.verses.length > 0
      ? entry.verses
      : VEDAS_VERSES_MAP[entry.id] ||
        BRAHMANA_ARANYAKA_VERSES_MAP[entry.id] ||
        UPANISHAD_VERSES_MAP[entry.id] ||
        VEDANGAS_VERSES_MAP[entry.id] ||
        SHAD_DARSHANA_VERSES_MAP[entry.id] ||
        SUTRA_LITERATURE_VERSES_MAP[entry.id] ||
        ITIHASA_VERSES_MAP[entry.id] ||
        YOGA_TANTRA_VERSES_MAP[entry.id] ||
        SACRED_GRANTH_VERSES[entry.id] ||
        [],
}));

export const LEGACY_VANMAYA_ID_MAP: Record<string, string> = {
  'vanmaya-darsana-gitas-complete': 'vanmaya-itihasa-complete',
  'vanmaya-shad-darshana': 'vanmaya-shad-darshana-complete',
  'vanmaya-rigveda': 'vanmaya-vedas-aranyakas-complete',
  'vanmaya-aranyakas': 'vanmaya-brahmana-aranyaka-complete',
  'vanmaya-rigveda-samhita': 'vanmaya-vedas-aranyakas-complete',
  'vanmaya-rigveda-mandala-1': 'vanmaya-vedas-aranyakas-complete',
  'vanmaya-atharvaveda': 'vanmaya-vedas-aranyakas-complete',
  'vanmaya-atharvaveda-paippalada': 'vanmaya-vedas-aranyakas-complete',
  'vanmaya-bhagavad-gita': 'vanmaya-itihasa-complete',
  'vanmaya-vasistha-gita': 'vanmaya-itihasa-complete',
};

// === EXTERNAL JSON DATASETS (LOADED AT RUNTIME VIA FETCH) ===
export const SAMAVEDA_VERIFIED_PURVARCHIKA: SacredVerse[] = [];
export const SAMAVEDA_VERIFIED_UTTARARCHIKA: SacredVerse[] = [];
export const SAMAVEDA_ARCHIKA_DATA: SamavedaArchikaData = {
  recension: 'Kauthuma Śākhā',
  recensionHi: 'कौथुम शाखा',
  totalMantras: 1875,
  purvarchika: {
    title: 'Pūrvārcika',
    titleHi: 'पूर्वार्चिक',
    totalMantras: 650,
    kandas: [],
  },
  uttararchika: {
    title: 'Uttarārcika',
    titleHi: 'उत्तरार्चिक',
    totalMantras: 1225,
    adhyayas: [],
  },
  ganaSections: [],
  verifiedMantras: [],
};

export const SCIENCE_ENTRIES: ScienceEntry[] = [];
export const ALL_ENTRIES: ArchiveEntry[] = [...VANMAYA_ENTRIES];

let universeDataVersion = 0;
let isLoaded = false;
let isLoading = false;
let loadError: string | null = null;
let loadPromise: Promise<void> | null = null;
let samavedaSummaryPromise: Promise<void> | null = null;
let isSamavedaSummaryLoaded = false;
const subscribers = new Set<() => void>();

function notifySubscribers() {
  universeDataVersion += 1;
  subscribers.forEach((listener) => listener());
}

async function fetchJsonStrict<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} while loading ${url}`);
  }
  return (await response.json()) as T;
}

/**
 * Lazy loader for legacy Sāmaveda Ārcika summary JSONs (not fetched eagerly on boot,
 * since the complete 1,875-mantra Sāmaveda corpus is loaded on demand via vedas.ts).
 */
export function loadSamavedaArchikaSummary(): Promise<void> {
  if (isSamavedaSummaryLoaded) return Promise.resolve();
  if (samavedaSummaryPromise) return samavedaSummaryPromise;

  samavedaSummaryPromise = (async () => {
    try {
      const [purvaData, uttaraData, archikaData] = await Promise.all([
        fetchJsonStrict<SacredVerse[]>('/data/samavedaPurvarchika.json'),
        fetchJsonStrict<SacredVerse[]>('/data/samavedaUttararchika.json'),
        fetchJsonStrict<SamavedaArchikaData>('/data/samavedaArchikaData.json'),
      ]);

      if (Array.isArray(purvaData) && purvaData.length > 0) {
        SAMAVEDA_VERIFIED_PURVARCHIKA.splice(
          0,
          SAMAVEDA_VERIFIED_PURVARCHIKA.length,
          ...purvaData
        );
      }
      if (Array.isArray(uttaraData) && uttaraData.length > 0) {
        SAMAVEDA_VERIFIED_UTTARARCHIKA.splice(
          0,
          SAMAVEDA_VERIFIED_UTTARARCHIKA.length,
          ...uttaraData
        );
      }
      if (archikaData && typeof archikaData === 'object') {
        Object.assign(SAMAVEDA_ARCHIKA_DATA, archikaData);
      }

      isSamavedaSummaryLoaded = true;
      notifySubscribers();
    } finally {
      samavedaSummaryPromise = null;
    }
  })();

  return samavedaSummaryPromise;
}

export function loadExternalUniverseData(forceRetry = false): Promise<void> {
  if (isLoaded && !forceRetry) return Promise.resolve();
  if (loadPromise) return loadPromise;

  isLoading = true;
  loadError = null;
  notifySubscribers();

  loadPromise = (async () => {
    try {
      const scienceData = await fetchJsonStrict<ScienceEntry[]>(
        '/data/scienceEntries.json'
      );
      if (!Array.isArray(scienceData) || scienceData.length === 0) {
        throw new Error('Science archive payload was empty or malformed.');
      }
      SCIENCE_ENTRIES.splice(0, SCIENCE_ENTRIES.length, ...scienceData);
      ALL_ENTRIES.splice(
        0,
        ALL_ENTRIES.length,
        ...VANMAYA_ENTRIES,
        ...SCIENCE_ENTRIES
      );
      isLoaded = true;
      loadError = null;
    } catch (err) {
      loadError =
        err instanceof Error
          ? err.message
          : 'Unable to load science archive dataset.';
    } finally {
      isLoading = false;
      loadPromise = null;
      notifySubscribers();
    }
  })();

  return loadPromise;
}

export function reloadExternalUniverseData(): Promise<void> {
  return loadExternalUniverseData(true);
}

if (typeof window !== 'undefined') {
  void loadExternalUniverseData();
}

export function useUniverseData() {
  const [version, setVersion] = useState(universeDataVersion);

  useEffect(() => {
    const handleUpdate = () => setVersion(universeDataVersion);
    subscribers.add(handleUpdate);
    if (!isLoaded && !isLoading && !loadError) {
      void loadExternalUniverseData();
    }
    return () => {
      subscribers.delete(handleUpdate);
    };
  }, []);

  return {
    version,
    isLoaded,
    isLoading,
    error: loadError,
    retry: reloadExternalUniverseData,
    scienceEntries: SCIENCE_ENTRIES,
    allEntries: ALL_ENTRIES,
  };
}
