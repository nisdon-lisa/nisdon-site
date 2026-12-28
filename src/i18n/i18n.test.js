import { describe, expect, test } from 'vitest';
import { createTranslator } from './index';
import { DEFAULT_LANGUAGE, getTextDirection, isSupportedLanguage, SUPPORTED_LANGUAGES } from './languages';
import { translations } from './translations';

describe('website i18n', () => {
  test('defines the approved eight languages in order', () => {
    expect(SUPPORTED_LANGUAGES.map(({ code }) => code)).toEqual(['en', 'zh', 'ar', 'vi', 'de', 'pl', 'km', 'it']);
    expect(DEFAULT_LANGUAGE).toBe('en');
  });

  test('validates language codes and Arabic direction', () => {
    expect(isSupportedLanguage('km')).toBe(true);
    expect(isSupportedLanguage('xx')).toBe(false);
    expect(getTextDirection('ar')).toBe('rtl');
    expect(getTextDirection('de')).toBe('ltr');
  });

  test('translates, interpolates, falls back to English, and hides unknown keys', () => {
    const de = createTranslator('de');
    expect(de('header.nav.home')).toBe('Startseite');
    expect(de('catalogue.resultCount', { start: 1, end: 24, count: 207 })).toBe('1–24 von 207');
    expect(de('test.englishOnly')).toBe('English fallback');
    expect(de('missing.key')).toBe('');
  });

  test('every locale defines every public interface key', () => {
    const englishKeys = Object.keys(translations.en);
    SUPPORTED_LANGUAGES.filter(({ code }) => code !== 'en').forEach(({ code }) => {
      expect(Object.keys(translations[code])).toEqual(expect.arrayContaining(englishKeys));
    });
  });

  test('FAQ interface is genuinely localized in representative languages', () => {
    expect(createTranslator('zh')('faq.item.customization.question')).toContain('定制');
    expect(createTranslator('ar')('faq.form.submit')).not.toBe(createTranslator('en')('faq.form.submit'));
    expect(createTranslator('de')('faq.topic.professional')).not.toBe(createTranslator('en')('faq.topic.professional'));
    expect(createTranslator('km')('faq.status.success')).not.toBe(createTranslator('en')('faq.status.success'));
  });

  test('every non-English locale fully translates homepage marketing labels and story details', () => {
    const keys = [
      'home.heroEyebrow', 'home.catalogue', 'home.styles', 'home.factoryKicker',
      'home.workKicker', 'home.workCopy', 'home.capabilityKicker', 'home.capabilityCopy', 'home.contactKicker',
      'home.brand.label', 'home.brand.impact', 'home.brand.puncture', 'home.brand.insulation', 'home.brand.antistatic', 'home.brand.heat',
      ...Array.from({ length: 6 }, (_, index) => [
        `story.${index + 1}.eyebrow`,
        `story.${index + 1}.point1`,
        `story.${index + 1}.point2`,
        `story.${index + 1}.point3`,
      ]).flat(),
    ];

    SUPPORTED_LANGUAGES.filter(({ code }) => code !== 'en').forEach(({ code }) => {
      keys.forEach((key) => {
        expect(translations[code][key], `${code}/${key}`).toBeTruthy();
        expect(translations[code][key], `${code}/${key}`).not.toBe(translations.en[key]);
      });
    });
  });

  test('homepage marketing copy never falls back to English in non-English locales', () => {
    const homepageKeys = Object.keys(translations.en).filter((key) => key.startsWith('home.'));
    const englishFallbacks = Object.fromEntries(SUPPORTED_LANGUAGES
      .filter(({ code }) => code !== 'en')
      .map(({ code }) => [code, homepageKeys.filter((key) => translations[code][key] === translations.en[key])])
      .filter(([, keys]) => keys.length));
    expect(englishFallbacks).toEqual({});
  });

  test('inquiry page interface never falls back to English in non-English locales', () => {
    const inquiryKeys = Object.keys(translations.en).filter((key) => key.startsWith('inquiry.'));
    expect(inquiryKeys.length).toBeGreaterThan(20);
    const englishFallbacks = Object.fromEntries(SUPPORTED_LANGUAGES
      .filter(({ code }) => code !== 'en')
      .map(({ code }) => [code, inquiryKeys.filter((key) => translations[code][key] === translations.en[key])])
      .filter(([, keys]) => keys.length));
    expect(englishFallbacks).toEqual({});
  });

  test('about production-line content never falls back to English in non-English locales', () => {
    const productionKeys = Object.keys(translations.en).filter((key) => key.startsWith('about.production.'));
    expect(productionKeys).toHaveLength(13);
    const englishFallbacks = Object.fromEntries(SUPPORTED_LANGUAGES
      .filter(({ code }) => code !== 'en')
      .map(({ code }) => [code, productionKeys.filter((key) => translations[code][key] === translations.en[key])])
      .filter(([, keys]) => keys.length));
    expect(englishFallbacks).toEqual({});
  });

  test('catalogue controls and categories never fall back to English in non-English locales', () => {
    const keys = Object.keys(translations.en).filter((key) => key.startsWith('catalogue.') || key.startsWith('categories.'));
    expect(keys.length).toBeGreaterThan(20);
    const englishFallbacks = Object.fromEntries(SUPPORTED_LANGUAGES
      .filter(({ code }) => code !== 'en')
      .map(({ code }) => [code, keys.filter((key) => translations[code][key] === translations.en[key])])
      .filter(([, fallbackKeys]) => fallbackKeys.length));
    expect(englishFallbacks).toEqual({});
  });
});
