import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { portfolioData } from '../data/portfolio';

export type AvatarMood =
  | 'happy'
  | 'curious'
  | 'thinking'
  | 'excited'
  | 'focused'
  | 'creative';

interface AvatarProps {
  mood: AvatarMood;
  isHovered: boolean;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
  onInteract?: () => void;
}

export const Avatar: React.FC<AvatarProps> = ({
  mood,
  isHovered,
  onHoverStart,
  onHoverEnd,
  onInteract,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  // Subtle idle breathing & floating on the complete container
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(el, { opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        el,
        { y: 16, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: 'power3.out' }
      );

      gsap.to(el, {
        y: -5,
        scale: 1.012,
        duration: 3.1,
        delay: 0.65,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Smooth rAF cursor parallax without React re-renders (desktop only)
  useEffect(() => {
    const target = parallaxRef.current;
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isTouchOrNarrow =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 768;

    if (prefersReducedMotion || isTouchOrNarrow) return;

    const xTo = gsap.quickTo(target, 'x', { duration: 0.5, ease: 'power2.out' });
    const yTo = gsap.quickTo(target, 'y', { duration: 0.5, ease: 'power2.out' });

    let rafId: number | null = null;
    let latestX = 0;
    let latestY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      latestX = nx * 7;
      latestY = ny * 4;

      if (rafId === null) {
        rafId = window.requestAnimationFrame(() => {
          xTo(latestX);
          yTo(latestY);
          rafId = null;
        });
      }
    };

    const onMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleClick = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (containerRef.current && !prefersReducedMotion) {
      gsap
        .timeline()
        .to(containerRef.current, {
          scale: 1.025,
          duration: 0.14,
          ease: 'power2.out',
        })
        .to(containerRef.current, {
          scale: 1,
          duration: 0.22,
          ease: 'power2.inOut',
        });
    }
    onInteract?.();
  };

  return (
    <div
      className={`avatar-slot avatar-slot--${mood} ${isHovered ? 'is-hovered' : ''}`}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
    >
      <div ref={parallaxRef} className="avatar-parallax">
        {/* Surrounding Mood Aura & Headphone Glow (never modifies face) */}
        <div className="avatar-mood-aura" aria-hidden="true" />
        <div className="avatar-headphone-glow" aria-hidden="true" />

        {/* Surrounding Mood Particles */}
        {mood === 'excited' && (
          <div className="avatar-mood-particles" aria-hidden="true">
            <span className="mood-particle mood-particle--1">✦</span>
            <span className="mood-particle mood-particle--2">✨</span>
            <span className="mood-particle mood-particle--3">✦</span>
          </div>
        )}
        {mood === 'creative' && (
          <div className="avatar-mood-particles" aria-hidden="true">
            <span className="mood-particle mood-particle--1">{'{ }'}</span>
            <span className="mood-particle mood-particle--2">&lt;/&gt;</span>
            <span className="mood-particle mood-particle--3">★</span>
          </div>
        )}
        {mood === 'curious' && (
          <div className="avatar-mood-particles" aria-hidden="true">
            <span className="mood-particle mood-particle--1">?</span>
            <span className="mood-particle mood-particle--2">?</span>
          </div>
        )}

        <div
          ref={containerRef}
          className="avatar-container"
          onClick={handleClick}
          role="button"
          tabIndex={0}
          aria-label={`Suhani Parmar AI avatar (${mood} mood) — click to change mood`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleClick();
            }
          }}
        >
          <img
            src={portfolioData.avatarSrc}
            alt="Suhani Parmar AI avatar"
            className="avatar-image"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
};
