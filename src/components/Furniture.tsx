import React from 'react';

interface LeftDecorationsProps {
  onOpenAbout: () => void;
}

interface RightDecorationsProps {
  onOpenResume: () => void;
}

export const LeftDecorations: React.FC<LeftDecorationsProps> = ({ onOpenAbout }) => {
  return (
    <g>
      {/* Hanging Framed Artwork on the Left (Clickable -> /about) */}
      <g transform="translate(154, 210)">
        <g
          className="hanging-frame-link"
          onClick={onOpenAbout}
          role="link"
          tabIndex={0}
          aria-label="About Me"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenAbout();
            }
          }}
        >
          <circle cx="52" cy="-24" r="4" fill="#1A1A1A" />
          <path d="M16,0 L52,-24 L88,0" fill="none" stroke="#1A1A1A" strokeWidth="2.6" />
          <rect
            x="0"
            y="0"
            width="104"
            height="126"
            rx="6"
            fill="#FFF8F0"
            stroke="#1A1A1A"
            strokeWidth="3.4"
          />
          <rect
            x="12"
            y="12"
            width="80"
            height="102"
            rx="3"
            fill="#B8F2E6"
            stroke="#1A1A1A"
            strokeWidth="2.6"
          />
          <circle cx="52" cy="48" r="22" fill="#FFD166" stroke="#1A1A1A" strokeWidth="2.6" />
          <path
            d="M22,96 C34,74 70,74 82,96 Z"
            fill="#FF8FA3"
            stroke="#1A1A1A"
            strokeWidth="2.6"
          />
        </g>
      </g>

      {/* Small Technology Stickers on Left Wall */}
      <g transform="translate(285, 250) rotate(-8)">
        <rect x="0" y="0" width="40" height="40" rx="8" fill="#FFD166" stroke="#1A1A1A" strokeWidth="2.6" />
        <text x="20" y="27" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="19" fill="#1A1A1A">
          JS
        </text>
      </g>
      <g transform="translate(194, 376) rotate(7)">
        <rect x="0" y="0" width="54" height="30" rx="15" fill="#9BF6FF" stroke="#1A1A1A" strokeWidth="2.6" />
        <text x="27" y="20" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="13" fill="#1A1A1A">
          &lt;/&gt;
        </text>
      </g>
    </g>
  );
};

export const RightDecorations: React.FC<RightDecorationsProps> = ({ onOpenResume }) => {
  return (
    <g>
      {/* REACT Sticker */}
      <g transform="translate(888, 252) rotate(6)">
        <rect x="0" y="0" width="66" height="28" rx="8" fill="#CAFFBF" stroke="#1A1A1A" strokeWidth="2.6" />
        <text x="33" y="19" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="12" fill="#1A1A1A">
          REACT
        </text>
      </g>

      {/* Hanging RESUME Frame on the Right (Clickable) */}
      <g transform="translate(1062, 134)">
        <g
          className="room-element-hover"
          onClick={onOpenResume}
          role="button"
          tabIndex={0}
          aria-label="Open Resume"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenResume();
            }
          }}
        >
          <circle cx="64" cy="-24" r="4" fill="#1A1A1A" />
          <path d="M22,0 L64,-24 L106,0" fill="none" stroke="#1A1A1A" strokeWidth="2.6" />
          <rect
            x="0"
            y="0"
            width="128"
            height="94"
            rx="8"
            fill="#FFF8F0"
            stroke="#1A1A1A"
            strokeWidth="3.5"
          />
          <rect
            x="10"
            y="10"
            width="108"
            height="74"
            rx="4"
            fill="#FFD166"
            stroke="#1A1A1A"
            strokeWidth="2.6"
          />
          <text
            x="64"
            y="48"
            textAnchor="middle"
            fontFamily="Anton, Impact, sans-serif"
            fontSize="26"
            letterSpacing="1.5"
            fill="#1A1A1A"
          >
            RESUME
          </text>
          <text
            x="64"
            y="69"
            textAnchor="middle"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="10"
            fontWeight="700"
            fill="#1A1A1A"
          >
            CLICK TO VIEW
          </text>
        </g>
      </g>

      {/* Drawer Cabinet on the Right (Rests on floorY = 690) */}
      <g transform="translate(1108, 536)">
        <rect
          x="0"
          y="0"
          width="136"
          height="154"
          rx="8"
          fill="#FFF8F0"
          stroke="#1A1A1A"
          strokeWidth="3.4"
        />
        <rect x="12" y="14" width="112" height="36" rx="4" fill="#F6C5D8" stroke="#1A1A1A" strokeWidth="2.6" />
        <rect x="12" y="58" width="112" height="36" rx="4" fill="#F6C5D8" stroke="#1A1A1A" strokeWidth="2.6" />
        <rect x="12" y="102" width="112" height="36" rx="4" fill="#F6C5D8" stroke="#1A1A1A" strokeWidth="2.6" />
        <line x1="52" y1="32" x2="84" y2="32" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="52" y1="76" x2="84" y2="76" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="52" y1="120" x2="84" y2="120" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Speaker on Top of Drawer Cabinet */}
      <g transform="translate(1134, 444)">
        <rect
          x="0"
          y="0"
          width="82"
          height="92"
          rx="10"
          fill="#2D2E34"
          stroke="#1A1A1A"
          strokeWidth="3.2"
        />
        <circle cx="41" cy="28" r="11" fill="#FFD166" stroke="#1A1A1A" strokeWidth="2.6" />
        <circle cx="41" cy="64" r="20" fill="#4A4D57" stroke="#1A1A1A" strokeWidth="2.8" />
        <circle cx="41" cy="64" r="8" fill="#1A1A1A" />
      </g>

      {/* Flower Pot & Flower beside Drawer Cabinet (Rests on floorY = 690) */}
      <g transform="translate(1254, 594)">
        <path d="M36,24 C34,-6 38,-22 36,-40" fill="none" stroke="#1A1A1A" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M36,6 C18,2 14,-14 26,-16 C34,-16 36,-4 36,6 Z" fill="#4ADE80" stroke="#1A1A1A" strokeWidth="2.8" />
        <path d="M36,-2 C54,-6 58,-22 46,-24 C38,-24 36,-12 36,-2 Z" fill="#4ADE80" stroke="#1A1A1A" strokeWidth="2.8" />
        <g transform="translate(36, -46)">
          <circle cx="0" cy="-14" r="9" fill="#FFF8F0" stroke="#1A1A1A" strokeWidth="2.6" />
          <circle cx="13" cy="-4" r="9" fill="#FFF8F0" stroke="#1A1A1A" strokeWidth="2.6" />
          <circle cx="8" cy="11" r="9" fill="#FFF8F0" stroke="#1A1A1A" strokeWidth="2.6" />
          <circle cx="-8" cy="11" r="9" fill="#FFF8F0" stroke="#1A1A1A" strokeWidth="2.6" />
          <circle cx="-13" cy="-4" r="9" fill="#FFF8F0" stroke="#1A1A1A" strokeWidth="2.6" />
          <circle cx="0" cy="0" r="8.5" fill="#FFD166" stroke="#1A1A1A" strokeWidth="2.6" />
        </g>
        <path
          d="M8,24 L64,24 L56,96 L16,96 Z"
          fill="#E07A5F"
          stroke="#1A1A1A"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <rect
          x="2"
          y="16"
          width="68"
          height="14"
          rx="5"
          fill="#F29479"
          stroke="#1A1A1A"
          strokeWidth="3.2"
        />
      </g>
    </g>
  );
};
