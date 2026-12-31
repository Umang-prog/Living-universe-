import {memo, useEffect, useState} from 'react';
import {
  Check,
  CheckCircle2,
  DownloadCloud,
  Languages,
  Loader2,
  Moon,
  Search,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useLanguage} from '../context/LanguageContext';
import {useTheme, type VedicMood} from '../context/ThemeContext';
import {useAtmosphereIntensity, type AtmosphereIntensity} from '../hooks/useAtmosphereIntensity';
import {useLowGlareMode} from '../hooks/useLowGlareMode';
import type {NavTab} from '../types/universe';
import {
  downloadOfflineArchivePack,
  getOfflinePackStatus,
  type OfflinePackStatus,
} from '../utils/offlineArchive';
import {SacredMandalaCrest} from './HudFrame';
import {MobileBottomSheet} from './MobileBottomSheet';
import {PWAInstallButton} from './PWAInstallButton';

interface TopBarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenSearch: () => void;
  savedCount: number;
}

const DESKTOP_LINKS: {id: NavTab; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'vanmaya', label: 'Vāṇmaya'},
  {id: 'science', label: 'Science'},
  {id: 'library', label: 'Library'},
  {id: 'saved', label: 'Saved'},
];

export const TopBar = memo(function TopBar({
  activeTab,
  onSelectTab,
  onOpenSearch,
  savedCount,
}: TopBarProps) {
  const {language, toggleLanguage, t} = useLanguage();
  const {isVedicModern, toggleTheme, vedicMood, setVedicMood} = useTheme();
  const {intensity: atmosphereIntensity, setIntensity: setAtmosphereIntensity} =
    useAtmosphereIntensity();
  const {isLowGlare: lowGlare, toggleLowGlare} = useLowGlareMode();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [offlineStatus, setOfflineStatus] = useState<OfflinePackStatus>(() =>
    getOfflinePackStatus(),
  );
  const [isDownloadingOffline, setIsDownloadingOffline] = useState(false);
  const [offlineProgress, setOfflineProgress] = useState<{
    completed: number;
    total: number;
  } | null>(null);

  useEffect(() => {
    if (settingsOpen) {
      setOfflineStatus(getOfflinePackStatus());
    }
  }, [settingsOpen]);

  const handleDownloadOfflinePack = async () => {
    if (isDownloadingOffline) return;
    setIsDownloadingOffline(true);
    setOfflineProgress({completed: 0, total: offlineStatus.totalCount || 46});
    try {
      const next = await downloadOfflineArchivePack((completed, total) => {
        setOfflineProgress({completed, total});
      });
      setOfflineStatus(next);
    } finally {
      setIsDownloadingOffline(false);
    }
  };

  const barTone =
    activeTab === 'science'
      ? 'cyan'
      : activeTab === 'vanmaya'
        ? 'gold'
        : 'combo';

  const getNavLabel = (id: NavTab) => {
    switch (id) {
      case 'home':
        return t('Home', 'मुखपृष्ठ');
      case 'vanmaya':
        return t('Vāṇmaya', 'वाङ्मय');
      case 'science':
        return t('Science', 'विज्ञान');
      case 'library':
        return t('Library', 'पुस्तकालय');
      case 'saved':
        return t('Saved', 'सहेजा गया');
    }
  };

  const mobileScreenTitle = (() => {
    switch (activeTab) {
      case 'home':
        return t('Living Universe', 'लिविंग यूनिवर्स');
      case 'vanmaya':
        return t('Vāṇmaya', 'वाङ्मय');
      case 'science':
        return t('Science', 'विज्ञान');
      case 'library':
        return t('Library', 'पुस्तकालय');
      case 'saved':
        return t('Saved', 'सहेजा गया');
    }
  })();

  const moods: {id: VedicMood; label: string; labelHi: string; swatch: string}[] = [
    {id: 'pratah', label: 'Prātaḥ Ivory', labelHi: 'प्रातः (हल्का)', swatch: '#F6F1E5'},
    {id: 'surya', label: 'Bhojpatra', labelHi: 'भोजपत्र (स्वर्ण)', swatch: '#EAD6AE'},
    {id: 'sandhya', label: 'Sandhyā Mist', labelHi: 'सन्ध्या (शीतल)', swatch: '#DDE2EE'},
  ];

  return (
    <>
      <header
        className={`app-chrome-no-select sticky top-0 z-30 border-b pt-[var(--safe-top)] backdrop-blur-xl transition-colors duration-200 ${
          isVedicModern
            ? 'border-[var(--vm-border,#D8CBB4)]/80 bg-[var(--vm-surface,#FCFAF4)]/88 shadow-[0_6px_24px_rgba(28,25,21,0.06)]'
            : 'border-white/[0.09] bg-[#05070E]/92 shadow-[0_8px_28px_rgba(0,0,0,0.45),inset_0_-1px_0_rgba(242,184,75,0.08)]'
        }`}
      >
        {/* MOBILE: Ultra-Slim 42px Top App Bar */}
        <div className="flex h-[42px] items-center justify-between gap-2 px-3 lg:hidden">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="inline-flex h-[42px] min-w-0 items-center gap-2 text-left active:opacity-80"
          >
            <SacredMandalaCrest
              size="sm"
              tone={barTone}
              spinning={false}
              className="shrink-0 scale-[0.76]"
            />
            <span
              className={`truncate font-display text-[15.5px] font-bold tracking-tight ${
                isVedicModern
                  ? 'text-[var(--vm-ink,#1C1915)]'
                  : 'text-[#FAF5EC]'
              }`}
            >
              {mobileScreenTitle}
            </span>
          </button>

          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t('Switch language', 'भाषा बदलें')}
              className={`flex h-[42px] min-w-[40px] items-center justify-center rounded-lg px-2 text-[11px] font-bold transition active:scale-92 ${
                isVedicModern
                  ? 'text-[var(--vm-ink,#1C1915)] active:bg-black/[0.05]'
                  : 'text-[#FFE099] active:bg-white/[0.07]'
              }`}
            >
              {language === 'en' ? 'हिन्दी' : 'EN'}
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t('Search Archive', 'अभिलेख में खोजें')}
              className={`flex h-[42px] w-10 items-center justify-center rounded-lg transition active:scale-92 ${
                isVedicModern
                  ? 'text-[var(--vm-accent,#134633)] active:bg-black/[0.05]'
                  : 'text-[#82E2FF] active:bg-white/[0.07]'
              }`}
            >
              <Search className="h-[17px] w-[17px]" />
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label={t('Appearance & App Settings', 'थीम व ऐप सेटिंग्स')}
              className={`flex h-[42px] w-10 items-center justify-center rounded-lg transition active:scale-92 ${
                isVedicModern
                  ? 'text-[var(--vm-ink,#1C1915)] active:bg-black/[0.05]'
                  : 'text-[#F5D692] active:bg-white/[0.07]'
              }`}
            >
              <SlidersHorizontal className="h-[17px] w-[17px]" />
            </button>
          </div>
        </div>

        {/* DESKTOP: Refined 56px Editorial Observatory Header */}
        <div className="mx-auto hidden h-14 max-w-7xl items-center justify-between gap-6 px-8 lg:flex">
          {/* Zone 1: Clean Single-Line Wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className={`inline-flex h-10 min-w-0 items-center gap-2.5 text-left transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 ${
              isVedicModern ? 'focus-visible:outline-[var(--vm-accent,#134633)]' : 'focus-visible:outline-[#F2B84B]'
            }`}
          >
            <SacredMandalaCrest size="sm" tone={barTone} spinning={false} className="shrink-0 scale-[0.86]" />
            <span
              className={`truncate font-display text-[19px] font-bold tracking-tight ${
                isVedicModern
                  ? 'text-[var(--vm-ink,#1C1915)]'
                  : 'bg-gradient-to-r from-[#FFF8EC] via-[#F5D692] to-[#B8EEFF] bg-clip-text text-transparent'
              }`}
            >
              Living Universe
            </span>
          </button>

          {/* Zone 2: Clean Typographic Nav Links with Hairline Underline */}
          <nav aria-label="Primary navigation" className="flex h-full items-center gap-1">
            {DESKTOP_LINKS.map((item) => {
              const isActive = activeTab === item.id;
              const isScience = item.id === 'science';
              const baseLabel = getNavLabel(item.id);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 text-[13.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isActive ? 'font-semibold' : 'font-medium'
                  } ${
                    isVedicModern
                      ? isActive
                        ? 'text-[var(--vm-accent,#134633)] focus-visible:outline-[var(--vm-accent,#134633)]'
                        : 'text-[var(--vm-ink-muted,#595247)] hover:bg-black/[0.03] hover:text-[var(--vm-ink,#1C1915)] focus-visible:outline-[var(--vm-accent,#134633)]'
                      : isActive
                        ? isScience
                          ? 'text-[#A6ECFF] focus-visible:outline-[#38D4FF]'
                          : 'text-[#FFE8B0] focus-visible:outline-[#F2B84B]'
                        : 'text-[#9DAAC0] hover:bg-white/[0.04] hover:text-[#FAF5EC] focus-visible:outline-[#F2B84B]'
                  }`}
                >
                  <span>{baseLabel}</span>
                  {item.id === 'saved' && savedCount > 0 && (
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isVedicModern
                          ? isActive
                            ? 'text-[var(--vm-accent,#134633)]'
                            : 'text-[var(--vm-ink-muted,#595247)]/80'
                          : isActive
                            ? 'text-[#F2B84B]'
                            : 'text-[#8B98B0]'
                      }`}
                    >
                      {savedCount}
                    </span>
                  )}
                  {isActive ? (
                    <motion.span
                      layoutId="desktopHudActiveBar"
                      transition={{type: 'spring', stiffness: 460, damping: 34}}
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-[8px] h-[2px] rounded-full ${
                        isVedicModern
                          ? 'bg-[var(--vm-accent,#134633)]'
                          : isScience
                            ? 'bg-[#38D4FF]'
                            : 'bg-[#F2B84B]'
                      }`}
                    />
                  ) : null}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Sleek Compact Utility Controls */}
          <div className="flex shrink-0 items-center gap-1.5">
            <PWAInstallButton variant="topbar" />

            <button
              type="button"
              onClick={onOpenSearch}
              title={t('Search Archive (Ctrl+K)', 'अभिलेख में खोजें (Ctrl+K)')}
              aria-label={t('Search Archive', 'अभिलेख में खोजें')}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors focus-visible:outline-2 ${
                isVedicModern
                  ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)]/70 text-[var(--vm-ink,#1C1915)] hover:border-[var(--vm-accent,#134633)]/50 focus-visible:outline-[var(--vm-accent,#134633)]'
                  : 'border-white/[0.1] bg-white/[0.04] text-[#D8E2F2] hover:border-[#38D4FF]/50 hover:text-white focus-visible:outline-[#38D4FF]'
              }`}
            >
              <Search className={`h-3.5 w-3.5 ${isVedicModern ? 'text-[var(--vm-accent,#134633)]' : 'text-[#82E2FF]'}`} />
              <span>{t('Search', 'खोजें')}</span>
              <kbd
                className={`hidden xl:inline-block rounded px-1 font-mono text-[10px] ${
                  isVedicModern ? 'bg-black/[0.06] text-[#595247]' : 'bg-white/[0.08] text-[#9DAAC0]'
                }`}
              >
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t('Switch language', 'भाषा बदलें')}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 ${
                isVedicModern
                  ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)]/70 text-[var(--vm-ink,#1C1915)] hover:border-[var(--vm-gold,#9A6B22)]/60 focus-visible:outline-[var(--vm-accent,#134633)]'
                  : 'border-white/[0.1] bg-white/[0.04] text-[#FFE099] hover:border-[#F2B84B]/55 focus-visible:outline-[#F2B84B]'
              }`}
            >
              <Languages className="h-3.5 w-3.5 opacity-85" />
              <span>{language === 'en' ? 'हिन्दी' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={isVedicModern}
              title={isVedicModern ? t('Switch to Dark Observatory', 'डार्क थीम') : t('Switch to Vedic Modern', 'वैदिक आलोक थीम')}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 ${
                isVedicModern
                  ? 'border-[var(--vm-accent,#134633)]/30 bg-[var(--vm-accent,#134633)]/10 text-[var(--vm-accent,#134633)] hover:bg-[var(--vm-accent,#134633)]/16 focus-visible:outline-[var(--vm-accent,#134633)]'
                  : 'border-white/[0.1] bg-white/[0.04] text-[#E6DEC8] hover:border-[#F2B84B]/50 hover:text-[#FFF2CC] focus-visible:outline-[#F2B84B]'
              }`}
            >
              {isVedicModern ? (
                <Sun className="h-3.5 w-3.5 shrink-0 text-[var(--vm-gold,#9A6B22)]" />
              ) : (
                <Moon className="h-3.5 w-3.5 shrink-0 text-[#F2B84B]" />
              )}
              <span className="whitespace-nowrap">
                {isVedicModern ? t('Light', 'आलोक') : t('Dark', 'तमस्')}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label={t('Appearance & App Settings', 'थीम व ऐप सेटिंग्स')}
              title={t('Preferences', 'प्राथमिकताएँ')}
              className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 ${
                isVedicModern
                  ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)]/70 text-[var(--vm-ink,#1C1915)] hover:border-[var(--vm-accent,#134633)]/50 focus-visible:outline-[var(--vm-accent,#134633)]'
                  : 'border-white/[0.1] bg-white/[0.04] text-[#D8E2F2] hover:border-[#F2B84B]/55 focus-visible:outline-[#F2B84B]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* App Appearance & Preferences Sheet */}
      <MobileBottomSheet
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        title={t('App Preferences', 'ऐप प्राथमिकताएँ')}
        subtitle={t('Theme, reading mood, language & install', 'थीम, भाषा, पठन रूप व इंस्टॉलेशन')}
        tone="gold"
      >
        <div className="space-y-5">
          {/* Theme Mode Picker */}
          <div>
            <p
              className={`mb-2.5 text-xs font-semibold uppercase tracking-wider ${
                isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#8E9BB2]'
              }`}
            >
              {t('Visual Theme', 'दृश्य थीम')}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  if (isVedicModern) toggleTheme();
                }}
                className={`flex min-h-[64px] flex-col items-start justify-between rounded-2xl border p-3.5 text-left transition active:scale-[0.98] ${
                  !isVedicModern
                    ? 'border-[#F2B84B] bg-[#F2B84B]/14 text-[#FFF8EC]'
                    : 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)] text-[var(--vm-ink,#1C1915)]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <Moon className="h-4 w-4 text-[#F2B84B]" />
                  {!isVedicModern && <Check className="h-4 w-4 text-[#F2B84B]" />}
                </div>
                <span className="mt-2 text-xs font-bold">
                  {t('Cyber-Vedic Dark', 'साइबर-वैदिक डार्क')}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!isVedicModern) toggleTheme();
                }}
                className={`flex min-h-[64px] flex-col items-start justify-between rounded-2xl border p-3.5 text-left transition active:scale-[0.98] ${
                  isVedicModern
                    ? 'border-[var(--vm-accent,#134633)] bg-[var(--vm-accent,#134633)] text-[#FBF9F4]'
                    : 'border-white/[0.12] bg-white/[0.04] text-[#D7E0F0]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <Sun className="h-4 w-4" />
                  {isVedicModern && <Check className="h-4 w-4" />}
                </div>
                <span className="mt-2 text-xs font-bold">
                  {t('Vedic Modern', 'वैदिक मॉडर्न (आलोक)')}
                </span>
              </button>
            </div>
          </div>

          {/* Vedic Paper Mood (when Vedic Modern active) */}
          {isVedicModern && (
            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--vm-ink-muted,#595247)]">
                {t('Parchment Mood', 'पठन पृष्ठभूमि')}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {moods.map((m) => {
                  const selected = vedicMood === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setVedicMood(m.id)}
                      className={`flex min-h-[54px] flex-col items-center justify-center gap-1.5 rounded-2xl border px-2 py-2 text-center transition active:scale-95 ${
                        selected
                          ? 'border-[var(--vm-accent,#134633)] bg-[var(--vm-accent-soft,rgba(19,70,51,0.1))] font-bold text-[var(--vm-accent,#134633)]'
                          : 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)] text-[var(--vm-ink,#1C1915)]'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/15"
                        style={{backgroundColor: m.swatch}}
                      />
                      <span className="text-[11px] leading-tight">
                        {language === 'hi' ? m.labelHi : m.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Atmosphere & Eye Comfort Controls */}
          <div className="space-y-3">
            <div>
              <p
                className={`mb-2 text-xs font-semibold uppercase tracking-wider ${
                  isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#8E9BB2]'
                }`}
              >
                {t('Atmosphere & Motion', 'वातावरण एवं गति')}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    {id: 'full', labelEn: 'Full', labelHi: 'पूर्ण'},
                    {id: 'subtle', labelEn: 'Subtle', labelHi: 'मृदु'},
                    {id: 'off', labelEn: 'Static', labelHi: 'स्थिर'},
                  ] as {id: AtmosphereIntensity; labelEn: string; labelHi: string}[]
                ).map((opt) => {
                  const active = atmosphereIntensity === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAtmosphereIntensity(opt.id)}
                      aria-pressed={active}
                      className={`flex min-h-[40px] items-center justify-center rounded-xl border px-2 text-xs font-semibold transition active:scale-95 ${
                        active
                          ? isVedicModern
                            ? 'border-[var(--vm-accent,#134633)] bg-[var(--vm-accent,#134633)] text-[#FBF9F4]'
                            : 'border-[#F2B84B] bg-[#F2B84B]/20 text-[#FFE5A8]'
                          : isVedicModern
                            ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)] text-[var(--vm-ink,#1C1915)]'
                            : 'border-white/[0.12] bg-white/[0.04] text-[#C5D0E3]'
                      }`}
                    >
                      {language === 'hi' ? opt.labelHi : opt.labelEn}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={toggleLowGlare}
              aria-pressed={lowGlare}
              className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition active:scale-[0.99] ${
                lowGlare
                  ? isVedicModern
                    ? 'border-[#9A6B22] bg-[#EFE3C8] text-[#24160A]'
                    : 'border-[#F2B84B]/65 bg-[#F2B84B]/16 text-[#FFE8B6]'
                  : isVedicModern
                    ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)]/70 text-[var(--vm-ink,#1C1915)]'
                    : 'border-white/[0.1] bg-white/[0.03] text-[#D7E0F0]'
              }`}
            >
              <div>
                <p className="text-xs font-bold">
                  {t('Warm Eye-Comfort Filter', 'नेत्र-सौम्य उष्ण पटल')}
                </p>
                <p
                  className={`text-[11px] ${
                    isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#9BA8BE]'
                  }`}
                >
                  {t('Softens screen glare during night study', 'रात्रि पठन में प्रकाश को सौम्य बनाता है')}
                </p>
              </div>
              <span
                className={`inline-flex h-6 min-w-[44px] items-center justify-center rounded-lg px-2 font-mono text-[10px] font-bold uppercase ${
                  lowGlare
                    ? isVedicModern
                      ? 'bg-[#8A5A14] text-[#FFFDF7]'
                      : 'bg-[#F2B84B] text-[#140D04]'
                    : isVedicModern
                      ? 'bg-black/[0.08] text-[#595247]'
                      : 'bg-white/[0.08] text-[#9BA8BE]'
                }`}
              >
                {lowGlare ? t('On', 'चालू') : t('Off', 'बन्द')}
              </span>
            </button>
          </div>

          {/* Language Picker */}
          <div>
            <p
              className={`mb-2.5 text-xs font-semibold uppercase tracking-wider ${
                isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#8E9BB2]'
              }`}
            >
              {t('Interface Language', 'ऐप की भाषा')}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  if (language !== 'hi') toggleLanguage();
                }}
                className={`flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border text-xs font-bold transition active:scale-[0.98] ${
                  language === 'hi'
                    ? isVedicModern
                      ? 'border-[var(--vm-accent,#134633)] bg-[var(--vm-accent,#134633)] text-[#FBF9F4]'
                      : 'border-[#F2B84B] bg-[#F2B84B]/20 text-[#FFE5A8]'
                    : isVedicModern
                      ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)] text-[var(--vm-ink,#1C1915)]'
                      : 'border-white/[0.12] bg-white/[0.04] text-[#C5D0E3]'
                }`}
              >
                <span>हिन्दी (Devanāgarī)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (language !== 'en') toggleLanguage();
                }}
                className={`flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border text-xs font-bold transition active:scale-[0.98] ${
                  language === 'en'
                    ? isVedicModern
                      ? 'border-[var(--vm-accent,#134633)] bg-[var(--vm-accent,#134633)] text-[#FBF9F4]'
                      : 'border-[#38D4FF] bg-[#38D4FF]/20 text-[#D6F5FF]'
                    : isVedicModern
                      ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)] text-[var(--vm-ink,#1C1915)]'
                      : 'border-white/[0.12] bg-white/[0.04] text-[#C5D0E3]'
                }`}
              >
                <span>English</span>
              </button>
            </div>
          </div>

          {/* Offline Study Pack Pre-Cache */}
          <div>
            <p
              className={`mb-2.5 text-xs font-semibold uppercase tracking-wider ${
                isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#8E9BB2]'
              }`}
            >
              {t('Offline Study Pack', 'ऑफ़लाइन स्वाध्याय पैक')}
            </p>
            <div
              className={`rounded-2xl border p-3.5 ${
                isVedicModern
                  ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)]/70'
                  : 'border-white/[0.1] bg-white/[0.03]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-xs font-bold ${
                      isVedicModern ? 'text-[var(--vm-ink,#1C1915)]' : 'text-[#FFF8EC]'
                    }`}
                  >
                    {offlineStatus.isReady
                      ? t('Vedic Samhitās & Science Ready Offline', 'समस्त वैदिक संहिता एवं विज्ञान ऑफ़लाइन उपलब्ध')
                      : t('Save Full Samhitās & Science for Offline', 'सम्पूर्ण वैदिक संहिता व विज्ञान ऑफ़लाइन सहेजें')}
                  </p>
                  <p
                    className={`mt-1 text-[11px] leading-snug ${
                      isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#9BA8BE]'
                    }`}
                  >
                    {isDownloadingOffline && offlineProgress
                      ? t(
                          `Caching ${offlineProgress.completed} / ${offlineProgress.total} archives...`,
                          `${offlineProgress.completed} / ${offlineProgress.total} कोष सहेजे जा रहे हैं...`,
                        )
                      : offlineStatus.isReady
                        ? t(
                            `${offlineStatus.cachedCount} of ${offlineStatus.totalCount} data packs synced for offline reading.`,
                            `${offlineStatus.cachedCount} / ${offlineStatus.totalCount} पाठ-कोष ऑफ़लाइन पठन हेतु सुरक्षित हैं।`,
                          )
                        : t(
                            'Pre-cache Atharvaveda (40 Kāṇḍas), Sāmaveda, Ṛgveda, Gītā & Science.',
                            'अथर्ववेद (४० काण्ड), सामवेद, ऋग्वेद, गीता एवं विज्ञान एक साथ सहेजें।',
                          )}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={isDownloadingOffline}
                  onClick={() => void handleDownloadOfflinePack()}
                  className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-65 ${
                    offlineStatus.isReady
                      ? isVedicModern
                        ? 'border-[#154734]/40 bg-[#E6EFEA] text-[#154734] hover:bg-[#DCE8E1]'
                        : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                      : isVedicModern
                        ? 'border-[var(--vm-accent,#134633)] bg-[var(--vm-accent,#134633)] text-[#FBF9F4]'
                        : 'border-[#F2B84B] bg-[#F2B84B] text-[#140D04]'
                  }`}
                >
                  {isDownloadingOffline ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
                  ) : offlineStatus.isReady ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <DownloadCloud className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>
                    {isDownloadingOffline
                      ? t('Syncing', 'सहेजें...')
                      : offlineStatus.isReady
                        ? t('Refresh', 'अद्यतन')
                        : t('Download', 'डाउनलोड')}
                  </span>
                </button>
              </div>

              {isDownloadingOffline && offlineProgress && (
                <div
                  className={`mt-2.5 h-1.5 w-full overflow-hidden rounded-full ${
                    isVedicModern ? 'bg-[#D8CBB4]' : 'bg-white/10'
                  }`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${
                      isVedicModern ? 'bg-[#154734]' : 'bg-[#F2B84B]'
                    }`}
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round(
                          (offlineProgress.completed / Math.max(1, offlineProgress.total)) * 100,
                        ),
                      )}%`,
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Native Android App Install Row */}
          <PWAInstallButton variant="sheet" />
        </div>
      </MobileBottomSheet>
    </>
  );
});
