import type {RefObject} from 'react';
import {ArrowLeft} from 'lucide-react';
import {useTheme} from '../context/ThemeContext';

interface EdgeBackGestureOverlayProps {
  pillRef: RefObject<HTMLDivElement | null>;
  tone?: 'gold' | 'cyan' | 'neutral';
}

export function EdgeBackGestureOverlay({
  pillRef,
  tone = 'neutral',
}: EdgeBackGestureOverlayProps) {
  const {isVedicModern} = useTheme();

  const readyClasses = isVedicModern
    ? tone === 'gold'
      ? 'data-[ready=true]:border-[#8A6529] data-[ready=true]:bg-[#8A6529] data-[ready=true]:text-[#FBF9F4]'
      : 'data-[ready=true]:border-[#154734] data-[ready=true]:bg-[#154734] data-[ready=true]:text-[#FBF9F4]'
    : tone === 'cyan'
      ? 'data-[ready=true]:border-[#38D4FF] data-[ready=true]:bg-[#38D4FF] data-[ready=true]:text-[#050B14]'
      : 'data-[ready=true]:border-[#F2B84B] data-[ready=true]:bg-[#F2B84B] data-[ready=true]:text-[#110C04]';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-0 z-[90] flex items-center sm:hidden"
    >
      <div
        ref={pillRef}
        data-ready="false"
        data-active="false"
        style={{
          transform: 'translate3d(-48px, 0, 0) scale(0.84)',
          opacity: 0,
        }}
        className={`flex h-12 w-12 items-center justify-center rounded-r-full border shadow-lg transition-colors duration-150 will-change-transform ${
          isVedicModern
            ? 'border-[#D5C9B6] bg-[#FBF9F4]/98 text-[#1C1B18]'
            : 'border-white/20 bg-[#0A0E18]/96 text-[#FFF8EC]'
        } ${readyClasses}`}
      >
        <ArrowLeft className="h-5 w-5" strokeWidth={2.2} />
      </div>
    </div>
  );
}
