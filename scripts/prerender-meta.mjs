import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { build } from 'vite';

const rootDir = process.cwd();
const pageMetaPath = path.join(rootDir, 'src', 'lib', 'pageMeta.ts');
const distDir = path.join(rootDir, 'dist');
const distSsrDir = path.join(rootDir, 'dist-ssr');
const distIndexPath = path.join(distDir, 'index.html');

function loadPageMeta() {
  if (!fs.existsSync(pageMetaPath)) {
    throw new Error(`Missing metadata source file: ${pageMetaPath}`);
  }
  const source = fs.readFileSync(pageMetaPath, 'utf8');
  const jsCode =
    source
      .replace(/export\s+interface\s+\w+\s*\{[\s\S]*?\}\s*/g, '')
      .replace(/:\s*Record<[^>]+>/g, '')
      .replace(/export\s+const\s+/g, 'const ') +
    '\n;({ SITE_URL, PAGE_META });';

  const result = vm.runInNewContext(jsCode, {});
  if (!result || typeof result.SITE_URL !== 'string' || !result.PAGE_META) {
    throw new Error('Failed to load SITE_URL and PAGE_META from src/lib/pageMeta.ts');
  }
  return result;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceRequiredTag(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`Required tag missing in dist/index.html: ${label}`);
  }
  return html.replace(pattern, () => replacement);
}

