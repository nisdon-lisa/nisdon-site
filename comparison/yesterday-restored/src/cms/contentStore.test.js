import { describe, expect, test } from 'vitest';
import {
  CONTENT_SCHEMA_VERSION,
  createContentStore,
  exportContent,
  importContent,
  mergeContent,
} from './contentStore';

const defaults = {
  version: CONTENT_SCHEMA_VERSION,
  products: [
    { id: '001', name: 'Default one', image: '001.jpg', tags: ['impact-puncture'] },
    { id: '002', name: 'Default two', image: '002.jpg', tags: ['insulation'] },
  ],
  categories: [
    { id: 'impact-puncture', label: 'Impact & puncture', visible: true },
    { id: 'insulation', label: 'Electrical insulation', visible: true },
  ],
  site: { hero: { title: 'Default title', copy: 'Default copy' }, contact: { email: 'sales@example.com' } },
};

const memoryStorage = (initial = {}) => {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
};

describe('contentStore', () => {
  test('loads defaults when browser storage is empty', () => {
    const store = createContentStore({ storage: memoryStorage(), defaults });

    expect(store.load()).toEqual(defaults);
  });

  test('merges product, category, and nested site overrides without dropping defaults', () => {
    const merged = mergeContent(defaults, {
      products: [{ id: '002', name: 'Edited two', imageData: 'data:image/jpeg;base64,abc' }],
      categories: [{ id: 'insulation', label: 'Insulated footwear' }],
      site: { hero: { title: 'Edited title' } },
    });

    expect(merged.products[0].name).toBe('Default one');
    expect(merged.products[1]).toMatchObject({ id: '002', name: 'Edited two', image: '002.jpg', imageData: 'data:image/jpeg;base64,abc' });
    expect(merged.categories[1]).toMatchObject({ id: 'insulation', label: 'Insulated footwear', visible: true });
    expect(merged.site.hero).toEqual({ title: 'Edited title', copy: 'Default copy' });
    expect(merged.site.contact.email).toBe('sales@example.com');
  });

  test('saves only overrides and returns merged content on the next load', () => {
    const storage = memoryStorage();
    const store = createContentStore({ storage, defaults });
    store.save({ products: [{ id: '001', name: 'Saved edit' }], site: { hero: { copy: 'Saved copy' } } });

    expect(store.load().products[0].name).toBe('Saved edit');
    expect(store.load().products[1].name).toBe('Default two');
    expect(store.load().site.hero.copy).toBe('Saved copy');
  });

  test('rejects malformed or incompatible imports without changing saved content', () => {
    const storage = memoryStorage();
    const store = createContentStore({ storage, defaults });
    store.save({ products: [{ id: '001', name: 'Keep me' }] });

    expect(() => importContent('{bad json')).toThrow('valid JSON');
    expect(() => importContent(JSON.stringify({ version: 999, overrides: {} }))).toThrow('version');
    expect(store.load().products[0].name).toBe('Keep me');
  });

  test('exports and imports a portable versioned backup', () => {
    const backup = exportContent({ products: [{ id: '001', name: 'Portable edit' }] });
    const parsed = importContent(backup);

    expect(parsed).toEqual({ products: [{ id: '001', name: 'Portable edit' }] });
    expect(JSON.parse(backup).version).toBe(CONTENT_SCHEMA_VERSION);
  });

  test('falls back to defaults when storage access fails', () => {
    const storage = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); }, removeItem: () => {} };
    const store = createContentStore({ storage, defaults });

    expect(store.load()).toEqual(defaults);
    expect(() => store.save({ site: { hero: { title: 'Edit' } } })).not.toThrow();
  });
});
