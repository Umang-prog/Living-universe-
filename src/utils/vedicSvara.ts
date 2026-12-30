export type VedicSvaraType = 'udatta' | 'anudatta' | 'svarita' | 'neutral';

export interface SvaraSegment {
  text: string;
  svara: VedicSvaraType;
  isAkshara: boolean;
}

const VEDIC_ACCENT_TEST = /[\u0951\u0952\u1CD0-\u1CDB]/;
const ANUDATTA_MARKS = /[\u0952\u1CD5-\u1CD9]/;
const SVARITA_MARKS = /[\u0951\u1CD0-\u1CD2\u1CDA\u1CDB]/;

/**
 * Check whether a Sanskrit string carries authentic Vedic svara diacritics.
 */
export function hasVedicSvaras(text?: string | null): boolean {
  if (!text) return false;
  return VEDIC_ACCENT_TEST.test(text);
}

/**
 * Segment Devanagari text into true Akṣaras (syllable clusters) without ever
 * breaking consonant conjuncts (`C + ् + C`), vowel matras, or combining marks.
 *
 * Pattern notes:
 * - Consonants: \u0915-\u0939, \u0958-\u095F (includes ळ U+0933)
 * - Independent vowels / Om: \u0904-\u0914, \u0950, \u0960-\u0961, \u0972-\u0977
 * - Matras, nukta, anusvara, visarga, candrabindu: \u093C, \u093E-\u094C, \u094E-\u094F, \u0901-\u0903, \u0962-\u0963
 * - Vedic svara & chant signs: \u0951-\u0954, \u1CD0-\u1CFF, \uA8E0-\uA8FF
 */
const AKSHARA_OR_OTHER_REGEX =
  /(?:(?:[\u0915-\u0939\u0958-\u095F]\u093C?\u094D\u200D?)*[\u0915-\u0939\u0958-\u095F]\u093C?(?:\u094D(?![\u0915-\u0939\u0958-\u095F])|[\u093E-\u094C\u094E-\u094F\u0962\u0963]*)|[\u0904-\u0914\u0950\u0960\u0961\u0972-\u0977])[\u0901-\u0903\u0951-\u0954\u1CD0-\u1CFF\uA8E0-\uA8FF]*|[^\u0904-\u0939\u0950\u0958-\u0961\u0972-\u0977]+/gu;

const PURE_HALANT_CODA_REGEX = /^[\u0915-\u0939\u0958-\u095F]\u093C?\u094D[\u0951-\u0954\u1CD0-\u1CFF\uA8E0-\uA8FF]*$/;
const DEVANAGARI_LETTER_TEST = /[\u0904-\u0939\u0950\u0958-\u0961\u0972-\u0977]/;
const SENTENCE_BREAK_TEST = /[।॥|\n]/;

/**
 * Parse a Vedic Devanagari string into akṣara segments labeled with their
 * authentic traditional Vedic Svara:
 * - Anudātta (`U+0952` `॒`): lower pitch (marked with horizontal line below)
 * - Svarita (`U+0951` `॑` / `U+1CDA`): rising-falling pitch (marked with vertical stroke above)
 * - Udātta: raised high pitch (traditionally unmarked in Śākala/Yajurveda notation,
 *   occurring immediately after an Anudātta or directly preceding a Svarita)
 * - Neutral (Prachaya): unmarked syllable outside Udātta positions
 */
const MAX_SVARA_CACHE = 800;
const svaraParseCache = new Map<string, SvaraSegment[]>();

export function parseVedicSvaras(text: string): SvaraSegment[] {
  if (!text) return [];
  const cached = svaraParseCache.get(text);
  if (cached) return cached;

  if (!hasVedicSvaras(text)) {
    return [{text, svara: 'neutral', isAkshara: false}];
  }

  const matches = text.match(AKSHARA_OR_OTHER_REGEX);
  if (!matches) {
    return [{text, svara: 'neutral', isAkshara: false}];
  }

  // First pass: identify explicit Anudātta & Svarita marks and merge word-final
  // pure halant codas (like `म्` in `दे॒वम्` or `त्विज॑म्`) onto their preceding syllable
  // so syllable weight and visual markers stay unified.
  const segments: SvaraSegment[] = [];
  for (const chunk of matches) {
    const isCoda = PURE_HALANT_CODA_REGEX.test(chunk);
    if (isCoda && segments.length > 0 && segments[segments.length - 1].isAkshara) {
      const prev = segments[segments.length - 1];
      prev.text += chunk;
      if (prev.svara === 'neutral') {
        if (SVARITA_MARKS.test(chunk)) prev.svara = 'svarita';
        else if (ANUDATTA_MARKS.test(chunk)) prev.svara = 'anudatta';
      }
      continue;
    }

    const isAkshara = DEVANAGARI_LETTER_TEST.test(chunk);
    let svara: VedicSvaraType = 'neutral';
    if (isAkshara) {
      if (SVARITA_MARKS.test(chunk)) {
        svara = 'svarita';
      } else if (ANUDATTA_MARKS.test(chunk)) {
        svara = 'anudatta';
      }
    }
    segments.push({text: chunk, svara, isAkshara});
  }

  // Second pass: resolve unmarked Udātta syllables according to traditional
  // Śākala / Taittirīya / Vājasaneyi Vedic svara rules:
  // An unmarked akṣara is Udātta when:
  //   (a) the immediately preceding akṣara (within the same pāda/line) is Anudātta, OR
  //   (b) the immediately following akṣara (within the same pāda/line) is Svarita
  //       and the preceding akṣara is not already Svarita/Udātta (pāda-initial Udātta like `होता॑रं`).
  const aksharaIndices: number[] = [];
  for (let i = 0; i < segments.length; i++) {
    if (segments[i].isAkshara) aksharaIndices.push(i);
  }

  const hasBreakBetween = (aIdx: number, bIdx: number): boolean => {
    for (let k = aIdx + 1; k < bIdx; k++) {
      if (SENTENCE_BREAK_TEST.test(segments[k].text)) return true;
    }
    return false;
  };

  for (let pos = 0; pos < aksharaIndices.length; pos++) {
    const segIdx = aksharaIndices[pos];
    const seg = segments[segIdx];
    if (seg.svara !== 'neutral') continue;

    // Skip single Om syllable from receiving inferred Udātta unless explicitly accented
    if (seg.text.trim() === 'ॐ') continue;

    const prevSegIdx = pos > 0 ? aksharaIndices[pos - 1] : -1;
    const nextSegIdx = pos < aksharaIndices.length - 1 ? aksharaIndices[pos + 1] : -1;

    const prevSameClause = prevSegIdx >= 0 && !hasBreakBetween(prevSegIdx, segIdx);
    const nextSameClause = nextSegIdx >= 0 && !hasBreakBetween(segIdx, nextSegIdx);

    const prevSvara = prevSameClause ? segments[prevSegIdx].svara : null;
    const nextSvara = nextSameClause ? segments[nextSegIdx].svara : null;

    if (prevSvara === 'anudatta') {
      seg.svara = 'udatta';
    } else if (nextSvara === 'svarita' && prevSvara !== 'svarita' && prevSvara !== 'udatta') {
      seg.svara = 'udatta';
    }
  }

  if (svaraParseCache.size >= MAX_SVARA_CACHE) {
    const firstKey = svaraParseCache.keys().next().value;
    if (firstKey !== undefined) svaraParseCache.delete(firstKey);
  }
  svaraParseCache.set(text, segments);
  return segments;
}
