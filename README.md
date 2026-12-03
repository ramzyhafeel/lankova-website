# Lankova Travel & Tours

React 19 + Vite site for Lankova. The production build generates static HTML for every public route, then React hydrates the controls in the browser.

## Run locally

Run `npm install` once. Then run `npm start` to build and serve the optimized site at **http://localhost:5173/**. Use this URL for Lighthouse. Restart this command after source changes to refresh the preview.

For editing with hot reload, run `npm run dev` in a separate terminal and open **http://localhost:5174/**. Both servers can run together.

## Build and check

```sh
npm run build
npm run check:build
```

The build outputs 42 current routes, page-specific metadata, structured data, a sitemap, and a noindex 404 page. New routes in the SEO/data configuration are included automatically.

`dist/` is the deployable static site. Vercel uses `cleanUrls` to serve the generated .html files at the existing extensionless URLs. Missing URLs use the generated 404 page. No server runtime is required.

## Repeat the audit

With the production preview running in a separate terminal:

```sh
npx --yes lighthouse@13.6.0 http://localhost:5173/ --only-categories=performance,seo,accessibility,best-practices --output=json --output=html --output-path=.cache/lighthouse-mobile-chrome
npx --yes lighthouse@13.6.0 http://localhost:5173/ --preset=desktop --only-categories=performance,seo,accessibility,best-practices --output=json --output=html --output-path=.cache/lighthouse-desktop-chrome
```

These commands use an isolated normal Chrome window. Add `--chrome-flags="--headless=new"` for headless checks. Run audits sequentially after the build completes. Preserve results and compare the same browser, machine, throttling and cache settings.

Scores vary with the test environment and hosting. A known [Lighthouse/Chrome headless presentation issue](https://github.com/GoogleChrome/lighthouse/issues/17148) can also delay paint in some runs; a normal Chrome cross-check is diagnostic, not a guarantee of a public PageSpeed score. A Lighthouse SEO score checks technical basics and does not guarantee search rankings.

## Loading behavior

- Existing Pexels travel photos are served as local responsive WebP files; source URLs are recorded in public/images/travel/sources.json.
- The first scenic image and package thumbnails use responsive AVIF with WebP fallbacks.
- Fonts are local WOFF2 files; their OFL licenses are in `public/fonts/`.
- The mobile hero stays static and decorative mobile animations are reduced.
- Offscreen sections retain their full HTML and hydrate as they approach the viewport. Internal navigation and keyboard/pointer intent also release deferred loading.
- Booking modals load when opened.
- TripAdvisor uses a lightweight review link rather than injecting a remote widget.
- Returning home restores its title, canonical URL, robots directives, and structured data.

Vite's [production deployment guide](https://vite.dev/guide/static-deploy.html) describes the build/preview distinction.
