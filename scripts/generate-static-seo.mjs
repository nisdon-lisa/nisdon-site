import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CORE_SEO_PATHS, getSeoPage } from '../src/seo/siteSeo.js';
import { PRODUCTION_ORIGIN } from '../src/seo/siteConfig.js';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, 'dist');
const shell = await readFile(join(dist, 'index.html'), 'utf8');
const catalogue = JSON.parse(await readFile(join(root, 'src/data/catalogue.json'), 'utf8'));
const publicPaths = ['/products', '/about', '/quality', '/news', '/faq', '/contact', ...CORE_SEO_PATHS];
const productPaths = catalogue.map((product) => `/products/${product.id}`);
const escape = (value = '') => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function render(path) {
  const product = path.startsWith('/products/') ? catalogue.find((item) => `/products/${item.id}` === path) : null;
  const page = getSeoPage(path, 'en', { product, products: catalogue });
  const canonical = `${PRODUCTION_ORIGIN}${page.canonicalPath}`;
  const absoluteSchemas = (page.schemas ?? []).map((item) => {
    const copy = structuredClone(item);
    if (copy.url?.startsWith('/')) copy.url = `${PRODUCTION_ORIGIN}${copy.url}`;
    copy.itemListElement?.forEach((entry) => { if (entry.url?.startsWith('/')) entry.url = `${PRODUCTION_ORIGIN}${entry.url}`; });
    return copy;
  });
  const schema = JSON.stringify(absoluteSchemas).replaceAll('<', '\\u003c');
  const tags = `<link rel="canonical" href="${canonical}"><meta name="description" content="${escape(page.description)}"><meta name="robots" content="${page.robots}"><meta property="og:title" content="${escape(page.title)}"><meta property="og:description" content="${escape(page.description)}"><meta property="og:type" content="website"><meta property="og:url" content="${canonical}"><script type="application/ld+json">${schema}</script>`;
  const fallback = `<noscript><main><h1>${escape(page.title.replace(/ \| NISDON$/, ''))}</h1><p>${escape(page.description)}</p><p><a href="/contact">Contact NISDON</a></p></main></noscript>`;
  return shell.replace(/<title>.*?<\/title>/s, `<title>${escape(page.title)}</title>`).replace('</head>', `${tags}</head>`).replace('<body>', `<body>${fallback}`);
}

for (const path of [...publicPaths, ...productPaths]) {
  const target = join(dist, path.slice(1), 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, render(path));
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', ...publicPaths, ...productPaths].map((path) => `  <url><loc>${PRODUCTION_ORIGIN}${path}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(join(dist, 'sitemap.xml'), sitemap);
