import React from 'react';

interface CliffLogoProps {
  className?: string;
  variant?: 'dark' | 'light' | 'gold';
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const CliffLogo: React.FC<CliffLogoProps> = ({
  className = '',
  variant = 'dark',
  showText = true,
  size = 'md',
}) => {
  // Color mappings
  const strokeColor =
    variant === 'light'
      ? '#FFFFFF'
      : variant === 'gold'
      ? '#C89B62'
      : '#4A342E';

  const textColor =
    variant === 'light'
      ? '#FFFFFF'
      : variant === 'gold'
      ? '#C89B62'
      : '#4A342E';

  const sizeDimensions = {
    sm: { icon: 28, text: 'text-sm' },
    md: { icon: 40, text: 'text-xl' },
    lg: { icon: 56, text: 'text-2xl' },
    xl: { icon: 80, text: 'text-4xl' },
  };

  const currentSize = sizeDimensions[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={currentSize.icon}
        height={currentSize.icon}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 hover:scale-105"
      >
        {/* Outer Arch Arc */}
        <path
          d="M 12 55 A 40 40 0 0 1 56 16"
          stroke={strokeColor}
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* First Mountain Peak (smaller left peak) */}
        <path
          d="M 22 55 L 40 38 L 52 50"
          stroke={strokeColor}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Second Mountain Peak (taller right peak) */}
        <path
          d="M 44 46 L 58 28 L 84 55"
          stroke={strokeColor}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Mountain Base accent line */}
        <line
          x1="45"
          y1="51"
          x2="52"
          y2="51"
          stroke={strokeColor}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span
            className={`font-serif-heading font-bold tracking-wider uppercase leading-none ${currentSize.text}`}
            style={{ color: textColor }}
          >
            Cliff Cafe
          </span>
          <span
            className="text-[9px] tracking-[0.25em] uppercase font-sans-body opacity-80 mt-1"
            style={{ color: textColor }}
          >
            Madhapur
          </span>
        </div>
      )}
    </div>
  );
};
