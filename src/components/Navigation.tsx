import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { portfolioData } from '../data/portfolio';

export type AppRoute = '/' | '/about' | '/work' | '/skills' | '/resume' | '/contact';

interface NavigationProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  onNavigate: (route: AppRoute) => void;
}

const NAV_ITEMS: { route: AppRoute; label: string; num: string }[] = [
  { route: '/', label: 'Home', num: '01' },
  { route: '/about', label: 'About', num: '02' },
  { route: '/work', label: 'Work', num: '03' },
  { route: '/skills', label: 'Skills', num: '04' },
  { route: '/resume', label: 'Resume', num: '05' },
  { route: '/contact', label: 'Contact', num: '06' },
];

export const Navigation: React.FC<NavigationProps> = ({
  isOpen,
  onToggle,
  onClose,
  onNavigate,
}) => {
  const location = useLocation();
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    if (!backdrop || !panel) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const links = panel.querySelectorAll('.side-nav-link');

    gsap.killTweensOf([backdrop, panel, links]);

    if (prefersReducedMotion) {
      gsap.set(backdrop, { opacity: isOpen ? 1 : 0 });
      gsap.set(panel, { x: isOpen ? '0%' : '120%' });
      gsap.set(links, { x: 0, opacity: 1 });
      return;
    }

    if (isOpen) {
      gsap.to(backdrop, {
        opacity: 1,
        duration: 0.22,
        ease: 'power2.out',
      });
      gsap.to(panel, {
        x: '0%',
        duration: 0.34,
        ease: 'power3.out',
      });
      gsap.fromTo(
        links,
        { x: 20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.26,
          stagger: 0.035,
          delay: 0.06,
          ease: 'power2.out',
        }
      );
    } else {
      gsap.to(backdrop, {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
      });
      gsap.to(panel, {
        x: '120%',
        duration: 0.26,
        ease: 'power3.in',
      });
    }
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        className="hero-owner-tag"
        onClick={() => onNavigate('/')}
        aria-label="Go to Home"
      >
        <span className="hero-owner-dot" />
        <span>{portfolioData.name}</span>
      </button>

      <button
        type="button"
        className={`menu-fab ${isOpen ? 'is-open' : ''}`}
        onClick={onToggle}
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isOpen}
      >
        <span className="menu-fab-line" />
        <span className="menu-fab-line" />
        <span className="menu-fab-line" />
      </button>

      <div
        ref={backdropRef}
        className={`side-nav-backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />

      <aside
        ref={panelRef}
        className={`side-nav-panel ${isOpen ? 'is-open' : ''}`}
        aria-label="Side navigation"
        aria-hidden={!isOpen}
      >
        <div className="side-nav-header">
          <div className="side-nav-kicker">Portfolio Menu</div>
          <div className="side-nav-owner">{portfolioData.name}</div>
        </div>

        <ul className="side-nav-list">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.route;
            return (
              <li key={item.route}>
                <button
                  type="button"
                  className={`side-nav-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onNavigate(item.route)}
                >
                  <span>{item.label}</span>
                  <span className="side-nav-num">{item.num}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="side-nav-footer">
          <span>Creative &amp; Full-Stack</span>
          <span>2026 Edition</span>
        </div>
      </aside>
    </>
  );
};
