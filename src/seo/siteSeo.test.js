import { beforeEach, describe, expect, test } from 'vitest';
import { applySeoDocument, getSeoPage } from './siteSeo';

describe('site SEO metadata', () => {
  beforeEach(() => {
    document.head.querySelectorAll('[data-site-seo]').forEach((node) => node.remove());
  });

  test('returns unique bilingual metadata for a core landing route', () => {
    const english = getSeoPage('/steel-toe-safety-shoes', 'en');
    const chinese = getSeoPage('/steel-toe-safety-shoes', 'zh');

    expect(english.title).toContain('Steel Toe Safety Shoes');
    expect(chinese.title).toContain('钢包头劳保鞋');
    expect(english.canonicalPath).toBe('/steel-toe-safety-shoes');
  });

  test('applies canonical, Open Graph and one replaceable schema set', () => {
    const page = getSeoPage('/safety-shoes-manufacturer', 'en');
    applySeoDocument(page, 'https://www.nisdon.com');
    applySeoDocument(getSeoPage('/factory-tour', 'en'), 'https://www.nisdon.com');

    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.nisdon.com/factory-tour');
    expect(document.head.querySelector('meta[property="og:url"]')).toHaveAttribute('content', 'https://www.nisdon.com/factory-tour');
    expect(document.head.querySelectorAll('script[data-site-seo="schema"]')).toHaveLength(1);
  });

  test('marks the editor noindex and safely falls back for unknown routes', () => {
    expect(getSeoPage('/editor', 'en').robots).toBe('noindex,nofollow');
    expect(getSeoPage('/not-a-real-page', 'en').canonicalPath).toBe('/');
  });

  test('adds visible FAQ schema to landing pages and organization data to home', () => {
    const landing = getSeoPage('/safety-footwear-oem-odm', 'en');
    const home = getSeoPage('/', 'en');
    expect(landing.schemas.some((schema) => schema['@type'] === 'FAQPage')).toBe(true);
    expect(home.schemas.some((schema) => schema['@type'] === 'Organization')).toBe(true);
    expect(home.schemas.some((schema) => schema['@type'] === 'WebSite')).toBe(true);
  });
});
