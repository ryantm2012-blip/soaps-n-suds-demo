import React, { useState } from 'react';
import { Droplets } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#DDF4F5] via-[#E7F7F0] to-[#F4F7F8] text-[#153B52] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-white/80 border border-[#153B52]/10 flex items-center justify-center mb-3 shadow-xs">
          <Droplets className="w-6 h-6 text-[#36BFC1]" aria-hidden="true" />
        </div>
        <span className="font-display text-sm font-semibold text-[#153B52]">
          {fallbackLabel || "SOAPS 'N SUDS"}
        </span>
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
};
