import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Education from './pages/Education';
import Contact from './pages/Contact';
import Explorations from './pages/Explorations';
import Plex from './pages/case-studies/Plex';
import Cubicon from './pages/case-studies/cubicon/Cubicon';
import YouTube from './pages/case-studies/youtube/YouTube';

import DynamicIsland from './components/navigation/DynamicIsland/DynamicIsland';
import ThemeSwitcher from './components/navigation/ThemeSwitcher/ThemeSwitcher';
import HomeButton from './components/navigation/HomeButton/HomeButton';
import Footer from './components/footer/Footer';
import { PAGE_META } from './lib/pageMeta';
import { buildStructuredData } from './lib/structuredData';

export { PAGE_META, buildStructuredData };

const CASE_STUDY_ROUTES = new Set([
  '/projects/plex',
  '/projects/cubicon',
  '/projects/youtube-watchlater',
]);

export function render(url) {
  const normalizedPath = url.replace(/\/+$/, '') || '/';
  const isCaseStudyRoute = CASE_STUDY_ROUTES.has(normalizedPath);

  return renderToString(
    <StaticRouter location={url}>
      <HomeButton />
      <DynamicIsland />
      <ThemeSwitcher />
      <div className="page-transition-wrapper">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/explorations" element={<Explorations />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/education" element={<Education />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects/plex" element={<Plex />} />
          <Route path="/projects/cubicon" element={<Cubicon />} />
          <Route path="/projects/youtube-watchlater" element={<YouTube />} />
        </Routes>
        {!isCaseStudyRoute && <Footer />}
      </div>
    </StaticRouter>
  );
}
