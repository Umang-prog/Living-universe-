import type {SacredPada, SacredVerse} from '../types/universe';
import {lookupCuratedPadas} from '../data/padaMeanings';

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

export function toDevanagariNum(n: number): string {
  return String(n)
    .padStart(2, '0')
    .replace(/[0-9]/g, (d) => DEVANAGARI_DIGITS[Number(d)] || d);
}

/**
 * Strip Vedic svara/tone accent marks ONLY for lexical lookup/matching.
 * The rendered Sanskrit text is NEVER stripped or mutated.
 */
export function stripVedicAccents(text: string): string {
  return text.replace(/[\u0951-\u0954\u1CD0-\u1CFF\uA8E0-\uA8FF]/g, '');
}

/**
 * Detect boilerplate/parichay summaries so we never display a generic
 * introduction in place of a pāda's literal arth.
 */
export function isGenericSummary(text?: string): boolean {
  if (!text) return true;
  const trimmed = text.trim();
  if (trimmed.length < 6) return true;
  return (
    /^\[[^\]]*(मन्त्र|यजुर्वेद|संहिता)[^\]]*\]/.test(trimmed) ||
    trimmed.includes('का विशिष्ट यज्ञीय सूत्र') ||
    trimmed.includes('यज्ञीय अनुष्ठान, आहुति और परमेश्वर के पावन स्तुति मन्त्र') ||
    trimmed.includes('कृष्ण यजुर्वेद का पवित्र यज्ञीय मन्त्र') ||
    trimmed.includes('आत्मा और ब्रह्म के अद्वैत सत्य तथा आत्मसाक्षात्कार का पावन उपदेश') ||
    trimmed.includes('Sacred sacrificial liturgy and divine invocation') ||
    trimmed.includes('Sacred Yajus liturgy and cosmic sacrificial invocation') ||
    trimmed.includes('Revealing the transcendent reality of Brahman and the inner Self')
  );
}

/**
 * Core Vedic & Upaniṣadic Sanskrit stem-to-meaning lexicon for context-specific
 * literal word-by-word padārtha (शब्दार्थ) extraction on any pāda.
 */
