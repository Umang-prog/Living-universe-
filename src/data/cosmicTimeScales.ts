/**
 * Curated bilingual dataset comparing classical Vedic cosmological time scales
 * (Sūrya-Siddhānta 1.11–23, Viṣṇu Purāṇa 1.3, Bhāgavata Purāṇa 3.11) with
 * modern empirical astrophysics scales (Planck 2018 ΛCDM, Gaia DR3, radiometric
 * chronometry, and stellar evolution theory).
 *
 * Methodological integrity: Each tradition is sourced independently with exact
 * figures and units; logarithmic values (log10) are computed directly from
 * canonical durations so multi-decade spans render accurately in Recharts.
 */

export const SECONDS_PER_YEAR = 31_557_600; // Julian year (365.25 days)
export const AGE_OF_EARTH_YEARS = 4.543e9; // 4.543 billion years
export const AGE_OF_UNIVERSE_YEARS = 1.3787e10; // 13.787 billion years (Planck 2018)

export type TimeDisplayUnit = 'years' | 'seconds' | 'earthAges' | 'universeAges';

export interface CosmicEpochPair {
  id: string;
  tierIndex: string;
  shortLabelEn: string;
  shortLabelHi: string;
  tierTitleEn: string;
  tierTitleHi: string;
  // Vedic Kāla side
  vedicNameEn: string;
  vedicNameHi: string;
  vedicSanskrit: string;
  vedicYears: number;
  vedicLog10Years: number;
  vedicLog10Seconds: number;
  vedicExactEn: string;
  vedicExactHi: string;
  vedicSourceEn: string;
  vedicSourceHi: string;
  vedicFormulaEn: string;
  vedicFormulaHi: string;
  // Modern Astrophysics side
  astroNameEn: string;
  astroNameHi: string;
  astroYears: number;
  astroLog10Years: number;
  astroLog10Seconds: number;
  astroExactEn: string;
  astroExactHi: string;
  astroSourceEn: string;
  astroSourceHi: string;
  astroMethodEn: string;
  astroMethodHi: string;
  // Comparative context (respecting both methods)
  ratioLabel: string;
  insightEn: string;
  insightHi: string;
}

function log10Yr(years: number): number {
  return Number(Math.log10(years).toFixed(2));
}

function log10Sec(years: number): number {
  return Number(Math.log10(years * SECONDS_PER_YEAR).toFixed(2));
}

