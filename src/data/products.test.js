import { expect, test } from 'vitest';
import { catalogueProducts, libraryProducts } from './products';

const requestedBootImages = [
  '001皮靴.png',
  '03d39f2c-5d6a-456b-af9e-5020865c2427.png',
  '1d518d64-71e1-47cc-bdf5-642dd6936ab5.png',
  '34205a47-c4e5-4ad9-bada-83253fdc0832.png',
  '64c3663c-08a8-44fc-8776-6e0d7c4e270f.png',
  '98752afd-08d9-4cf2-99e9-92c0b9786bdf.png',
  'a257c571-1255-4f03-bb80-baace11327b3.png',
  'a8d6d5bf-fbc4-4995-815c-b00825fd843b.png',
  'b5306c13-eeee-4256-88c8-3f7241181625.png',
];

test('places requested boot images after all regular footwear and in Safety Boots', () => {
  const requestedBoots = libraryProducts.filter((product) => requestedBootImages.includes(product.sourceFilename));

  expect(requestedBoots).toHaveLength(requestedBootImages.length);
  requestedBoots.forEach((product) => {
    expect(product.category).toBe('Safety Boots');
    expect(product.functionCategories).toContain('safety-boots');
  });

  const firstBoot = catalogueProducts.findIndex((product) => product.category === 'Safety Boots');
  expect(firstBoot).toBeGreaterThan(0);
  expect(catalogueProducts.slice(firstBoot).every((product) => product.category === 'Safety Boots')).toBe(true);
  expect(catalogueProducts[firstBoot - 1].category).not.toBe('Safety Boots');
});

test('keeps the yellow mid-cut shoe out of the Safety Boots category', () => {
  const yellowShoe = libraryProducts.find((product) => product.sourceFilename === '黄靴.png');

  expect(yellowShoe.category).toBe('Product image library');
  expect(yellowShoe.functionCategories).not.toContain('safety-boots');
});

test('does not publish the removed N9210 model', () => {
  expect(catalogueProducts.some((product) => product.model === 'N9210')).toBe(false);
});
