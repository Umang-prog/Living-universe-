import type {SacredVerse} from '../../types/universe';

export const ATHARVAVEDA_PAIPPALADA_SAMHITA_ID = 'vanmaya-atharvaveda-paippalada';

export interface PaippaladaKandaMeta {
  kandaNumber: number;
  file: string;
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
  suktaCount: number;
  mantraCount: number;
  verifiedSanskritCount: number;
  verifiedPadapathaCount: number;
  unresolvedPadapathaCount: number;
  verifiedHindiCount: number;
  chaukhambaHindiCount: number;
  satvalekarHindiCount?: number;
  shriramSharmaHindiCount?: number;
  gangaSahaySharmaHindiCount?: number;
  harisharanSiddhantalankarHindiCount?: number;
  rigvedaParallelHindiCount: number;
  yajurvedaParallelHindiCount?: number;
  samavedaParallelHindiCount?: number;
  unresolvedHindiCount: number;
  verifiedEnglishCount: number;
}

export interface PaippaladaIndexData {
  samhita: 'paippalada';
  titleEn: string;
  titleHi: string;
  totalKandas: number;
  totalSuktas: number;
  totalMantras: number;
  verifiedSanskritCount: number;
  verifiedPadapathaCount: number;
  unresolvedPadapathaCount: number;
  verifiedHindiCount: number;
  chaukhambaHindiCount: number;
  satvalekarHindiCount?: number;
  shriramSharmaHindiCount?: number;
  gangaSahaySharmaHindiCount?: number;
  harisharanSiddhantalankarHindiCount?: number;
  rigvedaParallelHindiCount: number;
  yajurvedaParallelHindiCount?: number;
  samavedaParallelHindiCount?: number;
  unresolvedHindiCount: number;
  verifiedEnglishCount: number;
  sources: {
    sanskritPrimary: string;
    padapathaPrimary: string;
    hindiPrimary: string;
    englishPrimary?: string;
  };
  kandas: PaippaladaKandaMeta[];
}

let indexCache: PaippaladaIndexData | null = null;
const kandaCache = new Map<number, SacredVerse[]>();

export async function loadPaippaladaIndex(): Promise<PaippaladaIndexData> {
  if (indexCache) {
    return indexCache;
  }
  const resp = await fetch('/data/atharvaveda/paippalada/index.json');
  if (!resp.ok) {
    throw new Error(`Failed to load Atharvaveda Paippalāda index (${resp.status})`);
  }
  const data = (await resp.json()) as PaippaladaIndexData;
  indexCache = data;
  return data;
}

export async function loadPaippaladaKandaVerses(kandaNumber: number): Promise<SacredVerse[]> {
  const num = Math.max(1, Math.min(20, Math.floor(kandaNumber)));
  const cached = kandaCache.get(num);
  if (cached) {
    return cached;
  }
  const padded = String(num).padStart(2, '0');
  const resp = await fetch(`/data/atharvaveda/paippalada/kanda-${padded}.json`);
  if (!resp.ok) {
    throw new Error(`Failed to load Atharvaveda Paippalāda Kāṇḍa ${num} (${resp.status})`);
  }
  const verses = (await resp.json()) as SacredVerse[];
  kandaCache.set(num, verses);
  return verses;
}
