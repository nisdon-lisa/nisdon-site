import { describe, expect, test } from 'vitest';
import { createTranslator } from '../i18n';
import { FAQ_ITEM_IDS, FAQ_ITEM_TOPICS, FAQ_TOPIC_IDS, getFaqItems, getFaqTopics } from './faqModel';

describe('FAQ content model', () => {
  test('defines 15 uniquely identified questions across six topics', () => {
    expect(FAQ_ITEM_IDS).toHaveLength(15);
    expect(new Set(FAQ_ITEM_IDS).size).toBe(15);
    expect(FAQ_TOPIC_IDS).toEqual(['all', 'products', 'samples', 'standards', 'production', 'professional']);
    FAQ_ITEM_IDS.forEach((id) => {
      expect(FAQ_ITEM_TOPICS[id]?.length).toBeGreaterThan(0);
      expect(FAQ_ITEM_TOPICS[id]).not.toContain('all');
    });
  });

  test.each(['en', 'zh', 'ar', 'vi', 'de', 'pl', 'km', 'it'])('%s exposes all localized questions and topics', (language) => {
    const t = createTranslator(language);
    const items = getFaqItems(t);
    const topics = getFaqTopics(t);
    expect(items).toHaveLength(15);
    expect(topics).toHaveLength(6);
    items.forEach((item) => {
      expect(item.question.trim()).not.toBe('');
      expect(item.answer.trim()).not.toBe('');
    });
  });

  test('professional English answers preserve technical distinctions and test-condition cautions', () => {
    const items = getFaqItems(createTranslator('en'));
    expect(items.find(({ id }) => id === 'toe-cap-types').answer).toMatch(/steel|composite|aluminium/i);
    expect(items.find(({ id }) => id === 'electrical-differences').answer).toMatch(/not.*interchangeable/i);
    expect(items.find(({ id }) => id === 'slip-resistance').answer).toMatch(/test|surface|environment/i);
  });
});
