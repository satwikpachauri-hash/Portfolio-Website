import { PAGE_META, SITE_URL } from './pageMeta';

const BASE_URL = SITE_URL.replace(/\/+$/, '');
const PERSON_ID = `${BASE_URL}/#person`;
const WEBSITE_ID = `${BASE_URL}/#website`;

const PERSON_ENTITY = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Satwik Pachauri',
  url: `${BASE_URL}/`,
  jobTitle: 'Product & Interaction Designer',
  image: `${BASE_URL}/assets/portrait/main-portrait.webp`,
  description: 'I design the part where things start to make sense.',
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'UPES, Dehradun',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Greater Noida',
    addressRegion: 'Uttar Pradesh',
    addressCountry: 'IN',
  },
  knowsAbout: [
    'Product design',
    'Interaction design',
    'UI/UX design',
    'UX research',
    'Design systems',
    'Information architecture',
    'Prototyping',
  ],
  sameAs: [
    'https://www.linkedin.com/in/satwik-pachauri-18474a369',
    'https://www.behance.net/satwikpachauri',
    'https://peerlist.io/satwikpachauri',
    'https://www.youtube.com/@satwikpachauri4278',
  ],
};

const WEBSITE_ENTITY = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Satwik Pachauri',
  url: `${BASE_URL}/`,
  publisher: {
    '@id': PERSON_ID,
  },
};

const CASE_STUDY_META: Record<
  string,
  { name: string; breadcrumbName: string; image: string }
> = {
  '/projects/plex': {
    name: 'Plex - Product Design Case Study',
    breadcrumbName: 'Plex',
    image: `${BASE_URL}/case-studies/plex/assets/hero/Hero%20Page.webp`,
  },
  '/projects/cubicon': {
    name: 'Cubicon - Design System Case Study',
    breadcrumbName: 'Cubicon',
    image: `${BASE_URL}/case-studies/cubicon/assets/hero/Hero%20Section.webp`,
  },
  '/projects/youtube-watchlater': {
    name: 'YouTube Watch Later - UX Redesign Case Study',
    breadcrumbName: 'YouTube Watch Later',
    image: `${BASE_URL}/case-studies/youtube-watchlater/Hero%20Section.webp`,
  },
};

export function buildStructuredData(pathname: string) {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const graph: Record<string, unknown>[] = [PERSON_ENTITY, WEBSITE_ENTITY];

  if (normalizedPath === '/') {
    graph.push({
      '@type': 'ProfilePage',
      '@id': `${BASE_URL}/#profilepage`,
      url: `${BASE_URL}/`,
      name: PAGE_META['/'].title,
      mainEntity: { '@id': PERSON_ID },
      isPartOf: { '@id': WEBSITE_ID },
    });
  } else if (CASE_STUDY_META[normalizedPath]) {
    const cs = CASE_STUDY_META[normalizedPath];
    const routeMeta = PAGE_META[normalizedPath];
    const pageUrl = `${BASE_URL}${normalizedPath}`;

    graph.push({
      '@type': 'CreativeWork',
      '@id': `${pageUrl}#creativework`,
      name: cs.name,
      headline: routeMeta.title,
      description: routeMeta.description,
      url: pageUrl,
      image: cs.image,
      author: { '@id': PERSON_ID },
      isPartOf: { '@id': WEBSITE_ID },
    });

    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${BASE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Projects',
          item: `${BASE_URL}/projects`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: cs.breadcrumbName,
          item: pageUrl,
        },
      ],
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
