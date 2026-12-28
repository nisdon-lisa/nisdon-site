import n906 from '../assets/products-unified/n906-standardized-background-unified.png';
import n919 from '../assets/products-unified/n919-white-background-unified.png';
import n719 from '../assets/products-unified/n719-reference-background-unified.png';
import n019 from '../assets/products-unified/n019-reference-background-unified.png';
import n868 from '../assets/products-unified/n868-reference-background-unified.png';
import n066 from '../assets/products-unified/n066-hero-background-unified.png';
import n101 from '../assets/products-unified/n101-standardized-background-unified.png';
import n8008 from '../assets/products-unified/n8008-standardized-background-unified.png';
import n638 from '../assets/products-unified/n638-standardized-background-unified.png';
import n3036 from '../assets/products-unified/n3036-standardized-background-unified.png';
import n9001 from '../assets/products-unified/n9001-reference-background-unified.png';
import n636 from '../assets/products-unified/n636-standardized-background-unified.png';

// Edit this file to add a shoe or update any catalogue field.
// Source: NISHIDUN footwear catalogue, edition dated 2025-04-11.
export const products = [
  { slug: 'n101', model: 'N101', name: 'Lightweight Knit EVA Safety Shoe', image: n101, category: 'Knit / lightweight', upper: 'Knit upper', outsole: 'EVA outsole', protection: ['Impact resistance', 'Puncture resistance'], size: '36-46', note: 'Material and function wording follows the catalogue. Confirm protection component materials and required configuration before quotation.' },
  { slug: 'n8008', model: 'N8008', name: 'Insulated Knit PU Injection Safety Shoe', image: n8008, category: 'Knit / lightweight', upper: 'Knit upper', outsole: 'PU injection outsole', protection: ['Impact resistance', 'Puncture resistance', 'Insulation 10 kV'], size: '36-46', note: 'Website size range set to 36-46 as requested. Confirm the requested insulation configuration and supporting documentation before use in a specific work environment.' },
  { slug: 'n638', model: 'N638', name: 'Knit Chemical-Resistant Safety Shoe', image: n638, category: 'Knit / work shoe', upper: 'Knit upper', outsole: 'Oil-, acid- and alkali-resistant rubber outsole', protection: ['Impact resistance', 'Puncture resistance', 'Oil resistance', 'Acid and alkali resistance'], size: '36-46', note: 'The catalogue lists oil, acid and alkali resistance. Chemical medium, concentration, duration and test basis are to be confirmed.' },
  { slug: 'n636', model: 'N636', name: 'Anti-Static Safety Shoe', image: n636, category: 'Leather / mesh work shoe', upper: 'Leather + wear-resistant mesh', outsole: 'PU injection outsole', protection: ['Impact resistance', 'Puncture resistance', 'Anti-static'], size: '36-46', note: 'Catalogue lists anti-static function. Do not treat this as an ESD claim without the applicable configuration and report.' },
  { slug: 'n3036', model: 'N3036', name: 'Insulated Leather Work Safety Shoe', image: n3036, category: 'Leather work shoe', upper: 'Leather upper', outsole: 'PU injection outsole', protection: ['Impact resistance', 'Puncture resistance', 'Insulation 10 kV'], size: '36-46', note: 'Website size range set to 36-46 as requested. Catalogue record is the black N3036 version; confirm colour, protection construction and insulation configuration before order.' },
  { slug: 'n906', model: 'N906', name: 'Insulated Mesh Safety Shoe', image: n906, category: 'Sport / mesh', upper: 'Suede leather + breathable mesh', outsole: 'PU injection outsole', protection: ['Impact resistance', 'Puncture resistance', 'Insulation 6 kV'], size: '36-46', note: 'Catalogue also marks this model “European standard”; standard number, report and configuration are to be confirmed.' },
  { slug: 'n919-insulated', model: 'N919', name: 'Insulated Performance-Mesh Safety Shoe', image: n919, category: 'Sport / mesh', upper: 'Suede leather + performance mesh', outsole: 'PU injection outsole', protection: ['Impact resistance', 'Puncture resistance', 'Insulation 10 kV'], size: '36-46', note: 'This is the insulated N919 listing. The catalogue also contains standard and anti-static N919 variants; keep configurations separate.' },
  { slug: 'n719-insulated', model: 'N719', name: 'Insulated Knit Safety Shoe', image: n719, category: 'Knit', upper: 'Knit upper', outsole: 'Rubber outsole', protection: ['Impact resistance', 'Puncture resistance', 'Insulation 6 kV'], size: '36-46', note: 'Catalogue notes a non-insulated version also exists. Confirm the requested configuration before quoting.' },
  { slug: 'n019', model: 'N019', name: 'Heat-Resistant Rubber Outsole Safety Shoe', image: n019, category: 'Leather work shoe', upper: 'Suede leather', outsole: 'Catalogue-listed heat-resistant 300 C rubber outsole', protection: ['Impact resistance', 'Puncture resistance'], size: '36-46', note: 'The catalogue lists “300 C” for the outsole. Test conditions, duration and applicable configuration are to be confirmed.' },
  { slug: 'n868', model: 'N868', name: 'Insulated Winter Safety Shoe', image: n868, category: 'Winter', upper: 'Suede leather', outsole: 'Rubber outsole', protection: ['Impact resistance', 'Puncture resistance', 'Insulation 6 kV'], size: '36-46', note: 'Catalogue record is N868 cotton khaki. A separate N868 black listing has a different insulation value; confirm colour and configuration.' },
  { slug: 'n9001', model: 'N9001', name: 'Heat-Resistant Rubber Outsole Safety Shoe', image: n9001, category: 'High-heat / work shoe', upper: 'Suede leather', outsole: 'High-heat rubber outsole', protection: ['Impact resistance', 'Puncture resistance', 'Heat resistance'], size: '36-46', note: 'Catalogue lists heat resistance. Confirm temperature conditions, duration and test documentation for the requested configuration.' },
  { slug: 'n066', model: 'N066', name: 'High-Cut Outdoor Safety Boot', image: n066, category: 'Safety Boots', upper: 'Suede leather + lining', outsole: 'Rubber outsole', protection: ['Impact resistance', 'Puncture resistance'], size: '36-46', note: 'Catalogue calls this a forest fire boot. This name alone is not evidence of fire-service certification; confirm intended use and documentation.' },
];