const VEDIC_LEXICON: Array<[string, string, string]> = [
  ['अग्नि', 'अग्नि (यज्ञ-अग्नि / दिव्य तेज)', 'Agni (sacred fire)'],
  ['अग्ने', 'हे अग्निदेव', 'O Agni'],
  ['इन्द्र', 'इन्द्र (परम ऐश्वर्यवान् देव)', 'Indra (sovereign power)'],
  ['सविता', 'सविता (प्रेरक सूर्यदेव)', 'Savitṛ (impelling Sun)'],
  ['सवितु', 'सविता देव के', 'of Savitṛ'],
  ['सोम', 'सोम (अमृत-रस / चन्द्रमा)', 'Soma (sacred elixir)'],
  ['रुद्र', 'रुद्र (संहारक-कल्याणकारी देव)', 'Rudra'],
  ['शिवसङ्कल्प', 'कल्याणकारी संकल्प वाला', 'of auspicious resolve'],
  ['शिव', 'कल्याणकारी शिव', 'auspicious Śiva'],
  ['शम्भव', 'शान्ति-सुख के उद्गम', 'source of peace'],
  ['शङ्कर', 'कल्याणकर्ता', 'maker of welfare'],
  ['विष्णु', 'सर्वव्यापक विष्णु', 'all-pervading Viṣṇu'],
  ['विष्णो', 'हे सर्वव्यापक विष्णु', 'O Viṣṇu'],
  ['वरुण', 'वरुण (ऋत के नियामक)', 'Varuṇa (keeper of cosmic order)'],
  ['मित्र', 'मित्र (सुहृद् सूर्यदेव)', 'Mitra (friendly cosmic light)'],
  ['वायु', 'वायु (प्राण-शक्ति)', 'Vāyu (wind / life-breath)'],
  ['वायव', 'वायु के समान गतिशील', 'swift as winds'],
  ['प्राण', 'प्राण (जीवन-शक्ति)', 'Prāṇa (vital breath)'],
  ['अपान', 'अपान वायु', 'Apāna (downward breath)'],
  ['व्यान', 'व्यान वायु', 'Vyāna (pervading breath)'],
  ['मनः', 'मन', 'mind'],
  ['मनस', 'मन से / मन का', 'of the mind'],
  ['बुद्धि', 'बुद्धि', 'intellect'],
  ['धिय', 'बुद्धियाँ / चिन्तन', 'intellects / thoughts'],
  ['धीति', 'प्रज्ञा / धारणा', 'contemplative insight'],
  ['यज्ञ', 'यज्ञ (श्रेष्ठ देवकर्म)', 'Yajña (sacred offering)'],
  ['हव्य', 'हव्य (आहुति द्रव्य)', 'oblation'],
  ['होता', 'होता (देवों के आह्वाता)', 'Hotṛ (invoking priest)'],
  ['पुरोहित', 'पुरोहित (अग्रणी मार्गदर्शक)', 'foremost priest'],
  ['ऋत्विज', 'ऋत्विज् (यज्ञ-संपादक)', 'officiating priest'],
  ['बर्हिषि', 'कुश-वेदी पर', 'upon the strewn grass'],
  ['पवित्र', 'पवित्रक / शोधक', 'purifier'],
  ['पुनातु', 'पवित्र करें', 'may purify'],
  ['वसो', 'वसु (धन / यज्ञीय तेज) के', 'of Vasu (wealth/light)'],
  ['इषे', 'अन्न-रस की प्राप्ति हेतु', 'for nourishment'],
  ['ऊर्जे', 'बल व ऊर्जा की प्राप्ति हेतु', 'for vital vigor'],
  ['वाज', 'अन्न-बल व समृद्धि', 'strength & nourishment'],
  ['प्रसव', 'सृजनात्मक प्रेरणा', 'creative impulse'],
  ['क्रतु', 'संकल्प-शक्ति / कर्म', 'will / sacred resolve'],
  ['व्रतपते', 'हे व्रतों के अधिपति', 'O Lord of Vows'],
  ['व्रत', 'व्रत (संकल्पित अनुशासन)', 'sacred vow'],
  ['अनृत', 'असत्य से', 'from falsehood'],
  ['सत्य', 'सत्य (शाश्वत यथार्थ)', 'Truth (Satya)'],
  ['ऋत', 'ऋत (ब्रह्माण्ड का नियम)', 'Ṛta (cosmic order)'],
  ['धर्म', 'धर्म (धारक नियम / कर्तव्य)', 'Dharma (righteous order)'],
  ['कर्म', 'कर्म (कर्तव्य-क्रिया)', 'Karma (action)'],
  ['ब्रह्म', 'परब्रह्म / वेदज्ञान', 'Brahman / sacred knowledge'],
  ['आत्म', 'आत्मा (अन्तश्चेतना)', 'Ātman (the Self)'],
  ['पुरुष', 'विराट् पुरुष (चेतन सत्ता)', 'Cosmic Puruṣa'],
  ['प्रजापति', 'प्रजापति (सृष्टि-पालक)', 'Prajāpati (Lord of creatures)'],
  ['प्रजा', 'प्रजा / संतति', 'offspring / beings'],
  ['पशु', 'पशुधन / प्राणी', 'cattle / living beings'],
  ['पाहि', 'रक्षा करो', 'protect'],
  ['रक्ष', 'रक्षा करो / राक्षस-निवारण', 'guard / protect'],
  ['नमः', 'नमस्कार है', 'salutations'],
  ['नमस्ते', 'तुम्हें नमस्कार है', 'homage to thee'],
  ['शान्ति', 'शान्ति', 'peace'],
  ['द्यौ', 'द्युलोक (आकाश)', 'heaven / sky'],
  ['दिव', 'द्युलोक / प्रकाशलोक', 'celestial realm'],
  ['अन्तरिक्ष', 'अन्तरिक्ष (मध्य-लोक)', 'mid-space / atmosphere'],
  ['पृथिवी', 'पृथ्वी (माता भूमि)', 'Earth'],
  ['भूमि', 'माता भूमि', 'Earth'],
  ['आपः', 'जल-तत्त्व', 'waters'],
  ['ओषधय', 'औषधियाँ', 'medicinal herbs'],
  ['वनस्पत', 'वनस्पतियाँ / वृक्ष', 'forests / trees'],
  ['वृक्ष', 'वृक्षों को', 'to the trees'],
  ['सूर्य', 'सूर्यदेव', 'Sun (Sūrya)'],
  ['आदित्य', 'आदित्य', 'Āditya (solar deity)'],
  ['ज्योति', 'दिव्य ज्योति (प्रकाश)', 'radiant light'],
  ['तेज', 'तेज / दीप्ति', 'splendor / vigor'],
  ['अमृत', 'अमृत / अमरत्व', 'immortality / nectar'],
  ['मृत्यु', 'मृत्यु', 'mortality'],
  ['तप', 'तपस्या (संयम-ऊर्जा)', 'austerity (Tapas)'],
  ['दीक्षा', 'दीक्षा (व्रत-समर्पण)', 'consecration'],
  ['श्रद्धा', 'श्रद्धा (सत्यनिष्ठा)', 'faith / steadfast trust'],
  ['मेधा', 'मेधा (धारण-प्रज्ञा)', 'retentive wisdom'],
  ['वाक्', 'वाणी', 'speech'],
  ['चक्षु', 'दृष्टि / नेत्र', 'vision / eye'],
  ['श्रोत्र', 'श्रवण-शक्ति', 'hearing'],
  ['हृदय', 'हृदय', 'heart'],
  ['बल', 'बल (सामर्थ्य)', 'strength'],
  ['आयु', 'आयु (जीवनकाल)', 'longevity / life'],
  ['धन', 'धन / ऐश्वर्य', 'wealth'],
  ['रत्न', 'रत्न / श्रेष्ठ ऐश्वर्य', 'treasures'],
  ['सुख', 'सुख', 'happiness'],
  ['आनन्द', 'आनन्द', 'bliss'],
  ['ज्ञान', 'ज्ञान (बोध)', 'knowledge'],
  ['विद्या', 'विद्या (आत्मज्ञान)', 'wisdom'],
  ['अविद्या', 'अविद्या (अज्ञान)', 'ignorance'],
  ['योग', 'योग (समत्व-संयोग)', 'Yoga (union)'],
  ['ध्यान', 'ध्यान (एकाग्र चिन्तन)', 'meditation'],
  ['मोक्ष', 'मोक्ष (मुक्ति)', 'liberation'],
  ['कैवल्य', 'कैवल्य (अद्वैत मुक्ति)', 'absolute freedom'],
  ['निर्वाण', 'निर्वाण (परम शान्ति)', 'supreme stillness'],
  ['विश्वे', 'समस्त / सर्वव्यापी', 'all / universal'],
  ['विश्व', 'सम्पूर्ण विश्व', 'universe'],
  ['सर्व', 'सब कुछ (समग्र)', 'all / whole'],
  ['पूर्ण', 'परिपूर्ण', 'whole / infinite'],
  ['एक', 'एकमात्र अद्वैत', 'the One'],
  ['द्वैत', 'द्वैत (भेदभाव)', 'duality'],
  ['अद्वैत', 'अद्वैत (अभेद सत्य)', 'non-duality'],
  ['ईशा', 'ईश्वर द्वारा', 'by the Supreme Lord'],
  ['ईश्वर', 'ईश्वर (नियन्ता)', 'Supreme Lord'],
  ['देव', 'देव (प्रकाशमान शक्ति)', 'Deva (shining deity)'],
  ['देवा', 'देवगण', 'the deities'],
  ['ऋषि', 'ऋषि (मन्त्रद्रष्टा)', 'seer (Ṛṣi)'],
  ['कवि', 'क्रान्तदर्शी विद्वान्', 'wise seer'],
  ['मनीषिण', 'मनीषी / विवेकी जन', 'the wise'],
  ['धीर', 'धैर्यवान् ज्ञानी', 'steadfast sage'],
  ['यजमान', 'यजमान (यज्ञकर्ता)', 'sacrificer'],
  ['माता', 'माता', 'mother'],
  ['पिता', 'पिता', 'father'],
  ['पुत्र', 'पुत्र / संतान', 'child / son'],
  ['मित्र', 'मित्र / सखा', 'friend'],
  ['सखा', 'सखा / सहचर', 'companion'],
  ['अन्तरिक्ष', 'अन्तरिक्ष (आकाश-मध्यलोक)', 'mid-space / atmosphere'],
  ['अन्वेमि', 'मैं अनुगमन/विचरण करता हूँ', 'I traverse / follow'],
  ['प्रत्युष्ट', 'दग्ध / भस्म किया गया', 'scorched / burnt back'],
  ['निष्टप्त', 'संतप्त / निर्मूल किया गया', 'seared / consumed'],
  ['रयि', 'धन / दिव्य ऐश्वर्य', 'wealth / prosperity'],
  ['पोष', 'पोषण / निरन्तर वृद्धि', 'nourishment / growth'],
  ['दिवेदिवे', 'प्रतिदिन / दिन-प्रतिदिन', 'day by day'],
  ['यशस', 'यशस्वी / कीर्तिकर', 'glorious / famed'],
  ['वीरवत्', 'वीर संतान व सामर्थ्य से युक्त', 'rich in heroic strength'],
  ['सुपथा', 'सन्मार्ग (श्रेष्ठ पथ) से', 'along the righteous path'],
  ['राये', 'सम्पत्ति / कल्याण हेतु', 'unto felicity / wealth'],
  ['वयुनानि', 'समस्त कर्म व ज्ञान-मार्ग', 'all deeds and paths'],
  ['विद्वान्', 'सर्वज्ञ / विद्वान्', 'all-knowing'],
  ['युयोधि', 'दूर हटाइए / निवारण कीजिए', 'ward off / remove'],
  ['भूयिष्ठ', 'अत्यधिक / बारम्बार', 'most abundant / fullest'],
  ['उक्ति', 'स्तुति-वचन / उद्घोष', 'utterance / homage'],
  ['विधेम', 'हम अर्पित/संपादित करते हैं', 'we offer / render'],
  ['शत्रु', 'शत्रु / विरोधी', 'adversary'],
  ['अराति', 'द्वेषी / विघ्नकारी', 'hostile force'],
  ['स्तेन', 'चोर', 'thief'],
  ['अघ', 'पाप / दोष', 'sin / affliction'],
  ['भद्र', 'कल्याणकारी / शुभ', 'auspicious / noble'],
  ['मङ्गल', 'मङ्गलमय', 'auspicious'],
  ['श्रेष्ठ', 'श्रेष्ठतम', 'most excellent'],
  ['परम', 'परम (सर्वोच्च)', 'supreme'],
  ['ध्रुव', 'अचल / स्थिर', 'steadfast'],
  ['अजर', 'अजर (जरा-रहित)', 'ageless'],
  ['अमर', 'अमर', 'immortal'],
  ['सहस्र', 'सहस्र (अनन्त)', 'thousandfold'],
  ['शत', 'सौ', 'hundred'],
  ['सप्त', 'सात', 'seven'],
  ['पञ्च', 'पाँच', 'five'],
  ['त्रय', 'तीन', 'three'],
  ['काल', 'काल (समय-प्रवाह)', 'Time (Kāla)'],
  ['संवत्सर', 'संवत्सर (वर्ष-चक्र)', 'year-cycle'],
  ['अश्व', 'अश्व (गति-शक्ति)', 'steed / swift energy'],
  ['रथ', 'रथ', 'chariot'],
  ['अश्विनो', 'अश्विनीकुमारों के', 'of the Aśvins'],
  ['पूष्णो', 'पूषा देव के', 'of Pūṣan'],
  ['हस्ताभ्या', 'दोनों हाथों से', 'with both hands'],
  ['बाहुभ्या', 'दोनों भुजाओं से', 'with both arms'],
  ['शीर्षा', 'शीर्ष वाले', 'headed'],
  ['अक्ष', 'नेत्र वाले', 'eyed'],
  ['पाद', 'चरण वाले', 'footed'],
  ['इदं', 'यह', 'this'],
  ['तत्', 'वह', 'that'],
  ['अहं', 'मैं', 'I'],
  ['त्वा', 'तुम्हें', 'thee'],
  ['मे', 'मेरे लिए / मेरा', 'for me / my'],
  ['नः', 'हमारे लिए / हमारा', 'for us / our'],
  ['मा', 'मत / नहीं', 'not / never'],
  ['स्वाहा', 'सुहुत समर्पण (स्वाहा)', 'hail / sacred offering'],
  ['वषट्', 'यज्ञीय आहुति-उद्घोष', 'sacrificial call'],
  ['ॐ', 'ॐ (प्रणव परमात्मा)', 'Om (sacred syllable)'],
];

