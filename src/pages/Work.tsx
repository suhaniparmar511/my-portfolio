import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';
import { projectsData } from '../data/projects';

export const Work: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const project = projectsData[activeIndex];

  useEffect(() => {
    if (!cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0.35, y: 12 },
      { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' }
    );
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + projectsData.length) % projectsData.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % projectsData.length);
  };

  return (
    <section className="page-scene" aria-label="Work">
      <div className="scene-bg-word" aria-hidden="true">
        WORK
      </div>
      <div className="scene-floor-line" aria-hidden="true" />

      <div className="scene-stage">
        <div className="scene-header">
          <div>
            <span className="section-kicker">03 · Selected Work</span>
            <h1 className="section-title">Projects</h1>
          </div>
          <span
            style={{
              fontWeight: 700,
              fontSize: '0.92rem',
              padding: '6px 14px',
              backgroundColor: 'var(--cream)',
              border: '2.5px solid var(--ink)',
              borderRadius: '999px',
              boxShadow: '3px 3px 0 var(--ink)',
            }}
          >
            {String(activeIndex + 1).padStart(2, '0')} / {String(projectsData.length).padStart(2, '0')}
          </span>
        </div>

        <div ref={cardRef} className="cartoon-card work-carousel-card">
          <div
            className={`work-preview-pane ${project.liveUrl ? 'is-clickable' : ''}`}
            style={{ backgroundColor: project.accentColor }}
            onClick={() => {
              if (project.liveUrl) {
                window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
              }
            }}
          >
            <span className="work-preview-badge">{project.previewBadge}</span>
            <span className="work-preview-index">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>

            <svg
              className="work-preview-graphic"
              width="210"
              height="126"
              viewBox="0 0 170 100"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="8"
                y="10"
                width="154"
                height="82"
                rx="12"
                fill="#FFF8F0"
                stroke="#1A1A1A"
                strokeWidth="3"
              />
              <line x1="8" y1="30" x2="162" y2="30" stroke="#1A1A1A" strokeWidth="2.5" />
              <circle cx="22" cy="20" r="3.5" fill="#FF6B6B" stroke="#1A1A1A" strokeWidth="1.5" />
              <circle cx="34" cy="20" r="3.5" fill="#FFD166" stroke="#1A1A1A" strokeWidth="1.5" />
              <circle cx="46" cy="20" r="3.5" fill="#4ADE80" stroke="#1A1A1A" strokeWidth="1.5" />
              <rect
                x="22"
                y="42"
                width="54"
                height="36"
                rx="8"
                fill={project.accentColor}
                stroke="#1A1A1A"
                strokeWidth="2.5"
              />
              <rect x="88" y="44" width="60" height="8" rx="4" fill="#1A1A1A" />
              <rect x="88" y="58" width="44" height="7" rx="3.5" fill="#1A1A1A" opacity="0.55" />
              <rect x="88" y="71" width="52" height="7" rx="3.5" fill="#1A1A1A" opacity="0.35" />
            </svg>
          </div>

          <div className="work-detail-pane">
            <div>
              <span className="project-category">{project.category}</span>
              <h2 className="project-title" style={{ marginTop: 4 }}>
                {project.name}
              </h2>
              <p className="project-desc" style={{ marginTop: 10 }}>
                {project.description}
              </p>
            </div>

            <div className="project-tech">
              {project.techStack.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>

            {(project.liveUrl || project.githubUrl) && (
              <div className="project-links">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cartoon-btn"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink size={16} />
                    View Project ↗
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cartoon-btn cartoon-btn--secondary"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github size={16} />
                    View Source Code ↗
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="work-controls">
          <button
            type="button"
            className="cartoon-btn cartoon-btn--secondary"
            onClick={handlePrev}
            aria-label="Previous project"
          >
            <ChevronLeft size={18} /> Prev
          </button>

          <div className="work-dots" role="tablist" aria-label="Select project">
            {projectsData.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`work-dot-btn ${idx === activeIndex ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="cartoon-btn"
            onClick={handleNext}
            aria-label="Next project"
          >
            Next <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};
