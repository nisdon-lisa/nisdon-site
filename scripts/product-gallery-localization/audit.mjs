import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { auditGalleryLocalization } from './audit-lib.mjs';
import { classifyGalleryAsset } from '../../src/data/productGalleryClassification.js';
import { PRODUCT_GALLERY_COPY } from '../../src/i18n/productGalleryCopy.js';
import { SUPPORTED_LANGUAGES } from '../../src/i18n/languages.js';
import { enhanceCatalogue } from '../../src/data/catalogueEnhancements.js';

const root = process.cwd();
const products = enhanceCatalogue(JSON.parse(await readFile(resolve(root, 'src/data/catalogue.json'), 'utf8')));
const files = (await readdir(resolve(root, 'src/assets/catalogue/products'))).filter((name) => /\.(?:jpe?g|png)$/i.test(name));
const available = new Set(files);
const displayedProducts = products.map((product) => ({
  ...product,
  gallery: (product.gallery ?? []).filter((item) => available.has(item.image)),
}));
const languages = SUPPORTED_LANGUAGES.map(({ code }) => code);
const result = auditGalleryLocalization({
  products: displayedProducts,
  files,
  classify: classifyGalleryAsset,
  copy: PRODUCT_GALLERY_COPY,
  languages,
});

console.log(JSON.stringify(result.totals, null, 2));
if (result.issues.length > 0) {
  console.error(result.issues.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Product gallery localization audit passed.');
}
