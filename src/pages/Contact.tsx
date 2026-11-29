import React from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Youtube,
} from 'lucide-react';
import { portfolioData, SocialLinkItem } from '../data/portfolio';

const renderSocialIcon = (id: SocialLinkItem['id']) => {
  switch (id) {
    case 'youtube':
      return <Youtube size={19} />;
    case 'github':
      return <Github size={19} />;
    case 'linkedin':
      return <Linkedin size={19} />;
  }
};

export const Contact: React.FC = () => {
  return (
    <section className="page-scene" aria-label="Contact">
      <div className="scene-bg-word" aria-hidden="true">
        CONTACT
      </div>
      <div className="scene-floor-line" aria-hidden="true" />

      <div className="scene-stage">
        <div className="scene-header">
          <div>
            <span className="section-kicker">
              <Sparkles size={13} /> 06 · Contact
            </span>
            <h1 className="section-title">Let&apos;s Connect</h1>
          </div>
        </div>

        <div className="cartoon-card contact-single-card">
          <div className="contact-info-panel contact-info-panel--embedded">
            <div className="contact-availability-pill">
              <span className="hero-owner-dot" />
              <span>Available for creative projects</span>
            </div>

            <div>
              <h2 className="about-name" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.4rem)' }}>
                {portfolioData.name}
              </h2>
              <p className="contact-role-line">{portfolioData.role}</p>
            </div>

            <div className="contact-details-stack">
              <a
                href={`mailto:${portfolioData.email}`}
                className="contact-detail-pill"
              >
                <span className="contact-detail-icon">
                  <Mail size={16} />
                </span>
                <span className="contact-detail-text">{portfolioData.email}</span>
              </a>

              <div className="contact-detail-pill contact-detail-pill--static">
                <span className="contact-detail-icon">
                  <MapPin size={16} />
                </span>
                <span className="contact-detail-text">{portfolioData.location}</span>
              </div>
            </div>
          </div>

          <div className="contact-links-panel">
            <div className="contact-socials-heading">Connect on social platforms</div>
            <div className="contact-social-stack">
              {portfolioData.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="contact-social-pill"
                >
                  {renderSocialIcon(social.id)}
                  <span>{social.label}</span>
                  <ArrowUpRight size={15} style={{ marginLeft: 'auto' }} />
                </a>
              ))}
            </div>

            <a href={`mailto:${portfolioData.email}`} className="cartoon-btn">
              <Mail size={16} />
              Email Me Directly
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
