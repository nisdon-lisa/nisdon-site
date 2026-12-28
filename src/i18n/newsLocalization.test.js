import { describe, expect, it } from 'vitest';
import { newsArticles } from '../data/newsArticles';
import { getNewsUi, localizeNewsArticle } from './newsLocalization';

describe('news localization', () => {
  it('keeps English article records unchanged', () => {
    expect(localizeNewsArticle(newsArticles[0], 'en')).toBe(newsArticles[0]);
  });

  it('localizes every news article and article body in all non-English languages', () => {
    ['zh', 'ar', 'vi', 'de', 'pl', 'km', 'it'].forEach((language) => {
      const ui = getNewsUi(language);
      expect(ui.heroTitle, `${language}/heroTitle`).toBeTruthy();
      expect(ui.heroTitle, `${language}/heroTitle`).not.toContain('Safety footwear insights');
      newsArticles.forEach((article) => {
        const localized = localizeNewsArticle(article, language);
        expect(localized.title, `${language}/${article.slug}/title`).not.toBe(article.title);
        expect(localized.summary, `${language}/${article.slug}/summary`).not.toBe(article.summary);
        if (article.category !== 'oem-odm') expect(localized.categoryLabel, `${language}/${article.slug}/category`).not.toBe(article.categoryLabel);
        expect(localized.readTime, `${language}/${article.slug}/readTime`).not.toBe(article.readTime);
        expect(localized.sections).toHaveLength(3);
        expect(localized.sections[0].title).not.toBe(article.sections[0].title);
        expect(localized.sections.flatMap((section) => section.paragraphs).join(' ')).not.toContain(article.sections[0].paragraphs[0]);
        expect(localized.takeaways).toHaveLength(3);
      });
    });
  });

  it('uses right-to-left presentation for Arabic only', () => {
    expect(getNewsUi('ar').direction).toBe('rtl');
    expect(getNewsUi('de').direction).toBe('ltr');
  });
});
