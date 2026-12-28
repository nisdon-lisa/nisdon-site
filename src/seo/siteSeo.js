import { getLandingPage, LANDING_ROUTES, selectLandingProducts } from '../data/seoLandingPages.js';
import { normalizePublicPath } from './siteConfig.js';

const localized = (en, zh, language) => language === 'zh' ? zh : en;

const corePages = {
  '/': {
    en: ['Safety Shoes Manufacturer & OEM Partner', 'NISDON manufactures safety footwear for global sourcing projects, with visible production, quality checks, packing and export support.'],
    zh: ['劳保鞋厂家与OEM合作伙伴', 'NISDON面向全球采购项目提供劳保鞋制造、生产过程、质量检查、包装与出口协作。'],
  },
  '/factory-tour': {
    en: ['Safety Footwear Factory Tour & Production Process', 'Tour the real NISDON safety footwear factory: material scanning, CNC cutting, outsole moulding, sole injection, boot assembly, lasting and heat setting.'],
    zh: ['劳保鞋工厂实景与生产流程', '查看NISDON劳保鞋工厂实拍：材料扫描、CNC裁切、鞋底模具、注塑成型、安全靴装配、拉帮与热定型。'],
  },
  '/safety-shoes-manufacturer': {
    en: ['Safety Shoes Manufacturer for Global Buyers', 'Work with a safety shoes manufacturer offering visible production, product configuration review, quality checkpoints and export coordination.'],
    zh: ['劳保鞋厂家｜面向全球采购商', '选择具备真实生产、产品配置确认、质量节点和出口协作能力的劳保鞋厂家。'],
  },
  '/steel-toe-safety-shoes': {
    en: ['Steel Toe Safety Shoes Manufacturer', 'Source steel toe safety shoes and work boots with catalogue-verified constructions, material options and OEM support.'],
    zh: ['钢包头劳保鞋厂家', '采购目录配置明确的钢包头劳保鞋与安全靴，并按需求确认材料、结构和OEM方案。'],
  },
  '/electrical-insulation-safety-shoes': {
    en: ['Electrical Insulation Safety Shoes', 'Review electrical insulation safety footwear configurations and confirm the model, documentation, market and workplace requirements before ordering.'],
    zh: ['电绝缘劳保鞋｜型号与资料需确认', '了解电绝缘劳保鞋配置；下单前须确认型号、检测资料、目标市场和具体工况要求。'],
  },
  '/safety-footwear-oem-odm': {
    en: ['Safety Footwear OEM & ODM Manufacturing', 'Develop custom safety footwear through requirement review, materials, colours, branding, samples, packaging and production coordination.'],
    zh: ['劳保鞋OEM/ODM定制制造', '通过需求评审、材料颜色、品牌、样品、包装和生产协作开发定制劳保鞋。'],
  },
};

const standardPages = {
  '/about': ['About NISDON Safety Footwear Manufacturer', '关于NISDON劳保鞋厂家', 'Learn about NISDON safety footwear manufacturing, material storage, finished-batch staging, palletised export loading and OEM/ODM support for global buyers.', '了解NISDON劳保鞋制造、鞋材仓储、成品批次管理、托盘出口装车及面向全球采购商的OEM/ODM支持。'],
  '/products': ['Safety Footwear Catalogue', '劳保鞋产品目录'],
  '/quality': ['Safety Footwear Quality Control & Inspection', '劳保鞋质量控制与检验', 'Review NISDON safety footwear quality control covering protective toe caps, finished-footwear inspection, batch organisation and pre-shipment checks.', '了解NISDON劳保鞋质量控制，包括防护包头评审、成鞋检验、批次管理与出货前检查。'],
  '/news': ['Safety Footwear Insights & Buyer Guides', '劳保鞋采购指南与动态', 'Practical safety footwear guidance on product selection, materials, OEM development, quality inspection and international buying.', '劳保鞋选型、材料、OEM开发、质量检查与国际采购指南。'],
  '/faq': ['Safety Footwear Sourcing FAQ', '劳保鞋采购常见问题'],
  '/contact': ['Contact NISDON Safety Footwear', '联系NISDON劳保鞋团队'],
};

const descriptionFallback = {
  en: 'NISDON safety footwear manufacturing, catalogue products, quality control and OEM/ODM sourcing support.',
  zh: 'NISDON劳保鞋制造、产品目录、质量控制与OEM/ODM采购协作。',
};

