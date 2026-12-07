export function prioritizeStyles(builtTemplate) {
  const stylesheets = builtTemplate.match(/<link rel="stylesheet"[^>]*>/g) ?? [];
  return builtTemplate
    .replace(/<link rel="stylesheet"[^>]*>/g, '')
    .replace(/<meta charset="UTF-8"\s*\/?>/i, (charset) => [charset, ...stylesheets].join('\n  '));
}

export const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

export function renderDocument(template, route, { html, metadata }, homepageCss) {
  if (!metadata.title || !metadata.description || (route !== '/404' && metadata.robots.includes('noindex'))) {
    throw new Error(`Missing indexable metadata for ${route}`);
  }
  let page = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(metadata.title)}</title>`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${escape(metadata.canonical)}" />`)
    .replace(/<script type="application\/ld\+json" id="jsonld-route">[\s\S]*?<\/script>/,
      `<script type="application/ld+json" id="jsonld-route">${JSON.stringify(metadata.jsonLd).replaceAll('<', '\\u003c')}</script>`)
    .replace('<div id="root"></div>', `<div id="root" data-prerendered="${escape(route)}">${html}</div>`)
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
  // On the landing page, delivering the small compressed stylesheet with the
  // document saves a render-blocking round trip on a cold connection.
  if (route === '/' && homepageCss) {
    page = page.replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + homepageCss + '</style>');
  }
  if (route !== '/') {
    page = page.replace(/<!-- Preload LCP Hero Image -->[\s\S]*?<!-- Agentic Resource Discovery -->/,
      '<!-- Agentic Resource Discovery -->');
  }
  return page;
}
