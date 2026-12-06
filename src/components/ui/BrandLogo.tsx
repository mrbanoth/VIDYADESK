import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  darkText?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showTagline = false,
  darkText = true,
}) => {
  const boxSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <div
        className={`${boxSize} rounded-xl bg-gradient-to-br from-[#5B46F6] via-[#4F3AE8] to-[#3724C6] flex items-center justify-center text-white shadow-xs shrink-0`}
      >
        <svg viewBox="0 0 32 32" className="w-[62%] h-[62%]" fill="none" aria-hidden="true">
          {/* Outer Academic Shield / Open Frame */}
          <path
            d="M7 7.5C7 6.12 8.12 5 9.5 5H22.5C23.88 5 25 6.12 25 7.5V16.5C25 22.1 20.4 25.8 16 27.5C11.6 25.8 7 22.1 7 16.5V7.5Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Inner Crisp V-Book / Pulse Peak */}
          <path
            d="M11.2 12.5L16 20L20.8 12.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="10.2" r="1.7" fill="#A5B4FC" />
        </svg>
      </div>
      <div className="leading-none">
        <span
          className={`font-display font-bold ${textSize} tracking-tight whitespace-nowrap ${
            darkText ? 'text-slate-900' : 'text-white'
          }`}
        >
          Vidya<span className={darkText ? 'text-[#5B46F6]' : 'text-indigo-200'}>Desk</span>
        </span>
        {showTagline && (
          <p className={`text-[11px] mt-1 ${darkText ? 'text-slate-500' : 'text-indigo-100'}`}>
            Campus Operating System
          </p>
        )}
      </div>
    </div>
  );
};
