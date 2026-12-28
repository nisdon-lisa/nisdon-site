import { existsSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { describe, expect, test } from 'vitest';

const cataloguePath = resolve(process.cwd(), 'src/data/catalogue.json');

describe('PowerPoint catalogue extraction', () => {
  test('produces every catalogue position in strict numeric order', () => {
    expect(existsSync(cataloguePath)).toBe(true);
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));

    expect(products).toHaveLength(207);
    expect(products.map((product) => product.id)).toEqual(
      Array.from({ length: 207 }, (_, index) => String(index + 1).padStart(3, '0')),
    );
  });

  test('keeps a unique image and complete catalogue fields for each position', () => {
    expect(existsSync(cataloguePath)).toBe(true);
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));

    expect(new Set(products.map((product) => product.image)).size).toBe(207);
    products.forEach((product) => {
      expect(product.model).toBe(product.id);
      expect(product.function.length).toBeGreaterThan(0);
      expect(product.material.length).toBeGreaterThan(0);
      expect(product.size).toBe('36-46');
      expect(product.tags.length).toBeGreaterThan(0);
    });
  });

  test('uses no more than one main-image protection effect per product', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));

    products.forEach((product) => {
      const enabledEffects = [
        product.hammerEffect,
        product.sparkEffect,
        product.antistaticEffect,
      ].filter(Boolean);

      expect(enabledEffects.length).toBeLessThanOrEqual(1);
    });
  });

  test('preserves the three catalogue open slots as editable placeholders', () => {
    expect(existsSync(cataloguePath)).toBe(true);
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const placeholders = products.filter((product) => product.isPlaceholder).map((product) => product.id);

    expect(placeholders).toEqual(['135', '144', '153']);
  });

  test('uses the reduced-scale replacement image for product 001', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '001');

    expect(product.image).toBe('001-shoe-90.png');
    expect(existsSync(resolve(process.cwd(), 'src/assets/catalogue/products/001-shoe-90.png'))).toBe(true);
  });

  test('uses the confirmed searchable specifications for product 001', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '001');

    expect(product.name).toBe("Men's Fashion Steel Toe & Puncture-Resistant Safety Shoes for Construction Work");
    expect(product.function).toBe('STEEL TOE CAP + STEEL PUNCTURE-RESISTANT MIDSOLE');
    expect(product.upperMaterial).toBe('MICROFIBER LEATHER');
    expect(product.material).toBe('RUBBER OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('microfiber leather upper');
    expect(product.description).toContain('OEM/ODM');
    expect(product.seoTitle).toContain('Steel Toe Safety Shoes');
    expect(product.seoDescription).toContain('puncture-resistant steel midsole');
  });

  test('declares five complete gallery assets for product 001', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '001');

    expect(product.gallery).toHaveLength(5);
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${item.image}`);
      expect(item.image.endsWith('.jpg')).toBe(true);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
  });

  test('keeps the existing main image and adds nine complete gallery assets for product 002', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '002');

    expect(product.image).toBe('002.jpg');
    expect(product.sparkEffect).toBe(true);
    expect(product.gallery).toHaveLength(9);

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(10);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the 001 keyword layout and international size guide for product 002', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '002');

    expect(product.name).toBe("Men's 6kV Electrical Insulation Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('IMPACT PROTECTION + PUNCTURE RESISTANCE + 6KV ELECTRICAL INSULATION');
    expect(product.upperMaterial).toBe('BREATHABLE MESH + SYNTHETIC OVERLAYS');
    expect(product.material).toBe('RUBBER OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.displayModel).toBe('NSD-002');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('6kV electrical insulation');
    expect(product.description).toContain('OEM/ODM');
    expect(product.seoTitle).toContain('6kV Electrical Insulation Safety Shoes');
    expect(product.seoDescription).toContain('impact and puncture protection');
  });

  test('keeps the existing main image and nine non-redundant gallery assets for product 003', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '003');

    expect(product.image).toBe('003.jpg');
    expect(product.sparkEffect).toBe(true);
    expect(product.gallery).toHaveLength(9);
    expect(product.gallery.map((item) => item.image)).not.toContain('003-gallery-on-foot.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(10);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the 001 and 002 keyword layout and international size guide for product 003', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '003');

    expect(product.name).toBe("Men's 6kV Electrical Insulation Safety Shoes with Composite Toe & Kevlar Puncture Protection");
    expect(product.function).toBe('COMPOSITE TOE CAP + KEVLAR PUNCTURE-RESISTANT MIDSOLE + 6KV ELECTRICAL INSULATION');
    expect(product.upperMaterial).toBe('BREATHABLE MESH + SYNTHETIC OVERLAYS');
    expect(product.material).toBe('RUBBER OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-003');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('composite toe cap');
    expect(product.description).toContain('Kevlar midsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.seoTitle).toContain('Composite Toe Safety Shoes');
    expect(product.seoDescription).toContain('Kevlar puncture-resistant midsole');
  });

  test('keeps the existing main image and adds seven optimized gallery assets for product 004', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '004');

    expect(product.image).toBe('004.jpg');
    expect(product.gallery).toHaveLength(7);

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(8);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the 001 and 002 keyword layout and international size guide for product 004', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '004');

    expect(product.name).toBe('Military Green Mesh Protective Hiking Shoes, Non-Slip Rubber Outsole');
    expect(product.function).toBe('IMPACT PROTECTION + PUNCTURE RESISTANCE + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('BREATHABLE MESH TEXTILE + PADDED ANKLE COLLAR');
    expect(product.material).toBe('THICK-TOOTHED RUBBER OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-004');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('impact protection and puncture resistance');
    expect(product.description).toContain('metal lace hooks');
    expect(product.description).toContain('OEM/ODM');
    expect(product.seoTitle).toContain('Military Green Mesh Hiking Shoes');
    expect(product.seoDescription).toContain('wet-surface grip');
  });

  test('keeps the original main image and adds all seven supplied gallery assets for product 005', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '005');

    expect(product.image).toBe('005.jpg');
    expect(product.sparkEffect).toBe(true);
    expect(product.gallery).toHaveLength(7);
    expect(product.gallery[0].image).toBe('005-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(8);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established keyword layout and product copy for product 005', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '005');

    expect(product.name).toBe('10kV Electrical Insulation Safety Shoes with Protective Toe & Anti-Slip Outsole');
    expect(product.function).toBe('10KV ELECTRICAL INSULATION + IMPACT PROTECTION + PUNCTURE RESISTANCE');
    expect(product.upperMaterial).toBe('BREATHABLE MESH + REINFORCED SYNTHETIC OVERLAYS');
    expect(product.material).toBe('WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-005');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('10kV electrical insulation');
    expect(product.description).toContain('puncture-resistant construction');
    expect(product.description).toContain('OEM/ODM');
    expect(product.seoTitle).toContain('10kV Electrical Insulation Safety Shoes');
    expect(product.seoDescription).toContain('breathable mesh');
  });

  test('keeps the existing main image and adds thirteen supplied gallery assets for product 006', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '006');

    expect(product.image).toBe('006.jpg');
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(13);

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(14);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established keyword layout and verified protection copy for product 006', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '006');

    expect(product.name).toBe('Breathable Cow Leather & Mesh Safety Shoes with Steel Toe & Kevlar Puncture Protection');
    expect(product.function).toBe('STEEL TOE CAP + KEVLAR PUNCTURE-RESISTANT MIDSOLE + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('COW LEATHER + BREATHABLE MESH');
    expect(product.material).toBe('OIL-RESISTANT ANTI-SLIP RUBBER OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-006');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('Kevlar puncture-resistant midsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.seoTitle).toContain('Steel Toe Safety Shoes');
    expect(product.seoDescription).toContain('anti-slip rubber outsole');
  });

  test('keeps the original main image and adds all seven optimized gallery assets for product 007', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '007');

    expect(product.image).toBe('007.jpg');
    expect(product.sparkEffect).toBe(true);
    expect(product.hammerEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(7);
    expect(product.gallery[0].image).toBe('007-main.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(8);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established template and verified 10kV copy for product 007', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '007');

    expect(product.name).toBe("Men's 10kV Electrical Insulation Safety Shoes with Protective Toe & Breathable Mesh");
    expect(product.function).toBe('10KV ELECTRICAL INSULATION + IMPACT PROTECTION + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('BREATHABLE MESH + REINFORCED SYNTHETIC OVERLAYS');
    expect(product.material).toBe('WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-007');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('10kV electrical insulation');
    expect(product.description).toContain('protective toe');
    expect(product.description).not.toContain('puncture');
    expect(product.description).toContain('OEM/ODM');
    expect(product.seoTitle).toContain('10kV Electrical Insulation Safety Shoes');
    expect(product.seoDescription).toContain('breathable mesh');
  });

  test('keeps the original main image and adds all seven optimized gallery assets for product 008', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '008');

    expect(product.image).toBe('008.jpg');
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(7);
    expect(product.gallery[0].image).toBe('008-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(8);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established template and confirmed impact-puncture copy for product 008', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '008');

    expect(product.name).toBe("Men's Black Breathable Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('IMPACT PROTECTION + PUNCTURE RESISTANCE + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('BREATHABLE MESH + REINFORCED SYNTHETIC LEATHER');
    expect(product.material).toBe('WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-008');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('impact protection');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.seoTitle).toContain('Impact & Puncture Protection');
    expect(product.seoDescription).toContain('anti-slip injected PU outsole');
  });

  test('keeps the original main image and adds all seven optimized gallery assets for product 009', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '009');

    expect(product.image).toBe('009.jpg');
    expect(product.hammerEffect).not.toBe(true);
    expect(product.antistaticEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(7);
    expect(product.gallery[0].image).toBe('009-gallery-gas-station.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(8);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established template and impact-puncture-antistatic copy for product 009', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '009');

    expect(product.name).toBe("Men's Black Antistatic Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('IMPACT PROTECTION + PUNCTURE RESISTANCE + ANTISTATIC PROTECTION');
    expect(product.upperMaterial).toBe('BREATHABLE MESH + REINFORCED SYNTHETIC LEATHER');
    expect(product.material).toBe('WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-009');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('antistatic construction');
    expect(product.description).toContain('impact protection');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.seoTitle).toContain('Antistatic Safety Shoes');
    expect(product.seoDescription).toContain('anti-slip injected PU outsole');
  });

  test('keeps the original main image and adds all seven optimized gallery assets for product 010', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '010');

    expect(product.image).toBe('010.jpg');
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(7);
    expect(product.gallery[0].image).toBe('010-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(8);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established template and confirmed impact-puncture copy for product 010', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '010');

    expect(product.name).toBe("Men's Tan Suede Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('PROTECTIVE TOE CAP + PUNCTURE-RESISTANT MIDSOLE + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('PERFORATED SUEDE LEATHER + BREATHABLE MESH LINING');
    expect(product.material).toBe('WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-010');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('protective toe');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('perforated suede leather');
    expect(product.description).toContain('OEM/ODM');
    expect(product.seoTitle).toContain('Impact & Puncture Protection');
    expect(product.seoDescription).toContain('anti-slip injected PU outsole');
  });

  test('keeps the original main image and adds all seventeen optimized gallery assets for product 011', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '011');

    expect(product.image).toBe('011.jpg');
    expect(product.hammerEffect).not.toBe(true);
    expect(product.sparkEffect).toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(17);
    expect(product.gallery[0].image).toBe('011-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(18);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established template and 6kV impact-puncture copy for product 011', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '011');

    expect(product.name).toBe("Men's 6kV Electrical Insulation Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('6KV ELECTRICAL INSULATION + PROTECTIVE TOE CAP + KEVLAR PUNCTURE-RESISTANT MIDSOLE');
    expect(product.upperMaterial).toBe('COW SUEDE LEATHER + BREATHABLE MESH');
    expect(product.material).toBe('WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-011');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('6kV electrical insulation');
    expect(product.description).toContain('protective toe');
    expect(product.description).toContain('Kevlar puncture-resistant midsole');
    expect(product.description).toContain('cow suede leather');
    expect(product.description).toContain('OEM/ODM');
    expect(product.seoTitle).toContain('6kV Electrical Insulation Safety Shoes');
    expect(product.seoDescription).toContain('anti-slip injected PU outsole');
  });

  test('keeps the original main image and adds all sixteen optimized gallery assets for product 012', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '012');

    expect(product.image).toBe('012.jpg');
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(16);
    expect(product.gallery[0].image).toBe('012-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(17);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established template and rubber-outsole impact-puncture copy for product 012', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '012');

    expect(product.name).toBe("Men's Grey Suede Rubber Outsole Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('STEEL TOE CAP + KEVLAR PUNCTURE-RESISTANT MIDSOLE + WRAPAROUND TOE GUARD');
    expect(product.upperMaterial).toBe('SUEDE LEATHER + BREATHABLE MESH');
    expect(product.material).toBe('WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-012');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('steel toe cap');
    expect(product.description).not.toContain('European-standard');
    expect(product.description).toContain('Kevlar puncture-resistant midsole');
    expect(product.description).toContain('suede leather');
    expect(product.description).not.toContain('cow suede leather');
    expect(product.description).toContain('anti-slip rubber outsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('rubber-outsole');
    expect(product.tags).not.toContain('pu-outsole');
    expect(product.seoTitle).toContain('Rubber Outsole');
    expect(product.seoDescription).toContain('anti-slip rubber outsole');
    expect(JSON.stringify(product)).not.toMatch(/European/i);
  });

  test('keeps the original main image and adds all eighteen optimized gallery assets for product 013', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '013');

    expect(product.image).toBe('013.jpg');
    expect(product.hammerEffect).not.toBe(true);
    expect(product.sparkEffect).toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(18);
    expect(product.gallery[0].image).toBe('013-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(19);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established template and 6kV rubber-outsole impact-puncture copy for product 013', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '013');

    expect(product.name).toBe("Men's Blue Suede 6kV Electrical Insulation Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('6KV ELECTRICAL INSULATION + METAL-FREE PROTECTIVE TOE CAP + PUNCTURE-RESISTANT MIDSOLE');
    expect(product.upperMaterial).toBe('SUEDE LEATHER + BREATHABLE MESH');
    expect(product.material).toBe('WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-013');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('6kV electrical insulation');
    expect(product.description).toContain('metal-free protective toe');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('suede leather');
    expect(product.description).toContain('anti-slip rubber outsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('insulation');
    expect(product.tags).toContain('rubber-outsole');
    expect(product.seoTitle).toContain('6kV Electrical Insulation Safety Shoes');
    expect(product.seoDescription).toContain('anti-slip rubber outsole');
    expect(JSON.stringify(product)).not.toMatch(/European|cow suede/i);
  });

  test('keeps the original main image and adds all seven optimized gallery assets for product 014', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '014');

    expect(product.image).toBe('014.jpg');
    expect(product.antistaticEffect).toBe(true);
    expect(product.hammerEffect).not.toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(7);
    expect(product.gallery[0].image).toBe('014-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(8);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established template and solid-PU antistatic copy for product 014', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '014');

    expect(product.name).toBe("Men's Blue Suede Antistatic Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE + ANTISTATIC PROTECTION');
    expect(product.upperMaterial).toBe('SUEDE LEATHER + BREATHABLE MESH');
    expect(product.material).toBe('WEAR-RESISTANT ANTI-SLIP SOLID PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-014');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('antistatic construction');
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('suede leather');
    expect(product.description).toContain('anti-slip solid PU outsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('anti-static');
    expect(product.tags).toContain('pu-outsole');
    expect(product.seoTitle).toContain('Antistatic Safety Shoes');
    expect(product.seoDescription).toContain('anti-slip solid PU outsole');
    expect(JSON.stringify(product)).not.toMatch(/European|cow suede/i);
  });

  test('keeps the original main image and adds all ten optimized gallery assets for product 015', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '015');

    expect(product.image).toBe('015.jpg');
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(10);
    expect(product.gallery[0].image).toBe('015-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(11);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established template and rubber-outsole impact-puncture copy for product 015', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '015');

    expect(product.name).toBe("Men's Tan Breathable Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('COW SUEDE LEATHER + BREATHABLE MESH');
    expect(product.material).toBe('WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-015');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description.toLowerCase()).toContain('breathable mesh');
    expect(product.description.toLowerCase()).toContain('cow suede leather');
    expect(product.description.toLowerCase()).not.toContain('synthetic leather');
    expect(product.description).toContain('anti-slip rubber outsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('rubber-outsole');
    expect(product.seoTitle).toContain('Rubber Outsole');
    expect(product.seoDescription).toContain('anti-slip rubber outsole');
    expect(JSON.stringify(product)).not.toMatch(/European/i);
  });

  test('keeps the original main image and adds all ten optimized gallery assets for product 016', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '016');

    expect(product.image).toBe('016.jpg');
    expect(product.sparkEffect).toBe(true);
    expect(product.hammerEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(10);
    expect(product.gallery[0].image).toBe('016-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(11);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established template and 10kV insulation PU-outsole copy for product 016', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '016');

    expect(product.name).toBe("Men's Blue 10kV Electrical Insulation Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE + 10KV ELECTRICAL INSULATION');
    expect(product.upperMaterial).toBe('SUEDE LEATHER + BREATHABLE MESH');
    expect(product.material).toBe('WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-016');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('10kV electrical insulation');
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description.toLowerCase()).toContain('suede leather');
    expect(product.description).toContain('anti-slip injected PU outsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('insulation');
    expect(product.tags).toContain('pu-outsole');
    expect(product.seoTitle).toContain('10kV Electrical Insulation Safety Shoes');
    expect(product.seoDescription).toContain('anti-slip injected PU outsole');
    expect(JSON.stringify(product)).not.toMatch(/European|cow suede/i);
  });

  test('keeps the original main image and adds all nine optimized gallery assets for product 017', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '017');

    expect(product.image).toBe('017.jpg');
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(9);
    expect(product.gallery[0].image).toBe('017-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(10);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established template and optimized impact-puncture PU-outsole SEO copy for product 017', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '017');

    expect(product.name).toBe("Men's Black Industrial Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('WEAR-RESISTANT SYNTHETIC LEATHER + BREATHABLE MESH LINING');
    expect(product.material).toBe('WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-017');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('wear-resistant synthetic leather');
    expect(product.description).toContain('breathable mesh lining');
    expect(product.description).toContain('anti-slip injected PU outsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('pu-outsole');
    expect(product.seoTitle).toContain('Black Safety Shoes');
    expect(product.seoTitle).toContain('PU Outsole');
    expect(product.seoDescription).toContain('anti-slip injected PU outsole');
    expect(product.seoKeywords).toContain('Puncture-Resistant Safety Shoes');
    expect(JSON.stringify(product)).not.toMatch(/European|cow suede/i);
  });

  test('keeps the original main image and adds all ten optimized gallery assets for product 018', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '018');

    expect(product.image).toBe('018.jpg');
    expect(product.sparkEffect).toBe(true);
    expect(product.hammerEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(10);
    expect(product.gallery[0].image).toBe('018-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(11);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established template and 10kV microfiber-leather PU-outsole copy for product 018', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '018');

    expect(product.name).toBe("Men's Black Microfiber Leather 10kV Electrical Insulation Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE + 10KV ELECTRICAL INSULATION');
    expect(product.upperMaterial).toBe('MICROFIBER LEATHER + BREATHABLE MESH LINING');
    expect(product.material).toBe('WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-018');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('10kV electrical insulation');
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('microfiber leather');
    expect(product.description).toContain('breathable mesh lining');
    expect(product.description).toContain('anti-slip injected PU outsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('insulation');
    expect(product.tags).toContain('pu-outsole');
    expect(product.seoTitle).toContain('10kV Electrical Insulation Safety Shoes');
    expect(product.seoTitle).toContain('PU Outsole');
    expect(product.seoDescription).toContain('microfiber leather');
    expect(product.seoDescription).toContain('anti-slip injected PU outsole');
    expect(product.seoKeywords).toContain('Puncture-Resistant Safety Shoes');
    expect(JSON.stringify(product)).not.toMatch(/European|suede/i);
  });

  test('keeps the original main image plus nine optimized gallery assets for product 019', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '019');

    expect(product.image).toBe('019.jpg');
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(9);
    expect(product.gallery[0].image).toBe('019-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(10);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });
  });

  test('uses the established template and optimized suede impact-puncture PU-outsole SEO copy for product 019', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '019');

    expect(product.name).toBe("Men's Tan Suede Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('SUEDE LEATHER + PERFORATED BREATHABLE PANELS + MESH LINING');
    expect(product.material).toBe('WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-019');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('perforated suede leather');
    expect(product.description).toContain('breathable padded mesh lining');
    expect(product.description).toContain('anti-slip injected PU outsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('pu-outsole');
    expect(product.tags).not.toContain('insulation');
    expect(product.seoTitle).toContain('Tan Suede Safety Shoes');
    expect(product.seoTitle).toContain('PU Outsole');
    expect(product.seoDescription).toContain('anti-slip injected PU outsole');
    expect(product.seoKeywords).toContain('Puncture-Resistant Safety Shoes');
    expect(JSON.stringify(product)).not.toMatch(/European|cow suede|10kV electrical insulation/i);
  });

  test('keeps the original main image plus eight optimized gallery assets for product 020', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '020');

    expect(product.image).toBe('020.jpg');
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(8);
    expect(product.gallery[0].image).toBe('020-gallery-warehouse-work.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(9);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });

    const originalMainImage = readFileSync(resolve(process.cwd(), 'src/assets/catalogue/products/020.jpg'));
    expect(createHash('sha256').update(originalMainImage).digest('hex')).toBe(
      '5e023346b9d8776baa64f8db56c4340106baf759ae3b25c2e757fc258ccb8dca',
    );
  });

  test('uses the established template and optimized blue suede impact-puncture PU-outsole SEO copy for product 020', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '020');

    expect(product.name).toBe("Men's Blue Suede Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('SUEDE LEATHER + BREATHABLE MESH + PADDED MESH LINING');
    expect(product.material).toBe('LIGHTWEIGHT WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-020');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('Suede leather');
    expect(product.description).toContain('breathable mesh panels');
    expect(product.description).toContain('anti-slip injected PU outsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('pu-outsole');
    expect(product.tags).not.toContain('insulation');
    expect(product.tags).not.toContain('anti-static');
    expect(product.seoTitle).toContain('Blue Suede Safety Shoes');
    expect(product.seoTitle).toContain('PU Outsole');
    expect(product.seoDescription).toContain('anti-slip injected PU outsole');
    expect(product.seoKeywords).toContain('Puncture-Resistant Work Shoes');
    expect(JSON.stringify(product)).not.toMatch(/European|10kV electrical insulation|antistatic/i);
  });

  test('keeps the original main image plus seven optimized gallery assets for product 021', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '021');

    expect(product.image).toBe('021.jpg');
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(7);
    expect(product.gallery[0].image).toBe('021-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(8);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });

    const originalMainImage = readFileSync(resolve(process.cwd(), 'src/assets/catalogue/products/021.jpg'));
    expect(createHash('sha256').update(originalMainImage).digest('hex')).toBe(
      'ca24735aeb3199f68a85c8a6eb51627ef3c206d982baf38a1d9a58213f34616b',
    );
  });

  test('uses the established template and optimized navy suede impact-puncture PU-outsole SEO copy for product 021', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '021');

    expect(product.name).toBe("Men's Navy Suede Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('SUEDE LEATHER + BREATHABLE OPEN MESH + PADDED MESH LINING');
    expect(product.material).toBe('LIGHTWEIGHT WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-021');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('Suede leather');
    expect(product.description).toContain('breathable mesh panels');
    expect(product.description).toContain('anti-slip injected PU outsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('pu-outsole');
    expect(product.tags).not.toContain('insulation');
    expect(product.tags).not.toContain('anti-static');
    expect(product.seoTitle).toContain('Navy Suede Safety Shoes');
    expect(product.seoTitle).toContain('PU Outsole');
    expect(product.seoDescription).toContain('anti-slip injected PU outsole');
    expect(product.seoKeywords).toContain('Puncture-Resistant Work Shoes');
    expect(JSON.stringify(product)).not.toMatch(/European|10kV electrical insulation|antistatic/i);
  });

  test('keeps the original main image plus seven optimized gallery assets for product 022', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '022');

    expect(product.image).toBe('022.jpg');
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(7);
    expect(product.gallery[0].image).toBe('022-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(8);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });

    const originalMainImage = readFileSync(resolve(process.cwd(), 'src/assets/catalogue/products/022.jpg'));
    expect(createHash('sha256').update(originalMainImage).digest('hex')).toBe(
      'a82ab99ef5d8866ece5bee9c5d21394326ec0d502290dea167b644e86871d190',
    );
  });

  test('uses the established template and optimized black suede impact-puncture PU-outsole SEO copy for product 022', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '022');

    expect(product.name).toBe("Men's Black Suede Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('SUEDE LEATHER + BREATHABLE OPEN MESH + PADDED MESH LINING');
    expect(product.material).toBe('LIGHTWEIGHT WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-022');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('Suede leather');
    expect(product.description).toContain('breathable open mesh panels');
    expect(product.description).toContain('anti-slip injected PU outsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('pu-outsole');
    expect(product.tags).not.toContain('insulation');
    expect(product.tags).not.toContain('anti-static');
    expect(product.seoTitle).toContain('Black Suede Safety Shoes');
    expect(product.seoTitle).toContain('PU Outsole');
    expect(product.seoDescription).toContain('anti-slip injected PU outsole');
    expect(product.seoKeywords).toContain('Puncture-Resistant Work Shoes');
    expect(JSON.stringify(product)).not.toMatch(/European|10kV electrical insulation|antistatic/i);
  });

  test('keeps the original main image plus seven optimized gallery assets for product 023', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '023');

    expect(product.image).toBe('023.jpg');
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(7);
    expect(product.gallery[0].image).toBe('023-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(8);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });

    const originalMainImage = readFileSync(resolve(process.cwd(), 'src/assets/catalogue/products/023.jpg'));
    expect(createHash('sha256').update(originalMainImage).digest('hex')).toBe(
      'c1b61d48dc56341801501b3d92683130e5c108d802a67cbd905aa1c167f22421',
    );
  });

  test('uses the established template and optimized microfiber impact-puncture solid-PU SEO copy for product 023', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '023');

    expect(product.name).toBe("Men's Grey Microfiber Leather Safety Shoes with Impact & Puncture Protection");
    expect(product.function).toBe('STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('MICROFIBER LEATHER + BREATHABLE OPEN MESH + PADDED MESH LINING');
    expect(product.material).toBe('SOLID WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-023');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('microfiber leather');
    expect(product.description).toContain('breathable open mesh panels');
    expect(product.description).toContain('solid wear-resistant anti-slip injected PU outsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('pu-outsole');
    expect(product.tags).not.toContain('insulation');
    expect(product.tags).not.toContain('anti-static');
    expect(product.seoTitle).toContain('Grey Microfiber Safety Shoes');
    expect(product.seoTitle).toContain('Solid PU Outsole');
    expect(product.seoDescription).toContain('solid anti-slip injected PU outsole');
    expect(product.seoKeywords).toContain('Microfiber Leather Work Shoes');
    expect(JSON.stringify(product)).not.toMatch(/European|10kV electrical insulation|antistatic/i);
  });

  test('keeps the original main image plus eight optimized gallery assets for product 024', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '024');

    expect(product.image).toBe('024.jpg');
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(8);
    expect(product.gallery[0].image).toBe('024-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(9);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });

    const originalMainImage = readFileSync(resolve(process.cwd(), 'src/assets/catalogue/products/024.jpg'));
    expect(createHash('sha256').update(originalMainImage).digest('hex')).toBe(
      'baf9722e6b5dea272bd5b6c994a5b8c0bf0878992783e3a1815f7a083e6e5022',
    );
  });

  test('uses varied SEO-first microfiber impact-puncture solid-PU copy for product 024', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '024');

    expect(product.name).toBe('Grey & Orange Microfiber Safety Shoes with Impact & Puncture Protection');
    expect(product.name).not.toMatch(/^(men|man|men's)\b/i);
    expect(product.function).toBe('STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('MICROFIBER LEATHER + BREATHABLE MESH + REINFORCED WEBBING');
    expect(product.material).toBe('SOLID WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-024');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toMatch(/^Engineered for/);
    expect(product.description).not.toMatch(/^(men|man|men's)\b/i);
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('microfiber leather');
    expect(product.description).toContain('breathable mesh panels');
    expect(product.description).toContain('solid wear-resistant anti-slip injected PU outsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('pu-outsole');
    expect(product.tags).not.toContain('insulation');
    expect(product.tags).not.toContain('anti-static');
    expect(product.seoTitle).toContain('Grey Microfiber Safety Shoes');
    expect(product.seoTitle).toContain('Solid PU Outsole');
    expect(product.seoDescription).toMatch(/^Grey and orange microfiber safety shoes/);
    expect(product.seoDescription).not.toMatch(/^(men|man|men's)\b/i);
    expect(product.seoKeywords).toContain('Puncture-Resistant Work Shoes');
    expect(JSON.stringify(product)).not.toMatch(/European|10kV electrical insulation|antistatic/i);
  });

  test('keeps the original main image plus seven optimized gallery assets for product 025', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '025');

    expect(product.image).toBe('025.jpg');
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(7);
    expect(product.gallery[0].image).toBe('025-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(8);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });

    const originalMainImage = readFileSync(resolve(process.cwd(), 'src/assets/catalogue/products/025.jpg'));
    expect(createHash('sha256').update(originalMainImage).digest('hex')).toBe(
      '08b6ed4ac0967db981b0e0a87bfa1451bd113593f902d71cd625b0c848986daa',
    );
  });

  test('uses varied SEO-first suede impact-puncture solid-PU copy for product 025', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '025');

    expect(product.name).toBe('Tan Suede Safety Shoes with Steel Toe & Puncture Protection');
    expect(product.name).not.toMatch(/^(men|man|men's)\b/i);
    expect(product.function).toBe('STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('SUEDE LEATHER + BREATHABLE MESH + REINFORCED TOE OVERLAY');
    expect(product.material).toBe('SOLID WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-025');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toMatch(/^Purpose-built for/);
    expect(product.description).not.toMatch(/^(men|man|men's)\b/i);
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('suede leather upper');
    expect(product.description).toContain('breathable mesh panels');
    expect(product.description).toContain('solid wear-resistant anti-slip injected PU outsole');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('pu-outsole');
    expect(product.tags).not.toContain('insulation');
    expect(product.tags).not.toContain('anti-static');
    expect(product.seoTitle).toContain('Tan Suede Safety Shoes');
    expect(product.seoTitle).toContain('Solid PU Outsole');
    expect(product.seoDescription).toMatch(/^Tan suede safety shoes/);
    expect(product.seoDescription).not.toMatch(/^(men|man|men's)\b/i);
    expect(product.seoKeywords).toContain('Puncture-Resistant Safety Shoes');
    expect(JSON.stringify(product)).not.toMatch(/European|10kV electrical insulation|antistatic/i);
  });

  test('keeps the original main image plus eight optimized gallery assets for product 026', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '026');

    expect(product.image).toBe('026.jpg');
    expect(product.sparkEffect).toBe(true);
    expect(product.hammerEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(8);
    expect(product.gallery[0].image).toBe('026-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(9);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });

    const originalMainImage = readFileSync(resolve(process.cwd(), 'src/assets/catalogue/products/026.jpg'));
    expect(createHash('sha256').update(originalMainImage).digest('hex')).toBe(
      'df4da460228162ac58652ca049c982100a5391d1b38a55884e3ea29c16510133',
    );
  });

  test('uses professional 6kV insulation, impact-puncture and labour-safety SEO copy for product 026', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '026');

    expect(product.name).toBe('Black Suede 6kV Electrical Insulation Safety Shoes with Impact & Puncture Protection');
    expect(product.name).not.toMatch(/^(men|man|men's)\b/i);
    expect(product.function).toBe('6KV ELECTRICAL INSULATION + STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE');
    expect(product.upperMaterial).toBe('SUEDE LEATHER + BREATHABLE MESH + REFLECTIVE SIDE DETAIL');
    expect(product.material).toBe('SOLID WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-026');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toMatch(/^Developed for/);
    expect(product.description).not.toMatch(/^(men|man|men's)\b/i);
    expect(product.description).toContain('6kV electrical insulation configuration');
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('suede leather upper');
    expect(product.description).toContain('breathable mesh panels');
    expect(product.description).toContain('solid wear-resistant anti-slip injected PU outsole');
    expect(product.description).toContain('certification scope');
    expect(product.description).toContain('test reports');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('insulation');
    expect(product.tags).toContain('pu-outsole');
    expect(product.tags).not.toContain('anti-static');
    expect(product.seoTitle).toContain('6kV Electrical Insulation Safety Shoes');
    expect(product.seoTitle).toContain('Solid PU Outsole');
    expect(product.seoDescription).toMatch(/^Black suede 6kV electrical insulation safety shoes/);
    expect(product.seoKeywords).toContain('Labour Protection Shoes');
    expect(product.seoKeywords).toContain('PPE Safety Shoes');
    expect(product.seoKeywords).toContain('Industrial Safety Footwear');
    expect(JSON.stringify(product)).not.toMatch(/European|10kV electrical insulation|antistatic/i);
  });

  test('keeps the original main image plus eight optimized gallery assets for product 027', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '027');

    expect(product.image).toBe('027.jpg');
    expect(product.hammerEffect).toBe(true);
    expect(product.sparkEffect).not.toBe(true);
    expect(product.antistaticEffect).not.toBe(true);
    expect(product.gallery).toHaveLength(8);
    expect(product.gallery[0].image).toBe('027-gallery-clean-product.jpg');

    const imageNames = [product.image, ...product.gallery.map((item) => item.image)];
    expect(new Set(imageNames).size).toBe(9);
    imageNames.forEach((image) => {
      const imagePath = resolve(process.cwd(), `src/assets/catalogue/products/${image}`);
      expect(existsSync(imagePath)).toBe(true);
      expect(statSync(imagePath).size).toBeLessThan(1_000_000);
    });
    product.gallery.forEach((item) => {
      expect(item.alt.length).toBeGreaterThan(12);
    });

    const originalMainImage = readFileSync(resolve(process.cwd(), 'src/assets/catalogue/products/027.jpg'));
    expect(createHash('sha256').update(originalMainImage).digest('hex')).toBe(
      '62ab7eb19a6f40cebcabddb4333e5b5fbe7cdf6c33794d8e16ea8eeb55343199',
    );
  });

  test('uses professional suede impact-puncture solid-PU and labour-safety SEO copy for product 027', () => {
    const products = JSON.parse(readFileSync(cataloguePath, 'utf8'));
    const product = products.find((item) => item.id === '027');

    expect(product.name).toBe('Blue Suede Steel Toe Safety Shoes with Puncture Protection & Solid PU Outsole');
    expect(product.name).not.toMatch(/^(men|man|men's)\b/i);
    expect(product.function).toBe('STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE + ANTI-SLIP GRIP');
    expect(product.upperMaterial).toBe('BLUE SUEDE LEATHER + BREATHABLE MESH');
    expect(product.material).toBe('SOLID WEAR-RESISTANT ANTI-SLIP INJECTED PU OUTSOLE');
    expect(product.sizeSystem).toBe('CHINA');
    expect(product.sizeOptions).toHaveLength(11);
    expect(product.sizeOptions[0]).toEqual({ china: '36', usMen: '4' });
    expect(product.sizeOptions.at(-1)).toEqual({ china: '46', usMen: '12' });
    expect(product.displayModel).toBe('NSD-027');
    expect(product.hideConfigurationNote).toBe(true);
    expect(product.highlights).toHaveLength(4);
    expect(product.description).toMatch(/^Engineered for/);
    expect(product.description).not.toMatch(/^(men|man|men's)\b/i);
    expect(product.description).toContain('steel toe cap');
    expect(product.description).toContain('puncture-resistant midsole');
    expect(product.description).toContain('suede leather upper');
    expect(product.description).toContain('breathable mesh panels');
    expect(product.description).toContain('solid wear-resistant anti-slip injected PU outsole');
    expect(product.description).toContain('certification scope');
    expect(product.description).toContain('test reports');
    expect(product.description).toContain('OEM/ODM');
    expect(product.tags).toContain('impact-puncture');
    expect(product.tags).toContain('pu-outsole');
    expect(product.tags).not.toContain('insulation');
    expect(product.tags).not.toContain('anti-static');
    expect(product.seoTitle).toContain('Blue Suede Steel Toe Safety Shoes');
    expect(product.seoTitle).toContain('Puncture-Resistant PU Work Shoes');
    expect(product.seoDescription).toMatch(/^Blue suede steel toe safety shoes/);
    expect(product.seoKeywords).toContain('Labour Protection Shoes');
    expect(product.seoKeywords).toContain('PPE Safety Shoes');
    expect(product.seoKeywords).toContain('Industrial Safety Footwear');
    expect(JSON.stringify(product)).not.toMatch(/European|6kV electrical insulation|10kV electrical insulation|antistatic/i);
  });
});