export const COSMIC_EPOCH_PAIRS: CosmicEpochPair[] = [
  {
    id: 'epoch-human',
    tierIndex: '01',
    shortLabelEn: 'Human Cycle',
    shortLabelHi: 'मानव चक्र',
    tierTitleEn: 'Human Span & Orbital Century',
    tierTitleHi: 'मानव शताब्दी एवं ग्रह परिक्रमा',
    vedicNameEn: 'Śatāyuṣ / Human Century',
    vedicNameHi: 'शतायुष् (वैदिक शताब्दी)',
    vedicSanskrit: 'शतायुर्वै पुरुषः',
    vedicYears: 100,
    vedicLog10Years: log10Yr(100),
    vedicLog10Seconds: log10Sec(100),
    vedicExactEn: '100 Solar Years (10² yr)',
    vedicExactHi: '१०० सौर वर्ष (10² वर्ष)',
    vedicSourceEn: 'Śatapatha Brāhmaṇa 10.2.6.8 · Ṛgveda 1.89.9',
    vedicSourceHi: 'शतपथ ब्राह्मण १०.२.६.८ · ऋग्वेद १.८९.९',
    vedicFormulaEn: '36,000 Sāvana days · baseline human rhythm',
    vedicFormulaHi: '३६,००० सावन दिवस · मानवीय आयु-प्रमाण',
    astroNameEn: 'Outer Giant Orbital Scale (Uranus)',
    astroNameHi: 'अरुण ग्रह (यूरेनस) कक्षीय काल',
    astroYears: 84.02,
    astroLog10Years: log10Yr(84.02),
    astroLog10Seconds: log10Sec(84.02),
    astroExactEn: '84.02 Earth Years',
    astroExactHi: '८४.०२ सौर वर्ष',
    astroSourceEn: 'NASA JPL Planetary Fact Sheet',
    astroSourceHi: 'नासा जेपीएल ग्रहीय मानक',
    astroMethodEn: 'Keplerian orbital mechanics (a = 19.19 AU)',
    astroMethodHi: 'केप्लर कक्षीय यान्त्रिकी (१९.१९ AU)',
    ratioLabel: '1.19×',
    insightEn:
      'Both traditions anchor deep cosmic chronology to observable terrestrial and planetary revolutions before scaling outward.',
    insightHi:
      'दोनों परम्पराएँ ब्रह्माण्डीय कालगणना का आधार प्रत्यक्ष सौर-ग्रहीय परिक्रमाओं से प्रारम्भ करती हैं।',
  },
  {
    id: 'epoch-kali-holocene',
    tierIndex: '02',
    shortLabelEn: 'Kali / Climate',
    shortLabelHi: 'कलि / हिमयुग',
    tierTitleEn: 'Kali Yuga & Glacial Orbital Cycles',
    tierTitleHi: 'कलियुग एवं मिलान्कोविच जलवायु चक्र',
    vedicNameEn: 'Kali Yuga',
    vedicNameHi: 'कलियुग',
    vedicSanskrit: 'कलियुगम् (१,२०० दिव्य वर्ष)',
    vedicYears: 4.32e5,
    vedicLog10Years: log10Yr(4.32e5),
    vedicLog10Seconds: log10Sec(4.32e5),
    vedicExactEn: '432,000 Years (4.32 × 10⁵ yr)',
    vedicExactHi: '४,३२,००० वर्ष (4.32 × 10⁵ वर्ष)',
    vedicSourceEn: 'Sūrya-Siddhānta 1.15–17',
    vedicSourceHi: 'सूर्य-सिद्धान्त १.१५–१७',
    vedicFormulaEn: '1,200 Divya (celestial) years × 360 human years',
    vedicFormulaHi: '१,२०० दिव्य वर्ष × ३६० सौर वर्ष',
    astroNameEn: 'Long Orbital Eccentricity Cycle',
    astroNameHi: 'दीर्घ कक्षीय उत्केन्द्रता चक्र',
    astroYears: 4.05e5,
    astroLog10Years: log10Yr(4.05e5),
    astroLog10Seconds: log10Sec(4.05e5),
    astroExactEn: '405,000 Years (4.05 × 10⁵ yr)',
    astroExactHi: '४,०५,००० वर्ष (4.05 × 10⁵ वर्ष)',
    astroSourceEn: 'Milankovitch Jupiter–Venus Eccentricity Beat',
    astroSourceHi: 'मिलान्कोविच बृहस्पति–शुक्र कक्षीय आवृत्ति',
    astroMethodEn: 'Sedimentary paleoclimate metronome (g₂ − g₅)',
    astroMethodHi: 'भू-रासायनिक जलवायु कालमापी (g₂ − g₅)',
    ratioLabel: '1.07×',
    insightEn:
      'Kali Yuga (432 kyr) sits within 7% of Earth’s 405 kyr long-eccentricity climate metronome driven by Jupiter and Venus.',
    insightHi:
      'कलियुग (४.३२ लाख वर्ष) पृथ्वी के ४.०५ लाख वर्षीय दीर्घ कक्षीय जलवायु चक्र के लगभग समकक्ष है।',
  },
  {
    id: 'epoch-caturyuga-hominin',
    tierIndex: '03',
    shortLabelEn: 'Caturyuga',
    shortLabelHi: 'चतुर्युग',
    tierTitleEn: 'Mahāyuga & Human Lineage Epoch',
    tierTitleHi: 'महायुग एवं मानव विकास कालखण्ड',
    vedicNameEn: 'Caturyuga (Mahāyuga)',
    vedicNameHi: 'चतुर्युग (महायुग)',
    vedicSanskrit: 'चतुर्युगम् (१२,००० दिव्य वर्ष)',
    vedicYears: 4.32e6,
    vedicLog10Years: log10Yr(4.32e6),
    vedicLog10Seconds: log10Sec(4.32e6),
    vedicExactEn: '4.32 Million Years (4.32 × 10⁶ yr)',
    vedicExactHi: '४३.२ लाख वर्ष (4.32 × 10⁶ वर्ष)',
    vedicSourceEn: 'Sūrya-Siddhānta 1.15 · Viṣṇu Purāṇa 1.3',
    vedicSourceHi: 'सूर्य-सिद्धान्त १.१५ · विष्णु पुराण १.३',
    vedicFormulaEn: 'Satya + Tretā + Dvāpara + Kali (4 : 3 : 2 : 1)',
    vedicFormulaHi: 'सत्य + त्रेता + द्वापर + कलि (४ : ३ : २ : १)',
    astroNameEn: 'Pliocene–Quaternary Hominin Era',
    astroNameHi: 'प्लायोसीन–चतुर्थक युग (मानव उद्भव)',
    astroYears: 5.33e6,
    astroLog10Years: log10Yr(5.33e6),
    astroLog10Seconds: log10Sec(5.33e6),
    astroExactEn: '5.33 Million Years (5.33 × 10⁶ yr)',
    astroExactHi: '५३.३ लाख वर्ष (5.33 × 10⁶ वर्ष)',
    astroSourceEn: 'International Commission on Stratigraphy (ICS)',
    astroSourceHi: 'अन्तर्राष्ट्रीय स्तरिकी आयोग (ICS)',
    astroMethodEn: 'Argon-argon & paleomagnetic stratigraphy',
    astroMethodHi: 'आर्गन-आर्गन व पुराचुम्बकीय कालनिर्धारण',
    ratioLabel: '0.81×',
    insightEn:
      'One full 4-Yuga cycle (4.32 Myr) spans the same multi-million-year geological window as the Pliocene–Quaternary transition.',
    insightHi:
      'एक सम्पूर्ण चतुर्युग (४३.२ लाख वर्ष) भूगर्भीय प्लायोसीन–चतुर्थक कालखण्ड के ही परिमाण में स्थित है।',
  },
  {
    id: 'epoch-manvantara-galactic',
    tierIndex: '04',
    shortLabelEn: 'Manvantara',
    shortLabelHi: 'मन्वन्तर',
    tierTitleEn: 'Manvantara & Milky Way Galactic Year',
    tierTitleHi: 'मन्वन्तर एवं आकाशगंगा सौर परिक्रमा',
    vedicNameEn: 'Manvantara (71 Caturyugas)',
    vedicNameHi: 'मन्वन्तर (७१ चतुर्युग)',
    vedicSanskrit: 'मन्वन्तरम्',
    vedicYears: 3.0672e8,
    vedicLog10Years: log10Yr(3.0672e8),
    vedicLog10Seconds: log10Sec(3.0672e8),
    vedicExactEn: '306.72 Million Years (3.07 × 10⁸ yr)',
    vedicExactHi: '३०.६७ करोड़ वर्ष (3.07 × 10⁸ वर्ष)',
    vedicSourceEn: 'Sūrya-Siddhānta 1.18 · Bhāgavata Purāṇa 3.11.24',
    vedicSourceHi: 'सूर्य-सिद्धान्त १.१८ · भागवत पुराण ३.११.२४',
    vedicFormulaEn: '71 Mahāyugas (with Sandhi = 308.45 Myr)',
    vedicFormulaHi: '७१ महायुग (सन्धि सहित ३०.८४ करोड़ वर्ष)',
    astroNameEn: 'Solar Galactic Year (Milky Way Orbit)',
    astroNameHi: 'सौर मन्दाकिनी वर्ष (गैलेक्टिक वर्ष)',
    astroYears: 2.3e8,
    astroLog10Years: log10Yr(2.3e8),
    astroLog10Seconds: log10Sec(2.3e8),
    astroExactEn: '230 Million Years (2.30 × 10⁸ yr)',
    astroExactHi: '२३ करोड़ वर्ष (2.30 × 10⁸ वर्ष)',
    astroSourceEn: 'ESA Gaia DR3 Galactic Dynamics',
    astroSourceHi: 'ईएसए गाया DR3 मन्दाकिनी गतिकी',
    astroMethodEn: 'Solar velocity (~230 km/s) at R₀ ≈ 8.2 kpc',
    astroMethodHi: 'सूर्य वेग (~२३० किमी/से) व केन्द्रीय दूरी ८.२ kpc',
    ratioLabel: '1.33×',
    insightEn:
      'A Vedic Manvantara (306.7 Myr) is comparable in magnitude to one complete revolution of our Solar System around the Milky Way core (~230 Myr).',
    insightHi:
      'एक वैदिक मन्वन्तर (३०.६७ करोड़ वर्ष) आकाशगंगा के केन्द्र के चारों ओर सूर्य की एक पूर्ण परिक्रमा (~२३ करोड़ वर्ष) के समकक्ष परिमाण का है।',
  },
  {
    id: 'epoch-kalpa-earth',
    tierIndex: '05',
    shortLabelEn: 'Kalpa / Earth',
    shortLabelHi: 'कल्प / पृथ्वी',
    tierTitleEn: 'Kalpa (Day of Brahmā) & Age of Earth',
    tierTitleHi: 'कल्प (ब्रह्म-दिवस) एवं पृथ्वी की आयु',
    vedicNameEn: 'Kalpa (1 Day of Brahmā)',
    vedicNameHi: 'कल्प (ब्रह्मा का एक दिवस)',
    vedicSanskrit: 'कल्पः (सहस्रयुगपर्यन्तम्)',
    vedicYears: 4.32e9,
    vedicLog10Years: log10Yr(4.32e9),
    vedicLog10Seconds: log10Sec(4.32e9),
    vedicExactEn: '4.32 Billion Years (4.32 × 10⁹ yr)',
    vedicExactHi: '४.३२ अरब वर्ष (4.32 × 10⁹ वर्ष)',
    vedicSourceEn: 'Bhagavad Gītā 8.17 · Sūrya-Siddhānta 1.19',
    vedicSourceHi: 'भगवद्गीता ८.१७ · सूर्य-सिद्धान्त १.१९',
    vedicFormulaEn: '1,000 Caturyugas = 14 Manvantaras + 15 Sandhis',
    vedicFormulaHi: '१,००० चतुर्युग = १४ मन्वन्तर + १५ सन्धियाँ',
    astroNameEn: 'Age of Earth & Solar System',
    astroNameHi: 'पृथ्वी एवं सौरमण्डल की आयु',
    astroYears: 4.543e9,
    astroLog10Years: log10Yr(4.543e9),
    astroLog10Seconds: log10Sec(4.543e9),
    astroExactEn: '4.543 Billion Years (4.54 × 10⁹ yr)',
    astroExactHi: '४.५४३ अरब वर्ष (4.54 × 10⁹ वर्ष)',
    astroSourceEn: 'Radiometric U–Pb & CAI Meteorite Chronology',
    astroSourceHi: 'रेडियोमीट्रिक यूरेनियम–लेड व उल्कापिण्ड कालमापन',
    astroMethodEn: 'Calcium-aluminum-rich inclusions (4.567 Gyr) & Pb isotopes',
    astroMethodHi: 'उल्कापिण्ड CAI (४.५६७ अरब वर्ष) व सीसा समस्थानिक',
    ratioLabel: '0.95×',
    insightEn:
      'Remarkably, one Vedic Kalpa (4.32 Gyr) stands at 95% of Earth’s radiometrically measured age (4.54 Gyr)—the closest numerical order-of-magnitude match in pre-modern cosmology.',
    insightHi:
      'एक वैदिक कल्प (४.३२ अरब वर्ष) पृथ्वी की वैज्ञानिक आयु (४.५४ अरब वर्ष) का लगभग ९५% है—प्राचीन कालगणना में यह एक अद्वितीय परिमाण-समानता है।',
  },
  {
    id: 'epoch-ahoratra-universe',
    tierIndex: '06',
    shortLabelEn: 'Universe Age',
    shortLabelHi: 'ब्रह्माण्ड आयु',
    tierTitleEn: 'Brahmā Day-Night & Observable Universe',
    tierTitleHi: 'ब्रह्म अहोरात्र एवं दृश्य ब्रह्माण्ड की आयु',
    vedicNameEn: 'Brahmā Ahorātra (Day + Night)',
    vedicNameHi: 'ब्रह्म अहोरात्र (दिवस + रात्रि)',
    vedicSanskrit: 'ब्रह्मणो दिवसं रात्रिं च',
    vedicYears: 8.64e9,
    vedicLog10Years: log10Yr(8.64e9),
    vedicLog10Seconds: log10Sec(8.64e9),
    vedicExactEn: '8.64 Billion Years (8.64 × 10⁹ yr)',
    vedicExactHi: '८.६४ अरब वर्ष (8.64 × 10⁹ वर्ष)',
    vedicSourceEn: 'Bhagavad Gītā 8.17–19 · Viṣṇu Purāṇa 1.3.26',
    vedicSourceHi: 'भगवद्गीता ८.१७–१९ · विष्णु पुराण १.३.२६',
    vedicFormulaEn: '2 Kalpas (manifestation day + latent pralaya night)',
    vedicFormulaHi: '२ कल्प (सृष्टि-दिवस + प्रलय-रात्रि)',
    astroNameEn: 'Age of Observable Universe (ΛCDM)',
    astroNameHi: 'दृश्य ब्रह्माण्ड की आयु (ΛCDM)',
    astroYears: 1.3787e10,
    astroLog10Years: log10Yr(1.3787e10),
    astroLog10Seconds: log10Sec(1.3787e10),
    astroExactEn: '13.787 Billion Years (1.38 × 10¹⁰ yr)',
    astroExactHi: '१३.७८७ अरब वर्ष (1.38 × 10¹⁰ वर्ष)',
    astroSourceEn: 'ESA Planck 2018 CMB Legacy Collaboration',
    astroSourceHi: 'ईएसए प्लांक २०१८ कॉस्मिक माइक्रोवेव बैकग्राउण्ड',
    astroMethodEn: 'Cosmic Microwave Background power spectrum & BAO',
    astroMethodHi: 'CMB तापमान विषमता स्पेक्ट्रम एवं BAO मापन',
    ratioLabel: '0.63×',
    insightEn:
      'Both a complete Brahmā Day-Night cycle (8.64 Gyr) and the ΛCDM cosmic age (13.79 Gyr) inhabit the exact same 10¹⁰-year cosmological tier (difference of only 0.20 dex).',
    insightHi:
      'ब्रह्म अहोरात्र (८.६४ अरब वर्ष) तथा आधुनिक ब्रह्माण्ड आयु (१३.७९ अरब वर्ष) दोनों एक ही 10¹⁰-वर्षीय ब्रह्माण्डीय स्तर में स्थित हैं।',
  },
  {
    id: 'epoch-mahakalpa-stelliferous',
    tierIndex: '07',
    shortLabelEn: 'Mahākalpa',
    shortLabelHi: 'महाकल्प',
    tierTitleEn: 'Mahākalpa & Stelliferous Star Era',
    tierTitleHi: 'महाकल्प (ब्रह्मायु) एवं तारकीय युग',
    vedicNameEn: 'Mahākalpa (100 Brahmā Years)',
    vedicNameHi: 'महाकल्प (ब्रह्मा की पूर्ण आयु)',
    vedicSanskrit: 'महाकल्पः / द्विपरार्धम्',
    vedicYears: 3.1104e14,
    vedicLog10Years: log10Yr(3.1104e14),
    vedicLog10Seconds: log10Sec(3.1104e14),
    vedicExactEn: '311.04 Trillion Years (3.11 × 10¹⁴ yr)',
    vedicExactHi: '३११.०४ नील / खरब वर्ष (3.11 × 10¹⁴ वर्ष)',
    vedicSourceEn: 'Sūrya-Siddhānta 1.21 · Bhāgavata Purāṇa 3.11.33',
    vedicSourceHi: 'सूर्य-सिद्धान्त १.२१ · भागवत पुराण ३.११.३३',
    vedicFormulaEn: '360 Brahmā days × 100 Brahmā years × 8.64 Gyr',
    vedicFormulaHi: '३६० ब्रह्म-दिवस × १०० ब्रह्म-वर्ष × ८.६४ अरब वर्ष',
    astroNameEn: 'Stelliferous Era (End of Star Formation)',
    astroNameHi: 'तारकीय युग (नक्षत्र निर्माण की सीमा)',
    astroYears: 1e14,
    astroLog10Years: log10Yr(1e14),
    astroLog10Seconds: log10Sec(1e14),
    astroExactEn: '~100 Trillion Years (1.0 × 10¹⁴ yr)',
    astroExactHi: '~१०० खरब वर्ष (1.0 × 10¹⁴ वर्ष)',
    astroSourceEn: 'Adams & Laughlin (1997) Rev. Mod. Phys.',
    astroSourceHi: 'एडम्स व लॉफलिन (१९९७) खगोलभौतिकी मानक',
    astroMethodEn: 'Red-dwarf hydrogen-burning lifetimes (M ≈ 0.08 M☉)',
    astroMethodHi: 'लाल वामन तारों का हाइड्रोजन संलयन जीवनकाल',
    ratioLabel: '3.11×',
    insightEn:
      'The complete 100-year Brahmā lifecycle (3.11 × 10¹⁴ yr) closely brackets the astrophysical Stelliferous Era (~10¹⁴ yr), when the last red-dwarf stars extinguish across galaxies.',
    insightHi:
      'सम्पूर्ण महाकल्प (3.11 × 10¹⁴ वर्ष) आधुनिक खगोलभौतिकी के तारकीय युग (~10¹⁴ वर्ष) के अत्यन्त निकट है, जब अन्तिम लाल वामन तारे बुझते हैं।',
  },
];

