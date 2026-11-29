import React from 'react';
import { portfolioData, SocialLinkItem } from '../data/portfolio';

export const Shelf: React.FC = () => {
  // 3 balanced positions centered on the wooden shelf (x=992..1258, center=1125)
  const iconX: Record<SocialLinkItem['id'], number> = {
    youtube: 1051,
    github: 1125,
    linkedin: 1199,
  };

  const renderIcon = (id: SocialLinkItem['id']) => {
    switch (id) {
      case 'youtube':
        return (
          <g>
            <rect
              x="-11"
              y="-7.5"
              width="22"
              height="15"
              rx="4.5"
              fill="#FF4D4D"
              stroke="#1A1A1A"
              strokeWidth="2.2"
            />
            <polygon
              points="-2.5,-3.5 4.5,0 -2.5,3.5"
              fill="#FFF8F0"
              stroke="#1A1A1A"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </g>
        );
      case 'github':
        return (
          <path
            d="M0,-10 C-6,-10 -10,-5.5 -10,0.5 C-10,5.2 -7,9.2 -2.8,10.5 C-2.3,10.6 -2.1,10.3 -2.1,10 L-2.1,8.1 C-5,8.7 -5.6,6.7 -5.6,6.7 C-6.1,5.5 -6.8,5.2 -6.8,5.2 C-7.7,4.5 -6.7,4.5 -6.7,4.5 C-5.7,4.6 -5.1,5.6 -5.1,5.6 C-4.2,7.1 -2.7,6.7 -2.1,6.4 C-2,5.7 -1.7,5.2 -1.4,4.9 C-3.7,4.6 -6.2,3.7 -6.2,-0.3 C-6.2,-1.4 -5.8,-2.3 -5.1,-3.1 C-5.2,-3.4 -5.6,-4.4 -5,-5.8 C-5,-5.8 -4.1,-6.1 -2.1,-4.7 C-1.3,-4.9 -0.4,-5 0.5,-5 C1.4,-5 2.3,-4.9 3.1,-4.7 C5.1,-6.1 6,-5.8 6,-5.8 C6.6,-4.4 6.2,-3.4 6.1,-3.1 C6.8,-2.3 7.2,-1.4 7.2,-0.3 C7.2,3.7 4.7,4.6 2.4,4.9 C2.8,5.2 3.1,5.9 3.1,6.9 L3.1,10 C3.1,10.3 3.3,10.6 3.8,10.5 C8,9.2 11,5.2 11,0.5 C11,-5.5 6.5,-10 0,-10 Z"
            fill="#1A1A1A"
          />
        );
      case 'linkedin':
        return (
          <g fill="#0A66C2">
            <rect x="-8" y="-2" width="3.8" height="10" rx="1" />
            <circle cx="-6.1" cy="-5.8" r="2.1" />
            <path d="M-1.5,-2 L2,-2 L2,-0.3 C2.8,-1.5 4.2,-2.2 5.8,-2.2 C8.2,-2.2 9.4,-0.5 9.4,2.4 L9.4,8 L5.6,8 L5.6,3 C5.6,1.6 5,0.8 3.9,0.8 C2.7,0.8 2.2,1.6 2.2,3 L2.2,8 L-1.5,8 Z" />
          </g>
        );
    }
  };

  return (
    <g>
      {/* Wooden Shelf */}
      <rect
        x="992"
        y="314"
        width="266"
        height="16"
        rx="5"
        fill="#D99B66"
        stroke="#1A1A1A"
        strokeWidth="3.2"
      />
      {/* Shelf Brackets */}
      <path d="M1022,330 L1022,350 L1038,330 Z" fill="#B97A46" stroke="#1A1A1A" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M1228,330 L1228,350 L1212,330 Z" fill="#B97A46" stroke="#1A1A1A" strokeWidth="2.8" strokeLinejoin="round" />

      {/* Social Media Icons resting on Shelf (YouTube, GitHub, LinkedIn) */}
      {portfolioData.socials.map((social) => (
        <a
          key={social.id}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className={`shelf-social-link shelf-social-link--${social.id}`}
        >
          <title>{social.label}</title>
          {/* Outer static positioning group so CSS hover transform never overrides translate */}
          <g transform={`translate(${iconX[social.id]}, 288)`}>
            <g className="shelf-social-tile">
              <rect
                className="shelf-tile-bg"
                x="-22"
                y="-22"
                width="44"
                height="44"
                rx="12"
                fill="#FFF8F0"
                stroke="#1A1A1A"
                strokeWidth="3"
              />
              {renderIcon(social.id)}
            </g>
          </g>
        </a>
      ))}
    </g>
  );
};
