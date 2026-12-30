import type {RealmType} from '../types/universe';

export interface EntryReadingSession {
  kind: 'entry';
  entryId: string;
  resolvedEntryId?: string;
  realm: RealmType;
  title: string;
  titleHi: string;
  subtitle?: string;
  subtitleHi?: string;
  sectionKey?: string;
  sectionLabel?: string;
  sectionLabelHi?: string;
  verseFilter?: number | 'all';
  scrollPercent: number;
  updatedAt: number;
}

export interface BookReadingSession {
  kind: 'book';
  bookId: string;
  title: string;
  titleHi: string;
  subtitle?: string;
  subtitleHi?: string;
  chapterIndex: number;
  chapterTitle?: string;
  chapterTitleHi?: string;
  scrollPercent: number;
  updatedAt: number;
}

export type LastReadingSession = EntryReadingSession | BookReadingSession;

const LAST_READING_SESSION_KEY = 'lu-last-reading-session-v1';
const LAST_READING_EVENT = 'lu:last-reading-updated';

export function getLastReadingSession(): LastReadingSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LAST_READING_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LastReadingSession;
    if (!parsed || (parsed.kind !== 'entry' && parsed.kind !== 'book')) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveLastReadingSession(session: LastReadingSession): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LAST_READING_SESSION_KEY, JSON.stringify(session));
    window.dispatchEvent(new CustomEvent(LAST_READING_EVENT, {detail: session}));
  } catch {
    // ignore storage quota errors
  }
}

export function subscribeLastReadingSession(
  callback: (session: LastReadingSession | null) => void,
): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => {
    callback(getLastReadingSession());
  };
  window.addEventListener(LAST_READING_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(LAST_READING_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      navigator.vibrate?.(10);
      return true;
    }
  } catch {
    // fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    if (ok) navigator.vibrate?.(10);
    return ok;
  } catch {
    return false;
  }
}

export async function shareOrCopyPassage(payload: {
  title: string;
  text: string;
}): Promise<'shared' | 'copied' | 'failed'> {
  if (typeof window === 'undefined') return 'failed';
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: payload.title,
        text: payload.text,
      });
      navigator.vibrate?.(10);
      return 'shared';
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'failed';
      }
    }
  }
  const copied = await copyTextToClipboard(payload.text);
  return copied ? 'copied' : 'failed';
}

export interface DailySlokaSutraItem {
  id: string;
  entryId: string;
  sanskrit: string;
  translit: string;
  meaningHi: string;
  meaningEn: string;
  sourceHi: string;
  sourceEn: string;
  sutraPrincipleHi: string;
  sutraPrincipleEn: string;
}

