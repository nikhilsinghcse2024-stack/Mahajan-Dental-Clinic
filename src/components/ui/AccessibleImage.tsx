import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface AccessibleImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function AccessibleImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Mahajan Dental & Facial Esthetic Center',
  priority = false,
}: AccessibleImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E6F0EF] via-[#F8FAFA] to-[#E6F0EF] border border-[#0C2233]/10 text-[#5B6B73] p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 text-[#BFA06A] mb-2" aria-hidden="true" />
        <p className="text-sm font-medium text-[#0C2233]">{fallbackLabel}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
