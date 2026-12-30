import type {SacredVerse, VanmayaEntry} from '../../types/universe';
import {RIGVEDA_MANDALAS, NASADIYA_VERSES} from './mandalasData';

export const RIGVEDA_SAMHITA_ID = 'vanmaya-rigveda-samhita';
export const RIGVEDA_MANDALA1_ID = 'vanmaya-rigveda';

let mandala1Promise: Promise<SacredVerse[]> | null = null;
let mandala2Promise: Promise<SacredVerse[]> | null = null;
let mandala3Promise: Promise<SacredVerse[]> | null = null;
let mandala4Promise: Promise<SacredVerse[]> | null = null;
let mandala5Promise: Promise<SacredVerse[]> | null = null;
let mandala6Promise: Promise<SacredVerse[]> | null = null;
let mandala7Promise: Promise<SacredVerse[]> | null = null;
let mandala8Promise: Promise<SacredVerse[]> | null = null;
let mandala9Promise: Promise<SacredVerse[]> | null = null;
let mandala10Promise: Promise<SacredVerse[]> | null = null;

export function loadRigvedaMandala1Verses(): Promise<SacredVerse[]> {
  if (!mandala1Promise) {
    mandala1Promise = import('./mandala1.json').then(
      (mod) => mod.default as SacredVerse[],
    ).catch(() => []);
  }
  return mandala1Promise;
}

export function loadRigvedaMandala2Verses(): Promise<SacredVerse[]> {
  if (!mandala2Promise) {
    mandala2Promise = import('./mandala2.json').then(
      (mod) => mod.default as SacredVerse[],
    ).catch(() => []);
  }
  return mandala2Promise;
}

export function loadRigvedaMandala3Verses(): Promise<SacredVerse[]> {
  if (!mandala3Promise) {
    mandala3Promise = import('./mandala3.json').then(
      (mod) => mod.default as SacredVerse[],
    ).catch(() => []);
  }
  return mandala3Promise;
}

export function loadRigvedaMandala4Verses(): Promise<SacredVerse[]> {
  if (!mandala4Promise) {
    mandala4Promise = import('./mandala4.json').then(
      (mod) => mod.default as SacredVerse[],
    ).catch(() => []);
  }
  return mandala4Promise;
}

export function loadRigvedaMandala5Verses(): Promise<SacredVerse[]> {
  if (!mandala5Promise) {
    mandala5Promise = import('./mandala5.json').then(
      (mod) => mod.default as SacredVerse[],
    ).catch(() => []);
  }
  return mandala5Promise;
}

export function loadRigvedaMandala6Verses(): Promise<SacredVerse[]> {
  if (!mandala6Promise) {
    mandala6Promise = import('./mandala6.json').then(
      (mod) => mod.default as SacredVerse[],
    ).catch(() => []);
  }
  return mandala6Promise;
}

export function loadRigvedaMandala7Verses(): Promise<SacredVerse[]> {
  if (!mandala7Promise) {
    mandala7Promise = import('./mandala7.json').then(
      (mod) => mod.default as SacredVerse[],
    ).catch(() => []);
  }
  return mandala7Promise;
}

export function loadRigvedaMandala8Verses(): Promise<SacredVerse[]> {
  if (!mandala8Promise) {
    mandala8Promise = import('./mandala8.json').then(
      (mod) => mod.default as SacredVerse[],
    ).catch(() => []);
  }
  return mandala8Promise;
}

export function loadRigvedaMandala9Verses(): Promise<SacredVerse[]> {
  if (!mandala9Promise) {
    mandala9Promise = import('./mandala9.json').then(
      (mod) => mod.default as SacredVerse[],
    ).catch(() => []);
  }
  return mandala9Promise;
}

export function loadRigvedaMandala10Verses(): Promise<SacredVerse[]> {
  if (!mandala10Promise) {
    mandala10Promise = import('./mandala10.json').then(
      (mod) => mod.default as SacredVerse[],
    ).catch(() => []);
  }
  return mandala10Promise;
}

