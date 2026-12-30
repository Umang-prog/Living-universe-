export type NavTab = 'home' | 'vanmaya' | 'science' | 'saved' | 'library';

export type RealmType = 'vanmaya' | 'science';

export type AppLanguage = 'en' | 'hi';

export type BookPageTheme = 'bhojpatra' | 'tamarapatra' | 'pothi' | 'ashma';

export type VanmayaCategory =
  | 'all'
  | 'vedas'
  | 'atharvaveda'
  | 'brahmana_aranyaka'
  | 'upanishads'
  | 'vedangas'
  | 'shad_darshana'
  | 'sutra_literature'
  | 'itihasa'
  | 'yoga_tantra';

export type VanmayaArtVariant =
  | 'krishna-yajurveda'
  | 'brahmana-aitareya'
  | 'brahmana-shatapatha'
  | 'brahmana-trayee'
  | 'upanishad-brihadaranyaka'
  | 'upanishad-chandogya'
  | 'upanishad-kaushitaki'
  | 'upanishad-maitri'
  | 'vedanga-shiksha'
  | 'vedanga-kalpa'
  | 'vedanga-vyakarana'
  | 'vedanga-nirukta'
  | 'vedanga-chanda'
  | 'vedanga-jyotisha'
  | 'darshana-sankhya'
  | 'darshana-yoga'
  | 'darshana-nyaya'
  | 'darshana-vaisheshika'
  | 'darshana-mimamsa'
  | 'darshana-vedanta'
  | 'sutra-shrauta'
  | 'sutra-grihya'
  | 'sutra-dharma'
  | 'sutra-sulba';

export type ScienceCategory =
  | 'all'
  | 'quantum'
  | 'cosmos'
  | 'neuroscience'
  | 'psychology'
  | 'biology'
  | 'oceanography';

export interface SacredPada {
  padaLabel?: string;
  padaLabelHi?: string;
  sanskrit: string;
  transliteration?: string;
  arthHi: string;
  arthEn: string;
  padarthaHi?: string;
  padarthaEn?: string;
  isLexiconGloss?: boolean;
}

export interface PadachedaToken {
  index: number;
  word: string;
  normalized: string;
  compoundParts?: string[];
  transliteration?: string;
  meaningHi?: string;
  meaningEn?: string;
  etymologyHi?: string;
  etymologyEn?: string;
}

export interface PadachedaAnalysis {
  sourceType: 'padapatha' | 'curated' | 'sandhi';
  separatedLine: string;
  tokens: PadachedaToken[];
}

export interface SacredVerse {
  id: string;
  verseNumber: string;
  section?: string;
  sectionEn?: string;
  sanskritDevanagari: string;
  sanskritTransliteration: string;
  translation: string;
  translationHi: string;
  padapatha?: string;
  anvayaHi?: string;
  commentaryHi?: string;
  padas?: SacredPada[];
  /** Dedicated Sāmaveda canonical reference (kept strictly separate from Ṛgveda source) */
  samavedaRef?: string;
  samavedaRefEn?: string;
  samavedaRefVerified?: boolean;
  /** Original Ṛgveda Maṇḍala.Sūkta.Ṛk source reference (only when verifiably identified) */
  rigvedaSourceRef?: string;
  rigvedaSourceRefEn?: string;
  rigvedaRefVerified?: boolean;
  /** Sāmaveda structural metadata */
  arcika?: 'purvarchika' | 'uttararchika';
  kanda?: string;
  kandaEn?: string;
  adhyaya?: string;
  adhyayaEn?: string;
  gana?: string;
  ganaEn?: string;
  /** Atharvaveda Śaunaka Anukramaṇī & strict verification metadata */
  rishi?: string;
  devata?: string;
  chandas?: string;
  padapathaStatus?: 'verified' | 'unresolved';
  padapathaSource?: string;
  hindiStatus?: 'verified' | 'unresolved';
  hindiSource?: string;
}

