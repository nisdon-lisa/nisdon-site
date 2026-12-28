import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, test } from 'vitest';

const cataloguePath = resolve(process.cwd(), 'src/data/catalogue.json');

describe('PowerPoint catalogue extraction', () => {
  test('produces every catalogue position in strict numeric order', () => {
    expect(existsSync(cataloguePath)).toBe(true);
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));

    expect(products).toHaveLength(207);
    expect(products.map((product) => product.id)).toEqual(
      Array.from({ length: 207 }, (_, index) => String(index + 1).padStart(3, '0')),
    );
  });

  test('keeps a unique image and complete catalogue fields for each position', () => {
    expect(existsSync(cataloguePath)).toBe(true);
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));

    expect(new Set(products.map((product) => product.image)).size).toBe(207);
    products.forEach((product) => {
      expect(product.model).toBe(product.id);
      expect(product.function.length).toBeGreaterThan(0);
      expect(product.material.length).toBeGreaterThan(0);
      expect(product.size).toBe('36-46');
      expect(product.tags.length).toBeGreaterThan(0);
    });
  });

  test('preserves the three catalogue open slots as editable placeholders', () => {
    expect(existsSync(cataloguePath)).toBe(true);
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const placeholders = products.filter((product) => product.isPlaceholder).map((product) => product.id);

    expect(placeholders).toEqual(['135', '144', '153']);
  });

  test('uses the reduced-scale replacement image for product 001', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '001');

    expect(product.image).toBe('001-shoe-90.png');
    expect(existsSync(resolve(process.cwd(), 'src/assets/catalogue/products/001-shoe-90.png'))).toBe(true);
  });
});
