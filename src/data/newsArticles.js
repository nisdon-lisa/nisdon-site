export const newsCategories = [
  { id: 'all', label: 'All insights' },
  { id: 'product-selection', label: 'Product selection' },
  { id: 'materials', label: 'Materials & construction' },
  { id: 'oem-odm', label: 'OEM / ODM' },
  { id: 'quality', label: 'Quality & inspection' },
  { id: 'buyer-guides', label: 'Buyer guides' },
];

const sharedNote = 'Final construction, test basis, documentation and destination-market requirements should always be confirmed for the exact product and order.';

const articleRecords = [
  {
    slug: 'choose-safety-footwear-by-work-environment', category: 'product-selection', categoryLabel: 'Product selection', date: '26 Nov 2026', readTime: '6 min read',
    title: 'How to choose safety footwear for different work environments',
    summary: 'Start with the workplace risk, then align protection, construction, comfort and documentation with the people who will wear the footwear.',
    imageKey: 'selection', imageAlt: 'Safety footwear samples displayed in the NISDON showroom',
    seoTitle: 'How to Choose Safety Footwear by Work Environment', seoDescription: 'A practical buyer guide to matching safety footwear construction, protection and comfort to different work environments.',
    sections: [
      { title: 'Begin with the task, not the shoe', paragraphs: ['A warehouse, fabrication shop, construction site and electrical maintenance team do not create the same risk profile. Record the surface, temperature, exposure, working posture and shift length before selecting a model.', 'This first review narrows the relevant protection and outsole choices without adding features that the wearer may not need.'] },
      { title: 'Balance protection with daily wearability', paragraphs: ['Toe protection, penetration resistance, slip performance, electrical properties and heat resistance may all matter, but the correct combination depends on the intended use.', 'Fit, weight, flex, climate and underfoot comfort also influence whether the footwear is worn correctly throughout a shift.'] },
      { title: 'Confirm the exact configuration', paragraphs: ['A catalogue image or model family is only a starting point. Confirm the upper, toe cap, midsole, outsole, size range, marking, packaging and required documentation before sampling or ordering.', sharedNote] },
    ], takeaways: ['Describe the workplace and principal hazards.', 'Prioritise the functions the user actually needs.', 'Approve the exact configuration and sample before bulk production.'],
  },
  {
    slug: 'steel-toe-vs-composite-toe', category: 'materials', categoryLabel: 'Materials & construction', date: '26 Nov 2026', readTime: '5 min read',
    title: 'Steel toe caps vs composite toe caps: what buyers should compare',
    summary: 'Both constructions can support protective footwear projects; the right choice depends on weight, environment, design goals and verified performance.',
    imageKey: 'toeCaps', imageAlt: 'Organised safety footwear inventory prepared for construction comparison',
    seoTitle: 'Steel Toe vs Composite Toe Caps for Safety Footwear', seoDescription: 'Compare steel and composite toe cap considerations for safety footwear sourcing and product development.',
    sections: [
      { title: 'Steel toe caps', paragraphs: ['Steel is widely used, compact and familiar across many industrial footwear programmes. It can be a practical choice when a proven construction and efficient cost structure are priorities.', 'The finished shoe still needs suitable internal space, lining and edge treatment so the protective element integrates comfortably with the last and upper.'] },
      { title: 'Composite toe caps', paragraphs: ['Non-metallic toe caps can support metal-free concepts and may reduce weight depending on the complete construction. They can require a different internal volume and careful material selection.', '“Composite” describes a family of materials rather than one identical solution, so buyers should evaluate the exact component and finished product.'] },
      { title: 'Compare the finished shoe', paragraphs: ['Do not select a toe cap from a material label alone. Compare fit, weight, thermal conditions, metal-free requirements, target price and the evidence required for the intended market.', sharedNote] },
    ], takeaways: ['Compare complete shoe constructions, not loose components.', 'Confirm whether metal-free design is a real project requirement.', 'Review fit and internal volume on an approved sample.'],
  },
  {
    slug: 'pu-rubber-eva-outsole-guide', category: 'materials', categoryLabel: 'Materials & construction', date: '26 Nov 2026', readTime: '6 min read',
    title: 'PU, rubber or EVA? A practical outsole guide for buyers',
    summary: 'Outsole material influences weight, flexibility, durability, process, appearance and the environments a safety shoe can serve.',
    imageKey: 'outsoles', imageAlt: 'Safety footwear collection arranged for outsole material comparison',
    seoTitle: 'PU vs Rubber vs EVA Safety Shoe Outsoles', seoDescription: 'Understand practical sourcing considerations for PU, rubber and EVA outsole constructions in safety footwear.',
    sections: [
      { title: 'Think in systems, not labels', paragraphs: ['An outsole name does not describe the whole product. Compound formulation, tread geometry, density, bonding process and the rest of the shoe construction all influence the final result.', 'Ask suppliers to identify the exact construction being proposed rather than relying on a general material name.'] },
      { title: 'Typical project considerations', paragraphs: ['PU constructions are often considered for efficient production, cushioning and everyday industrial footwear. Rubber is frequently reviewed where robust surface contact or heat-related requirements are important. EVA can support lightweight and cushioned concepts, often in combination with another contact layer.', 'These are sourcing directions, not universal performance guarantees.'] },
      { title: 'Make the choice measurable', paragraphs: ['Define the work surface, contaminants, climate, target weight, flex expectation, service conditions and commercial target. Then evaluate the finished sample against the project requirements.', sharedNote] },
    ], takeaways: ['Specify the working surface and contaminants.', 'Confirm the full outsole construction and process.', 'Evaluate the finished sample against project requirements.'],
  },
  {
    slug: 'oem-odm-sampling-workflow', category: 'oem-odm', categoryLabel: 'OEM / ODM', date: '26 Nov 2026', readTime: '7 min read',
    title: 'A practical OEM/ODM safety-footwear sampling workflow',
    summary: 'A disciplined sample process turns market requirements into an approved specification before production planning begins.',
    imageKey: 'customization', imageAlt: 'Digital cutting equipment preparing components for safety footwear sampling',
    seoTitle: 'OEM ODM Safety Footwear Sampling Workflow', seoDescription: 'A step-by-step guide to briefing, developing and approving an OEM or ODM safety-footwear sample.',
    sections: [
      { title: 'Build a clear brief', paragraphs: ['Share the market, use environment, target user, desired functions, size range, quantity, target price, branding and packaging expectations. Reference models and photos help explain direction but should not replace a written specification.', 'Separating required features from optional preferences makes development decisions faster.'] },
      { title: 'Review the proposal before sampling', paragraphs: ['Confirm the proposed last, upper materials, protective components, outsole, colours, logos and packaging. Record any open points so the sample has a clear purpose.', 'A first sample may validate appearance and fit; a later confirmation sample may be needed after adjustments.'] },
      { title: 'Freeze the approved specification', paragraphs: ['Approval should identify what was accepted and what remains subject to order confirmation. Keep photos, component details, colour references, size information and packaging notes together.', sharedNote] },
    ], takeaways: ['Separate mandatory requirements from preferences.', 'Record every change between sample rounds.', 'Use the approved sample with a written order specification.'],
  },
  {
    slug: 'pre-shipment-inspection-review', category: 'quality', categoryLabel: 'Quality & inspection', date: '26 Nov 2026', readTime: '6 min read',
    title: 'What buyers should review before pre-shipment inspection',
    summary: 'Inspection is more useful when the order specification, approved references and checking scope are aligned before finished goods are presented.',
    imageKey: 'inspection', imageAlt: 'NISDON safety footwear cartons stacked on a pallet for pre-shipment inspection and dispatch',
    seoTitle: 'Pre-Shipment Inspection for Safety Footwear Buyers', seoDescription: 'A practical checklist for preparing and reviewing a safety-footwear pre-shipment inspection.',
    sections: [
      { title: 'Prepare the reference set', paragraphs: ['The purchase order, confirmed specification, approved sample, packaging artwork, size breakdown and agreed inspection scope should tell the same story.', 'Resolve unclear tolerances or acceptable variations before inspection rather than during the final decision.'] },
      { title: 'Review product and packing together', paragraphs: ['Checks may cover visible workmanship, construction details, sizing, branding, labels, assortment, carton markings and quantities according to the agreed plan.', 'Inspection of finished goods does not replace the product-development and process controls that came earlier.'] },
      { title: 'Close findings clearly', paragraphs: ['Record findings with photos and identifiable references. Agree whether an item is accepted, corrected, rechecked or escalated before shipment release.', sharedNote] },
    ], takeaways: ['Align the order, specification and approved sample.', 'Define the inspection scope before goods are presented.', 'Record corrective action and release decisions clearly.'],
  },
  {
    slug: 'prepare-safety-footwear-rfq', category: 'buyer-guides', categoryLabel: 'Buyer guides', date: '26 Nov 2026', readTime: '5 min read',
    title: 'What to prepare before requesting a safety-footwear quotation',
    summary: 'A focused request helps a supplier recommend a closer construction, identify open questions and prepare a more useful commercial response.',
    imageKey: 'rfq', imageAlt: 'Safety footwear samples and supplier credentials prepared for buyer discussions',
    seoTitle: 'How to Prepare a Safety Footwear RFQ', seoDescription: 'The information buyers should prepare for a focused safety-footwear quotation and sourcing discussion.',
    sections: [
      { title: 'Describe the commercial project', paragraphs: ['Include the destination market, expected quantity, target timing, preferred incoterm, sample needs and whether the project is catalogue-based, private label or newly developed.', 'If a target price is important, share the intended configuration and commercial assumptions behind it.'] },
      { title: 'Describe the product', paragraphs: ['Provide the use environment, required protection, upper and outsole direction, size range, colours, branding, packaging and any reference model. Mark items that are flexible.', 'Clear priorities help the supplier propose alternatives when one requested combination is impractical.'] },
      { title: 'Plan the confirmation path', paragraphs: ['Ask what remains to be confirmed through samples, documents, testing or production review. A useful quotation should make assumptions visible rather than hiding them.', sharedNote] },
    ], takeaways: ['State market, quantity, timing and commercial basis.', 'List mandatory product functions and flexible preferences.', 'Ask the supplier to identify assumptions and open confirmations.'],
  },
];

const wordCount = (article) => [
  article.title,
  article.summary,
  ...article.sections.flatMap((section) => [section.title, ...section.paragraphs]),
  ...article.takeaways,
].join(' ').trim().split(/\s+/).length;

export const newsArticles = articleRecords.map((article) => ({
  ...article,
  readTime: `${Math.max(2, Math.ceil(wordCount(article) / 180))} min read`,
}));

export const getNewsArticle = (slug) => newsArticles.find((article) => article.slug === slug);

export function getRelatedNewsArticles(article, limit = 3) {
  if (!article) return [];
  return newsArticles
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, limit);
}
