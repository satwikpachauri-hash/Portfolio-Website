import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/projects/plex', label: 'Plex' },
  { to: '/projects/cubicon', label: 'Cubicon' },
  { to: '/projects/youtube-watchlater', label: 'YouTube Watch Later' },
  { to: '/experience', label: 'Experience' },
  { to: '/education', label: 'Education' },
  { to: '/about', label: 'About' },
  { to: '/explorations', label: 'Explorations' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-divider" />
        <nav className="footer-links" aria-label="Footer navigation">
          {FOOTER_LINKS.map((item) => (
            <Link key={item.to} to={item.to} className="footer-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="footer-copyright">© 2026 Satwik Pachauri. All rights reserved.</p>
      </div>
    </footer>
  );
}
