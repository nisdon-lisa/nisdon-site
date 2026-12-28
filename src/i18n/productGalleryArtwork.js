import { PRODUCT_GALLERY_INVENTORY } from '../data/productGalleryInventory';
import { DEFAULT_LANGUAGE, getTextDirection, isSupportedLanguage } from './languages';
import { PRODUCT_GALLERY_COPY } from './productGalleryCopy';

const featureRules = [
  [/anti-odor/, 'freshness'],
  [/antistatic|electronics|gas-station|laboratory/, 'antistatic'],
  [/insulation|electrical|lightning|powerline/, 'insulation'],
  [/impact-puncture/, 'protection'],
  [/puncture|kevlar|midsole/, 'puncture'],
  [/protective-toe|steel-toe|wide-steel|wraparound-toe|cushioned-toe/, 'impact'],
  [/anti-slip|rubber-outsole|wet-terrain/, 'traction'],
  [/breathable|mesh|lining|padded/, 'breathable'],
  [/reflective/, 'visibility'],
  [/flexibility|lightweight|cushion|comfort/, 'comfort'],
  [/reinforced|wear-resistant|suede|woven|lacing|materials/, 'durability'],
  [/warehouse|industrial|workshop|construction|outdoor|factory|urban/, 'workplace'],
  [/overview|handheld|product|pair/, 'protection'],
];

function featureKeyFor(filename) {
  return featureRules.find(([pattern]) => pattern.test(filename))?.[1] ?? 'protection';
}

function regionFor(key) {
  return { x: 0, y: 0, width: 100, height: 24, tone: 'dark', align: 'start', size: 'standard', key };
}

const technicalCardAssets = new Set([
  '003-gallery-construction.jpg', '003-gallery-lining.jpg', '003-gallery-outsole.jpg',
  '006-gallery-kevlar-midsole.jpg', '006-gallery-mesh-detail.jpg',
  '006-gallery-padded-lining.jpg', '006-gallery-woven-laces.jpg',
]);

function regionDefinitions(filename) {
  if (filename.includes('four-feature-grid') || filename.includes('feature-overview')) {
    return ['impact', 'puncture', 'traction', 'comfort'].map((key, index) => ({
      x: (index % 2) * 50,
      y: Math.floor(index / 2) * 50,
      width: 50,
      height: 18,
      tone: 'dark',
      align: 'center',
      size: 'compact',
      key,
    }));
  }
  const regions = [regionFor(featureKeyFor(filename))];
  if (technicalCardAssets.has(filename)) {
    regions.push({ x: 0, y: 78, width: 100, height: 22, tone: 'light', align: 'start', size: 'compact', maskOnly: true });
  }
  if (filename === '004-gallery-ultimate-protection.jpg') {
    regions.push({ x: 0, y: 24, width: 30, height: 56, tone: 'dark', align: 'start', size: 'compact', key: 'protection' });
  }
  return regions;
}

export function getProductGalleryArtwork(filename, language, copy = PRODUCT_GALLERY_COPY) {
  if (PRODUCT_GALLERY_INVENTORY[filename] !== 'localized') return null;
  const selectedLanguage = isSupportedLanguage(language) ? language : DEFAULT_LANGUAGE;
  return {
    direction: getTextDirection(selectedLanguage),
    language: selectedLanguage,
    regions: regionDefinitions(filename).map((region) => ({
      ...region,
      masked: true,
      text: region.maskOnly ? [] : (copy[region.key]?.[selectedLanguage] ?? []),
    })),
  };
}
