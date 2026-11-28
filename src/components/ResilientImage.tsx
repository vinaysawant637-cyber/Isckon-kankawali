import { useState } from 'react';
import { Flame } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  width,
  height,
  className = '',
  fallbackTitle = 'ISKCON Kankavli',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[var(--bg-elevated)] text-[var(--text-secondary)] p-6 text-center ${className}`}
      >
        <Flame
          className="w-7 h-7 text-[var(--accent-saffron-text)] mb-2 stroke-[1.5]"
          aria-hidden="true"
        />
        <p className="font-serif text-lg font-semibold text-[var(--text-primary)]">
          {fallbackTitle}
        </p>
        <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
