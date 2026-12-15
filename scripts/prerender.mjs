// Runs after `vite build`. The site is rendered by JavaScript, so without this step a robot that does
// not run JavaScript sees an empty page. It writes the real HTML of every public page into dist/,
// plus 404.html, robots.txt and sitemap.xml. In the browser the app then takes over as usual.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');

// Public pages and their tab titles (the same titles the pages pass to useDocumentTitle).
const PAGES = {
  '/': null,
  '/about': 'About',
  '/call-for-papers': 'Call for Papers',
  '/tracks': 'Tracks',
  '/important-dates': 'Important Dates',
  '/committee': 'Committee',
  '/registration': 'Registration',
  '/sponsorship': 'Sponsorship',
  '/venue': 'Venue',
  '/contact': 'Contact',
  '/speakers': 'Speakers',
};
// Pages that only make sense in a browser: served as the empty app shell.
const APP_ONLY = { '/payment': 'Payment', '/admin': 'Admin', '/admin/dashboard': 'Admin' };

const EMPTY_ROOT = '<div id="root"></div>';
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

async function write(file, content) {
  const target = join(DIST, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content);
}

const template = await readFile(join(DIST, 'index.html'), 'utf8');
if (!template.includes(EMPTY_ROOT)) throw new Error('prerender: run `vite build` first');

const vite = await createServer({ root: ROOT, appType: 'custom', logLevel: 'error', server: { middlewareMode: true } });
try {
  const { render: renderApp } = await vite.ssrLoadModule('/src/prerender.jsx');
  const { CONFERENCE_SHORT, SITE_URL } = await vite.ssrLoadModule('/src/data/conference.js');

  const page = (title, body) =>
    template
      .replace(/<title>.*<\/title>/, (full) => (title ? `<title>${escapeHtml(`${title} · ${CONFERENCE_SHORT}`)}</title>` : full))
      .replace(EMPTY_ROOT, () => `<div id="root">${body}</div>`);

  const render = (pathname) => {
    const storage = { getItem: () => null, setItem() {}, removeItem() {} };
    globalThis.window = { location: { pathname, search: '', hash: '' }, scrollY: 0, localStorage: storage };
    Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true });
    return renderApp();
  };

  for (const [path, title] of Object.entries(PAGES)) {
    const body = render(path);
    if (!body.includes('<h1')) throw new Error(`prerender: ${path} rendered no heading`);
    await write(join(path, 'index.html'), page(title, body));
  }
  for (const [path, title] of Object.entries(APP_ONLY)) await write(join(path, 'index.html'), page(title, ''));
  await write('404.html', page('Page not found', render('/404')));

  await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
  const urls = Object.keys(PAGES).map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`);
  await write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  );
  console.log(`prerendered ${Object.keys(PAGES).length} pages, 404.html, robots.txt and sitemap.xml`);
} finally {
  await vite.close();
}
