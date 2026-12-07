import compression from 'compression';
import { watchClient } from './watch-client.mjs';
import { renderDocument } from './render-document.mjs';

// Keep the editable site on the same rendering path as the static build.
// In debug mode, Vite serves source modules with React Fast Refresh.
export function devPages() {
  let currentClient;
  return {
    name: 'lankova-dev-pages',
    apply: 'serve',
    config() {
      // Keep source modules debuggable; ship compact prebundled vendor code.
      return { optimizeDeps: { esbuildOptions: { minify: true } } };
    },
    async configureServer(server) {
      server.middlewares.use(compression());
      if (server.config.mode !== 'debug') currentClient = await watchClient(server);
    },
    handleHotUpdate() {
      // The bundle watcher reloads the page once the replacement is available.
      if (currentClient) return [];
    },
    transformIndexHtml: {
      order: 'post',
      async handler(template, context) {
        if (!context.server) return template;
        const { renderPage, routes } = await context.server.ssrLoadModule('/src/entry-server.jsx');
        const pathname = new URL(context.originalUrl || context.path, 'http://localhost').pathname;
        const requested = pathname === '/index.html' ? '/' : pathname.replace(/\/$/, '') || '/';
        const route = routes.includes(requested) ? requested : '/404';
        if (!currentClient) return renderDocument(template, route, await renderPage(route));

        const client = currentClient();
        if (!client.pages.has(route)) {
          client.pages.set(route, renderDocument(client.template, route, await renderPage(route), client.css));
        }
        return client.pages.get(route);
      },
    },
  };
}
