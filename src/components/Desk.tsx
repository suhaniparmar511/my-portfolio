import React from 'react';
import { Monitor } from './Monitor';

interface DeskProps {
  onOpenWork: () => void;
}

export const Desk: React.FC<DeskProps> = ({ onOpenWork }) => {
  return (
    <g>
      {/* Wall Power Socket under Desk */}
      <g transform="translate(362, 608)">
        <rect
          x="0"
          y="0"
          width="38"
          height="38"
          rx="6"
          fill="#FFF8F0"
          stroke="#1A1A1A"
          strokeWidth="2.8"
        />
        <circle cx="19" cy="19" r="11" fill="#F3E8DF" stroke="#1A1A1A" strokeWidth="2.2" />
        <circle cx="14.5" cy="19" r="2.2" fill="#1A1A1A" />
        <circle cx="23.5" cy="19" r="2.2" fill="#1A1A1A" />
      </g>

      {/* Power Cable looping under Desk */}
      <path
        d="M405,510 C405,565 445,585 430,625 C418,655 381,648 381,627"
        fill="none"
        stroke="#1A1A1A"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Wooden Desk Legs (Rest on floorY = 690) */}
      <path
        d="M240,530 L224,690 L246,690 L262,530 Z"
        fill="#D99B66"
        stroke="#1A1A1A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M542,530 L558,690 L580,690 L564,530 Z"
        fill="#D99B66"
        stroke="#1A1A1A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Inner support beam */}
      <rect
        x="262"
        y="530"
        width="280"
        height="14"
        fill="#B97A46"
        stroke="#1A1A1A"
        strokeWidth="3"
      />

      {/* Desk Top Surface */}
      <rect
        x="210"
        y="510"
        width="390"
        height="22"
        rx="8"
        fill="#FFF8F0"
        stroke="#1A1A1A"
        strokeWidth="3.5"
      />

      {/* Monitor sitting on Desk */}
      <Monitor onClick={onOpenWork} />

      {/* Keyboard */}
      <g transform="translate(335, 498)">
        <rect
          x="0"
          y="0"
          width="116"
          height="12"
          rx="4"
          fill="#E5E7EB"
          stroke="#1A1A1A"
          strokeWidth="2.8"
        />
        <line x1="12" y1="5" x2="104" y2="5" stroke="#1A1A1A" strokeWidth="2" strokeDasharray="6 4" />
      </g>

      {/* Mouse */}
      <path
        d="M466,510 C466,498 486,498 486,510 Z"
        fill="#FFD166"
        stroke="#1A1A1A"
        strokeWidth="2.6"
      />

      {/* Desk Mug / Pen Holder */}
      <g transform="translate(242, 466)">
        {/* Pencils */}
        <line x1="10" y1="6" x2="6" y2="-12" stroke="#FFD166" strokeWidth="4" strokeLinecap="round" />
        <line x1="18" y1="6" x2="24" y2="-14" stroke="#FF8FA3" strokeWidth="4" strokeLinecap="round" />
        {/* Mug body */}
        <rect
          x="0"
          y="4"
          width="30"
          height="40"
          rx="6"
          fill="#9BF6FF"
          stroke="#1A1A1A"
          strokeWidth="3"
        />
        <path
          d="M30,12 C40,12 40,28 30,28"
          fill="none"
          stroke="#1A1A1A"
          strokeWidth="3"
        />
      </g>
    </g>
  );
};
