import { describe, expect, test } from 'vitest';
import { LANGUAGES, POSTER_COPY } from './copy';
import { POSTER_LAYOUTS, renderHero, renderPoster } from './render.mjs';

describe('marketing poster renderer', () => {
  test('defines complete copy for every poster and non-English language', () => {
    expect(LANGUAGES).toEqual(['zh', 'ar', 'vi', 'de', 'pl', 'km', 'it']);
    expect(Object.keys(POSTER_COPY)).toEqual(Object.keys(POSTER_LAYOUTS));
    for (const [key, translations] of Object.entries(POSTER_COPY)) {
      for (const language of LANGUAGES) {
        expect(translations[language], `${key}/${language}`).toMatchObject({ title: expect.any(Array) });
        expect(translations[language].title.join('')).not.toBe('');
      }
    }
  });

  test('renders a self-contained localized SVG with fixed dimensions', () => {
    const svg = renderPoster('global-supply', 'zh');
    expect(svg).toContain('viewBox="0 0 1672 941"');
    expect(svg).toContain('href="data:image/png;base64,');
    expect(svg).not.toContain('/localized-marketing/bases/');
    expect(svg).toContain('全球安全鞋供应伙伴');
    expect(svg).toContain('lang="zh"');
  });

  test('marks Arabic copy as right-to-left and escapes unsafe characters', () => {
    const svg = renderPoster('customization-cooperation', 'ar');
    expect(svg).toContain('direction="rtl"');
    expect(svg).not.toContain('CUSTOMIZATION & COOPERATION');
    expect(svg).toContain('&amp;');
  });

  test('keeps Arabic global copy inside the right edge and reduces long German shoe headlines', () => {
    const arabic = renderPoster('global-supply', 'ar');
    const german = renderPoster('lightweight-shoe', 'de');
    expect(arabic).toContain('x="1612" y="72"');
    expect(arabic).toContain('text-anchor="start" direction="rtl"');
    expect(german).not.toContain('font-size="64" font-weight="700"');
  });

  test('fully masks original English copy in localized variants', () => {
    expect(renderPoster('global-supply', 'zh')).not.toContain('opacity="0.98"');
    expect(renderPoster('quality-control', 'de')).not.toContain('opacity="0.98"');
  });

  test('renders a language-neutral hero cover at the original dimensions', () => {
    const svg = renderHero();
    expect(svg).toContain('viewBox="0 0 1672 941"');
    expect(svg).toContain('href="data:image/png;base64,');
    expect(svg).not.toContain('/localized-marketing/bases/');
    expect(svg).not.toContain('ENGINEERED FOR');
  });
});
