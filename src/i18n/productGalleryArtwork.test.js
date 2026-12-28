import { describe, expect, test } from 'vitest';
import { SUPPORTED_LANGUAGES } from './languages';
import { PRODUCT_GALLERY_INVENTORY } from '../data/productGalleryInventory';
import { getProductGalleryArtwork } from './productGalleryArtwork';

describe('product gallery artwork localization', () => {
  test('resolves complete bounded artwork for every localized asset and language', () => {
    const localizedFiles = Object.entries(PRODUCT_GALLERY_INVENTORY)
      .filter(([, classification]) => classification === 'localized')
      .map(([filename]) => filename);

    expect(localizedFiles.length).toBeGreaterThan(100);
    for (const filename of localizedFiles) {
      for (const { code } of SUPPORTED_LANGUAGES) {
        const artwork = getProductGalleryArtwork(filename, code);
        expect(artwork, `${filename}/${code}`).not.toBeNull();
        expect(artwork.direction).toBe(code === 'ar' ? 'rtl' : 'ltr');
        expect(artwork.regions.length).toBeGreaterThan(0);
        for (const region of artwork.regions) {
          expect(region.x).toBeGreaterThanOrEqual(0);
          expect(region.y).toBeGreaterThanOrEqual(0);
          expect(region.x + region.width).toBeLessThanOrEqual(100);
          expect(region.y + region.height).toBeLessThanOrEqual(100);
          if (!region.maskOnly) expect(region.text.join(' ').trim()).not.toBe('');
        }
      }
    }
  });

  test('replaces Chinese source copy with English rather than passing it through', () => {
    const artwork = getProductGalleryArtwork('005-gallery-anti-slip-outsole.jpg', 'en');

    expect(artwork.regions[0].text.join(' ')).toMatch(/slip|traction/i);
    expect(artwork.regions[0].text.join(' ')).not.toMatch(/[\u3400-\u9fff]/u);
  });

  test('normalizes unsupported languages to English and leaves photos untouched', () => {
    expect(getProductGalleryArtwork('005-gallery-anti-slip-outsole.jpg', 'xx'))
      .toEqual(getProductGalleryArtwork('005-gallery-anti-slip-outsole.jpg', 'en'));
    expect(getProductGalleryArtwork('001-gallery-on-foot.jpg', 'de')).toBeNull();
  });

  test('keeps a neutral mask when an injected translation is missing', () => {
    const artwork = getProductGalleryArtwork('005-gallery-anti-slip-outsole.jpg', 'de', {});

    expect(artwork.regions[0].masked).toBe(true);
    expect(artwork.regions[0].text).toEqual([]);
  });

  test('uses four non-overlapping caption cells for feature-grid artwork', () => {
    const artwork = getProductGalleryArtwork('012-gallery-four-feature-grid.jpg', 'en');
    expect(artwork.regions.map(({ x, y, width, height }) => ({ x, y, width, height }))).toEqual([
      { x: 0, y: 0, width: 50, height: 18 },
      { x: 50, y: 0, width: 50, height: 18 },
      { x: 0, y: 50, width: 50, height: 18 },
      { x: 50, y: 50, width: 50, height: 18 },
    ]);
  });

  test('adds asset-specific masks for technical cards and protection sidebars', () => {
    const technicalCard = getProductGalleryArtwork('006-gallery-kevlar-midsole.jpg', 'it');
    const protectionSidebar = getProductGalleryArtwork('004-gallery-ultimate-protection.jpg', 'vi');
    expect(technicalCard.regions.some((region) => region.maskOnly && region.y >= 70)).toBe(true);
    expect(protectionSidebar.regions.some((region) => region.x === 0 && region.y >= 20 && region.width <= 35)).toBe(true);
  });
});
