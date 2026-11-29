import React, { useState } from 'react';
import { ArrowRight, Briefcase, GraduationCap, MapPin, User } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { AppRoute } from '../components/Navigation';

interface AboutProps {
  onNavigate: (route: AppRoute) => void;
}

type AboutTab = 'overview' | 'education' | 'experience';

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const [tab, setTab] = useState<AboutTab>('overview');

  return (
    <section className="page-scene" aria-label="About">
      <div className="scene-bg-word" aria-hidden="true">
        ABOUT ME
      </div>
      <div className="scene-floor-line" aria-hidden="true" />

      <div className="scene-stage">
        <div className="scene-header">
          <div>
            <span className="section-kicker">02 · About</span>
            <h1 className="section-title">Hello, I&apos;m Suhani</h1>
          </div>

          <div className="scene-tabs" role="tablist" aria-label="About sections">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'overview'}
              className={`work-dot-btn ${tab === 'overview' ? 'is-active' : ''}`}
              onClick={() => setTab('overview')}
            >
              <User size={13} style={{ display: 'inline', marginRight: 5 }} />
              Overview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'education'}
              className={`work-dot-btn ${tab === 'education' ? 'is-active' : ''}`}
              onClick={() => setTab('education')}
            >
              <GraduationCap size={13} style={{ display: 'inline', marginRight: 5 }} />
              Education
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'experience'}
              className={`work-dot-btn ${tab === 'experience' ? 'is-active' : ''}`}
              onClick={() => setTab('experience')}
            >
              <Briefcase size={13} style={{ display: 'inline', marginRight: 5 }} />
              Experience
            </button>
          </div>
        </div>

        <div className="about-scene-grid">
          <div className="cartoon-card about-scene-card">
            {tab === 'overview' && (
              <>
                <div>
                  <h2 className="about-name">{portfolioData.name}</h2>
                  <span className="about-role">{portfolioData.role}</span>
                  <div className="about-paragraphs">
                    {portfolioData.aboutParagraphs.map((para, i) => (
                      <p key={i} className="about-text">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button
                    type="button"
                    className="cartoon-btn"
                    onClick={() => onNavigate('/work')}
                  >
                    Explore Work <ArrowRight size={16} />
                  </button>
                  <button
                    type="button"
                    className="cartoon-btn cartoon-btn--secondary"
                    onClick={() => onNavigate('/skills')}
                  >
                    View Skills
                  </button>
                </div>
              </>
            )}

            {tab === 'education' && (
              <div className="compact-list-stack">
                <h2 className="about-name" style={{ fontSize: '1.8rem' }}>
                  Education
                </h2>
                {portfolioData.education.map((edu) => (
                  <div key={edu.degree} className="compact-info-box">
                    <div className="compact-info-title">{edu.degree}</div>
                    <div className="compact-info-sub">{edu.institution}</div>
                    <div className="compact-badge-row">
                      {edu.details.map((detail) => (
                        <span key={detail} className="tech-tag">
                          {detail}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'experience' && (
              <div className="compact-list-stack">
                <h2 className="about-name" style={{ fontSize: '1.8rem' }}>
                  Experience
                </h2>
                {portfolioData.experience.map((exp) => (
                  <div key={exp.title} className="compact-info-box">
                    <div className="compact-info-title">{exp.title}</div>
                    <div className="compact-info-sub">{exp.organization}</div>
                    <ul className="compact-bullets">
                      {exp.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="cartoon-card about-photo-card">
            <div className="about-profile-composition">
              <div className="about-circle-backdrop">
                <img
                  src={portfolioData.avatarBackdropSrc}
                  alt=""
                  aria-hidden="true"
                  className="about-circle-photo"
                />
              </div>
              <img
                src={portfolioData.avatarSrc}
                alt="Suhani Parmar"
                className="about-avatar-overlay"
                draggable={false}
              />
            </div>

            <div className="about-profile-meta">
              <div className="about-profile-name">{portfolioData.name}</div>
              <div className="about-profile-role">{portfolioData.role}</div>
              <div className="about-profile-location">
                <MapPin size={14} />
                <span>{portfolioData.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
