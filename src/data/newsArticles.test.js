import { describe, expect, test } from 'vitest';
import { getNewsArticle, getRelatedNewsArticles, newsArticles, newsCategories } from './newsArticles';

describe('news article data', () => {
  test('provides six complete evergreen articles with unique routes', () => {
    expect(newsArticles).toHaveLength(6);
    expect(new Set(newsArticles.map((article) => article.slug)).size).toBe(6);
    const categoryIds = new Set(newsCategories.map((category) => category.id));

    newsArticles.forEach((article) => {
      ['slug', 'category', 'categoryLabel', 'date', 'readTime', 'title', 'summary', 'imageKey', 'imageAlt', 'seoTitle', 'seoDescription']
        .forEach((field) => expect(article[field], `${article.slug}.${field}`).toBeTruthy());
      expect(categoryIds.has(article.category)).toBe(true);
      expect(article.sections.length).toBeGreaterThanOrEqual(2);
      expect(article.takeaways.length).toBeGreaterThanOrEqual(3);
    });
  });

  test('looks up articles and prefers same-category related reading', () => {
    const article = getNewsArticle('steel-toe-vs-composite-toe');
    expect(article?.title).toMatch(/Steel toe caps vs composite toe caps/i);

    const related = getRelatedNewsArticles(article, 3);
    expect(related).toHaveLength(3);
    expect(related.some((item) => item.slug === article.slug)).toBe(false);
    expect(related[0].category).toBe(article.category);
  });

  test('derives realistic reading time from the current article copy', () => {
    expect(getNewsArticle('oem-odm-sampling-workflow').readTime).toBe('2 min read');
  });
});
