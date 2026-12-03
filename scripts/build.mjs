import { build } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

process.env.NODE_ENV = 'production';
await build();
await build({
  publicDir: false,
  build: { ssr: 'src/entry-server.jsx', outDir: '.cache/ssr', sourcemap: false },
});
const { routes, renderPage } = await import(pathToFileURL(resolve('.cache/ssr/entry-server.js')).href);
// Start the render-blocking stylesheet before images, fonts and hydration chunks.
const builtTemplate = await readFile('dist/index.html', 'utf8');
const stylesheets = builtTemplate.match(/<link rel="stylesheet"[^>]*>/g) ?? [];
const template = builtTemplate
  .replace(/<link rel="stylesheet"[^>]*>/g, '')
  .replace(/<meta charset="UTF-8"\s*\/?>/i, (charset) => [charset, ...stylesheets].join('\n  '));
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

for (const route of [...routes, '/404']) {
  const { html, metadata } = await renderPage(route);
  if (!metadata.title || !metadata.description || (route !== '/404' && metadata.robots.includes('noindex'))) {
    throw new Error(`Missing indexable metadata for ${route}`);
  }
  let page = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(metadata.title)}</title>`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${escape(metadata.canonical)}" />`)
    .replace(/<script type="application\/ld\+json" id="jsonld-route">[\s\S]*?<\/script>/,
      `<script type="application/ld+json" id="jsonld-route">${JSON.stringify(metadata.jsonLd).replaceAll('<', '\\u003c')}</script>`)
    .replace('<div id="root"></div>', `<div id="root" data-prerendered="${route}">${html}</div>`)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, '');
  const metas = {
    description: metadata.description, robots: metadata.robots,
    'og:title': metadata.title, 'og:description': metadata.description,
    'og:url': metadata.canonical, 'og:image': metadata.ogImage,
    'og:image:secure_url': metadata.ogImage, 'og:image:alt': metadata.title,
    'twitter:title': metadata.title, 'twitter:description': metadata.description,
    'twitter:image': metadata.ogImage, 'twitter:image:alt': metadata.title,
  };
  for (const [key, value] of Object.entries(metas)) {
    if (!value) continue;
    const attribute = key.startsWith('og:') ? 'property' : 'name';
    const tag = new RegExp(`<meta ${attribute}="${key}"[\\s\\S]*?/>`);
    page = page.replace(tag, `<meta ${attribute}="${key}" content="${escape(value)}" />`);
  }
  if (route !== '/') {
    page = page.replace(/<!-- Preload LCP Hero Image -->[\s\S]*?<!-- Agentic Resource Discovery -->/,
      '<!-- Agentic Resource Discovery -->');
  }
  const file = route === '/' ? 'dist/index.html' : route === '/404' ? 'dist/404.html' : `dist${route}.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page);
}
const domain = new URL((await renderPage('/')).metadata.canonical).origin;
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + routes.map((route) => `  <url><loc>${escape(domain + route)}</loc></url>`).join('\n')
  + '\n</urlset>\n';
await writeFile('dist/sitemap.xml', sitemap);
console.log(`Prerendered ${routes.length} public routes, a 404 page, and the sitemap.`);
