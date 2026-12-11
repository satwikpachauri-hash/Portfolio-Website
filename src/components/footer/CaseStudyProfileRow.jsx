import React from 'react';
import { PROFILE_LINKS } from '../../data/profileLinks';
import './Footer.css';

export default function CaseStudyProfileRow() {
  return (
    <>
      <div className="case-study-footer-rule" aria-hidden="true" />
      <nav className="case-study-footer-profiles" aria-label="Profile links">
        {PROFILE_LINKS.map((profile) => (
          <a
            key={profile.href}
            href={profile.href}
            target="_blank"
            rel="me noopener"
            className="case-study-footer-profile-link"
          >
            {profile.label}
          </a>
        ))}
      </nav>
    </>
  );
}