export function getSeoPage(path, language = 'en', context = {}) {
  const normalized = normalizePublicPath(path);
  if (normalized === '/editor') return { title: 'NISDON Editor', description: '', canonicalPath: '/editor', robots: 'noindex,nofollow', schemas: [] };
  const core = corePages[normalized];
  const standard = standardPages[normalized];
  const isProduct = /^\/products\/\d{3}$/.test(normalized) && context.product;
  const isNews = /^\/news\/[^/]+$/.test(normalized) && context.newsArticle;
  const canonicalPath = core || standard || isProduct || isNews ? normalized : '/';
  const title = core
    ? localized(core.en[0], core.zh[0], language)
    : isProduct ? (context.product.seoTitle || context.product.name)
      : isNews ? (context.newsArticle.seoTitle || context.newsArticle.title)
        : standard ? localized(standard[0], standard[1], language)
          : localized(corePages['/'].en[0], corePages['/'].zh[0], language);
  const description = core
    ? localized(core.en[1], core.zh[1], language)
    : isProduct ? (context.product.seoDescription || context.product.description || descriptionFallback.en)
      : isNews ? (context.newsArticle.seoDescription || context.newsArticle.summary || descriptionFallback.en)
        : standard?.[2] ? localized(standard[2], standard[3], language)
          : descriptionFallback[language === 'zh' ? 'zh' : 'en'];
  const pageKeywords = {
    '/about': 'About NISDON, Safety Footwear Manufacturer, Footwear Material Storage, Finished Shoe Staging, Export Pallet Loading, OEM Safety Shoes, ODM Work Footwear',
    '/factory-tour': 'Safety Footwear Factory Tour, Safety Shoes Production Process, CNC Footwear Cutting, Digital Material Scanning, Sole Injection, Boot Assembly, Upper Lasting, Outsole Heat Setting',
    '/quality': 'Safety Footwear Quality Control, Protective Toe Cap Inspection, Finished Footwear Inspection, Batch Control, Pre-shipment Inspection, Safety Shoes Quality Check',
  };
  const keywords = context.product?.seoKeywords || pageKeywords[normalized] || '';
  const schemas = [{
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    inLanguage: language === 'zh' ? 'zh-CN' : 'en',
  }];
  if (normalized === '/') {
    schemas.push({ '@context': 'https://schema.org', '@type': 'Organization', name: 'NISDON', url: '/', description });
    schemas.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'NISDON Safety Footwear', url: '/' });
  }
  const landingId = LANDING_ROUTES[normalized];
  if (landingId) {
    const landing = getLandingPage(landingId, language);
    schemas.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: landing.faq.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) });
    const items = selectLandingProducts(context.products || [], landingId).slice(0, 6);
    if (items.length) schemas.push({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, url: `/products/${item.id}` })) });
  }
  return { title: `${title} | NISDON`, description, keywords, canonicalPath, robots: 'index,follow', schemas };
}

const upsertMeta = (selector, attrs) => {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    element.dataset.siteSeo = 'meta';
    document.head.appendChild(element);
  }
  Object.entries(attrs).forEach(([name, value]) => element.setAttribute(name, value));
  return element;
};

export function applySeoDocument(page, origin = window.location.origin) {
  const base = origin.replace(/\/$/, '');
  const canonicalUrl = `${base}${page.canonicalPath}`;
  document.title = page.title;
  upsertMeta('meta[name="description"]', { name: 'description', content: page.description });
  if (page.keywords) upsertMeta('meta[name="keywords"]', { name: 'keywords', content: page.keywords });
  else document.head.querySelector('meta[name="keywords"]')?.remove();
  upsertMeta('meta[name="robots"]', { name: 'robots', content: page.robots });
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: page.title });
  upsertMeta('meta[property="og:description"]', { property: 'og:description', content: page.description });
  upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.dataset.siteSeo = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;
  document.head.querySelectorAll('script[data-site-seo="schema"]').forEach((node) => node.remove());
  if (page.schemas?.length) {
    const schema = document.createElement('script');
    schema.type = 'application/ld+json';
    schema.dataset.siteSeo = 'schema';
    const absoluteSchemas = page.schemas.map((item) => {
      const copy = JSON.parse(JSON.stringify(item));
      if (copy.url?.startsWith('/')) copy.url = `${base}${copy.url}`;
      copy.itemListElement?.forEach((entry) => { if (entry.url?.startsWith('/')) entry.url = `${base}${entry.url}`; });
      return copy;
    });
    schema.textContent = JSON.stringify(absoluteSchemas.length === 1 ? absoluteSchemas[0] : absoluteSchemas);
    document.head.appendChild(schema);
  }
}

export const CORE_SEO_PATHS = Object.keys(corePages).filter((path) => path !== '/');
