import React, { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from '../footer/Footer';
import './PageTransition.css';

const CASE_STUDY_ROUTES = new Set([
  '/projects/plex',
  '/projects/cubicon',
  '/projects/youtube-watchlater',
]);

const ROUTE_SUSPENSE_FALLBACK = (
  <div
    style={{
      minHeight: '100vh',
      width: '100%',
      backgroundColor: 'var(--bg)',
    }}
    aria-hidden="true"
  />
);

export default function PageTransition() {
  const location = useLocation();
  // Normalize pathname: trim trailing slashes, fallback to root
  // Disregards hash and search query so local interactions and anchor navigation do not restart the fade
  const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
  const isCaseStudyRoute = CASE_STUDY_ROUTES.has(normalizedPath);

  return (
    <Suspense fallback={ROUTE_SUSPENSE_FALLBACK}>
      <div key={normalizedPath} className="page-transition-wrapper">
        <Outlet />
        {!isCaseStudyRoute && <Footer />}
      </div>
    </Suspense>
  );
}