export interface DeepTimePoint {
  step: string;
  labelEn: string;
  labelHi: string;
  vedicLogSec: number | null;
  astroLogSec: number | null;
  vedicTermEn: string;
  vedicTermHi: string;
  astroTermEn: string;
  astroTermHi: string;
}

/**
 * 10-step logarithmic sweep in log10(seconds) from the smallest named quantum
 * / classical instants to the grandest cosmic eras (spanning 66 orders of magnitude).
 */
export const DEEP_TIME_CONTINUUM: DeepTimePoint[] = [
  {
    step: 'T1',
    labelEn: 'Planck',
    labelHi: 'प्लांक',
    vedicLogSec: null,
    astroLogSec: -43.27,
    vedicTermEn: 'Beyond gross measure (Paramāṇu-kāla concept)',
    vedicTermHi: 'स्थूल माप से परे (परमाणु-काल धारणा)',
    astroTermEn: 'Planck Time (5.39 × 10⁻⁴⁴ s)',
    astroTermHi: 'प्लांक समय (5.39 × 10⁻⁴⁴ से.)',
  },
  {
    step: 'T2',
    labelEn: 'Truṭi',
    labelHi: 'त्रुटि',
    vedicLogSec: -4.53,
    astroLogSec: -6.0,
    vedicTermEn: 'Truṭi (~2.96 × 10⁻⁵ s · Bhāgavata 3.11)',
    vedicTermHi: 'त्रुटि (~2.96 × 10⁻⁵ से. · भागवत ३.११)',
    astroTermEn: 'Muon Decay / Microsecond (10⁻⁶ s)',
    astroTermHi: 'म्यूऑन क्षय / माइक्रोसेकण्ड (10⁻⁶ से.)',
  },
  {
    step: 'T3',
    labelEn: 'Nimeṣa',
    labelHi: 'निमेष',
    vedicLogSec: -0.67,
    astroLogSec: 0.0,
    vedicTermEn: 'Nimeṣa (~0.21 s · blink of an eye)',
    vedicTermHi: 'निमेष (~०.२१ से. · पलक झपकना)',
    astroTermEn: 'SI Second (Cs-133 hyperfine clock)',
    astroTermHi: 'SI सेकण्ड (सीज़ियम-१३३ परमाणु घड़ी)',
  },
  {
    step: 'T4',
    labelEn: 'Prāṇa / Day',
    labelHi: 'अहोरात्र',
    vedicLogSec: 4.94,
    astroLogSec: 4.94,
    vedicTermEn: 'Sāvana Day (86,400 s · 21,600 Prāṇas)',
    vedicTermHi: 'सावन दिवस (८६,४०० से. · २१,६०० प्राण)',
    astroTermEn: 'Mean Solar Day (86,400 s)',
    astroTermHi: 'औसत सौर दिवस (८६,४०० से.)',
  },
  {
    step: 'T5',
    labelEn: 'Solar Yr',
    labelHi: 'संवत्सर',
    vedicLogSec: 7.5,
    astroLogSec: 7.5,
    vedicTermEn: 'Sūrya-Siddhānta Sidereal Year (365.2587 d)',
    vedicTermHi: 'सूर्य-सिद्धान्त नाक्षत्र वर्ष (३६५.२५८७ दिन)',
    astroTermEn: 'Modern Sidereal Year (365.2564 d)',
    astroTermHi: 'आधुनिक नाक्षत्र वर्ष (३६५.२५६४ दिन)',
  },
  {
    step: 'T6',
    labelEn: 'Kali',
    labelHi: 'कलि',
    vedicLogSec: 13.13,
    astroLogSec: 13.11,
    vedicTermEn: 'Kali Yuga (1.36 × 10¹³ s)',
    vedicTermHi: 'कलियुग (1.36 × 10¹³ से.)',
    astroTermEn: 'Orbital Eccentricity Cycle (1.28 × 10¹³ s)',
    astroTermHi: 'कक्षीय उत्केन्द्रता चक्र (1.28 × 10¹³ से.)',
  },
  {
    step: 'T7',
    labelEn: 'Caturyuga',
    labelHi: 'चतुर्युग',
    vedicLogSec: 14.13,
    astroLogSec: 14.23,
    vedicTermEn: 'Caturyuga (1.36 × 10¹⁴ s)',
    vedicTermHi: 'चतुर्युग (1.36 × 10¹⁴ से.)',
    astroTermEn: 'Pliocene–Quaternary Span (1.68 × 10¹⁴ s)',
    astroTermHi: 'प्लायोसीन–चतुर्थक काल (1.68 × 10¹⁴ से.)',
  },
  {
    step: 'T8',
    labelEn: 'Manvantara',
    labelHi: 'मन्वन्तर',
    vedicLogSec: 15.99,
    astroLogSec: 15.86,
    vedicTermEn: 'Manvantara (9.68 × 10¹⁵ s)',
    vedicTermHi: 'मन्वन्तर (9.68 × 10¹⁵ से.)',
    astroTermEn: 'Galactic Year (7.26 × 10¹⁵ s)',
    astroTermHi: 'मन्दाकिनी वर्ष (7.26 × 10¹⁵ से.)',
  },
  {
    step: 'T9',
    labelEn: 'Kalpa',
    labelHi: 'कल्प',
    vedicLogSec: 17.13,
    astroLogSec: 17.16,
    vedicTermEn: 'Kalpa (1.36 × 10¹⁷ s)',
    vedicTermHi: 'कल्प (1.36 × 10¹⁷ से.)',
    astroTermEn: 'Age of Earth (1.43 × 10¹⁷ s)',
    astroTermHi: 'पृथ्वी की आयु (1.43 × 10¹⁷ से.)',
  },
  {
    step: 'T10',
    labelEn: 'Mahākalpa',
    labelHi: 'महाकल्प',
    vedicLogSec: 21.99,
    astroLogSec: 21.5,
    vedicTermEn: 'Mahākalpa (9.82 × 10²¹ s)',
    vedicTermHi: 'महाकल्प (9.82 × 10²¹ से.)',
    astroTermEn: 'Stelliferous Era (3.16 × 10²¹ s)',
    astroTermHi: 'तारकीय युग (3.16 × 10²¹ से.)',
  },
];

