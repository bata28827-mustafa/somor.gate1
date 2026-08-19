import React, { useState } from 'react';

interface SumerLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  id?: string;
}

export const SumerLogo: React.FC<SumerLogoProps> = ({
  className = '',
  size = 'md',
  id = 'sumer-logo',
}) => {
  const [imgError, setImgError] = useState(false);

  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-24 h-24 sm:w-28 sm:h-28',
    xl: 'w-36 h-36',
  };

  return (
    <div
      id={id}
      className={`relative inline-flex items-center justify-center select-none bg-transparent ${sizeClasses[size]} ${className}`}
    >
      {!imgError ? (
        <img
          src="/assets/somor-gate-logo.png"
          alt="شعار بوابة سومر"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-transform duration-300 hover:scale-105"
          onError={() => setImgError(true)}
        />
      ) : (
        <svg
          viewBox="0 0 200 240"
          className="w-full h-full object-contain filter drop-shadow-md"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f4e3bd" />
              <stop offset="40%" stopColor="#d9a441" />
              <stop offset="100%" stopColor="#b9822a" />
            </linearGradient>
            <linearGradient id="navyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a5f" />
              <stop offset="60%" stopColor="#0f2238" />
              <stop offset="100%" stopColor="#0a1526" />
            </linearGradient>
          </defs>

          {/* S-curve upper top arc */}
          <path
            d="M 60 50 C 70 25, 110 15, 140 25 C 170 35, 180 65, 175 90 C 170 110, 150 120, 130 120 L 125 105 C 140 105, 155 98, 158 85 C 162 68, 150 48, 130 40 C 108 32, 78 40, 70 58 Z"
            fill="url(#goldGrad)"
          />

          {/* Ancient Cuneiform marks on upper arc */}
          <path d="M 85 40 L 92 38 L 88 46 Z" fill="#7a5214" />
          <path d="M 105 32 L 112 30 L 108 38 Z" fill="#7a5214" />
          <path d="M 125 33 L 132 32 L 128 40 Z" fill="#7a5214" />
          <path d="M 145 42 L 152 44 L 146 50 Z" fill="#7a5214" />

          {/* Arch Peak */}
          <path
            d="M 100 70 L 135 110 L 135 125 L 100 90 L 65 125 L 65 110 Z"
            fill="url(#goldGrad)"
          />
          {/* Star of Ishtar */}
          <path
            d="M 100 102 L 103 112 L 113 115 L 103 118 L 100 128 L 97 118 L 87 115 L 97 112 Z"
            fill="url(#goldGrad)"
          />

          {/* Left Column */}
          <rect x="58" y="125" width="22" height="65" fill="url(#goldGrad)" rx="2" />
          <rect x="62" y="130" width="4" height="55" fill="#0f2238" />
          <rect x="70" y="130" width="4" height="55" fill="#0f2238" />

          {/* Right Column */}
          <rect x="120" y="125" width="22" height="65" fill="url(#goldGrad)" rx="2" />
          <rect x="124" y="130" width="4" height="55" fill="#0f2238" />
          <rect x="132" y="130" width="4" height="55" fill="#0f2238" />

          {/* Rising Chart Bars */}
          <rect x="83" y="155" width="9" height="35" fill="url(#navyGrad)" rx="1.5" />
          <rect x="95" y="140" width="10" height="50" fill="url(#navyGrad)" rx="1.5" />
          <rect x="108" y="125" width="10" height="65" fill="url(#navyGrad)" rx="1.5" />

          {/* Lower stairs / steps */}
          <polygon points="75,195 125,195 135,215 65,215" fill="url(#navyGrad)" />
          <polygon points="68,202 132,202 130,205 70,205" fill="url(#goldGrad)" />
          <polygon points="63,215 137,215 142,225 58,225" fill="url(#navyGrad)" />

          {/* Bottom S-Curve Wings in Navy */}
          <path
            d="M 30 170 C 45 160, 60 175, 60 195 C 60 215, 80 235, 110 235 L 105 245 C 70 245, 45 220, 45 195 C 45 180, 35 175, 30 170 Z"
            fill="url(#navyGrad)"
          />
          <path
            d="M 140 195 C 140 175, 155 160, 170 170 C 165 175, 155 180, 155 195 C 155 220, 130 245, 95 245 L 90 235 C 120 235, 140 215, 140 195 Z"
            fill="url(#navyGrad)"
          />
        </svg>
      )}
    </div>
  );
};
