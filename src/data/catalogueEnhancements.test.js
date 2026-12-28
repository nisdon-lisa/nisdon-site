import { describe, expect, it } from 'vitest';
import catalogue from './catalogue.json';
import { catalogueEnhancements, enhanceCatalogue } from './catalogueEnhancements';

const enhanced = enhanceCatalogue(catalogue);
const products = enhanced.filter(({ model }) => Number(model) >= 28 && Number(model) <= 50);
const byModel = (model) => products.find((product) => product.model === model);

describe('catalogue enhancements for products 028–050', () => {
  it('enhances all 23 requested products with template fields and eight gallery images', () => {
    expect(products).toHaveLength(23);
    products.forEach((product) => {
      expect(product.displayModel).toBe(`NSD-${product.model}`);
      expect(product.sizeOptions).toHaveLength(11);
      expect(product.hideConfigurationNote).toBe(true);
      expect(catalogueEnhancements[product.model].gallery).toHaveLength(8);
      expect(product.seoKeywords).toContain('Labour Protection Shoes');
      expect(product.seoKeywords).toContain('Safety Work Shoes');
      expect(product.description).toContain('Confirm the applicable');
      expect([product.hammerEffect, product.sparkEffect, product.antistaticEffect].filter(Boolean)).toHaveLength(1);
    });
  });

  it('publishes gallery images only after a complete eight-image suite is available', () => {
    expect(byModel('028').gallery).toHaveLength(8);
    expect(byModel('031').gallery).toHaveLength(8);
    expect(byModel('032').gallery).toHaveLength(8);
    expect(byModel('033').gallery).toHaveLength(8);
    expect(byModel('034').gallery).toHaveLength(8);
    expect(byModel('035').gallery).toHaveLength(8);
    expect(byModel('036').gallery).toHaveLength(8);
    expect(byModel('037').gallery).toHaveLength(8);
    expect(byModel('038').gallery).toHaveLength(8);
    expect(byModel('039').gallery).toHaveLength(8);
    expect(byModel('040').gallery).toHaveLength(8);
    expect(byModel('041').gallery).toHaveLength(8);
    expect(byModel('042').gallery).toHaveLength(8);
    expect(byModel('029').gallery).toBeUndefined();
  });

  it('uses the confirmed insulation configurations for 035, 042 and 049', () => {
    expect(byModel('035').function).toContain('6KV ELECTRICAL INSULATION');
    expect(byModel('042').function).toContain('10KV ELECTRICAL INSULATION');
    expect(byModel('049').function).toContain('10KV ELECTRICAL INSULATION');
    expect(byModel('035').sparkEffect).toBe(true);
    expect(byModel('042').sparkEffect).toBe(true);
    expect(byModel('049').sparkEffect).toBe(true);
  });

  it('uses a dedicated anti-static effect only for product 040', () => {
    expect(byModel('040').function).toContain('ANTI-STATIC CONSTRUCTION');
    expect(byModel('040').antistaticEffect).toBe(true);
    expect(byModel('040').sparkEffect).toBeUndefined();
    expect(byModel('040').hammerEffect).toBeUndefined();
  });
});

describe('catalogue enhancements for products 051–100', () => {
  const range = enhanced.filter(({ model }) => Number(model) >= 51 && Number(model) <= 100);

  it('enhances all 50 products with template, material, detail and labour-protection SEO fields', () => {
    expect(range).toHaveLength(50);
    range.forEach((product) => {
      expect(product.contentRevision).toBe(2);
      expect(product.displayModel).toBe(`NSD-${product.model}`);
      expect(product.upperMaterial).toBeTruthy();
      expect(product.sizeOptions).toHaveLength(11);
      expect(product.highlights).toHaveLength(4);
      expect(product.description).toContain(`NISDON model ${product.model}`);
      expect(product.seoKeywords).toContain('Labour Protection Shoes');
      expect([product.hammerEffect, product.sparkEffect, product.antistaticEffect, product.heatEffect].filter(Boolean)).toHaveLength(1);
    });
  });

  it('assigns feature-specific effects without inventing an unlisted puncture claim', () => {
    ['051', '065', '095'].forEach((model) => expect(catalogueEnhancements[model].sparkEffect).toBe(true));
    ['092', '099'].forEach((model) => expect(catalogueEnhancements[model].antistaticEffect).toBe(true));
    ['061', '082', '083', '084', '094', '096', '097', '098'].forEach((model) => expect(catalogueEnhancements[model].heatEffect).toBe(true));
    ['096', '097', '098'].forEach((model) => {
      expect(catalogueEnhancements[model].function).not.toContain('PUNCTURE');
      expect(catalogueEnhancements[model].seoKeywords).not.toContain('Puncture-Resistant Work Shoes');
    });
  });
});

