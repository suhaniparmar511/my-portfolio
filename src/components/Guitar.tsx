import React from 'react';

export const Guitar: React.FC = () => {
  return (
    <g>
      {/* Floating Music Note */}
      <g className="anim-float-note" transform="translate(1038, 410)">
        <circle cx="0" cy="18" r="7" fill="#1A1A1A" />
        <circle cx="20" cy="14" r="7" fill="#1A1A1A" />
        <path
          d="M6,18 L6,-6 L26,-10 L26,14"
          fill="none"
          stroke="#1A1A1A"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M6,-2 L26,-6" stroke="#1A1A1A" strokeWidth="4.5" strokeLinecap="round" />
      </g>

      {/* Electric Guitar leaning against the right side / floor */}
      <g transform="translate(1002, 565) rotate(-14)">
        {/* Headstock */}
        <path
          d="M-6,-150 L8,-154 L12,-128 L-4,-128 Z"
          fill="#FFD166"
          stroke="#1A1A1A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Neck */}
        <rect
          x="-4"
          y="-128"
          width="12"
          height="112"
          fill="#D99B66"
          stroke="#1A1A1A"
          strokeWidth="3"
        />
        {/* Guitar Body */}
        <path
          d="M-24,-18 C-34,-6 -34,16 -20,26 C-34,42 -36,78 -14,96 C0,106 24,104 34,90 C46,72 40,40 24,26 C36,14 34,-8 22,-20 C12,-28 -14,-28 -24,-18 Z"
          fill="#FF8FA3"
          stroke="#1A1A1A"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        {/* Pickguard */}
        <path
          d="M2,-10 C18,-8 24,18 16,44 C8,62 -10,58 -12,42 C-14,22 -6,-6 2,-10 Z"
          fill="#FFF8F0"
          stroke="#1A1A1A"
          strokeWidth="2.6"
        />
        {/* Pickups */}
        <rect x="-8" y="8" width="20" height="8" rx="2" fill="#1A1A1A" />
        <rect x="-8" y="26" width="20" height="8" rx="2" fill="#1A1A1A" />
        {/* Bridge */}
        <rect x="-10" y="54" width="24" height="10" rx="2" fill="#D2D5DD" stroke="#1A1A1A" strokeWidth="2.4" />
        {/* Strings */}
        <line x1="0" y1="-128" x2="0" y2="54" stroke="#1A1A1A" strokeWidth="1.2" opacity="0.65" />
        <line x1="4" y1="-128" x2="4" y2="54" stroke="#1A1A1A" strokeWidth="1.2" opacity="0.65" />
      </g>
    </g>
  );
};
