import {useState} from 'react';
import {CheckCircle2, ChevronRight, Download, PlusSquare, Share2, Smartphone, X} from 'lucide-react';
import {motion} from 'motion/react';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import {CyberVedicFrame} from './HudFrame';
import {MobileBottomSheet} from './MobileBottomSheet';

interface PWAInstallButtonProps {
  variant?: 'topbar' | 'banner' | 'card' | 'sheet';
  className?: string;
}

export function PWAInstallButton({variant = 'topbar', className = ''}: PWAInstallButtonProps) {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const {t} = useLanguage();
  const {isVedicModern} = useTheme();

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowIOSGuide(true);
    }
  };

  const guideSheet = (
    <MobileBottomSheet
      isOpen={showIOSGuide}
      onClose={() => setShowIOSGuide(false)}
      title={t('Install Living Universe', 'लिविंग यूनिवर्स ऐप स्थापित करें')}
      subtitle={t('Add as a standalone Android / mobile app', 'मोबाइल पर फुल-स्क्रीन ऐप की तरह इंस्टॉल करें')}
      tone="gold"
    >
      <div className="space-y-3 text-sm">
        {isIOS ? (
          <>
            <div
              className={`flex items-start gap-3 rounded-2xl border p-3.5 ${
                isVedicModern
                  ? 'border-[#E3DACB] bg-[#F4EFE4]'
                  : 'border-white/[0.08] bg-white/[0.03]'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                  isVedicModern ? 'bg-[#154734] text-[#FBF9F4]' : 'bg-[#F2B84B]/20 text-[#FFE39F]'
                }`}
              >
                1
              </span>
              <div>
                <p className={`font-semibold ${isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'}`}>
                  {t('Tap the Share button', 'सफ़ारी के शेयर (Share) बटन पर टैप करें')}
                </p>
                <p className={`mt-0.5 flex items-center gap-1.5 text-xs ${isVedicModern ? 'text-[#6E6659]' : 'text-[#9DA8BC]'}`}>
                  {t('At the bottom bar of Safari', 'सफ़ारी ब्राउज़र के निचले बार में')}
                  <Share2 className={`h-3.5 w-3.5 ${isVedicModern ? 'text-[#154734]' : 'text-[#38D4FF]'}`} />
                </p>
              </div>
            </div>

            <div
              className={`flex items-start gap-3 rounded-2xl border p-3.5 ${
                isVedicModern
                  ? 'border-[#E3DACB] bg-[#F4EFE4]'
                  : 'border-white/[0.08] bg-white/[0.03]'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                  isVedicModern ? 'bg-[#154734] text-[#FBF9F4]' : 'bg-[#F2B84B]/20 text-[#FFE39F]'
                }`}
              >
                2
              </span>
              <div>
                <p className={`font-semibold ${isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'}`}>
                  {t('Tap "Add to Home Screen"', '"होम स्क्रीन में जोड़ें" (Add to Home Screen) चुनें')}
                </p>
                <p className={`mt-0.5 flex items-center gap-1.5 text-xs ${isVedicModern ? 'text-[#6E6659]' : 'text-[#9DA8BC]'}`}>
                  {t('Scroll down the options list', 'शेयर मेनू में नीचे स्क्रॉल करें')}
                  <PlusSquare className={`h-3.5 w-3.5 ${isVedicModern ? 'text-[#8A6529]' : 'text-[#F2B84B]'}`} />
                </p>
              </div>
            </div>

            <div
              className={`flex items-start gap-3 rounded-2xl border p-3.5 ${
                isVedicModern
                  ? 'border-[#E3DACB] bg-[#F4EFE4]'
                  : 'border-white/[0.08] bg-white/[0.03]'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                  isVedicModern ? 'bg-[#154734] text-[#FBF9F4]' : 'bg-[#F2B84B]/20 text-[#FFE39F]'
                }`}
              >
                3
              </span>
              <div>
                <p className={`font-semibold ${isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'}`}>
                  {t('Tap "Add" in top-right corner', 'ऊपर दाएँ कोने में "Add" (जोड़ें) दबाएँ')}
                </p>
                <p className={`mt-0.5 text-xs ${isVedicModern ? 'text-[#6E6659]' : 'text-[#9DA8BC]'}`}>
                  {t('Launches directly as a standalone mobile app', 'ऐप फुल-स्क्रीन मोबाइल ऐप की तरह खुलेगा')}
                </p>
              </div>
            </div>
          </>
        ) : (
          <div
            className={`rounded-2xl border p-4 text-xs leading-relaxed ${
              isVedicModern
                ? 'border-[#E3DACB] bg-[#F4EFE4] text-[#4E4940]'
                : 'border-white/[0.08] bg-white/[0.03] text-[#CBD5E1]'
            }`}
          >
            <p className={`mb-2 text-sm font-semibold ${isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'}`}>
              {t('Install via Android Chrome Menu', 'एंड्रॉइड क्रोम मेनू से इंस्टॉल करें')}
            </p>
            <p>
              {t(
                'Tap the Chrome menu (⋮) in the top-right corner and choose "Install app" or "Add to Home screen" to launch Living Universe with native Android splash screen and offline reading.',
                'ब्राउज़र के ऊपर दाईं ओर दिए मेनू (⋮) को खोलें और "Install app" या "होम स्क्रीन में जोड़ें" चुनें ताकि ऐप बिना ब्राउज़र बार के सीधे एंड्रॉइड ऐप के रूप में खुले।'
              )}
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={() => setShowIOSGuide(false)}
          className={`mt-2 flex min-h-[46px] w-full items-center justify-center rounded-2xl text-xs font-bold transition active:scale-[0.98] ${
            isVedicModern
              ? 'bg-[#154734] text-[#FBF9F4] hover:bg-[#103829]'
              : 'bg-gradient-to-r from-[#F2B84B] to-[#E5A73B] text-[#140D04]'
          }`}
        >
          {t('Understood', 'समझ गया')}
        </button>
      </div>
    </MobileBottomSheet>
  );

  if (isInstalled) {
    if (variant === 'topbar') {
      return (
        <div
          title={t('App is installed on your device', 'ऐप आपके डिवाइस पर स्थापित है')}
          className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
            isVedicModern
              ? 'border-[#154734]/30 bg-[#E6EFEA] text-[#154734]'
              : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
          }`}
        >
          <CheckCircle2 className={`h-3.5 w-3.5 ${isVedicModern ? 'text-[#154734]' : 'text-emerald-400'}`} />
          <span>{t('Installed', 'स्थापित')}</span>
        </div>
      );
    }
    if (variant === 'sheet') {
      return (
        <div
          className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 ${
            isVedicModern
              ? 'border-[#154734]/30 bg-[#E6EFEA] text-[#154734]'
              : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
          }`}
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <div>
              <p className="text-sm font-semibold">{t('App Mode Active', 'ऐप मोड सक्रिय')}</p>
              <p className="text-xs opacity-80">{t('Installed on your device', 'आपके डिवाइस पर स्थापित है')}</p>
            </div>
          </div>
        </div>
      );
    }
    return null;
  }

  if (variant === 'sheet') {
    return (
      <>
        <button
          type="button"
          onClick={handleClick}
          className={`flex min-h-[54px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition active:scale-[0.98] ${
            isVedicModern
              ? 'border-[#B89862]/60 bg-[#F3EDE0] text-[#1C1915]'
              : 'border-[#F2B84B]/40 bg-[#F2B84B]/12 text-[#FFF8EC]'
          } ${className}`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                isVedicModern ? 'bg-[#154734] text-[#FBF9F4]' : 'bg-[#F2B84B] text-[#140D04]'
              }`}
            >
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold">{t('Install as Android App', 'एंड्रॉइड ऐप के रूप में इंस्टॉल करें')}</p>
              <p className={`text-xs ${isVedicModern ? 'text-[#595247]' : 'text-[#A8B4C8]'}`}>
                {t('Full-screen offline reading & home icon', 'फ़ुल-स्क्रीन व ऑफ़लाइन पठन हेतु जोड़ें')}
              </p>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 opacity-70" />
        </button>
        {guideSheet}
      </>
    );
  }

  if (variant === 'topbar') {
    if (!isInstallable) return null;
    return (
      <>
        <button
          type="button"
          onClick={handleClick}
          title={t('Install Living Universe App', 'लिविंग यूनिवर्स ऐप इंस्टॉल करें')}
          className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 ${
            isVedicModern
              ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)] text-[var(--vm-ink,#1C1915)] hover:border-[var(--vm-gold,#9A6B22)] focus-visible:outline-[#154734]'
              : 'border-[#F2B84B]/40 bg-[#F2B84B]/12 text-[#FFE5A8] hover:border-[#F2B84B]/75 focus-visible:outline-[#F2B84B]'
          } ${className}`}
        >
          <Download
            className={`h-3.5 w-3.5 ${
              isVedicModern ? 'text-[#8A6529]' : 'text-[#F2B84B]'
            }`}
          />
          <span className="hidden xl:inline">
            {t('Install', 'इंस्टॉल')}
          </span>
        </button>

        {guideSheet}
      </>
    );
  }

  if (variant === 'banner' && !bannerDismissed && isInstallable) {
    return (
      <div className="fixed bottom-[calc(3.75rem+env(safe-area-inset-bottom,0px))] inset-x-3 z-30 mx-auto max-w-lg lg:bottom-6">
        <motion.div
          initial={{opacity: 0, y: 24}}
          animate={{opacity: 1, y: 0}}
          exit={{opacity: 0, y: 24}}
          transition={{duration: 0.3, ease: 'easeOut'}}
          className={`relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border p-3 backdrop-blur-xl ${
            isVedicModern
              ? 'border-[#D5C9B6] bg-[#FBF9F4]/96 shadow-[0_14px_38px_rgba(28,27,24,0.14)]'
              : 'border-[#F2B84B]/40 bg-[#090E1A]/96 shadow-[0_16px_40px_rgba(0,0,0,0.8)]'
          }`}
        >
          <CyberVedicFrame tone="gold" activeTrails={false} />

          <div className="relative z-10 flex items-center gap-3 min-w-0">
            <img
              src="/pwa-192x192.png"
              alt="Living Universe"
              className={`h-10 w-10 shrink-0 rounded-xl border object-cover shadow ${
                isVedicModern ? 'border-[#D5C5A8]' : 'border-[#F2B84B]/40'
              }`}
            />
            <div className="min-w-0">
              <p
                className={`truncate font-display text-sm font-bold ${
                  isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                }`}
              >
                {t('Install Living Universe', 'लिविंग यूनिवर्स ऐप इंस्टॉल करें')}
              </p>
              <p className={`truncate text-[11px] ${isVedicModern ? 'text-[#6E6659]' : 'text-[#A5B2C6]'}`}>
                {t('Open as native Android app', 'एंड्रॉइड ऐप की तरह फुल-स्क्रीन खोलें')}
              </p>
            </div>
          </div>

          <div className="relative z-10 flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={handleClick}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all active:scale-95 ${
                isVedicModern
                  ? 'bg-[#154734] text-[#FBF9F4] hover:bg-[#103829]'
                  : 'bg-gradient-to-r from-[#F2B84B] to-[#E5A73B] text-[#120D04]'
              }`}
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t('Install', 'इंस्टॉल')}</span>
            </button>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                isVedicModern
                  ? 'text-[#6E6659] hover:text-[#1C1B18]'
                  : 'text-[#8895AB] hover:text-[#FFF8EC]'
              }`}
              aria-label="Dismiss banner"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return null;
}