export interface YugaHarmonicEntry {
  id: string;
  nameEn: string;
  nameHi: string;
  sanskrit: string;
  ratioWeight: number;
  yearsMillions: number;
  divyaYears: number;
  astroBenchmarkEn: string;
  astroBenchmarkHi: string;
  astroYearsMillions: number;
}

/**
 * Linear comparison (in millions of years) of the 4:3:2:1 Caturyuga harmonic
 * architecture alongside Earth's Quaternary & Pleistocene climate epochs.
 */
export const YUGA_HARMONIC_BREAKDOWN: YugaHarmonicEntry[] = [
  {
    id: 'satya',
    nameEn: 'Satya (Kṛta)',
    nameHi: 'सत्ययुग',
    sanskrit: 'कृतयुगम् (४ भाग)',
    ratioWeight: 4,
    yearsMillions: 1.728,
    divyaYears: 4800,
    astroBenchmarkEn: 'Early Pleistocene Ice-Sheet Expansion',
    astroBenchmarkHi: 'प्रारम्भिक प्लीस्टोसीन हिमचादर विस्तार',
    astroYearsMillions: 1.8,
  },
  {
    id: 'treta',
    nameEn: 'Tretā Yuga',
    nameHi: 'त्रेतायुग',
    sanskrit: 'त्रेतायुगम् (३ भाग)',
    ratioWeight: 3,
    yearsMillions: 1.296,
    divyaYears: 3600,
    astroBenchmarkEn: 'Mid-Pleistocene Transition (100 kyr shift)',
    astroBenchmarkHi: 'मध्य प्लीस्टोसीन जलवायु परिवर्तन',
    astroYearsMillions: 1.25,
  },
  {
    id: 'dvapara',
    nameEn: 'Dvāpara Yuga',
    nameHi: 'द्वापरयुग',
    sanskrit: 'द्वापरयुगम् (२ भाग)',
    ratioWeight: 2,
    yearsMillions: 0.864,
    divyaYears: 2400,
    astroBenchmarkEn: 'Brunhes–Matuyama Geomagnetic Reversal',
    astroBenchmarkHi: 'ब्रुन्हेस–मत्सुयामा भू-चुम्बकीय व्युत्क्रमण',
    astroYearsMillions: 0.781,
  },
  {
    id: 'kali',
    nameEn: 'Kali Yuga',
    nameHi: 'कलियुग',
    sanskrit: 'कलियुगम् (१ भाग)',
    ratioWeight: 1,
    yearsMillions: 0.432,
    divyaYears: 1200,
    astroBenchmarkEn: 'Long Orbital Eccentricity Metronome',
    astroBenchmarkHi: 'दीर्घ कक्षीय उत्केन्द्रता चक्र',
    astroYearsMillions: 0.405,
  },
];