export const DAILY_SLOKA_SUTRA_ITEMS: DailySlokaSutraItem[] = [
  {
    id: 'daily-1',
    entryId: 'vanmaya-1',
    sanskrit: 'आ नो भद्राः क्रतवो यन्तु विश्वतः',
    translit: 'Ā no bhadrāḥ kratavo yantu viśvataḥ',
    meaningHi: 'समस्त दिशाओं से हमारे पास कल्याणकारी, निर्भय और ज्ञानमय विचार आएँ।',
    meaningEn: 'Let noble, illuminating thoughts come to us from every direction of the cosmos.',
    sourceHi: 'ऋग्वेद १.८९.१',
    sourceEn: 'Ṛgveda 1.89.1',
    sutraPrincipleHi: 'वैज्ञानिक सूत्र: मुक्त जिज्ञासा और बहु-आयामी अवलोकन ही सत्य के अन्वेषण का प्रथम नियम है।',
    sutraPrincipleEn: 'Scientific Sūtra: Open inquiry across all frames of observation is the first law of discovery.',
  },
  {
    id: 'daily-2',
    entryId: 'vanmaya-2',
    sanskrit: 'ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्',
    translit: 'Īśā vāsyam idaṁ sarvaṁ yat kiñca jagatyāṁ jagat',
    meaningHi: 'इस गतिशील ब्रह्माण्ड में जो कुछ भी गतिमान है, वह सब एक ही अखण्ड चैतन्य से व्याप्त है।',
    meaningEn: 'All that moves in this dynamic cosmos is pervaded by a single unified consciousness.',
    sourceHi: 'ईशावास्य उपनिषद् १',
    sourceEn: 'Īśāvāsya Upaniṣad 1',
    sutraPrincipleHi: 'वैज्ञानिक सूत्र: क्वांटम क्षेत्र सिद्धान्त में प्रत्येक कण एक ही सर्वव्यापी क्षेत्र का स्पन्दन है।',
    sutraPrincipleEn: 'Scientific Sūtra: In field physics, every localized particle is an excitation of one underlying continuum.',
  },
  {
    id: 'daily-3',
    entryId: 'vanmaya-bhagavad-gita',
    sanskrit: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन',
    translit: 'Karmaṇy-evādhikāras te mā phaleṣu kadācana',
    meaningHi: 'तुम्हारा अधिकार केवल कर्तव्य-कर्म करने में है, उसके फलों की आसक्ति में कभी नहीं।',
    meaningEn: 'Your right lies in conscious action alone, never in attachment to its fruits.',
    sourceHi: 'श्रीमद्भगवद्गीता २.४७',
    sourceEn: 'Śrīmad Bhagavad Gītā 2.47',
    sutraPrincipleHi: 'वैज्ञानिक सूत्र: न्यूरो-फोकस और प्रवाह अवस्था (Flow State) तब उत्पन्न होती है जब ध्यान परिणाम से हटकर प्रक्रिया पर केन्द्रित हो।',
    sutraPrincipleEn: 'Scientific Sūtra: Peak cognitive flow emerges when attention locks onto process rather than outcome anxiety.',
  },
  {
    id: 'daily-4',
    entryId: 'vanmaya-2',
    sanskrit: 'यथा पिण्डे तथा ब्रह्माण्डे',
    translit: 'Yathā piṇḍe tathā brahmāṇḍe',
    meaningHi: 'जो सूक्ष्म देह-पिण्ड में है, वही समग्र विराट् ब्रह्माण्ड में प्रतिबिम्बित है।',
    meaningEn: 'As in the microcosmic body, so in the macrocosmic universe.',
    sourceHi: 'यजुर्वेद / उपनिषद् परम्परा',
    sourceEn: 'Upaniṣadic Cosmology',
    sutraPrincipleHi: 'वैज्ञानिक सूत्र: फ्रैक्टल ज्यामिति और स्व-समानता (Self-Similarity) परमाणु से लेकर आकाशगंगाओं तक एक ही गणितीय नियम दिखाती है।',
    sutraPrincipleEn: 'Scientific Sūtra: Fractal self-similarity and scale invariance govern structures from neural networks to cosmic webs.',
  },
  {
    id: 'daily-5',
    entryId: 'vanmaya-2',
    sanskrit: 'सत्यमेव जयते नानृतं सत्येन पन्था विततो देवयानः',
    translit: 'Satyam eva jayate nānṛtaṁ satyena panthā vitato devayānaḥ',
    meaningHi: 'सत्य की ही विजय होती है, असत्य की नहीं; सत्य से ही दिव्य ज्ञान का मार्ग प्रशस्त होता है।',
    meaningEn: 'Truth alone triumphs, not falsehood; by truth is laid out the luminous path of higher knowledge.',
    sourceHi: 'मुण्डक उपनिषद् ३.१.६',
    sourceEn: 'Muṇḍaka Upaniṣad 3.1.6',
    sutraPrincipleHi: 'वैज्ञानिक सूत्र: प्रत्यक्ष प्रमाण और पुनरुत्पादनीय सत्य (Empirical Verifiability) ही विज्ञान की आधारशिला है।',
    sutraPrincipleEn: 'Scientific Sūtra: Empirical verifiability and invariant truth remain the bedrock of scientific law.',
  },
  {
    id: 'daily-6',
    entryId: 'vanmaya-1',
    sanskrit: 'एकं सद्विप्रा बहुधा वदन्ति',
    translit: 'Ekaṁ sad viprā bahudhā vadanti',
    meaningHi: 'परम सत्य एक ही है, ज्ञानीजन उसे विविध नामों और दृष्टिकोणों से अभिव्यक्त करते हैं।',
    meaningEn: 'Truth is One; the wise describe it through multiple lenses and names.',
    sourceHi: 'ऋग्वेद १.१६४.४६',
    sourceEn: 'Ṛgveda 1.164.46',
    sutraPrincipleHi: 'वैज्ञानिक सूत्र: पूरकता सिद्धान्त (Complementarity Principle) — तरंग और कण एक ही मूल सत्ता के दो पूरक रूप हैं।',
    sutraPrincipleEn: 'Scientific Sūtra: Bohr’s Complementarity — wave and particle descriptions express one unified physical reality.',
  },
];

export function getInitialDailySlokaIndex(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return Math.abs(dayOfYear) % DAILY_SLOKA_SUTRA_ITEMS.length;
}
