import { resolve } from 'node:path';
import { build } from 'vite';
import sirv from 'sirv';
import { prioritizeStyles } from './render-document.mjs';

// Build the same client used for deployment, but let Vite keep watching source
// files. Public assets still come from Vite, and dist/ stays independent.
export async function watchClient(server) {
  const assetsDir = '__local_assets';
  const outDir = resolve(server.config.root, '.cache/local-client');
  let current;
  const clients = new Set();
  let notifyReady;
  let failStartup;
  const ready = new Promise((resolveReady, rejectReady) => {
    notifyReady = resolveReady;
    failStartup = rejectReady;
  });

  const watcher = await build({
    root: server.config.root,
    configFile: server.config.configFile,
    mode: 'production',
    logLevel: 'error',
    esbuild: { jsxDev: false },
    define: { 'process.env.NODE_ENV': '"production"' },
    build: {
      assetsDir, outDir, copyPublicDir: false, emptyOutDir: false,
      sourcemap: false, watch: {},
    },
    plugins: [{
      name: 'lankova-live-client-output',
      writeBundle(_, bundle) {
        const updated = Boolean(current);
        const template = prioritizeStyles(String(bundle['index.html'].source))
          .replace('</body>', '<script async type="module" src="/@lankova/reload.js"></script></body>');
        const stylesheet = template.match(/<link rel="stylesheet"[^>]+href="([^"]+)"/)?.[1];
        const css = stylesheet && bundle[stylesheet.slice(1)]?.source;
        current = { template, css, pages: new Map() };
        notifyReady();
        if (updated) for (const client of clients) client.write('event: reload\ndata: ready\n\n');
      },
    }],
  });

  watcher.on('event', event => {
    if (event.code === 'BUNDLE_END') void event.result.close();
    if (event.code === 'ERROR') {
      failStartup(event.error);
      server.config.logger.error(event.error.message);
    }
  });
  server.httpServer?.once('close', () => { void watcher.close(); });
  try {
    await ready;
  } catch (error) {
    await watcher.close();
    throw error;
  }

  server.middlewares.use('/' + assetsDir, sirv(resolve(outDir, assetsDir), { dev: true, etag: true }));
  server.middlewares.use('/@lankova/changes', (_request, response) => {
    response.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
    });
    response.write(': connected\n\n');
    clients.add(response);
    response.on('close', () => clients.delete(response));
  });
  server.middlewares.use('/@lankova/reload.js', (_request, response) => {
    response.setHeader('Content-Type', 'text/javascript');
    response.end("const events = new EventSource('/@lankova/changes'); events.addEventListener('reload', () => location.reload());");
  });
  return () => current;
}
