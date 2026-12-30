const OFFLINE_CACHE_NAME = 'living-universe-offline-data-v1';
const OFFLINE_META_KEY = 'living_universe_offline_pack_meta_v1';

export interface OfflinePackStatus {
  isReady: boolean;
  cachedCount: number;
  totalCount: number;
  updatedAt: number | null;
}

function buildDataPackUrls(): string[] {
  const urls: string[] = [
    '/data/scienceEntries.json',
    '/data/samavedaArchikaData.json',
    '/data/samavedaPurvarchika.json',
    '/data/samavedaUttararchika.json',
    '/data/atharvaveda/shaunaka/index.json',
    '/data/atharvaveda/paippalada/index.json',
  ];

  for (let k = 1; k <= 20; k += 1) {
    const padded = String(k).padStart(2, '0');
    urls.push(`/data/atharvaveda/shaunaka/kanda-${padded}.json`);
    urls.push(`/data/atharvaveda/paippalada/kanda-${padded}.json`);
  }

  return urls;
}

export function getOfflinePackStatus(): OfflinePackStatus {
  const totalCount = buildDataPackUrls().length;
  if (typeof window === 'undefined') {
    return {isReady: false, cachedCount: 0, totalCount, updatedAt: null};
  }
  try {
    const raw = window.localStorage.getItem(OFFLINE_META_KEY);
    if (!raw) return {isReady: false, cachedCount: 0, totalCount, updatedAt: null};
    const parsed = JSON.parse(raw) as Partial<OfflinePackStatus>;
    return {
      isReady: Boolean(parsed.isReady),
      cachedCount: typeof parsed.cachedCount === 'number' ? parsed.cachedCount : 0,
      totalCount,
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : null,
    };
  } catch {
    return {isReady: false, cachedCount: 0, totalCount, updatedAt: null};
  }
}

export async function downloadOfflineArchivePack(
  onProgress?: (completed: number, total: number) => void,
): Promise<OfflinePackStatus> {
  const urls = buildDataPackUrls();
  const totalCount = urls.length;
  let completed = 0;
  let cachedCount = 0;

  const cache =
    typeof window !== 'undefined' && 'caches' in window
      ? await window.caches.open(OFFLINE_CACHE_NAME).catch(() => null)
      : null;

  // Warm lazy JS chunks for Vedas & Gitas in background
  void Promise.allSettled([
    import('../data/rigveda'),
    import('../data/darsanaGitas'),
    import('../data/upanishads'),
    import('../data/vedas'),
  ]);

  const CONCURRENCY = 5;
  let cursor = 0;

  const worker = async () => {
    while (cursor < urls.length) {
      const idx = cursor;
      cursor += 1;
      const url = urls[idx];
      try {
        const res = await fetch(url, {cache: 'reload'});
        if (res.ok) {
          if (cache) {
            await cache.put(url, res.clone());
          }
          cachedCount += 1;
        }
      } catch {
        // Ignore individual network failures cleanly
      } finally {
        completed += 1;
        onProgress?.(completed, totalCount);
      }
    }
  };

  await Promise.all(Array.from({length: CONCURRENCY}, () => worker()));

  const status: OfflinePackStatus = {
    isReady: cachedCount >= Math.floor(totalCount * 0.8),
    cachedCount,
    totalCount,
    updatedAt: Date.now(),
  };

  try {
    window.localStorage.setItem(OFFLINE_META_KEY, JSON.stringify(status));
  } catch {
    // Ignore quota limits
  }

  return status;
}
