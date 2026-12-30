import {memo} from 'react';
import {Check, Copy, Share2} from 'lucide-react';

interface CitationShareMenuProps {
  copied: boolean;
  isVedicModern: boolean;
  isVanmaya: boolean;
  copyLabel: string;
  copiedLabel: string;
  shareLabel: string;
  onCopy: () => void;
  onShare: () => void;
  compact?: boolean;
}

export const CitationShareMenu = memo(function CitationShareMenu({
  copied,
  isVedicModern,
  isVanmaya,
  copyLabel,
  copiedLabel,
  shareLabel,
  onCopy,
  onShare,
  compact = false,
}: CitationShareMenuProps) {
  const baseBtn = isVedicModern
    ? 'border-[#D5C29D] bg-[#FBF8F0] text-[#4E463C] hover:border-[#9A6B22] hover:text-[#1C1915]'
    : isVanmaya
      ? 'border-[#F2B84B]/28 bg-[#F2B84B]/10 text-[#FFE29E] hover:border-[#F2B84B]/60 hover:bg-[#F2B84B]/18'
      : 'border-[#38D4FF]/28 bg-[#38D4FF]/10 text-[#A8ECFF] hover:border-[#38D4FF]/60 hover:bg-[#38D4FF]/18';

  const copiedBtn = isVedicModern
    ? 'border-[#154734] bg-[#E6EFEA] text-[#154734]'
    : 'border-emerald-400/55 bg-emerald-500/18 text-emerald-200';

  const pad = compact ? 'min-h-[30px] px-2 py-1 text-[10.5px]' : 'min-h-[34px] px-2.5 py-1.5 text-xs';

  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onCopy();
        }}
        className={`inline-flex items-center gap-1 rounded-lg border font-medium transition-colors active:scale-95 ${pad} ${
          copied ? copiedBtn : baseBtn
        }`}
        aria-label={copied ? copiedLabel : copyLabel}
      >
        {copied ? (
          <Check className="h-3 w-3 shrink-0" />
        ) : (
          <Copy className="h-3 w-3 shrink-0" />
        )}
        <span className="whitespace-nowrap">{copied ? copiedLabel : copyLabel}</span>
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onShare();
        }}
        className={`inline-flex items-center justify-center rounded-lg border font-medium transition-colors active:scale-95 ${
          compact ? 'h-[30px] w-[30px]' : 'h-[34px] w-[34px]'
        } ${baseBtn}`}
        aria-label={shareLabel}
        title={shareLabel}
      >
        <Share2 className="h-3.5 w-3.5 shrink-0" />
      </button>
    </div>
  );
});
