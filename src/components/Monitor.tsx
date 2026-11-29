import React from 'react';

interface MonitorProps {
  onClick: () => void;
}

export const Monitor: React.FC<MonitorProps> = ({ onClick }) => {
  return (
    <g
      className="room-element-hover"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label="Open Work projects"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {/* Monitor Stand Neck */}
      <rect
        x="388"
        y="466"
        width="34"
        height="34"
        fill="#D2D5DD"
        stroke="#1A1A1A"
        strokeWidth="3.2"
      />
      {/* Monitor Stand Base */}
      <path
        d="M356,500 L454,500 L462,510 L348,510 Z"
        fill="#E5E7EB"
        stroke="#1A1A1A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Monitor Outer Frame */}
      <rect
        x="294"
        y="334"
        width="222"
        height="136"
        rx="14"
        fill="#FFF8F0"
        stroke="#1A1A1A"
        strokeWidth="3.5"
      />

      {/* Monitor Screen */}
      <rect
        className="monitor-screen-glow"
        x="308"
        y="348"
        width="194"
        height="108"
        rx="8"
        fill="#1F2430"
        stroke="#1A1A1A"
        strokeWidth="3"
      />

      {/* Subtle screen window bar */}
      <circle cx="322" cy="360" r="3.2" fill="#FF6B6B" />
      <circle cx="333" cy="360" r="3.2" fill="#FFD166" />
      <circle cx="344" cy="360" r="3.2" fill="#4ADE80" />

      {/* Screen Text: WORK */}
      <text
        x="405"
        y="416"
        textAnchor="middle"
        fill="#FFD166"
        fontFamily="Anton, Impact, sans-serif"
        fontSize="44"
        letterSpacing="3"
      >
        WORK
      </text>

      {/* Tiny click hint */}
      <text
        x="405"
        y="440"
        textAnchor="middle"
        fill="#FFF8F0"
        fontFamily="Space Grotesk, sans-serif"
        fontSize="10.5"
        fontWeight="700"
        opacity="0.82"
      >
        CLICK TO VIEW PROJECTS →
      </text>
    </g>
  );
};
