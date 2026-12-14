import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const iconSize = size === 'sm' ? 34 : 40;

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Dark circle with electric neon green border */}
        <circle
          cx="24"
          cy="24"
          r="21.5"
          fill="#090D16"
          stroke="#39FF14"
          strokeWidth="2.5"
        />
        {/* Subtle inner ring */}
        <circle
          cx="24"
          cy="24"
          r="17.5"
          stroke="#39FF14"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        {/* Play triangle framing the lightning motif */}
        <path
          d="M17 13.5L36.5 24L17 34.5V13.5Z"
          fill="#111827"
          stroke="#39FF14"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Lightning bolt integrated inside the play symbol */}
        <path
          d="M24.8 16.5L19.5 24.4H23.7L22.2 31.5L28.5 23.2H24.2L24.8 16.5Z"
          fill="#39FF14"
        />
      </svg>
      <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#F9FAFB] whitespace-nowrap">
        NJR <span className="text-[#39FF14]">MOTION</span>
      </span>
    </span>
  );
};
