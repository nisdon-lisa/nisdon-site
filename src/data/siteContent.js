import baseCatalogue from './catalogue.json';
import { enhanceCatalogue } from './catalogueEnhancements';
import { CONTENT_SCHEMA_VERSION } from '../cms/contentStore';

const catalogue = enhanceCatalogue(baseCatalogue);

export const defaultCategories = [
  { id: 'all', label: 'All products', labelZh: '全部产品', visible: true },
  { id: 'insulation', label: 'Electrical insulation', labelZh: '电绝缘安全鞋', visible: true },
  { id: 'anti-static', label: 'Anti-static', labelZh: '防静电安全鞋', visible: true },
  { id: 'heat-resistant', label: 'Heat resistant', labelZh: '耐高温安全鞋', visible: true },
  { id: 'rubber-outsole', label: 'Rubber outsole', labelZh: '橡胶底系列', visible: true },
  { id: 'pu-outsole', label: 'Injected PU outsole', labelZh: '注塑 PU 底系列', visible: true },
  { id: 'eva-outsole', label: 'EVA outsole', labelZh: 'EVA 底系列', visible: true },
];

export const defaultSiteContent = {
  brand: {
    name: 'NISDON',
    descriptor: 'Safety Footwear Manufacturer',
  },
  hero: {
    eyebrow: 'NISDON / SAFETY FOOTWEAR 2026',
    title: 'Protection engineered for every working step.',
    titleZh: '专业防护，伴你走好每一步。',
    copy: 'Explore 207 catalogue styles across insulated, anti-static, heat-resistant and everyday impact-and-puncture protection configurations.',
    image: 'page-01.jpg',
  },
  about: {
    eyebrow: 'MANUFACTURING PARTNER',
    title: 'A complete safety-footwear range for global buyers.',
    copy: 'NISDON supports OEM and ODM projects with a broad product selection, practical configuration dialogue and export-focused service from Gaomi, Shandong, China.',
    image: 'page-03.jpg',
  },
  catalogue: {
    eyebrow: '2026 PRODUCT CATALOGUE',
    title: 'Find the right footwear by protection and outsole.',
    copy: 'Products follow the exact order of the current catalogue. Use filters to narrow the collection, then open a model for its listed configuration.',
  },
  safetyFeatures: {
    eyebrow: 'WORKPLACE PROTECTION',
    title: 'Safety footwear solutions for demanding work',
    copy: 'Explore labour-protection footwear by workplace risk, required function and outsole construction.',
    items: [
      { id: 'impact-puncture', title: 'Impact & puncture protection', keywords: 'SAFETY SHOES · STEEL TOE · PUNCTURE RESISTANT · WORK SHOES', copy: 'Everyday industrial footwear options designed around impact- and puncture-protection configurations for construction, warehousing and general factory work.' },
      { id: 'electrical-insulation', title: 'Electrical insulation footwear', keywords: 'ELECTRICAL SAFETY SHOES · INSULATED FOOTWEAR · 6KV · PPE', copy: 'Catalogue-listed insulation configurations for electrical maintenance and controlled industrial environments. Confirm the required voltage configuration before ordering.' },
      { id: 'anti-static', title: 'Anti-static safety footwear', keywords: 'ANTI-STATIC SHOES · ESD WORK SHOES · INDUSTRIAL PPE · SAFETY FOOTWEAR', copy: 'Anti-static catalogue options for electronics production, assembly and workplaces where static-control requirements must be matched to the correct configuration.' },
      { id: 'heat-resistant', title: 'Heat-resistant safety footwear', keywords: 'HEAT-RESISTANT SHOES · HIGH-TEMPERATURE OUTSOLE · WORK BOOTS · PPE', copy: 'Heat-resistant outsole options for metalworking and high-temperature operations. Confirm temperature, duration and test requirements for each project.' },
    ],
  },
  services: [
    { title: 'OEM & ODM', copy: 'Discuss colours, materials, branding, sizing and packaging around your market.' },
    { title: 'Configuration matching', copy: 'Start with the work environment and match the required construction and outsole.' },
    { title: 'Export support', copy: 'Coordinate sampling, order preparation and commercial documentation with an export-focused team.' },
  ],
  contact: {
    eyebrow: 'START A PROJECT',
    title: 'Tell us what your market needs.',
    copy: 'Share the product number, target configuration, quantity and destination market for a focused quotation discussion.',
    name: 'NISDON Export Sales',
    phone: '+86 15653688833',
    email: 'sales@nisdon.com',
    market: 'Global Market / OEM & ODM',
    location: 'No. 5, 2603, Shuguang Road (North), Gaomi City, Shandong, China',
    image: 'page-32.jpg',
  },
};

export const defaultContent = {
  version: CONTENT_SCHEMA_VERSION,
  products: catalogue,
  categories: defaultCategories,
  site: defaultSiteContent,
};

