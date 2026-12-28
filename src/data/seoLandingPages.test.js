import { describe, expect, test } from 'vitest';
import { getLandingPage, selectLandingProducts } from './seoLandingPages';

const products = [
  { id: '001', name: 'Steel Toe Work Shoe', function: 'STEEL TOE CAP + PUNCTURE', tags: ['industrial'] },
  { id: '002', name: 'Electrical Safety Shoe', function: '6KV ELECTRICAL INSULATION + PROTECTIVE TOE', tags: ['insulation'] },
  { id: '003', name: 'Black Work Shoe', function: 'IMPACT / PUNCTURE', tags: ['steel-look'] },
  { id: '004', name: 'Winter boot', function: 'THERMALLY INSULATED / NO ELECTRICAL INSULATION' },
  { id: '005', name: 'Composite work shoe', function: 'WITHOUT STEEL TOE' },
];

describe('SEO landing page data', () => {
  test('selects steel-toe products only from explicit catalogue wording', () => {
    expect(selectLandingProducts(products, 'steel-toe').map((item) => item.id)).toEqual(['001']);
  });

  test('selects electrical products from explicit insulation fields', () => {
    expect(selectLandingProducts(products, 'electrical-insulation').map((item) => item.id)).toEqual(['002']);
  });

  test('rejects thermal insulation, electrical negation and explicit no-steel constructions', () => {
    expect(selectLandingProducts(products, 'electrical-insulation').map((item) => item.id)).toEqual(['002']);
    expect(selectLandingProducts(products, 'steel-toe').map((item) => item.id)).toEqual(['001']);
  });

  test('returns Chinese content and controlled English fallback', () => {
    expect(getLandingPage('manufacturer', 'zh').h1).toContain('劳保鞋厂家');
    expect(getLandingPage('manufacturer', 'de').h1).toBe(getLandingPage('manufacturer', 'en').h1);
  });
});
