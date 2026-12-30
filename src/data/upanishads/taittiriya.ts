import type {SacredVerse} from '../../types/universe';
import {TAITTIRIYA_SHIKSHA} from './taittiriyaShiksha';
import {TAITTIRIYA_BRAHMANANDA} from './taittiriyaBrahmananda';
import {TAITTIRIYA_BHRIGU} from './taittiriyaBhrigu';

/**
 * तैत्तिरीयोपनिषद् (Taittirīya Upaniṣad) — कृष्ण यजुर्वेद (तैत्तिरीय शाखा)
 * Verified complete start-to-end text: Śīkṣāvallī (12) + Brahmānandavallī (9) + Bhṛguvallī (10) = all 31 Anuvākas.
 */
export const TAITTIRIYA_VERSES: SacredVerse[] = [
  ...TAITTIRIYA_SHIKSHA,
  ...TAITTIRIYA_BRAHMANANDA,
  ...TAITTIRIYA_BHRIGU,
];
