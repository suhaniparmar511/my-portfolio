import React, { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { AppRoute } from '../components/Navigation';

interface ResumePageProps {
  onNavigate: (route: AppRoute) => void;
}

export const Resume: React.FC<ResumePageProps> = ({ onNavigate }) => {
  const [pdfMissing, setPdfMissing] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(portfolioData.resumeUrl, { method: 'HEAD' })
      .then((res) => {
        if (active && !res.ok) setPdfMissing(true);
      })
      .catch(() => {
        if (active) setPdfMissing(true);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="page-scene" aria-label="Resume">
      <div className="scene-bg-word" aria-hidden="true">
        RESUME
      </div>
      <div className="scene-floor-line" aria-hidden="true" />

      <div className="scene-stage">
        <div className="scene-header">
          <div>
            <span className="section-kicker">
              <FileText size={13} /> 05 · Resume
            </span>
            <h1 className="section-title">{portfolioData.name}</h1>
          </div>
          <span className="about-role" style={{ marginTop: 0 }}>
            {portfolioData.location}
          </span>
        </div>

        <div className="cartoon-card resume-scene-card">
          <div className="resume-two-col">
            <div className="compact-info-box">
              <div className="skill-category-title">
                <GraduationCap size={14} style={{ display: 'inline', marginRight: 6 }} />
                Education
              </div>
              {portfolioData.education.map((edu) => (
                <div key={edu.degree} style={{ marginTop: 6 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{edu.degree}</div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.78 }}>{edu.institution}</div>
                  <div className="compact-badge-row" style={{ marginTop: 4 }}>
                    {edu.details.map((d) => (
                      <span key={d} className="tech-tag" style={{ fontSize: '0.7rem' }}>
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="compact-info-box">
              <div className="skill-category-title">
                <Briefcase size={14} style={{ display: 'inline', marginRight: 6 }} />
                Experience &amp; Certification
              </div>
              {portfolioData.experience.map((exp) => (
                <div key={exp.title} style={{ marginTop: 6 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{exp.title}</div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.78 }}>{exp.organization}</div>
                </div>
              ))}
              <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                <span className="tech-tag" style={{ backgroundColor: 'var(--accent-yellow)' }}>
                  <Award size={12} style={{ display: 'inline', marginRight: 4 }} />
                  {portfolioData.certification}
                </span>
                {portfolioData.languages.map((lang) => (
                  <span key={lang} className="tech-tag">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cartoon-btn"
            >
              <ExternalLink size={16} />
              View Resume PDF
            </a>

            <a
              href={portfolioData.resumeUrl}
              download="Suhani-Parmar-Resume.pdf"
              className="cartoon-btn cartoon-btn--pink"
            >
              <Download size={16} />
              Download PDF
            </a>

            <button
              type="button"
              className="cartoon-btn cartoon-btn--secondary"
              onClick={() => onNavigate('/')}
            >
              Back to Room
            </button>
          </div>

          {pdfMissing && (
            <p
              role="status"
              style={{
                padding: '9px 14px',
                backgroundColor: 'var(--bg-pink)',
                border: '2px solid var(--ink)',
                borderRadius: 12,
                fontSize: '0.84rem',
                fontWeight: 600,
              }}
            >
              Resume PDF not found at <code>{portfolioData.resumeUrl}</code>. Place your PDF in{' '}
              <code>public/resume/Resume.pdf</code>.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
