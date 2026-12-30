import {memo} from 'react';
import type {AppLanguage, SacredVerse} from '../types/universe';

interface FolioThemeTokens {
  borderClass: string;
  accentClass: string;
  inkClass: string;
  mutedInkClass: string;
}

interface MantraDualReferenceMetaProps {
  verse: Pick<
    SacredVerse,
    | 'verseNumber'
    | 'samavedaRef'
    | 'samavedaRefEn'
    | 'samavedaRefVerified'
    | 'rigvedaSourceRef'
    | 'rigvedaSourceRefEn'
    | 'rigvedaRefVerified'
    | 'gana'
    | 'ganaEn'
  >;
  language: AppLanguage;
  variant: 'card' | 'folio';
  isVedicModern?: boolean;
  folioTheme?: FolioThemeTokens;
}

/**
 * Renders the Sāmaveda sequence number and the original Ṛgveda source reference
 * as two distinct, explicitly labeled metadata fields so readers never confuse
 * Sāmaveda's own Ārcika sequence with its Ṛgveda Maṇḍala.Sūkta.Ṛk origin.
 */
export const MantraDualReferenceMeta = memo(function MantraDualReferenceMeta({
  verse,
  language,
  variant,
  isVedicModern = false,
  folioTheme,
}: MantraDualReferenceMetaProps) {
  const hasDualRefs = Boolean(
    verse.samavedaRef ||
      verse.samavedaRefEn ||
      verse.rigvedaSourceRef ||
      verse.rigvedaSourceRefEn
  );

  if (!hasDualRefs) {
    return null;
  }

  const samavedaLabel =
    language === 'hi' ? 'सामवेद मंत्र क्रम' : 'Sāmaveda Sequence';
  const samavedaValue =
    language === 'hi'
      ? verse.samavedaRef || verse.verseNumber
      : verse.samavedaRefEn || verse.samavedaRef || verse.verseNumber;

  const hasRigvedaSource = Boolean(
    verse.rigvedaSourceRef || verse.rigvedaSourceRefEn
  );
  const rigvedaLabel =
    language === 'hi'
      ? 'ऋग्वेद मूल स्रोत (योनि-ऋक्)'
      : 'Ṛgveda Source Reference';
  const rigvedaValue =
    language === 'hi'
      ? verse.rigvedaSourceRef || ''
      : verse.rigvedaSourceRefEn || verse.rigvedaSourceRef || '';

  const ganaValue =
    language === 'hi'
      ? verse.gana || verse.ganaEn
      : verse.ganaEn || verse.gana;

  if (variant === 'folio' && folioTheme) {
    return (
      <dl
        aria-label={
          language === 'hi'
            ? 'सामवेद क्रम एवं ऋग्वेद मूल स्रोत संदर्भ'
            : 'Sāmaveda sequence and Ṛgveda source references'
        }
        className={`mt-1.5 grid grid-cols-1 gap-x-4 gap-y-1 border-t ${folioTheme.borderClass} pt-1.5 sm:grid-cols-2`}
      >
        <div className="min-w-0">
          <dt
            className={`font-devanagari text-[9px] font-semibold uppercase tracking-wider sm:text-[10px] ${folioTheme.accentClass}`}
          >
            {samavedaLabel}
          </dt>
          <dd
            className={`mt-0.5 font-devanagari text-[10px] font-bold leading-snug sm:text-[11px] ${folioTheme.inkClass}`}
          >
            {samavedaValue}
          </dd>
        </div>

        {hasRigvedaSource && (
          <div
            className={`min-w-0 sm:border-l sm:pl-3 ${folioTheme.borderClass}`}
          >
            <dt
              className={`font-devanagari text-[9px] font-semibold uppercase tracking-wider sm:text-[10px] ${folioTheme.mutedInkClass}`}
            >
              {rigvedaLabel}
            </dt>
            <dd
              className={`mt-0.5 font-devanagari text-[10px] font-semibold leading-snug sm:text-[11px] ${folioTheme.inkClass}`}
            >
              {rigvedaValue}
            </dd>
          </div>
        )}
      </dl>
    );
  }

  return (
    <dl
      aria-label={
        language === 'hi'
          ? 'सामवेद क्रम एवं ऋग्वेद मूल स्रोत संदर्भ'
          : 'Sāmaveda sequence and Ṛgveda source references'
      }
      className={`mt-2.5 grid grid-cols-1 gap-2.5 rounded-xl border px-3.5 py-2.5 sm:grid-cols-2 sm:gap-0 ${
        isVedicModern
          ? 'border-[#D8CBB4] bg-[#F7F2E7]/80'
          : 'border-[#F2B84B]/16 bg-[#17120A]/75'
      }`}
    >
      {/* Distinct Field 1: Sāmaveda Sequence Number */}
      <div className="min-w-0 sm:pr-4">
        <dt
          className={`font-devanagari text-[10.5px] font-semibold uppercase tracking-wider ${
            isVedicModern ? 'text-[#8A6529]' : 'text-[#E5B85C]'
          }`}
        >
          {samavedaLabel}
        </dt>
        <dd
          className={`mt-0.5 font-devanagari text-xs font-bold leading-snug sm:text-[13px] ${
            verse.samavedaRefVerified === false
              ? isVedicModern
                ? 'font-medium italic text-[#7A6A53]'
                : 'font-medium italic text-[#CBB58A]'
              : isVedicModern
                ? 'text-[#1C1B18]'
                : 'text-[#FFF0C9]'
          }`}
        >
          {samavedaValue}
        </dd>
        {ganaValue && (
          <dd
            className={`mt-1 font-devanagari text-[11px] leading-snug ${
              isVedicModern ? 'text-[#6E6557]' : 'text-[#C9B387]/85'
            }`}
          >
            {language === 'hi' ? 'गान परम्परा:' : 'Gāna:'} {ganaValue}
          </dd>
        )}
      </div>

      {/* Distinct Field 2: Original Ṛgveda Source Reference (where applicable) */}
      {hasRigvedaSource && (
        <div
          className={`min-w-0 border-t pt-2 sm:border-t-0 sm:border-l sm:pl-4 sm:pt-0 ${
            isVedicModern ? 'border-[#D8CBB4]' : 'border-[#F2B84B]/16'
          }`}
        >
          <dt
            className={`font-devanagari text-[10.5px] font-semibold uppercase tracking-wider ${
              isVedicModern ? 'text-[#154734]' : 'text-[#8FD4C5]'
            }`}
          >
            {rigvedaLabel}
          </dt>
          <dd
            className={`mt-0.5 font-devanagari text-xs font-semibold leading-snug sm:text-[13px] ${
              verse.rigvedaRefVerified === false
                ? isVedicModern
                  ? 'font-medium italic text-[#7A6A53]'
                  : 'font-medium italic text-[#CBB58A]'
                : isVedicModern
                  ? 'text-[#2A2620]'
                  : 'text-[#EAE2CE]'
            }`}
          >
            {rigvedaValue}
          </dd>
          <dd
            className={`mt-1 font-devanagari text-[10.5px] leading-snug ${
              isVedicModern ? 'text-[#6E6557]' : 'text-[#B5A585]/80'
            }`}
          >
            {language === 'hi'
              ? 'मूल ऋग्वैदिक उद्गम (सामवेद क्रम से पृथक्)'
              : 'Original Ṛgvedic origin (distinct from Sāmaveda sequence)'}
          </dd>
        </div>
      )}
    </dl>
  );
});
