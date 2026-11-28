import { useState } from 'react';
import type { EditorialImageAsset } from '../data/profile';

interface EditorialImageProps {
  asset: EditorialImageAsset;
  priority?: boolean;
  className?: string;
  aspectClassName?: string;
  showPlaceholderBadge?: boolean;
}

export function EditorialImage({
  asset,
  priority = false,
  className = '',
  aspectClassName = 'aspect-[4/5]',
  showPlaceholderBadge = true,
}: EditorialImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-champagne/60 ${aspectClassName} ${className}`}
    >
      {!hasError ? (
        <picture className="block h-full w-full">
          {asset.avifSrc ? <source srcSet={asset.avifSrc} type="image/avif" /> : null}
          {asset.webpSrc ? <source srcSet={asset.webpSrc} type="image/webp" /> : null}
          <img
            src={asset.src}
            alt={asset.alt}
            width={asset.width}
            height={asset.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            onLoad={() => setLoaded(true)}
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover transition-all duration-700 ease-editorial ${
              loaded ? 'scale-100 opacity-100' : 'scale-[1.02] opacity-90'
            }`}
          />
        </picture>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center border border-beige/70 bg-champagne/50 p-6 text-center">
          <span className="editorial-eyebrow mb-2">Espacio fotográfico</span>
          <p className="font-serif text-xl italic text-taupe">Mariana UGC</p>
          <span className="mt-3 font-sans text-[11px] text-taupe-muted">
            {asset.replacePathHint}
          </span>
        </div>
      )}

      {asset.isPlaceholder && showPlaceholderBadge && (
        <div
          className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between border border-beige/80 bg-pearl/90 px-3 py-1.5 backdrop-blur-sm"
          aria-hidden="true"
        >
          <span className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-taupe-muted">
            Placeholder editable
          </span>
          <span className="truncate pl-2 font-sans text-[10px] text-taupe/75">
            {asset.replacePathHint}
          </span>
        </div>
      )}
    </div>
  );
}

