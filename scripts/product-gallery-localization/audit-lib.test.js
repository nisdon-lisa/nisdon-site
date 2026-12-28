import { describe, expect, test } from 'vitest';
import { auditGalleryLocalization } from './audit-lib.mjs';

describe('product gallery localization audit', () => {
  test('reports missing gallery files and missing language copy', () => {
    const result = auditGalleryLocalization({
      products: [{ gallery: [{ image: 'present.jpg' }, { image: 'missing.jpg' }] }],
      files: ['present.jpg'],
      classify: () => 'localized',
      copy: { traction: { en: ['Grip'], de: [] } },
      languages: ['en', 'de'],
    });

    expect(result.issues).toContain('Missing gallery asset: missing.jpg');
    expect(result.issues).toContain('Missing translation: traction/de');
  });

  test('returns useful totals for a complete inventory', () => {
    const result = auditGalleryLocalization({
      products: [{ gallery: [{ image: 'localized.jpg' }, { image: 'photo.jpg' }] }],
      files: ['localized.jpg', 'photo.jpg'],
      classify: (filename) => filename === 'localized.jpg' ? 'localized' : 'photo',
      copy: { traction: { en: ['Grip'], de: ['Halt'] } },
      languages: ['en', 'de'],
    });

    expect(result.issues).toEqual([]);
    expect(result.totals).toEqual({ referenced: 2, localized: 1, photo: 1, physicalTextOnly: 0, languages: 2 });
  });
});
