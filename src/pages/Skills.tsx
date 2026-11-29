import React, { useState } from 'react';
import { ArrowRight, Award, BookOpen, Globe, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { AppRoute } from '../components/Navigation';

interface SkillsProps {
  onNavigate: (route: AppRoute) => void;
}

type SkillsTab = 'technical' | 'academics';

export const Skills: React.FC<SkillsProps> = ({ onNavigate }) => {
  const [tab, setTab] = useState<SkillsTab>('technical');

  return (
    <section className="page-scene" aria-label="Skills">
      <div className="scene-bg-word" aria-hidden="true">
        SKILLS
      </div>
      <div className="scene-floor-line" aria-hidden="true" />

      <div className="scene-stage">
        <div className="scene-header">
          <div>
            <span className="section-kicker">04 · Toolkit</span>
            <h1 className="section-title">Skills &amp; Academics</h1>
          </div>

          <div className="scene-tabs" role="tablist" aria-label="Skills view">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'technical'}
              className={`work-dot-btn ${tab === 'technical' ? 'is-active' : ''}`}
              onClick={() => setTab('technical')}
            >
              <Layers size={13} style={{ display: 'inline', marginRight: 5 }} />
              Technical Skills
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'academics'}
              className={`work-dot-btn ${tab === 'academics' ? 'is-active' : ''}`}
              onClick={() => setTab('academics')}
            >
              <BookOpen size={13} style={{ display: 'inline', marginRight: 5 }} />
              Coursework &amp; Certs
            </button>
          </div>
        </div>

        <div className="cartoon-card skills-scene-card">
          <div className="skills-content-area">
            {tab === 'technical' ? (
              <div className="skills-categories-grid">
                {portfolioData.skillCategories.map((group) => (
                  <div key={group.category} className="skill-category-box">
                    <div className="skill-category-title">{group.category}</div>
                    <div className="skills-cloud">
                      {group.items.map((item) => (
                        <span key={item} className="skill-pill skill-pill--compact">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="academics-grid">
                <div className="skill-category-box academics-coursework-box">
                  <div className="skill-category-title">
                    <BookOpen size={14} style={{ display: 'inline', marginRight: 6 }} />
                    Coursework
                  </div>
                  <div className="skills-cloud">
                    {portfolioData.coursework.map((course) => (
                      <span key={course} className="skill-pill skill-pill--compact">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="skill-category-box">
                  <div className="skill-category-title">
                    <Award size={14} style={{ display: 'inline', marginRight: 6 }} />
                    Certification
                  </div>
                  <div className="skills-cloud">
                    <span
                      className="skill-pill skill-pill--compact"
                      style={{ backgroundColor: 'var(--accent-yellow)' }}
                    >
                      {portfolioData.certification}
                    </span>
                  </div>
                </div>

                <div className="skill-category-box">
                  <div className="skill-category-title">
                    <Globe size={14} style={{ display: 'inline', marginRight: 6 }} />
                    Languages
                  </div>
                  <div className="skills-cloud">
                    {portfolioData.languages.map((lang) => (
                      <span key={lang} className="skill-pill skill-pill--compact">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="skills-footer">
            <button
              type="button"
              className="cartoon-btn"
              onClick={() => onNavigate('/work')}
            >
              See Projects <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
