import React, { useEffect, useRef, useState } from 'react';
import {
  Route,
  Routes,
  useLocation,
  useNavigate,
  useNavigationType,
} from 'react-router-dom';
import gsap from 'gsap';
import { AppRoute, Navigation } from './components/Navigation';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Work } from './pages/Work';
import { Skills } from './pages/Skills';
import { Resume } from './pages/Resume';
import { Contact } from './pages/Contact';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Suhani Parmar — Creative Developer & Full-Stack Developer',
  '/about': 'About — Suhani Parmar',
  '/work': 'Work & Projects — Suhani Parmar',
  '/skills': 'Skills & Academics — Suhani Parmar',
  '/resume': 'Resume — Suhani Parmar',
  '/contact': 'Contact — Suhani Parmar',
};

export const App: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pageWrapperRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);
  const location = useLocation();
  const navigate = useNavigate();
  const navigationType = useNavigationType();

  // Update document title, reset scroll on forward navigation, and animate incoming page
  useEffect(() => {
    document.title = ROUTE_TITLES[location.pathname] ?? ROUTE_TITLES['/'];

    if (navigationType !== 'POP') {
      window.scrollTo(0, 0);
      const stage = pageWrapperRef.current?.querySelector('.scene-stage');
      if (stage) {
        stage.scrollTop = 0;
      }
    }

    const wrapper = pageWrapperRef.current;
    if (!wrapper) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    gsap.killTweensOf(wrapper);

    if (prefersReducedMotion) {
      gsap.set(wrapper, { opacity: 1, y: 0, scale: 1, clearProps: 'transform' });
      isTransitioningRef.current = false;
      return;
    }

    gsap.fromTo(
      wrapper,
      { opacity: 0, y: 16, scale: 0.985 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.38,
        ease: 'power3.out',
        clearProps: 'transform',
        onComplete: () => {
          isTransitioningRef.current = false;
        },
      }
    );
  }, [location.pathname, navigationType]);

  const handleNavigate = (targetRoute: AppRoute) => {
    setMenuOpen(false);
    if (targetRoute === location.pathname || isTransitioningRef.current) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const wrapper = pageWrapperRef.current;
    if (!wrapper || prefersReducedMotion) {
      navigate(targetRoute);
      return;
    }

    isTransitioningRef.current = true;
    gsap.killTweensOf(wrapper);
    gsap.to(wrapper, {
      opacity: 0,
      y: -8,
      scale: 0.99,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        navigate(targetRoute);
      },
    });
  };

  return (
    <div className="app-shell">
      <Navigation
        isOpen={menuOpen}
        onToggle={() => setMenuOpen((prev) => !prev)}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleNavigate}
      />

      <main ref={pageWrapperRef} className="page-transition-wrapper">
        <Routes>
          <Route path="/" element={<Home onNavigate={handleNavigate} />} />
          <Route path="/about" element={<About onNavigate={handleNavigate} />} />
          <Route path="/work" element={<Work />} />
          <Route path="/skills" element={<Skills onNavigate={handleNavigate} />} />
          <Route path="/resume" element={<Resume onNavigate={handleNavigate} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home onNavigate={handleNavigate} />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
