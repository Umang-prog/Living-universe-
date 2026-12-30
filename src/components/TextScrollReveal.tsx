import {useTheme} from '../context/ThemeContext';

interface TextScrollRevealProps {
  text: string;
  highlightText?: string;
  className?: string;
}

export function TextScrollReveal({
  text,
  highlightText,
  className,
}: TextScrollRevealProps) {
  const {isVedicModern} = useTheme();

  return (
    <h1 className={className}>
      <span
        className={
          isVedicModern
            ? 'text-[var(--vm-ink,#1C1915)]'
            : 'bg-gradient-to-r from-[#FFF8EC] via-[#F9DF9E] to-[#B8EEFF] bg-clip-text text-transparent'
        }
      >
        {text}{' '}
      </span>
      {highlightText && (
        <span
          className={
            isVedicModern
              ? 'italic font-medium text-[var(--vm-accent,#134633)]'
              : 'italic font-normal text-[#82E2FF]'
          }
        >
          {highlightText}
        </span>
      )}
    </h1>
  );
}
