import type {SacredVerse} from '../../types/universe';
import {KATHA_ADHYAYA_1} from './kathaPart1';
import {KATHA_ADHYAYA_2} from './kathaPart2';

/**
 * कठोपनिषद् (Kaṭha Upaniṣad) — कृष्ण यजुर्वेद (कठ शाखा)
 * Complete verified start-to-end text: Śānti Pāṭha + 2 Adhyāyas / 6 Vallīs (all 119 Mantras).
 * Primary Source: Sanskrit Wikisource (कठोपनिषत्) & Śaṅkarācārya Bhāṣya Recension.
 */
export const KATHA_VERSES: SacredVerse[] = [
  ...KATHA_ADHYAYA_1,
  ...KATHA_ADHYAYA_2,
];