describe('catalogue enhancements for products 101–150', () => {
  const range = enhanced.filter(({ model }) => Number(model) >= 101 && Number(model) <= 150);
  const requestedByModel = (model) => range.find((product) => product.model === model);

  it('enhances all 50 products with analyzed materials, professional detail copy and labour-safety SEO', () => {
    expect(range).toHaveLength(50);
    range.forEach((product) => {
      expect(product.contentRevision).toBe(2);
      expect(product.displayModel).toBe(`NSD-${product.model}`);
      expect(product.upperMaterial).toBeTruthy();
      expect(product.material).toBeTruthy();
      expect(product.sizeOptions).toHaveLength(11);
      expect(product.highlights).toHaveLength(4);
      expect(product.description).toContain(`NISDON model ${product.model}`);
      expect(product.seoKeywords).toContain('Labour Safety Shoes');
      expect(product.seoKeywords).toContain('Labour Protection Shoes');
      expect([product.hammerEffect, product.sparkEffect, product.antistaticEffect, product.heatEffect].filter(Boolean)).toHaveLength(1);
    });
  });

  it('publishes the completed eight-image product 101 suite and restores real products 135 and 144', () => {
    expect(requestedByModel('101').gallery).toHaveLength(8);
    expect(requestedByModel('102').gallery).toBeUndefined();
    expect(requestedByModel('135').isPlaceholder).toBe(false);
    expect(requestedByModel('144').isPlaceholder).toBe(false);
  });

  it('uses function-specific effects for insulation, anti-static and heat-resistant products', () => {
    ['107', '120', '126', '127', '128', '129', '137', '139', '145', '146', '148', '149', '150'].forEach((model) => expect(requestedByModel(model).sparkEffect).toBe(true));
    ['110', '111', '112', '115', '133', '147'].forEach((model) => expect(requestedByModel(model).antistaticEffect).toBe(true));
    ['117', '123'].forEach((model) => expect(requestedByModel(model).heatEffect).toBe(true));
  });
});

describe('catalogue enhancements for products 151–207', () => {
  const range = enhanced.filter(({ model }) => Number(model) >= 151 && Number(model) <= 207);
  const requestedByModel = (model) => range.find((product) => product.model === model);

  it('enhances all 57 products with analyzed materials, professional detail copy and labour-safety SEO', () => {
    expect(range).toHaveLength(57);
    range.forEach((product) => {
      expect(product.contentRevision).toBe(2);
      expect(product.displayModel).toBe(`NSD-${product.model}`);
      expect(product.upperMaterial).toBeTruthy();
      expect(product.material).toBeTruthy();
      expect(product.sizeOptions).toHaveLength(11);
      expect(product.highlights).toHaveLength(4);
      expect(product.description).toContain(`NISDON model ${product.model}`);
      expect(product.seoKeywords).toContain('Labour Safety Shoes');
      expect(product.seoKeywords).toContain('Labour Protection Shoes');
      expect([product.hammerEffect, product.sparkEffect, product.antistaticEffect, product.heatEffect].filter(Boolean)).toHaveLength(1);
    });
  });

  it('publishes the completed eight-image product 151 suite and restores product 153', () => {
    expect(requestedByModel('151').gallery).toHaveLength(8);
    expect(requestedByModel('152').gallery).toBeUndefined();
    expect(requestedByModel('153').isPlaceholder).toBe(false);
  });

  it('preserves insulation, anti-static and warm-lining configurations from the catalogue', () => {
    expect(requestedByModel('181').function).toContain('10KV ELECTRICAL INSULATION');
    ['182', '184', '186', '187', '188', '189', '190', '191', '192', '193', '196', '198', '199', '202'].forEach((model) => {
      expect(requestedByModel(model).function).toContain('6KV ELECTRICAL INSULATION');
      expect(requestedByModel(model).sparkEffect).toBe(true);
    });
    expect(requestedByModel('197').function).toContain('ANTI-STATIC CONSTRUCTION');
    expect(requestedByModel('197').antistaticEffect).toBe(true);
    for (let model = 181; model <= 203; model += 1) {
      if (!['194', '195'].includes(String(model))) {
        expect(requestedByModel(String(model)).function).toContain('THERMAL WARM LINING');
        expect(requestedByModel(String(model)).seoKeywords).toContain('Winter Safety Shoes');
      }
    }
  });
});
