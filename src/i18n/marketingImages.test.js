import { describe, expect, test } from 'vitest';
import { SUPPORTED_LANGUAGES } from './languages';
import { MARKETING_IMAGE_KEYS, getHeroPoster, getMarketingImage, resolveMarketingImageSource } from './marketingImages';

const expectedKeys = [
  'global-supply',
  'lightweight-shoe',
  'heavy-duty-boot',
  'manufacturing-warehousing',
  'manufacturing-process',
  'quality-control',
  'compliance-documents',
  'customization-cooperation',
];

describe('localized marketing image registry', () => {
  test('resolves every scoped poster for every supported language', () => {
    expect(MARKETING_IMAGE_KEYS).toEqual(expectedKeys);

    for (const { code } of SUPPORTED_LANGUAGES) {
      for (const key of expectedKeys) {
        const result = getMarketingImage(key, code);
        expect(result, `${key}/${code}`).toMatchObject({ altKey: `marketingImages.${key}` });
        expect(result.src, `${key}/${code}`).toBeTruthy();
        if (code !== 'en') expect(result.src).toContain(`.${code}.svg`);
      }
    }
  });

  test('falls back to English for an unsupported language', () => {
    expect(getMarketingImage('global-supply', 'fr')).toEqual(getMarketingImage('global-supply', 'en'));
    expect(getHeroPoster('fr')).toBe(getHeroPoster('en'));
  });

  test('falls back to English when a supported localized asset is missing', () => {
    const sources = {
      '../assets/localized-marketing/global-supply/global-supply.zh.svg': '/global.zh.svg',
    };
    expect(resolveMarketingImageSource('global-supply', 'zh', sources)).toBe('/global.zh.svg');
    expect(resolveMarketingImageSource('global-supply', 'ar', sources)).toContain('global-footwear-supply-partner-banner-gaomi.png');
  });

  test('returns null for an unknown poster and keeps catalogue assets out of scope', () => {
    expect(getMarketingImage('product-gallery', 'zh')).toBeNull();
    const serialized = JSON.stringify(expectedKeys.map((key) => getMarketingImage(key, 'zh')));
    expect(serialized).not.toContain('/catalogue/');
  });

  test('uses one language-neutral hero poster for all languages', () => {
    const posters = SUPPORTED_LANGUAGES.map(({ code }) => getHeroPoster(code));
    expect(new Set(posters).size).toBe(1);
    expect(posters[0]).toContain('hero.language-neutral.svg');
  });
});
