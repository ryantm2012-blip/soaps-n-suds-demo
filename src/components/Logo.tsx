import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', className = '' }) => {
  const isLight = variant === 'light';
  const primaryText = isLight ? 'text-white' : 'text-[#153B52]';
  const accentText = isLight ? 'text-[#7CE8E6]' : 'text-[#28A6A8]';
  const frameStroke = isLight ? '#FFFFFF' : '#153B52';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={`logoBg-${variant}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? '#235978' : '#DDF4F5'} />
            <stop offset="55%" stopColor={isLight ? '#1B4965' : '#E7F7F0'} />
            <stop offset="100%" stopColor={isLight ? '#2B4C7E' : '#EFE9FF'} />
          </linearGradient>
          <linearGradient id={`logoWave-${variant}`} x1="18" y1="32" x2="46" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#36BFC1" />
            <stop offset="100%" stopColor="#7CE8E6" />
          </linearGradient>
        </defs>

        {/* Rounded Squircle Washing Crest */}
        <rect
          x="4"
          y="4"
          width="56"
          height="56"
          rx="18"
          fill={`url(#logoBg-${variant})`}
          stroke={frameStroke}
          strokeWidth="3.2"
        />

        {/* Top Dial Dots & Floating Suds Bubble */}
        <circle cx="16" cy="14" r="2.3" fill={frameStroke} />
        <circle cx="23" cy="14" r="2.3" fill="#36BFC1" />
        <circle cx="46" cy="14" r="4" fill="#36BFC1" fillOpacity="0.9" />
        <circle cx="44.7" cy="12.7" r="1.2" fill="#FFFFFF" />

        {/* Drum Window */}
        <circle cx="32" cy="36" r="15.5" fill="#FFFFFF" stroke={frameStroke} strokeWidth="3.2" />

        {/* Fresh Turquoise Water Swirl */}
        <path
          d="M19.2 37.5C22.4 34.4 26.2 34.6 30.8 37.1C35.2 39.5 39.8 39.2 44.8 36.1C44.1 43.1 38.7 48.8 32 48.8C25.2 48.8 19.8 43.8 19.2 37.5Z"
          fill={`url(#logoWave-${variant})`}
        />

        {/* Crisp Suds Bubbles Inside Drum */}
        <circle cx="26" cy="30" r="3" fill="#DDF4F5" stroke="#36BFC1" strokeWidth="1.4" />
        <circle cx="35.5" cy="27.5" r="2.1" fill="#EFE9FF" stroke="#36BFC1" strokeWidth="1.2" />
        <circle cx="39" cy="32.5" r="1.5" fill="#FFFFFF" />
      </svg>

      <span className="font-display text-xl font-bold tracking-tight leading-none whitespace-nowrap shrink-0">
        <span className={primaryText}>SOAPS </span>
        <span className={accentText}>&rsquo;N</span>
        <span className={primaryText}> SUDS</span>
      </span>
    </span>
  );
};

export const BubbleBackdropPattern: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 460 460"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <circle cx="325" cy="120" r="102" fill="#DDF4F5" fillOpacity="0.45" stroke="#36BFC1" strokeOpacity="0.25" strokeWidth="1.5" />
    <circle cx="290" cy="86" r="16" fill="#FFFFFF" fillOpacity="0.6" />
    <circle cx="170" cy="245" r="64" fill="#EFE9FF" fillOpacity="0.55" stroke="#36BFC1" strokeOpacity="0.18" strokeWidth="1.5" />
    <circle cx="255" cy="335" r="38" fill="#E7F7F0" fillOpacity="0.8" stroke="#36BFC1" strokeOpacity="0.2" strokeWidth="1.2" />
    <circle cx="95" cy="145" r="24" fill="#FFEFE8" fillOpacity="0.7" stroke="#36BFC1" strokeOpacity="0.2" strokeWidth="1.2" />
  </svg>
);
