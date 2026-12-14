import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Aurelia Beauty',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F3ECE2] via-[#F6E5DA] to-[#E4D7C5] p-6 text-center"
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#9A6642]"
        >
          <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M18 8C19.8 13.5 22.5 16.2 28 18C22.5 19.8 19.8 22.5 18 28C16.2 22.5 13.5 19.8 8 18C13.5 16.2 16.2 13.5 18 8Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <span className="font-editorial text-lg text-[#231B16]">{fallbackTitle}</span>
        <span className="mt-1 text-xs text-[#64544A]">The Glow Collection</span>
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
