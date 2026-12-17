import { useState } from 'react';
import { Package } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`${aspectClass} flex w-full flex-col items-center justify-center bg-[#f3f4ef] px-6 text-center text-[#56615b] ${className}`}
      >
        <Package className="mb-2 h-8 w-8 text-[#7a847c]" strokeWidth={1.5} />
        <span className="line-clamp-2 text-xs font-medium text-[#38433d]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${aspectClass} w-full object-cover ${className}`}
    />
  );
}
