import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Avatar, AvatarMood } from './Avatar';
import { Desk } from './Desk';
import { Shelf } from './Shelf';
import { Guitar } from './Guitar';
import { LeftDecorations, RightDecorations } from './Furniture';

interface RoomProps {
  onOpenAbout: () => void;
  onOpenWork: () => void;
  onOpenResume: () => void;
}

const THOUGHT_MESSAGES = [
  "Let's build something amazing!",
  'Turning ideas into reality ✨',
  'Code. Create. Innovate.',
  'Thinking about my next project...',
  'Creativity meets technology.',
  'Dreaming in code 💻',
  'Ready to create something awesome?',
];

const MOODS: { id: AvatarMood; label: string }[] = [
  { id: 'happy', label: 'Happy' },
  { id: 'curious', label: 'Curious' },
  { id: 'thinking', label: 'Thinking' },
  { id: 'excited', label: 'Excited' },
  { id: 'focused', label: 'Focused' },
  { id: 'creative', label: 'Creative' },
];

export const Room: React.FC<RoomProps> = ({
  onOpenAbout,
  onOpenWork,
  onOpenResume,
}) => {
  const [thoughtIndex, setThoughtIndex] = useState(0);
  const [moodIndex, setMoodIndex] = useState(0);
  const [showThought, setShowThought] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const bubbleRef = useRef<HTMLDivElement>(null);

  const currentMood = MOODS[moodIndex];

  useEffect(() => {
    const bubble = bubbleRef.current;
    if (!bubble || !showThought) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(bubble, { opacity: 1, scale: 1, y: 0 });
      return;
    }

    gsap.fromTo(
      bubble,
      { opacity: 0, scale: 0.84, y: 8 },
      { opacity: 1, scale: 1, y: 0, duration: 0.24, ease: 'back.out(1.6)' }
    );
  }, [showThought, thoughtIndex, moodIndex]);

  const handleHoverStart = () => {
    setIsHovered(true);
    setThoughtIndex((prev) => (prev + 1) % THOUGHT_MESSAGES.length);
    setShowThought(true);
  };

  const handleHoverEnd = () => {
    setIsHovered(false);
    const bubble = bubbleRef.current;
    if (!bubble) {
      setShowThought(false);
      return;
    }
    gsap.to(bubble, {
      opacity: 0,
      scale: 0.88,
      y: 6,
      duration: 0.18,
      ease: 'power2.in',
      onComplete: () => setShowThought(false),
    });
  };

  const handleInteract = () => {
    // Cycle mood and show/rotate thought bubble (works on click & mobile tap)
    setMoodIndex((prev) => (prev + 1) % MOODS.length);
    setThoughtIndex((prev) => (prev + 1) % THOUGHT_MESSAGES.length);
    if (window.innerWidth <= 768 && showThought) {
      handleHoverEnd();
    } else {
      setShowThought(true);
    }
  };

  return (
    <div className="room-stage">
      {/* Full-Width Floor Line */}
      <div className="room-floor-line" aria-hidden="true" />

      {/* Left-Side Work Table Group */}
      <div className="room-group room-group--left">
        <svg
          className="room-group-svg"
          viewBox="146 178 462 514"
          preserveAspectRatio="xMinYMax meet"
          aria-label="Work desk and monitor"
        >
          <LeftDecorations onOpenAbout={onOpenAbout} />
          <Desk onOpenWork={onOpenWork} />
        </svg>
      </div>

      {/* Center Avatar + Thought Bubble + Mood Effects */}
      <div className="room-group room-group--center">
        {showThought && (
          <div
            ref={bubbleRef}
            className="avatar-thought-bubble"
            role="status"
            aria-live="polite"
          >
            <span className="thought-mood-tag">{currentMood.label}</span>
            <span>
              {currentMood.id === 'thinking' ? (
                <span className="thought-typing-dots">
                  Thinking<i />
                  <i />
                  <i />
                </span>
              ) : (
                THOUGHT_MESSAGES[thoughtIndex]
              )}
            </span>
            <span className="thought-dot thought-dot--lg" aria-hidden="true" />
            <span className="thought-dot thought-dot--sm" aria-hidden="true" />
          </div>
        )}

        <Avatar
          mood={currentMood.id}
          isHovered={isHovered}
          onHoverStart={handleHoverStart}
          onHoverEnd={handleHoverEnd}
          onInteract={handleInteract}
        />
      </div>

      {/* Right-Side Decorations Group */}
      <div className="room-group room-group--right">
        <svg
          className="room-group-svg"
          viewBox="880 102 454 590"
          preserveAspectRatio="xMaxYMax meet"
          aria-label="Room shelves, resume frame, guitar, and decorations"
        >
          <RightDecorations onOpenResume={onOpenResume} />
          <Shelf />
          <Guitar />
        </svg>
      </div>
    </div>
  );
};
