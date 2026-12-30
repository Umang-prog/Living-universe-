import {memo, useCallback, useEffect, useState} from 'react';
import {Compass} from 'lucide-react';
import {getResponsiveImageProps} from '../utils/responsiveImage';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
  priority?: boolean;
  sizes?: string;
}

export const ResilientImage = memo(function ResilientImage({
  src,
  alt,
  className = '',
  objectPosition = 'center',
  fallbackTitle,
  priority = false,
  sizes,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const handleError = useCallback(() => {
    setFailed(true);
  }, []);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#161B28] via-[#101420] to-[#1D1610] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="h-7 w-7 text-[#D4A459]/75" strokeWidth={1.5} />
        {fallbackTitle ? (
          <p className="mt-2 font-display text-base text-[#E9E2D6]/85">
            {fallbackTitle}
          </p>
        ) : null}
      </div>
    );
  }

  const responsiveProps = getResponsiveImageProps(src, sizes);

  return (
    <img
      {...responsiveProps}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={handleError}
      style={{objectPosition}}
      className={`block ${className}`}
    />
  );
});
