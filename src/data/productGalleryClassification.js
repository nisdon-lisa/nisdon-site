const localizedByProduct = {
  '002': ['insulation-6kv'],
  '003': ['breathable', 'construction', 'flexibility', 'impact-puncture', 'lining', 'outsole', 'protection-6kv'],
  '004': ['breathable-mesh', 'ultimate-protection', 'wet-terrain-grip'],
  '005': ['anti-slip-outsole', 'breathable-mesh', 'industrial-work', 'insulation-10kv', 'outdoor-work', 'protective-toe'],
  '006': ['anti-slip', 'breathable-upper', 'flexibility', 'kevlar-midsole', 'mesh-detail', 'padded-lining', 'protection-overview', 'puncture-test', 'steel-toe', 'woven-laces'],
  '007': ['anti-slip-outsole', 'breathable-mesh', 'industrial-work', 'insulation-10kv', 'outdoor-work', 'protective-toe'],
  '008': ['anti-slip-outsole', 'breathable-mesh', 'cushion-support', 'industrial-work', 'outdoor-work', 'protective-toe'],
  '009': ['anti-slip-outsole', 'antistatic-design', 'breathable-upper', 'clean-product', 'gas-station', 'laboratory-work', 'workshop-use'],
  '010': ['anti-slip-outsole', 'breathable-upper', 'construction-walk', 'impact-puncture', 'warehouse-work', 'workshop-use'],
  '011': ['anti-slip-outsole', 'breathable-handheld', 'breathable-mesh', 'cushion-support', 'flexibility', 'handheld-pair', 'impact-puncture-test', 'insulation-6kv', 'insulation-comfort', 'lightweight-on-foot', 'on-foot-protection', 'protection-overview', 'reflective-strip', 'urban-commute', 'warehouse-scene', 'workshop-scene'],
  '012': ['anti-odor-handheld', 'anti-slip-outsole', 'breathable-mesh', 'cushion-support', 'cushioned-toe', 'four-feature-grid', 'impact-puncture-test', 'overview-lacing', 'protection-materials', 'puncture-demonstration', 'rubber-outsole', 'suede-upper-detail', 'warehouse-scene', 'wide-steel-toe', 'wraparound-toe'],
  '013': ['6000v-insulation', 'anti-slip-outsole', 'breathable-lining', 'breathable-top-view', 'breathable-upper', 'electrical-maintenance', 'flexibility', 'industrial-lifestyle', 'insulation-6kv', 'insulation-overview', 'lightning-protection', 'lightweight', 'metal-free-insulation', 'on-foot-insulation', 'outdoor-powerline', 'reinforced-stitching', 'rubber-outsole'],
  '014': ['anti-slip-outsole', 'antistatic-design', 'breathable-lining', 'breathable-mesh', 'electronics-workshop', 'reinforced-stitching'],
  '015': ['breathable-mesh', 'durable-support', 'outdoor-work', 'protective-toe', 'puncture-midsole', 'rubber-outsole'],
  '016': ['breathable-mesh', 'electrical-work', 'insulation-10kv', 'protective-toe', 'pu-outsole', 'puncture-midsole'],
  '017': ['factory-work', 'protective-toe', 'pu-outsole', 'puncture-midsole', 'wear-resistant-upper'],
  '018': ['clean-product', 'feature-overview', 'handheld-product', 'impact-puncture', 'lightweight-flex', 'pair', 'road-comfort', 'wear-resistant'],
  '019': ['breathable-upper', 'protective-toe', 'pu-outsole', 'puncture-midsole', 'warehouse-work'],
  '020': ['breathable-mesh', 'pu-outsole', 'puncture-midsole', 'steel-toe', 'warehouse-work'],
};

export const LOCALIZED_GALLERY_ASSETS = new Set(
  Object.entries(localizedByProduct).flatMap(([productId, slugs]) => slugs.map((slug) => `${productId}-gallery-${slug}.jpg`)),
);

const physicalTextTokens = ['clean-product', 'impact-test', 'insulation-test', 'flex-test', 'main-pair', '007-main'];

export function classifyGalleryAsset(filename) {
  if (LOCALIZED_GALLERY_ASSETS.has(filename)) return 'localized';
  if (physicalTextTokens.some((token) => filename.includes(token))) return 'physical-text-only';
  return 'photo';
}
