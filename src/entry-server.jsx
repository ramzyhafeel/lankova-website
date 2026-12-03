import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { seo, getSeoForPath } from './data/seo';
import { destinations } from './data/destinations';
import { packages } from './data/packages';

export const routes = [...new Set([
  ...Object.keys(seo.routes),
  ...destinations.map(({ slug }) => `/destinations/${slug}`),
  ...packages.map(({ slug }) => `/packages/${slug}`),
])];

export async function renderPage(path) {
  let renderError;
  const { prelude } = await prerender(
    <StaticRouter location={path}><App /></StaticRouter>,
    {
      // Emit completed Suspense boundaries inline, so static pages work without JS.
      progressiveChunkSize: Infinity,
      onError(error) { renderError = error; },
    },
  );
  if (renderError) throw renderError;
  const html = await new Response(prelude).text();
  return { html, metadata: getSeoForPath(path) };
}
