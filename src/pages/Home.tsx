import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Room } from '../components/Room';
import { portfolioData } from '../data/portfolio';
import { AppRoute } from '../components/Navigation';

interface HomeProps {
  onNavigate: (route: AppRoute) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-title-line', {
        y: 42,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="room-hero" aria-label="Home">
      <div className="hero-typography" aria-hidden="true">
        <span className="hero-title-line">{portfolioData.heroLine1}</span>
        <span className="hero-title-line hero-title-line--second">
          {portfolioData.heroLine2}
        </span>
      </div>

      <Room
        onOpenAbout={() => onNavigate('/about')}
        onOpenWork={() => onNavigate('/work')}
        onOpenResume={() => onNavigate('/resume')}
      />
    </section>
  );
};