async function main() {
  if (!fs.existsSync(distIndexPath)) {
    throw new Error(`Missing build output: ${distIndexPath}. Run vite build first.`);
  }

  const { SITE_URL, PAGE_META } = loadPageMeta();
  const baseUrl = SITE_URL.replace(/\/+$/, '');
  const baseHtml = fs.readFileSync(distIndexPath, 'utf8');

  const requiredPatterns = [
    { label: '<title>', pattern: /<title>[\s\S]*?<\/title>/i },
    { label: 'meta[name="description"]', pattern: /<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/i },
    { label: 'link[rel="canonical"]', pattern: /<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>/i },
    { label: 'meta[property="og:title"]', pattern: /<meta\s+property=["']og:title["']\s+content=["'][^"']*["']\s*\/?>/i },
    { label: 'meta[property="og:description"]', pattern: /<meta\s+property=["']og:description["']\s+content=["'][^"']*["']\s*\/?>/i },
    { label: 'meta[property="og:url"]', pattern: /<meta\s+property=["']og:url["']\s+content=["'][^"']*["']\s*\/?>/i },
    { label: 'meta[name="twitter:title"]', pattern: /<meta\s+name=["']twitter:title["']\s+content=["'][^"']*["']\s*\/?>/i },
    { label: 'meta[name="twitter:description"]', pattern: /<meta\s+name=["']twitter:description["']\s+content=["'][^"']*["']\s*\/?>/i },
    { label: 'script[type="application/ld+json"]', pattern: /<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/i },
    { label: '<div id="root"></div>', pattern: /<div\s+id=["']root["']\s*><\/div>/i },
  ];

  for (const { label, pattern } of requiredPatterns) {
    if (!pattern.test(baseHtml)) {
      throw new Error(`dist/index.html is missing required tag: ${label}`);
    }
  }

  // Build SSR entry via Vite so JSX, TS, CSS, and asset imports resolve identically
  await build({
    root: rootDir,
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: 'dist-ssr',
      emptyOutDir: true,
    },
    logLevel: 'silent',
  });

  const ssrEntryUrl = pathToFileURL(path.join(distSsrDir, 'entry-server.mjs')).href;
  const ssrFallbackUrl = pathToFileURL(path.join(distSsrDir, 'entry-server.js')).href;
  const ssrModulePath = fs.existsSync(path.join(distSsrDir, 'entry-server.mjs')) ? ssrEntryUrl : ssrFallbackUrl;
  const { render, buildStructuredData } = await import(ssrModulePath);

  let writtenCount = 0;
  for (const [route, meta] of Object.entries(PAGE_META)) {
    const cleanRoute = route.replace(/^\/+|\/+$/g, '');
    const absoluteUrl = route === '/' ? `${baseUrl}/` : `${baseUrl}/${cleanRoute}`;
    const safeTitle = escapeHtml(meta.title);
    const safeDesc = escapeHtml(meta.description);
    const safeUrl = escapeHtml(absoluteUrl);
    const jsonLd = JSON.stringify(buildStructuredData(route)).replace(/<\/script/gi, '<\\/script');
    const appHtml = render(route);

    if (!appHtml || appHtml.trim().length === 0) {
      throw new Error(`SSR render produced empty HTML for route: ${route}`);
    }

    let html = baseHtml;
    html = replaceRequiredTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`, '<title>');
    html = replaceRequiredTag(
      html,
      /<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`,
      'meta[name="description"]'
    );
    html = replaceRequiredTag(
      html,
      /<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>/i,
      `<link rel="canonical" href="${safeUrl}" />`,
      'link[rel="canonical"]'
    );
    html = replaceRequiredTag(
      html,
      /<meta\s+property=["']og:title["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`,
      'meta[property="og:title"]'
    );
    html = replaceRequiredTag(
      html,
      /<meta\s+property=["']og:description["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`,
      'meta[property="og:description"]'
    );
    html = replaceRequiredTag(
      html,
      /<meta\s+property=["']og:url["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta property="og:url" content="${safeUrl}" />`,
      'meta[property="og:url"]'
    );
    html = replaceRequiredTag(
      html,
      /<meta\s+name=["']twitter:title["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`,
      'meta[name="twitter:title"]'
    );
    html = replaceRequiredTag(
      html,
      /<meta\s+name=["']twitter:description["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`,
      'meta[name="twitter:description"]'
    );
    html = replaceRequiredTag(
      html,
      /<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/i,
      `<script type="application/ld+json">${jsonLd}</script>`,
      'script[type="application/ld+json"]'
    );
    html = replaceRequiredTag(
      html,
      /<div\s+id=["']root["']\s*><\/div>/i,
      `<div id="root">${appHtml}</div>`,
      '<div id="root"></div>'
    );

    if (route === '/') {
      fs.writeFileSync(distIndexPath, html, 'utf8');
    } else {
      const outDir = path.join(distDir, cleanRoute);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
    }
    writtenCount++;
  }

  fs.rmSync(distSsrDir, { recursive: true, force: true });

  const routeSources = {
    '/': ['src/pages/Home', 'src/components/hero', 'src/components/about', 'src/components/projects', 'src/components/explorations'],
    '/about': ['src/pages/About'],
    '/projects': ['src/pages/Projects'],
    '/projects/plex': ['src/pages/case-studies/Plex.jsx', 'src/pages/case-studies/plex-components'],
    '/projects/cubicon': ['src/pages/case-studies/cubicon'],
    '/projects/youtube-watchlater': ['src/pages/case-studies/youtube'],
    '/education': ['src/pages/Education'],
    '/experience': ['src/pages/Experience'],
    '/explorations': ['src/pages/Explorations', 'src/components/explorations'],
    '/contact': ['src/pages/Contact'],
  };

  function getLastMod(route) {
    const today = new Date().toISOString().slice(0, 10);
    const paths = routeSources[route] || [];
    // If any file in the route's sources is modified/untracked in git working tree, use today's date
    try {
      const dirty = execSync(`git status --porcelain -- ${paths.join(' ')}`, { cwd: rootDir, encoding: 'utf8' }).trim();
      if (dirty) return today;
      const lastCommitDate = execSync(`git log -1 --format=%cs -- ${paths.join(' ')}`, { cwd: rootDir, encoding: 'utf8' }).trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(lastCommitDate)) return lastCommitDate;
    } catch {
      // Fallback to today if git is unavailable
    }
    return today;
  }

  const urls = Object.keys(PAGE_META).map((route) => {
    const loc = route === '/' ? `${baseUrl}/` : `${baseUrl}/${route.replace(/^\/+|\/+$/g, '')}`;
    return { loc, lastmod: getLastMod(route) };
  });

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((u) => `  <url>\n    <loc>${escapeHtml(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`),
    '</urlset>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    '',
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

  console.log(`prerender-meta: prerendered ${writtenCount} routes with full HTML + JSON-LD, sitemap.xml (${urls.length} URLs), and robots.txt.`);
}

main().catch((err) => {
  if (fs.existsSync(distSsrDir)) {
    fs.rmSync(distSsrDir, { recursive: true, force: true });
  }
  console.error(`prerender-meta ERROR: ${err.stack || err.message}`);
  process.exit(1);
});