// Sort longest stems first so specific Vedic compounds match before shorter roots.
const SORTED_VEDIC_LEXICON: ReadonlyArray<readonly [string, string, string]> = [
  ...VEDIC_LEXICON,
].sort((a, b) => b[0].length - a[0].length);

/**
 * Extract literal word-level padārtha pairs directly from a Sanskrit pāda.
 */
export function extractPadaLexiconGloss(sanskritPada: string): {
  padarthaHi: string;
  padarthaEn: string;
  matchedCount: number;
} {
  const clean = stripVedicAccents(sanskritPada)
    .replace(/[।॥|0-9०-९.,;:\-—()[\]ᳪꣳ¬]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!clean) {
    return {padarthaHi: '', padarthaEn: '', matchedCount: 0};
  }

  const words = clean.split(' ');
  const seenStems = new Set<string>();
  const hiPairs: string[] = [];
  const enPairs: string[] = [];

  for (const rawWord of words) {
    if (rawWord.length < 2) continue;
    for (const [stem, hiGloss, enGloss] of SORTED_VEDIC_LEXICON) {
      if (seenStems.has(stem)) continue;
      // Short particles/pronouns (<= 3 chars) must match the full token exactly
      // to avoid false substring hits inside unrelated Sanskrit words.
      const isMatch =
        stem.length <= 3
          ? rawWord === stem
          : rawWord.startsWith(stem) || (stem.length >= 4 && rawWord.includes(stem));

      if (isMatch) {
        seenStems.add(stem);
        hiPairs.push(`${rawWord} — ${hiGloss}`);
        enPairs.push(`${rawWord} — ${enGloss}`);
        break;
      }
    }
    if (hiPairs.length >= 6) break;
  }

  return {
    padarthaHi: hiPairs.join(' · '),
    padarthaEn: enPairs.join(' · '),
    matchedCount: hiPairs.length,
  };
}

