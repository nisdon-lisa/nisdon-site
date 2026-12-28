export const FAQ_TOPIC_IDS = ['all', 'products', 'samples', 'standards', 'production', 'professional'];

export const FAQ_ITEM_IDS = [
  'customization', 'quotation', 'catalogue', 'moq', 'samples', 'standards', 'lead-time', 'quality', 'private-label', 'production-info',
  'toe-cap-types', 'puncture-resistance', 'slip-resistance', 'electrical-differences', 'fit-replacement',
];

export const FAQ_ITEM_TOPICS = {
  customization: ['products'], quotation: ['samples'], catalogue: ['products'], moq: ['products'], samples: ['samples'],
  standards: ['standards'], 'lead-time': ['production'], quality: ['standards'], 'private-label': ['products'], 'production-info': ['production'],
  'toe-cap-types': ['professional'], 'puncture-resistance': ['professional', 'standards'], 'slip-resistance': ['professional', 'standards'],
  'electrical-differences': ['professional', 'standards'], 'fit-replacement': ['professional'],
};

export const getFaqItems = (t) => FAQ_ITEM_IDS.map((id) => ({
  id,
  topics: FAQ_ITEM_TOPICS[id],
  question: t(`faq.item.${id}.question`),
  answer: t(`faq.item.${id}.answer`),
}));

export const getFaqTopics = (t) => FAQ_TOPIC_IDS.map((id) => ({ id, label: t(`faq.topic.${id}`) }));
