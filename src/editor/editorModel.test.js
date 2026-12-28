import { describe, expect, test } from 'vitest';
import {
  EDITOR_PASSWORD_KEY,
  applyCategoryPatch,
  applyProductPatch,
  hashPassphrase,
  readImageFile,
  verifyPassphrase,
} from './editorModel';

describe('editorModel', () => {
  test('stores a non-plain-text passphrase hash and verifies it', async () => {
    const hash = await hashPassphrase('catalogue-owner');

    expect(hash).not.toBe('catalogue-owner');
    expect(hash.length).toBeGreaterThan(10);
    expect(await verifyPassphrase('catalogue-owner', hash)).toBe(true);
    expect(await verifyPassphrase('wrong', hash)).toBe(false);
    expect(EDITOR_PASSWORD_KEY).toBeTruthy();
  });

  test('updates one product override without dropping another product edit', () => {
    const overrides = { products: [{ id: '001', name: 'First edit' }] };
    const next = applyProductPatch(overrides, '135', { name: 'New model', isPlaceholder: false });

    expect(next.products).toEqual([
      { id: '001', name: 'First edit' },
      { id: '135', name: 'New model', isPlaceholder: false },
    ]);
  });

  test('updates category labels while preserving visibility', () => {
    const overrides = { categories: [{ id: 'insulation', visible: false }] };
    const next = applyCategoryPatch(overrides, 'insulation', { label: 'Insulated footwear' });

    expect(next.categories).toEqual([{ id: 'insulation', visible: false, label: 'Insulated footwear' }]);
  });

  test('accepts normal web images and rejects oversized or unsupported files', async () => {
    const valid = new File(['image'], 'shoe.png', { type: 'image/png' });
    expect(await readImageFile(valid)).toMatch(/^data:image\/png;base64,/);

    const unsupported = new File(['text'], 'shoe.txt', { type: 'text/plain' });
    await expect(readImageFile(unsupported)).rejects.toThrow('JPG, PNG, or WebP');

    const oversized = new File([new Uint8Array(5 * 1024 * 1024 + 1)], 'huge.jpg', { type: 'image/jpeg' });
    await expect(readImageFile(oversized)).rejects.toThrow('5 MB');
  });
});
