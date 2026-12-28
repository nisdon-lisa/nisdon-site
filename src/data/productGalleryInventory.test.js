import { describe, expect, test } from 'vitest';
import { defaultContent } from './siteContent';
import { PRODUCT_GALLERY_INVENTORY, collectReferencedGalleryFiles } from './productGalleryInventory';

const productAssets = import.meta.glob('../assets/catalogue/products/*.{jpg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const availableFilenames = Object.keys(productAssets)
  .map((path) => path.split('/').at(-1))
  .sort();

describe('product gallery localization inventory', () => {
  test('classifies every referenced gallery asset exactly once without stale entries', () => {
    const referenced = collectReferencedGalleryFiles(defaultContent.products, availableFilenames);

    expect(referenced).toHaveLength(364);
    expect(referenced).toContain('002-main-pair.jpg');
    expect(referenced).toContain('007-main.jpg');
    expect(referenced).not.toContain('002-gallery-insulation-test.jpg');
    expect(Object.keys(PRODUCT_GALLERY_INVENTORY).sort()).toEqual(referenced);
    expect(new Set(Object.keys(PRODUCT_GALLERY_INVENTORY)).size).toBe(referenced.length);
  });

  test('uses only the approved classifications and identifies localized artwork', () => {
    const classifications = Object.values(PRODUCT_GALLERY_INVENTORY);

    expect(classifications.every((value) => ['photo', 'localized', 'physical-text-only'].includes(value))).toBe(true);
    expect(classifications).toContain('photo');
    expect(classifications).toContain('localized');
    expect(classifications).toContain('physical-text-only');
    expect(PRODUCT_GALLERY_INVENTORY['007-main.jpg']).toBe('physical-text-only');
  });
});