export function formatConvertedDuration(
  years: number,
  unit: TimeDisplayUnit,
  lang: 'en' | 'hi',
): string {
  if (unit === 'seconds') {
    const secs = years * SECONDS_PER_YEAR;
    const exp = Math.floor(Math.log10(secs));
    const mantissa = (secs / 10 ** exp).toFixed(2);
    return lang === 'hi' ? `${mantissa} × 10^${exp} से.` : `${mantissa} × 10^${exp} s`;
  }
  if (unit === 'earthAges') {
    const ratio = years / AGE_OF_EARTH_YEARS;
    if (ratio >= 100) {
      return `${ratio.toLocaleString('en-US', {maximumFractionDigits: 0})}× ${lang === 'hi' ? 'पृथ्वी आयु' : 'Earth Ages'}`;
    }
    if (ratio >= 0.01) {
      return `${ratio.toFixed(2)}× ${lang === 'hi' ? 'पृथ्वी आयु' : 'Earth Ages'}`;
    }
    return `${ratio.toExponential(2)}× ${lang === 'hi' ? 'पृथ्वी आयु' : 'Earth Ages'}`;
  }
  if (unit === 'universeAges') {
    const ratio = years / AGE_OF_UNIVERSE_YEARS;
    if (ratio >= 100) {
      return `${ratio.toLocaleString('en-US', {maximumFractionDigits: 0})}× ${lang === 'hi' ? 'ब्रह्माण्ड आयु' : 'Universe Ages'}`;
    }
    if (ratio >= 0.01) {
      return `${ratio.toFixed(2)}× ${lang === 'hi' ? 'ब्रह्माण्ड आयु' : 'Universe Ages'}`;
    }
    return `${ratio.toExponential(2)}× ${lang === 'hi' ? 'ब्रह्माण्ड आयु' : 'Universe Ages'}`;
  }
  // Default: readable years
  if (years >= 1e12) {
    return `${(years / 1e12).toFixed(2)} ${lang === 'hi' ? 'खरब वर्ष' : 'Trillion yr'}`;
  }
  if (years >= 1e9) {
    return `${(years / 1e9).toFixed(2)} ${lang === 'hi' ? 'अरब वर्ष' : 'Billion yr'}`;
  }
  if (years >= 1e6) {
    return `${(years / 1e6).toFixed(2)} ${lang === 'hi' ? 'दस लाख वर्ष' : 'Million yr'}`;
  }
  if (years >= 1e3) {
    return `${(years / 1e3).toFixed(0)}k ${lang === 'hi' ? 'वर्ष' : 'yr'}`;
  }
  return `${years.toFixed(years % 1 === 0 ? 0 : 1)} ${lang === 'hi' ? 'वर्ष' : 'yr'}`;
}
