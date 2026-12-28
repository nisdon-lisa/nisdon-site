import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';

describe('crawl assets', () => {
  test('publishes all core SEO routes and excludes the editor', () => {
    const sitemap = readFileSync('public/sitemap.xml', 'utf8');
    const robots = readFileSync('public/robots.txt', 'utf8');
    for (const route of ['/factory-tour', '/safety-shoes-manufacturer', '/steel-toe-safety-shoes', '/electrical-insulation-safety-shoes', '/safety-footwear-oem-odm']) expect(sitemap).toContain(route);
    expect(sitemap).not.toContain('/editor');
    expect(robots).toContain('Disallow: /editor');
    expect(robots).toContain('Sitemap:');
    expect(sitemap).toContain('https://nisdon.com/');
    expect(sitemap).not.toContain('https://www.nisdon.com');
  });

  test('build pipeline emits route-specific static SEO entry documents', () => {
    const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));
    const generator = readFileSync('scripts/generate-static-seo.mjs', 'utf8');
    expect(packageJson.scripts.build).toContain('generate-static-seo.mjs');
    expect(generator).toContain('CORE_SEO_PATHS');
    expect(generator).toContain('og:title');
    expect(generator).toContain('<noscript>');
  });
});