// These tags drive the website's function-category pages. They are an initial
// website grouping only; keep the product configuration and test documents as
// the final authority before making a commercial or compliance claim.
const confirmedFunctionCategories = {
  n101: ['impact-puncture'],
  n8008: ['impact-puncture', 'insulation'],
  n638: ['impact-puncture'],
  n636: ['impact-puncture', 'anti-static'],
  n3036: ['impact-puncture', 'insulation'],
  n906: ['impact-puncture', 'insulation'],
  'n919-insulated': ['impact-puncture', 'insulation'],
  'n719-insulated': ['impact-puncture', 'insulation'],
  n019: ['impact-puncture', 'heat-resistance'],
  n868: ['impact-puncture', 'insulation', 'winter'],
  n9001: ['impact-puncture', 'heat-resistance'],
  n066: ['impact-puncture', 'safety-boots'],
};

products.forEach((product) => {
  product.functionCategories = confirmedFunctionCategories[product.slug] ?? ['impact-puncture'];
});

const libraryImageModules = import.meta.glob('../assets/product-library-unified/*', { eager: true, query: '?url', import: 'default' });

const requestedBootImageFilenames = new Set([
  '001皮靴.png',
  '03d39f2c-5d6a-456b-af9e-5020865c2427.png',
  '1d518d64-71e1-47cc-bdf5-642dd6936ab5.png',
  '34205a47-c4e5-4ad9-bada-83253fdc0832.png',
  '64c3663c-08a8-44fc-8776-6e0d7c4e270f.png',
  '98752afd-08d9-4cf2-99e9-92c0b9786bdf.png',
  'a257c571-1255-4f03-bb80-baace11327b3.png',
  'a8d6d5bf-fbc4-4995-815c-b00825fd843b.png',
  'b5306c13-eeee-4256-88c8-3f7241181625.png',
]);

const nonBootCategoryFilenames = new Set(['黄靴.png']);

const modelFromFilename = (filename) => {
  const bareName = filename.replace(/\.[^.]+$/, '');
  const match = bareName.match(/^(\d{1,4})(?=[^\w]|$)/u);
  return match ? `N${match[1]}` : null;
};

const preliminaryCategoriesForFilename = (filename) => {
  const lowerName = filename.toLowerCase();
  const categories = [];

  if (/绝缘|insulat|electrical/u.test(lowerName)) categories.push('insulation');
  if (/防静电|静电|anti-static|antistatic/u.test(lowerName)) categories.push('anti-static');
  if (/防滑|slip/u.test(lowerName)) categories.push('slip-resistance');
  if (/耐高温|高温|heat|焊工|fire/u.test(lowerName)) categories.push('heat-resistance');
  if (!nonBootCategoryFilenames.has(filename) && /工靴|靴|boot|高帮|棉鞋|黄靴/u.test(lowerName)) categories.push('safety-boots');
  if (/冬|棉|winter|cotton/u.test(lowerName)) categories.push('winter');

  // Most images do not include the configuration in their filename. Group
  // those provisionally here so every product is discoverable, then replace
  // the tag after the model specification is confirmed.
  return categories.length ? ['impact-puncture', ...categories] : ['impact-puncture'];
};

const libraryImages = Object.entries(libraryImageModules)
  .map(([path, image]) => ({ filename: path.split('/').pop(), image }))
  .sort((a, b) => a.filename.localeCompare(b.filename, 'zh-CN'));

const orderedLibraryImages = [
  ...libraryImages.filter(({ filename }) => !requestedBootImageFilenames.has(filename)),
  ...libraryImages.filter(({ filename }) => requestedBootImageFilenames.has(filename)),
];

export const libraryProducts = orderedLibraryImages.map(({ filename, image }, index) => {
  const isRequestedBoot = requestedBootImageFilenames.has(filename);

  return {
    slug: `library-${String(index + 1).padStart(3, '0')}`,
    model: modelFromFilename(filename) ?? `N-IMG-${String(index).padStart(3, '0')}`,
    name: 'Safety Footwear - Configuration to Confirm',
    image,
    sourceFilename: filename,
    category: isRequestedBoot ? 'Safety Boots' : 'Product image library',
    upper: 'To be confirmed',
    outsole: 'To be confirmed',
    protection: ['Configuration to be confirmed'],
    functionCategories: isRequestedBoot ? ['impact-puncture', 'safety-boots'] : preliminaryCategoriesForFilename(filename),
    size: '36-46',
    note: `Preliminary website category based on source file “${filename}”. Replace this temporary model, category and configuration after confirmation.`,
  };
});

const standardProducts = products.filter((product) => product.category !== 'Safety Boots');
const bootProducts = products.filter((product) => product.category === 'Safety Boots');
const standardLibraryProducts = libraryProducts.filter((product) => product.category !== 'Safety Boots');
const bootLibraryProducts = libraryProducts.filter((product) => product.category === 'Safety Boots');

export const catalogueProducts = [...standardProducts, ...standardLibraryProducts, ...bootProducts, ...bootLibraryProducts];

export const getProduct = (slug) => catalogueProducts.find((product) => product.slug === slug);