/**
 * Split a Sanskrit mantra cleanly into its authentic lines / pādas
 * without losing original text, Vedic accent marks, or verse numbers.
 */
export function splitSanskritIntoPadas(devanagari: string): string[] {
  const trimmed = devanagari.trim();
  if (!trimmed) return [];

  // 1. Start with explicit line breaks
  const rawLines = trimmed
    .split(/\r?\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  // 2. Further split lines that contain an internal single danda `।` or `|`
  //    followed by substantial Sanskrit words (not just trailing verse numbers).
  const padas: string[] = [];
  for (const line of rawLines) {
    const parts = line
      .split(/(?<=[।|])\s+(?=[अ-हॐ])/u)
      .map((p) => p.trim())
      .filter(Boolean);

    for (const part of parts) {
      // If a single pāda is still very long (prose Yajus mantra > 14 words),
      // break gracefully into natural rhythmic cadences at ~7 words.
      const words = part.split(/\s+/);
      if (words.length >= 15 && padas.length === 0 && rawLines.length === 1 && parts.length === 1) {
        const chunkCount = words.length > 26 ? 4 : words.length > 18 ? 3 : 2;
        const perChunk = Math.ceil(words.length / chunkCount);
        for (let i = 0; i < words.length; i += perChunk) {
          padas.push(words.slice(i, i + perChunk).join(' '));
        }
      } else {
        padas.push(part);
      }
    }
  }

  return padas.length > 0 ? padas : [trimmed];
}

/**
 * Split IAST transliteration to mirror the exact number of Sanskrit pādas.
 */
export function splitTransliterationIntoPadas(
  translit: string | undefined,
  targetCount: number
): string[] {
  if (!translit || !translit.trim() || targetCount <= 0) {
    return Array(targetCount).fill('');
  }
  const trimmed = translit.trim();
  if (targetCount === 1) return [trimmed];

  const byLines = trimmed
    .split(/\r?\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (byLines.length === targetCount) return byLines;

  // Try splitting by single pipe `|` (keeping double pipe `||` with end)
  const byPipe = trimmed
    .split(/(?<!\|)\|(?!\|)/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (byPipe.length === targetCount) {
    return byPipe.map((p, idx) => (idx < byPipe.length - 1 ? `${p} |` : p));
  }

  // Distribute words proportionally across targetCount lines
  const words = trimmed.replace(/\s+/g, ' ').split(' ');
  const per = Math.ceil(words.length / targetCount);
  const out: string[] = [];
  for (let i = 0; i < targetCount; i++) {
    out.push(words.slice(i * per, (i + 1) * per).join(' '));
  }
  return out;
}

/**
 * Split an authentic Hindi or English verse translation into clause segments
 * aligned 1-to-1 with the Sanskrit pādas.
 */
export function alignTranslationToPadas(
  translation: string,
  targetCount: number,
  lang: 'hi' | 'en'
): string[] {
  const clean = translation.replace(/\s+/g, ' ').trim();
  if (!clean || targetCount <= 0) return Array(Math.max(0, targetCount)).fill('');
  if (targetCount === 1) return [clean];

  // Step 1: Split on strong sentence/clause boundaries (`।`, `;`, `.`, `?`, `!`, `—`)
  const primaryRegex =
    lang === 'hi'
      ? /(?<=[।;?!—])\s+|(?:\s+तथा\s+|\s+और\s+|\s+अतः\s+|\s+किन्तु\s+)/u
      : /(?<=[.;?!—])\s+/;

  let segments = clean
    .split(primaryRegex)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  // Step 2: If fewer segments than pādas, split longer segments on commas / conjunctions
  if (segments.length < targetCount) {
    const refined: string[] = [];
    for (const seg of segments) {
      if (refined.length + (segments.length - refined.length) < targetCount && seg.includes(',')) {
        const sub = seg
          .split(/,\s+/)
          .map((s) => s.trim())
          .filter(Boolean);
        refined.push(...sub);
      } else {
        refined.push(seg);
      }
    }
    segments = refined;
  }

  // Step 3: If STILL fewer segments than pādas (e.g., one long Hindi sentence for a 2-line shloka),
  // split cleanly at the midpoint word boundary (preferring natural Hindi/English connector words).
  while (segments.length < targetCount) {
    // Find longest segment to split
    let longestIdx = 0;
    for (let i = 1; i < segments.length; i++) {
      if (segments[i].length > segments[longestIdx].length) longestIdx = i;
    }
    const target = segments[longestIdx];
    const words = target.split(' ');
    if (words.length < 4) break;

    const mid = Math.floor(words.length / 2);
    const connectors =
      lang === 'hi'
        ? new Set(['और', 'तथा', 'एवं', 'जो', 'जिससे', 'जिसमें', 'क्योंकि', 'किन्तु', 'परन्तु', 'अतः', 'वह', 'वे', 'उन्हें', 'तब'])
        : new Set(['and', 'or', 'who', 'which', 'that', 'where', 'for', 'but', 'therefore', 'may', 'the']);

    let splitAt = mid;
    for (let offset = 0; offset <= Math.min(4, mid - 1); offset++) {
      if (connectors.has(words[mid - offset]?.toLowerCase())) {
        splitAt = mid - offset;
        break;
      }
      if (connectors.has(words[mid + offset]?.toLowerCase())) {
        splitAt = mid + offset;
        break;
      }
    }

    const left = words.slice(0, splitAt).join(' ');
    const right = words.slice(splitAt).join(' ');
    if (!left || !right) break;
    segments.splice(longestIdx, 1, left, right);
  }

  // Step 4: If more segments than pādas, merge adjacent shortest segments while preserving order
  while (segments.length > targetCount) {
    let bestIdx = 0;
    let bestCombinedLen = Infinity;
    for (let i = 0; i < segments.length - 1; i++) {
      const combinedLen = segments[i].length + segments[i + 1].length;
      if (combinedLen < bestCombinedLen) {
        bestCombinedLen = combinedLen;
        bestIdx = i;
      }
    }
    const sep = lang === 'hi' && !/[।;?!—]$/.test(segments[bestIdx]) ? ', ' : ' ';
    segments.splice(bestIdx, 2, `${segments[bestIdx]}${sep}${segments[bestIdx + 1]}`);
  }

  // Pad if ever short
  while (segments.length < targetCount) {
    segments.push('');
  }

  return segments;
}

/**
 * Produce line-by-line / pāda-by-pāda mappings with context-specific literal arth
 * for ANY verse or entry in the Vāṇmaya library.
 */
export function extractVersePadas(
  verse: Pick<
    SacredVerse,
    'id' | 'sanskritDevanagari' | 'sanskritTransliteration' | 'translation' | 'translationHi' | 'padas'
  >
): SacredPada[] {
  // 1. Explicit pādas on the verse object take highest precedence
  if (verse.padas && verse.padas.length > 0) {
    return verse.padas;
  }

  // 2. Curated scholarly pāda-by-pāda literal arth lookup (by ID or Sanskrit fingerprint)
  const curated = lookupCuratedPadas(verse.id, verse.sanskritDevanagari);
  if (curated) {
    return curated;
  }

  // 3. Dynamic authentic pāda-by-pāda alignment + Vedic lexicon literal padārtha
  const sanskritPadas = splitSanskritIntoPadas(verse.sanskritDevanagari);
  const translitPadas = splitTransliterationIntoPadas(
    verse.sanskritTransliteration,
    sanskritPadas.length
  );

  const hiIsGeneric = isGenericSummary(verse.translationHi);
  const enIsGeneric = isGenericSummary(verse.translation);

  const alignedHi = hiIsGeneric
    ? []
    : alignTranslationToPadas(verse.translationHi, sanskritPadas.length, 'hi');
  const alignedEn = enIsGeneric
    ? []
    : alignTranslationToPadas(verse.translation, sanskritPadas.length, 'en');

  return sanskritPadas.map((saPada, idx) => {
    const lex = extractPadaLexiconGloss(saPada);
    const hasRealHi = !hiIsGeneric && Boolean(alignedHi[idx]);
    const hasRealEn = !enIsGeneric && Boolean(alignedEn[idx]);

    const arthHi = hasRealHi
      ? alignedHi[idx]
      : lex.matchedCount > 0
        ? lex.padarthaHi
        : 'मूल संस्कृत पाद (शब्दशः टीका हेतु पदपाठ व उच्चारण देखें)।';

    const arthEn = hasRealEn
      ? alignedEn[idx]
      : lex.matchedCount > 0
        ? lex.padarthaEn
        : 'Original Sanskrit pāda (refer to Devanagari & IAST cadence).';

    return {
      padaLabel: `Pāda ${idx + 1}`,
      padaLabelHi: `पाद ${toDevanagariNum(idx + 1).replace(/^०/, '')}`,
      sanskrit: saPada,
      transliteration: translitPadas[idx] || undefined,
      arthHi,
      arthEn,
      padarthaHi: hasRealHi && lex.matchedCount > 0 ? lex.padarthaHi : undefined,
      padarthaEn: hasRealEn && lex.matchedCount > 0 ? lex.padarthaEn : undefined,
      isLexiconGloss: !hasRealHi && !hasRealEn,
    };
  });
}