export interface SamavedaDivisionSection {
  id: string;
  title: string;
  titleHi: string;
  prapathakaRange: string;
  prapathakaRangeHi: string;
  canonicalRange: string;
  mantraCount: number;
  ganaTradition: string;
  ganaTraditionHi: string;
  verifiedMantras: SacredVerse[];
}

export interface SamavedaGanaSection {
  id: string;
  name: string;
  nameHi: string;
  arcikaBasis: 'purvarchika' | 'uttararchika';
  description: string;
  descriptionHi: string;
  status: 'framework-ready';
}

export interface SamavedaArchikaData {
  recension: string;
  recensionHi: string;
  totalMantras: number;
  purvarchika: {
    title: string;
    titleHi: string;
    totalMantras: number;
    kandas: SamavedaDivisionSection[];
  };
  uttararchika: {
    title: string;
    titleHi: string;
    totalMantras: number;
    adhyayas: SamavedaDivisionSection[];
  };
  ganaSections: SamavedaGanaSection[];
  verifiedMantras: SacredVerse[];
}

export interface VanmayaEntry {
  id: string;
  realm: 'vanmaya';
  indexLabel: string;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  category: Exclude<VanmayaCategory, 'all'>;
  categoryLabel: string;
  categoryLabelHi: string;
  readTime: string;
  imageUrl: string;
  imageAlt: string;
  imageFocus?: string;
  artVariant?: VanmayaArtVariant;
  tradition: string;
  traditionHi: string;
  granth: string;
  granthHi: string;
  era: string;
  verifiedSource?: string;
  verifiedSourceHi?: string;
  sanskritDevanagari: string;
  sanskritTransliteration: string;
  translation: string;
  translationHi: string;
  verses?: SacredVerse[];
  verseCount?: number;
  keyTerm: string;
  keyTermHi?: string;
  keyTermMeaning: string;
  keyTermMeaningHi: string;
  essay: string[];
  essayHi: string[];
  concepts: {name: string; gloss: string}[];
  conceptsHi?: {name: string; gloss: string}[];
  contemplation: string;
  contemplationHi: string;
  relatedIds: string[];
  folioTitle?: string;
  folioTitleHi?: string;
  chapterNumber?: string;
}

export interface ScienceEntry {
  id: string;
  realm: 'science';
  indexLabel: string;
  title: string;
  titleHi?: string;
  subtitle: string;
  subtitleHi?: string;
  category: Exclude<ScienceCategory, 'all'>;
  categoryLabel: string;
  categoryLabelHi?: string;
  readTime: string;
  imageUrl: string;
  imageAlt: string;
  imageFocus?: string;
  discipline: string;
  disciplineHi?: string;
  primaryPrinciple: string;
  primaryPrincipleHi?: string;
  metricLabel: string;
  metricLabelHi?: string;
  metricValue: string;
  keyObservation: string;
  keyObservationHi?: string;
  verifiedSource?: string;
  verifiedSourceHi?: string;
  essay: string[];
  essayHi?: string[];
  anchors: {label: string; value: string; note: string}[];
  anchorsHi?: {label: string; value: string; note: string}[];
  researchHorizon: string;
  researchHorizonHi?: string;
  caseStudy?: ScienceCaseStudy;
  studyNotes?: ScienceStudyNote[];
  relatedIds: string[];
}

export interface ScienceCaseStudy {
  title: string;
  titleHi?: string;
  subject: string;
  subjectHi?: string;
  protocol: string;
  protocolHi?: string;
  findings: string;
  findingsHi?: string;
  significance: string;
  significanceHi?: string;
}

export interface ScienceStudyNote {
  topic: string;
  topicHi?: string;
  detail: string;
  detailHi?: string;
}

export type ArchiveEntry = VanmayaEntry | ScienceEntry;

export interface SavedEntryRecord {
  entryId: string;
  realm: RealmType;
  savedAt: string;
}
