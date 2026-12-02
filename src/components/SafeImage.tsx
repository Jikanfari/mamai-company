import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

/**
 * Resilient image component enforcing Zero-Broken-Image Policy:
 * - Always attaches referrerPolicy="no-referrer" and descriptive alt text
 * - Falls back to a clean corporate surface with vector icon if asset fails to load
 */
export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#334155] text-slate-200"
      >
        <div className="w-11 h-11 rounded-lg border border-slate-600/60 bg-slate-800/70 flex items-center justify-center mb-3">
          <ImageOff className="w-5 h-5 text-amber-500" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-white">
          {fallbackTitle || 'Mamai Universal Services'}
        </p>
        <p className="text-xs text-slate-300 mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
