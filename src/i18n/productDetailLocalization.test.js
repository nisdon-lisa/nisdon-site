import { describe, expect, it } from 'vitest';
import { localizeProductDetail } from './productDetailLocalization';
import { defaultContent } from '../data/siteContent';

const product = {
  id: '001',
  model: '001',
  displayModel: 'NSD-001',
  name: "Men's Fashion Steel Toe & Puncture-Resistant Safety Shoes for Construction Work",
  description: 'Built for construction sites, factories, warehouses and workshops. OEM/ODM customization available.',
  function: 'STEEL TOE CAP + STEEL PUNCTURE-RESISTANT MIDSOLE',
  upperMaterial: 'MICROFIBER LEATHER',
  material: 'RUBBER OUTSOLE',
  highlights: ['Steel toe cap helps protect the forefoot', 'Rugged rubber outsole provides stable traction'],
  tags: ['impact-puncture', 'rubber-outsole'],
};

describe('localizeProductDetail', () => {
  it('keeps the original catalogue copy in English', () => {
    expect(localizeProductDetail(product, 'en')).toBe(product);
  });

  it.each([
    ['zh', '钢包头', '适用于建筑工地', '橡胶大底'],
    ['ar', 'مقدمة فولاذية', 'مواقع البناء', 'نعل خارجي مطاطي'],
    ['vi', 'mũi thép', 'công trường xây dựng', 'đế ngoài cao su'],
    ['de', 'Stahlkappe', 'Baustellen', 'Gummilaufsohle'],
    ['pl', 'stalowym podnoskiem', 'placów budowy', 'gumowa podeszwa zewnętrzna'],
    ['km', 'ក្បាលដែក', 'ការដ្ឋានសំណង់', 'បាតកៅស៊ូ'],
    ['it', 'puntale in acciaio', 'cantieri', 'suola in gomma'],
  ])('localizes title, description, highlights and specifications for %s', (language, title, description, material) => {
    const localized = localizeProductDetail(product, language);

    expect(localized.name.toLowerCase()).toContain(title.toLowerCase());
    expect(localized.description.toLowerCase()).toContain(description.toLowerCase());
    expect(localized.highlights).toHaveLength(4);
    expect(localized.highlights.join(' ')).not.toContain('Steel toe cap');
    expect(localized.function).not.toBe(product.function);
    expect(localized.upperMaterial).not.toBe(product.upperMaterial);
    expect(localized.material.toLowerCase()).toContain(material.toLowerCase());
    expect(localized.displayModel).toBe('NSD-001');
  });

  it('preserves model numbers and electrical ratings while translating insulation products', () => {
    const localized = localizeProductDetail({
      ...product,
      name: '10kV Insulated Steel Toe Safety Shoes',
      function: 'STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE + 10KV ELECTRICAL INSULATION',
      tags: ['impact-puncture', 'insulation'],
    }, 'zh');

    expect(localized.name).toContain('10kV');
    expect(localized.description).toContain('10kV');
    expect(localized.description).toContain('电绝缘');
  });

  it('localizes every published catalogue style in all seven non-English languages', () => {
    expect(defaultContent.products).toHaveLength(207);
    ['zh', 'ar', 'vi', 'de', 'pl', 'km', 'it'].forEach((language) => {
      defaultContent.products.forEach((catalogueProduct) => {
        const localized = localizeProductDetail(catalogueProduct, language);
        expect(localized.name, `${language}/${catalogueProduct.id}/name`).toBeTruthy();
        expect(localized.name, `${language}/${catalogueProduct.id}/name`).not.toBe(catalogueProduct.name);
        expect(localized.function, `${language}/${catalogueProduct.id}/function`).not.toBe(catalogueProduct.function);
        expect(localized.material, `${language}/${catalogueProduct.id}/material`).not.toBe(catalogueProduct.material);
        expect(localized.description, `${language}/${catalogueProduct.id}/description`).not.toBe(catalogueProduct.description);
      });
    });
  });
});
