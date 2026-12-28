import { defaultContent } from './siteContent';
import { classifyGalleryAsset } from './productGalleryClassification';

const galleryAssets = import.meta.glob('../assets/catalogue/products/*.{jpg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const availableAssetFilenames = Object.keys(galleryAssets).map((path) => path.split('/').at(-1));

export function collectReferencedGalleryFiles(products, availableFilenames = availableAssetFilenames) {
  const available = new Set(availableFilenames);
  return [...new Set(products.flatMap((product) => (
    (product.gallery ?? []).map((item) => item.image).filter((filename) => available.has(filename))
  )))].sort();
}

const assetFilenames = collectReferencedGalleryFiles(defaultContent.products);

export const PRODUCT_GALLERY_INVENTORY = Object.fromEntries(
  assetFilenames.map((filename) => [filename, classifyGalleryAsset(filename)]),
);
