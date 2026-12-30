import {ArrowRight} from 'lucide-react';
import {WORLD_BACKDROPS} from '../data/universeData';
import type {RealmType} from '../types/universe';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import {CyberVedicFrame, SacredMandalaCrest} from './HudFrame';
import {ResilientImage} from './ResilientImage';

interface RealmPortalCardProps {
  realm: RealmType;
  onEnter: () => void;
  index?: number;
}

export function RealmPortalCard({
  realm,
  onEnter,
}: RealmPortalCardProps) {
  const {t} = useLanguage();
  const {isVedicModern} = useTheme();
  const isVanmaya = realm === 'vanmaya';
  const backdrop = isVanmaya ? WORLD_BACKDROPS.vanmaya : WORLD_BACKDROPS.science;

  if (isVedicModern) {
    return (
      <div
        onClick={onEnter}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onEnter();
          }
        }}
        className={`vedic-modern-card-surface group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition-colors duration-150 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 sm:rounded-3xl ${
          isVanmaya
            ? 'border-[var(--vm-border,#D8CBB4)] hover:border-[var(--vm-gold,#9A6B22)] focus-visible:outline-[var(--vm-gold,#9A6B22)]'
            : 'border-[var(--vm-border,#D8CBB4)] hover:border-[var(--vm-accent,#134633)] focus-visible:outline-[var(--vm-accent,#134633)]'
        }`}
      >
        <CyberVedicFrame tone={isVanmaya ? 'gold' : 'cyan'} activeTrails={false} corners="ornate" />

        {/* Editorial Gallery Plate */}
        <div className="relative h-24 w-full overflow-hidden border-b border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)] sm:h-48">
          <ResilientImage
            src={backdrop.imageUrl}
            alt={backdrop.imageAlt}
            fallbackTitle={isVanmaya ? 'Vāṇmaya' : 'Science'}
            priority
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background: isVanmaya
                ? 'linear-gradient(180deg, rgba(28, 22, 14, 0.08) 0%, rgba(28, 22, 14, 0.56) 100%)'
                : 'linear-gradient(180deg, rgba(16, 36, 28, 0.08) 0%, rgba(16, 36, 28, 0.56) 100%)',
            }}
          />
          <div className="absolute inset-x-2.5 bottom-1.5 sm:inset-x-3.5 sm:bottom-3 flex items-end justify-between gap-2">
            <span className="font-mono text-[9px] font-semibold tracking-wider text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)] sm:hidden">
              {isVanmaya ? t('CANONICAL', 'शास्त्रीय') : t('EMPIRICAL', 'प्रायोगिक')}
            </span>
            <span className="hidden sm:inline" />
            {isVanmaya ? (
              <span className="font-devanagari text-[11px] sm:text-sm font-bold text-[#FFF6DE] drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
                वाङ्मय
              </span>
            ) : (
              <span className="font-mono text-[9.5px] sm:text-[11px] font-bold tracking-[0.14em] text-[#ECF8F2] drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
                SCIENCE
              </span>
            )}
          </div>
        </div>

        {/* Clean Archival Monograph Copy */}
        <div className="relative z-10 flex flex-1 flex-col justify-between p-2.5 sm:p-7">
          <div>
            <div className="flex items-center justify-between gap-1">
              <p
                className={`font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] tabular-nums truncate sm:text-xs ${
                  isVanmaya ? 'text-[var(--vm-gold,#9A6B22)]' : 'text-[var(--vm-accent,#134633)]'
                }`}
              >
                {isVanmaya
                  ? t('8 COLLECTIONS', '८ विभाग')
                  : t('6 STUDIES', '६ शोध')}
              </p>
              <SacredMandalaCrest size="sm" tone={isVanmaya ? 'gold' : 'cyan'} spinning={false} className="scale-[0.78] sm:scale-100" />
            </div>

            <h3 className="mt-0.5 sm:mt-2 font-display text-[17px] font-bold leading-tight text-[var(--vm-ink,#1C1915)] sm:text-3xl">
              {isVanmaya ? t('Vāṇmaya', 'वाङ्मय') : t('Science', 'विज्ञान')}
            </h3>

            {/* Mobile concise domain summary */}
            <p className="mt-1 line-clamp-2 text-[11px] leading-[1.4] text-[var(--vm-ink-muted,#595247)] sm:hidden">
              {isVanmaya
                ? t(
                    '4 Vedas, 108 Upaniṣads, 6 Vedāṅgas, Darśanas & Epics.',
                    'चतुर्वेद, १०८ उपनिषद्, षड्वेदाङ्ग, षड्दर्शन एवं इतिहास।'
                  )
                : t(
                    'Quantum fields, cosmology, neuroscience & relativity.',
                    'क्वाण्टम भौतिकी, ब्रह्माण्डिकी, तन्त्रिका विज्ञान व सापेक्षता।'
                  )}
            </p>

            {/* Desktop full monograph summary */}
            <p className="mt-2 hidden sm:block text-sm leading-relaxed text-[var(--vm-ink-muted,#595247)]">
              {isVanmaya
                ? t(
                    'Classical Granths: 4 Vedas (Śukla & Kṛṣṇa Yajur), Brāhmaṇas & Āraṇyakas, 108 Canonical Upaniṣads, 6 Vedāṅgas, 6 Darśanas, Sūtra Literature, Itihāsa Epics & Gītās, and Yoga & Tantra.',
                    'प्रामाणिक ग्रन्थ: ४ वेद (शुक्ल व कृष्ण यजुर्वेद), ब्राह्मण एवं आरण्यक, १०८ उपनिषद्, ६ वेदाङ्ग, षड् दर्शन, सूत्र साहित्य, इतिहास (रामायण, महाभारत व गीताएँ) तथा योग-तन्त्र।'
                  )
                : t(
                    'Quantum field vacuum energy, cosmic web astrophysics, predictive neuroscience, morphogenesis, general relativity, and cellular bioenergetics.',
                    'क्वाण्टम क्षेत्र निर्वात ऊर्जा, ब्रह्माण्डीय जाल, संज्ञान एवं तन्त्रिका विज्ञान, मॉर्फोजेनेसिस तथा सामान्य सापेक्षता।'
                  )}
            </p>

            <p
              className={`mt-2 truncate font-mono text-[10px] font-medium tabular-nums sm:hidden ${
                isVanmaya ? 'text-[var(--vm-gold,#9A6B22)]' : 'text-[var(--vm-accent,#134633)]'
              }`}
            >
              {isVanmaya
                ? t('10,552+ Mantras', '१०,५५२+ मन्त्र')
                : t('6 Science Wings', '६ विज्ञान धाराएँ')}
            </p>
          </div>

          <div className="mt-2.5 sm:mt-4 flex items-center justify-between border-t border-[var(--vm-border,#D8CBB4)] pt-2 sm:pt-3.5">
            <span
              className={`inline-flex items-center gap-1.5 text-[11.5px] sm:text-xs font-semibold tracking-wide ${
                isVanmaya ? 'text-[var(--vm-gold,#9A6B22)]' : 'text-[var(--vm-accent,#134633)]'
              }`}
            >
              <span>
                {isVanmaya
                  ? t('Explore Wing', 'संग्रह खोलें')
                  : t('Explore Wing', 'शोध खोलें')}
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onEnter}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onEnter();
        }
      }}
      className={`group relative flex min-h-[172px] sm:min-h-[290px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border p-3 sm:p-7 text-left transition-all duration-300 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 card-contain ${
        isVanmaya
          ? 'atmo-portal-gold border-[#F2B84B]/38 bg-[#100B06] sm:hover:border-[#F2B84B]/85 focus-visible:outline-[#F2B84B]'
          : 'atmo-portal-cyan border-[#38D4FF]/38 bg-[#060C18] sm:hover:border-[#38D4FF]/85 focus-visible:outline-[#38D4FF]'
      }`}
    >
      <div className="hidden sm:block pointer-events-none absolute inset-0 z-10">
        <CyberVedicFrame tone={isVanmaya ? 'gold' : 'cyan'} activeTrails={false} corners="ornate" />
      </div>

      {/* Background Artwork with Dramatic Chiaroscuro & Directional Rim Light */}
      <div className="absolute inset-0 overflow-hidden">
        <ResilientImage
          src={backdrop.imageUrl}
          alt={backdrop.imageAlt}
          fallbackTitle={isVanmaya ? 'Vāṇmaya' : 'Science'}
          priority
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            isVanmaya
              ? 'bg-gradient-to-t from-[#080604] via-[#090705]/74 to-[#090705]/22'
              : 'bg-gradient-to-t from-[#040811] via-[#050912]/74 to-[#050912]/22'
          }`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 mix-blend-screen opacity-80 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: isVanmaya
              ? 'radial-gradient(ellipse 80% 52% at 22% 4%, rgba(246, 184, 72, 0.30) 0%, transparent 68%)'
              : 'radial-gradient(ellipse 80% 52% at 78% 4%, rgba(62, 212, 255, 0.28) 0%, transparent 68%)',
          }}
        />
      </div>

      {/* Top Crest & Wing Count Row */}
      <div className="relative z-20 flex items-center justify-between gap-1 sm:gap-2">
        <p
          className={`font-mono text-[9.5px] sm:text-xs tabular-nums font-semibold tracking-wider truncate ${
            isVanmaya ? 'text-[#F7D184]' : 'text-[#7CE4FF]'
          }`}
        >
          {isVanmaya
            ? t('8 COLLECTIONS', '८ विभाग')
            : t('6 STUDIES', '६ शोध')}
        </p>
        {isVanmaya ? (
          <span
            aria-hidden="true"
            className="font-devanagari text-xs sm:text-lg text-[#FFE099] shrink-0"
          >
            वाङ्मय
          </span>
        ) : (
          <SacredMandalaCrest size="sm" tone="cyan" spinning={false} className="scale-[0.8] sm:scale-100" />
        )}
      </div>

      {/* Foreground Content */}
      <div className="relative z-20 mt-3 sm:mt-8">
        <h3 className="font-display text-[17px] sm:text-4xl font-bold text-[#FFF8EC]">
          {isVanmaya ? t('Vāṇmaya', 'वाङ्मय') : t('Science', 'विज्ञान')}
        </h3>

        <p
          className={`mt-1 line-clamp-2 text-[11px] leading-[1.4] sm:hidden ${
            isVanmaya ? 'text-[#E3DBCE]' : 'text-[#D4E2F3]'
          }`}
        >
          {isVanmaya
            ? t(
                '4 Vedas, 108 Upaniṣads, 6 Vedāṅgas, Darśanas & Epics.',
                'चतुर्वेद, १०८ उपनिषद्, षड्वेदाङ्ग, षड्दर्शन एवं इतिहास।'
              )
            : t(
                'Quantum fields, cosmology, neuroscience & relativity.',
                'क्वाण्टम भौतिकी, ब्रह्माण्डिकी, तन्त्रिका विज्ञान व सापेक्षता।'
              )}
        </p>

        <p
          className={`mt-2 hidden sm:block max-w-md text-sm leading-relaxed ${
            isVanmaya ? 'text-[#E3DBCE]' : 'text-[#D4E2F3]'
          }`}
        >
          {isVanmaya
            ? t(
                'Classical Granths: 4 Vedas (Śukla & Kṛṣṇa Yajur), Brāhmaṇas & Āraṇyakas, 108 Canonical Upaniṣads, 6 Vedāṅgas, 6 Darśanas, Sūtra Literature, Itihāsa Epics & Gītās, and Yoga & Tantra.',
                'प्रामाणिक ग्रन्थ: ४ वेद (शुक्ल व कृष्ण यजुर्वेद), ब्राह्मण एवं आरण्यक, १०८ उपनिषद्, ६ वेदाङ्ग, षड् दर्शन, सूत्र साहित्य, इतिहास (रामायण, महाभारत व गीताएँ) तथा योग-तन्त्र।'
              )
            : t(
                'Quantum field vacuum energy, cosmic web astrophysics, predictive neuroscience, morphogenesis, general relativity, and cellular bioenergetics.',
                'क्वाण्टम क्षेत्र निर्वात ऊर्जा, ब्रह्माण्डीय जाल, संज्ञान एवं तन्त्रिका विज्ञान, मॉर्फोजेनेसिस तथा सामान्य सापेक्षता।'
              )}
        </p>

        <p
          className={`mt-2 truncate font-mono text-[10px] font-medium tabular-nums sm:hidden ${
            isVanmaya ? 'text-[#F5C96B]' : 'text-[#7CE4FF]'
          }`}
        >
          {isVanmaya
            ? t('10,552+ Mantras', '१०,५५२+ मन्त्र')
            : t('6 Science Wings', '६ विज्ञान धाराएँ')}
        </p>

        <div className="mt-2.5 sm:mt-4 flex items-center border-t border-white/12 pt-2 sm:border-t-0 sm:pt-0">
          <span
            className={`inline-flex items-center gap-1.5 text-[11.5px] sm:text-xs font-bold tracking-wide ${
              isVanmaya ? 'text-[#FFE099]' : 'text-[#9CEBFF]'
            }`}
          >
            <span>{isVanmaya ? t('Explore Wing', 'संग्रह खोलें') : t('Explore Wing', 'शोध खोलें')}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </span>
        </div>
      </div>
    </div>
  );
}
