import type {SacredVerse} from '../../types/universe';
import {SHVETASHVATARA_PART_1} from './shvetashvataraPart1';
import {SHVETASHVATARA_PART_2} from './shvetashvataraPart2';

/**
 * श्वेताश्वतरोपनिषद् (Śvetāśvatara Upaniṣad) — कृष्ण यजुर्वेद (तैत्तिरीय शाखा)
 * Verified complete start-to-end text: Śānti Pāṭha + all 6 Adhyāyas (all 113 Mantras).
 */
export const SHVETASHVATARA_VERSES: SacredVerse[] = [
  ...SHVETASHVATARA_PART_1,
  ...SHVETASHVATARA_PART_2,
];
