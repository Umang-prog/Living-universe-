import {WifiOff} from 'lucide-react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const {t} = useLanguage();
  const {isVedicModern} = useTheme();

  if (isOnline) return null;

  return (
    <div
      className={`fixed bottom-20 left-4 z-50 flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold backdrop-blur-md ${
        isVedicModern
          ? 'border-[#C9B080] bg-[#FBF6EA]/95 text-[#6E4D14] shadow-[0_10px_28px_rgba(28,27,24,0.14)]'
          : 'border-amber-500/40 bg-[#160E06]/95 text-[#FFD27D] shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(245,158,11,0.3)]'
      }`}
    >
      <span className="relative flex h-2 w-2">
        {!isVedicModern && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            isVedicModern ? 'bg-[#9A7432]' : 'bg-amber-500'
          }`}
        />
      </span>
      <WifiOff className={`h-3.5 w-3.5 ${isVedicModern ? 'text-[#8A6529]' : 'text-amber-400'}`} />
      <span>{t('Offline Mode — Cached granths are available.', 'ऑफलाइन मोड — कैश्ड सामग्री उपलब्ध है।')}</span>
    </div>
  );
}