export function loadRigvedaMandalaVerses(mandalaNumber: number): Promise<SacredVerse[]> {
  if (mandalaNumber === 1) {
    return loadRigvedaMandala1Verses();
  }
  if (mandalaNumber === 2) {
    return loadRigvedaMandala2Verses();
  }
  if (mandalaNumber === 3) {
    return loadRigvedaMandala3Verses();
  }
  if (mandalaNumber === 4) {
    return loadRigvedaMandala4Verses();
  }
  if (mandalaNumber === 5) {
    return loadRigvedaMandala5Verses();
  }
  if (mandalaNumber === 6) {
    return loadRigvedaMandala6Verses();
  }
  if (mandalaNumber === 7) {
    return loadRigvedaMandala7Verses();
  }
  if (mandalaNumber === 8) {
    return loadRigvedaMandala8Verses();
  }
  if (mandalaNumber === 9) {
    return loadRigvedaMandala9Verses();
  }
  if (mandalaNumber === 10) {
    return loadRigvedaMandala10Verses();
  }
  return Promise.resolve(NASADIYA_VERSES);
}

export {RIGVEDA_MANDALAS};

export const RIGVEDA_SAMHITA_ENTRY: VanmayaEntry = {
  id: RIGVEDA_SAMHITA_ID,
  realm: 'vanmaya',
  indexLabel: 'G·01',
  title: 'Ṛgveda Saṁhitā — Complete Mandalas 1–10',
  titleHi: 'ऋग्वेद संहिता — सम्पूर्ण दश मण्डल (मण्डल १ से १०)',
  subtitle:
    'All 10 Mandalas, 1,028 Sūktas and 10,552 mantras with Śākala recension & Chaukhamba Hindi translation',
  subtitleHi:
    'दशों मण्डल, १०२८ सूक्त एवं १०,५५२ प्रामाणिक मन्त्र — शाकल संहिता, सस्वर मूल पाठ व चौखम्बा हिन्दी अर्थ',
  category: 'vedas',
  categoryLabel: '4 Vedas',
  categoryLabelHi: 'चतुर्वेद संहिता',
  readTime: '10 Mandalas · 1,028 Sūktas',
  imageUrl: '/src/assets/images/rigveda_m1_agni_1795929282212.webp',
  imageAlt:
    'Sacred Vedic Agni Yajna altar beneath a starry temple sky and twelve-spoked cosmic solar wheel',
  imageFocus: 'center',
  tradition: 'Ṛgveda Saṁhitā · Śākala Śākhā · Mandalas 1–10',
  traditionHi: 'ऋग्वेद संहिता · शाकल शाखा · सम्पूर्ण दश मण्डल',
  granth: 'Ṛgveda · Mandalas 1–10 (Complete Samhitā)',
  granthHi: 'ऋग्वेद संहिता · दश मण्डल (सम्पूर्ण)',
  era: 'c. 1500–1000 BCE',
  verifiedSource:
    'Verified against GRETIL Univ. of Göttingen (Theodor Aufrecht, Śākala Śākhā) and Pandit Rama Govinda Trivedi Chaukhamba Edition (1992). Complete Śākala Saṁhitā: Mandala 1 (191 Sūktas, 2,006 Mantras), Mandala 2 (43 Sūktas, 429 Mantras), Mandala 3 (62 Sūktas, 617 Mantras, including Gāyatrī Mantra 3.62.10), Mandala 4 (58 Sūktas, 589 Mantras, Vāmadeva lineage), Mandala 5 (87 Sūktas, 727 Mantras, Atri Bhauma lineage), Mandala 6 (75 Sūktas, 765 Mantras, Bharadvāja Bārhaspatya lineage), Mandala 7 (104 Sūktas, 841 Mantras, Vasiṣṭha Maitrāvaruṇi lineage, including Mahāmṛtyuñjaya Mantra 7.59.12), Mandala 8 (103 Sūktas, 1,716 Mantras, Kaṇva & Āṅgirasa lineage, including the 11 Vālakhilya Sūktas 8.49–8.59), Mandala 9 (114 Sūktas, 1,108 Mantras, Pavamāna Soma), and Mandala 10 (191 Sūktas, 1,754 Mantras, including Puruṣa 10.90, Hiraṇyagarbha 10.121, Devī 10.125, Nāsadīya 10.129, and Saṁjñāna 10.191).',
  verifiedSourceHi:
    'चौखम्बा संस्कृत प्रतिष्ठान (पण्डित रामगोविन्द त्रिवेदी, १९९२) एवं GRETIL औफ्रेख्ट शाकल संहिता संस्करण से पूर्णतः सत्यापित। सम्पूर्ण १० मण्डल, १०२८ सूक्त एवं १०,५५२ मन्त्र: प्रथम मण्डल (१९१ सूक्त, २००६ मन्त्र), द्वितीय मण्डल (४३ सूक्त, ४२९ मन्त्र), तृतीय मण्डल (६२ सूक्त, ६१७ मन्त्र — गायत्री मन्त्र ३.६२.१० सहित), चतुर्थ मण्डल (५८ सूक्त, ५८९ मन्त्र — वामदेव ऋषि), पञ्चम मण्डल (८७ सूक्त, ७२७ मन्त्र — अत्रि भौम ऋषि), षष्ठ मण्डल (७५ सूक्त, ७६५ मन्त्र — भरद्वाज बार्हस्पत्य ऋषि परम्परा), सप्तम मण्डल (१०४ सूक्त, ८४१ मन्त्र — वसिष्ठ मैत्रावरुणि ऋषि परम्परा, महामृत्युञ्जय मन्त्र ७.५९.१२ सहित), अष्टम मण्डल (१०३ सूक्त, १७१६ मन्त्र — कण्व एवं आङ्गिरस ऋषि परम्परा, ११ वालखिल्य सूक्त ८.४९–८.५९ सहित), नवम मण्डल (११४ सूक्त, ११०८ मन्त्र — पवमान सोम) तथा दशम मण्डल (१९१ सूक्त, १७५४ मन्त्र — पुरुष १०.९०, हिरण्यगर्भ १०.१२१, देवी १०.१२५, नासदीय १०.१२९ व संज्ञान सूक्त १०.१९१ सहित पूर्ण संहिता)।',
  sanskritDevanagari:
    'अ॒ग्निमी॑ळे पु॒रोहि॑तं य॒ज्ञस्य॑ दे॒वमृ॒त्विज॑म् ।\nहोता॑रं रत्न॒धात॑मम् ॥ १ ॥',
  sanskritTransliteration:
    'agnim īḷe purohitaṃ yajñasya devam ṛtvijam |\nhotāraṃ ratnadhātamam ||',
  translation:
    'I laud Agni, the chosen Priest, God, minister of sacrifice, the Hotar, lavishest of wealth.',
  translationHi:
    'यज्ञ के पुरोहित, दीप्तिमान्, देवों को बुलानेवाले ऋत्विक् और रत्नधारी अग्नि की मैं स्तुति करता हूँ।',
  verseCount: 10552,
  keyTerm: 'Tat Savitur Vareṇyaṁ (३.६२.१०)',
  keyTermHi: 'तत् सवितुर्वरेण्यम् (गायत्री मन्त्र)',
  keyTermMeaning: 'We meditate on that most excellent glory of the divine Savitr.',
  keyTermMeaningHi: 'हम उन देव सविता के वरेण्य तेज का ध्यान करते हैं।',
  essay: [
    'The Ṛgveda Saṁhitā is humanity’s oldest spiritual and poetic masterpiece, structured into ten Mandalas (books) containing 1,028 Sūktas and 10,552 mantras.',
    'It preserves the ancient Ṛṣi traditions of Madhucchandas, Gṛtsamada, Viśvāmitra, Vāmadeva, Atri, Bharadvāja, Vasiṣṭha, Kaṇva, Pavamana Soma, and diverse Ṛṣis of Mandala 10 including the Nāsadīya Sūkta.',
  ],
  essayHi: [
    'ऋग्वेद संहिता मानव जाति का आद्यतम आध्यात्मिक एवं काव्यमय ग्रंथ है, जो दस मण्डलों में विभक्त होकर १०२८ सूक्तों और १०,५५२ मन्त्रों को संजोए हुए है।',
    'यह मधुच्छन्दा, गृत्समद, विश्वामित्र, वामदेव, अत्रि, भरद्वाज, वसिष्ठ, कण्व, पवमान सोम तथा दशम मण्डल के नासदीय सूक्त जैसे आद्यतम ऋषियों की वाणी का शाश्वत भंडार है.',
  ],
  concepts: [],
  contemplation: 'Contemplate the eternal flow of sacred utterance originating from the depths of silence.',
  contemplationHi: 'मौन की गहराइयों से स्फुरित होने वाली पवित्र वाणी के शाश्वत प्रवाह का चिन्तन करें।',
  relatedIds: ['vanmaya-samaveda', 'vanmaya-yajurveda'],
  folioTitle: 'ऋग्वेद संहिता · मण्डल १–१०',
  folioTitleHi: 'ऋग्वेद संहिता · सम्पूर्ण दश मण्डल',
  chapterNumber: 'मण्डल १–१० · १०२८ सूक्त',
};
