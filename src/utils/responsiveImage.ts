const LOCAL_ASSET_PREFIX = '/src/assets/images/';
const LEGACY_RASTER_EXT_RE = /\.(?:jpg|jpeg|png)$/i;
const RESPONSIVE_VARIANT_RE = /-\d+w\.webp$/i;

export interface ResponsiveImageAttributes {
  src: string;
  srcSet?: string;
  sizes?: string;
}

export function getResponsiveImageProps(
  rawSrc: string,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
): ResponsiveImageAttributes {
  if (!rawSrc || !rawSrc.startsWith(LOCAL_ASSET_PREFIX)) {
    return {src: rawSrc};
  }

  const normalizedSrc = LEGACY_RASTER_EXT_RE.test(rawSrc)
    ? rawSrc.replace(LEGACY_RASTER_EXT_RE, '.webp')
    : rawSrc;

  if (
    !normalizedSrc.toLowerCase().endsWith('.webp') ||
    RESPONSIVE_VARIANT_RE.test(normalizedSrc)
  ) {
    return {src: normalizedSrc};
  }

  const base = normalizedSrc.slice(0, -5);
  return {
    src: normalizedSrc,
    srcSet: `${base}-400w.webp 400w, ${base}-680w.webp 680w, ${base}.webp 960w`,
    sizes,
  };
}
