import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const rootDir = process.cwd();
const pageMetaPath = path.join(rootDir, 'src', 'lib', 'pageMeta.ts');
const distDir = path.join(rootDir, 'dist');
const distIndexPath = path.join(distDir, 'index.html');

function loadPageMeta() {
  if (!fs.existsSync(pageMetaPath)) {
    throw new Error(`Missing metadata source file: ${pageMetaPath}`);
  }
  const source = fs.readFileSync(pageMetaPath, 'utf8');
  const jsCode = source
    .replace(/export\s+interface\s+\w+\s*\{[\s\S]*?\}\s*/g, '')
    .replace(/:\s*Record<[^>]+>/g, '')
    .replace(/export\s+const\s+/g, 'const ')
    + '\n;({ SITE_URL, PAGE_META });';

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

function main() {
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
  ];

  for (const { label, pattern } of requiredPatterns) {
    if (!pattern.test(baseHtml)) {
      throw new Error(`dist/index.html is missing required tag: ${label}`);
    }
  }

  let writtenCount = 0;
  for (const [route, meta] of Object.entries(PAGE_META)) {
    if (route === '/') continue;
    const cleanRoute = route.replace(/^\/+|\/+$/g, '');
    const absoluteUrl = `${baseUrl}/${cleanRoute}`;
    const safeTitle = escapeHtml(meta.title);
    const safeDesc = escapeHtml(meta.description);
    const safeUrl = escapeHtml(absoluteUrl);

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

    const outDir = path.join(distDir, cleanRoute);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
    writtenCount++;
  }

  const urls = Object.keys(PAGE_META).map((route) => {
    if (route === '/') return `${baseUrl}/`;
    return `${baseUrl}/${route.replace(/^\/+|\/+$/g, '')}`;
  });

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((u) => `  <url>\n    <loc>${escapeHtml(u)}</loc>\n  </url>`),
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

  console.log(`prerender-meta: wrote ${writtenCount} route HTML files, sitemap.xml (${urls.length} URLs), and robots.txt.`);
}

try {
  main();
} catch (err) {
  console.error(`prerender-meta ERROR: ${err.message}`);
  process.exit(1);
}
