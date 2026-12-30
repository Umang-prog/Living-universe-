import {memo} from 'react';
import type {ArchiveEntry} from '../types/universe';

interface SubstrateLayerProps {
  entry: ArchiveEntry;
  className?: string;
}

export const SubstrateLayer = memo(function SubstrateLayer({
  entry,
  className = '',
}: SubstrateLayerProps) {
  const isVanmaya = entry.realm === 'vanmaya';

  // Determine tactile substrate texture based on era / granth
  const isBhojpatra =
    isVanmaya &&
    (entry.id.includes('rigveda') ||
      entry.id.includes('upanishad') ||
      entry.id.includes('veda') ||
      entry.id.includes('brahmana') ||
      entry.id.includes('aranyaka') ||
      entry.id.includes('sutra') ||
      entry.id.includes('vedanga'));
  const isTamrapatra =
    isVanmaya &&
    (entry.id.includes('gita') ||
      entry.id.includes('darsana') ||
      entry.id.includes('darshana') ||
      entry.id.includes('itihasa') ||
      entry.id.includes('ramayana') ||
      entry.id.includes('mahabharata'));

  if (!isVanmaya) {
    // Empirical Science Quantum Substrate
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen opacity-22 ${className}`}
        style={{
          background: `
            radial-gradient(circle at 50% 30%, rgba(56, 212, 255, 0.16) 0%, transparent 60%),
            repeating-linear-gradient(0deg, rgba(56, 212, 255, 0.03) 0px, rgba(56, 212, 255, 0.03) 1px, transparent 1px, transparent 4px)
          `,
        }}
      />
    );
  }

  if (isBhojpatra) {
    // Bhojpatra (Birch Bark Manuscript Substrate)
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden mix-blend-overlay opacity-28 ${className}`}
        style={{
          background: `
            radial-gradient(circle at 40% 20%, rgba(242, 184, 75, 0.28) 0%, rgba(74, 48, 16, 0.45) 70%),
            repeating-linear-gradient(90deg, rgba(138, 92, 38, 0.08) 0px, rgba(138, 92, 38, 0.08) 1px, transparent 1px, transparent 6px),
            repeating-linear-gradient(0deg, rgba(94, 60, 22, 0.06) 0px, rgba(94, 60, 22, 0.06) 2px, transparent 2px, transparent 12px)
          `,
        }}
      />
    );
  }

  if (isTamrapatra) {
    // Tamrapatra (Copper Plate Inscription Substrate)
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden mix-blend-color-burn opacity-32 ${className}`}
        style={{
          background: `
            radial-gradient(circle at 60% 40%, rgba(212, 133, 75, 0.35) 0%, rgba(59, 28, 10, 0.5) 80%),
            repeating-linear-gradient(45deg, rgba(184, 104, 42, 0.1) 0px, rgba(184, 104, 42, 0.1) 2px, transparent 2px, transparent 8px)
          `,
        }}
      />
    );
  }

  // Ashma (Granite Stone Inscription Substrate)
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden mix-blend-soft-light opacity-30 ${className}`}
      style={{
        background: `
          radial-gradient(circle at 50% 50%, rgba(200, 210, 230, 0.2) 0%, rgba(20, 30, 45, 0.6) 80%),
          repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0px, rgba(255, 255, 255, 0.04) 1px, transparent 1px, transparent 5px)
        `,
      }}
    />
  );
});
