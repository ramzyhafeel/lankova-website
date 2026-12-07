import { escape, prioritizeStyles, renderDocument } from './render-document.mjs';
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
const template = prioritizeStyles(await readFile('dist/index.html', 'utf8'));
const stylesheet = template.match(/<link rel="stylesheet"[^>]+href="([^"]+)"/)?.[1];
const homepageCss = stylesheet ? await readFile('dist' + stylesheet, 'utf8') : undefined;
for (const route of [...routes, '/404']) {
  const page = renderDocument(template, route, await renderPage(route), homepageCss);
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
