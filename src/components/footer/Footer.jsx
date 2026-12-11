import React from 'react';
import { PROFILE_LINKS } from '../../data/profileLinks';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-divider" aria-hidden="true" />
        <div className="footer-colophon-grid">
          <span className="footer-name">Satwik Pachauri</span>
          <nav className="footer-profile-links" aria-label="Profile links">
            {PROFILE_LINKS.map((profile, idx) => (
              <React.Fragment key={profile.href}>
                {idx > 0 && (
                  <span className="footer-middot" aria-hidden="true">
                    &middot;
                  </span>
                )}
                <a
                  href={profile.href}
                  target="_blank"
                  rel="me noopener"
                  className="footer-profile-link"
                >
                  {profile.label}
                </a>
              </React.Fragment>
            ))}
          </nav>
          <p className="footer-role">
            Product &amp; interaction designer, Greater Noida, India
          </p>
          <p className="footer-copyright">&copy; 2026</p>
        </div>
      </div>
    </footer>
  );
}
