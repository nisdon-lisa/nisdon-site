export const EDITOR_PASSWORD_KEY = 'nisdon-editor-passphrase-v1';
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

const toHex = (bytes) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');

export async function hashPassphrase(passphrase) {
  const bytes = new TextEncoder().encode(`nisdon-editor:${passphrase}`);
  if (globalThis.crypto?.subtle) {
    return `sha256:${toHex(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256', bytes)))}`;
  }
  let hash = 2166136261;
  bytes.forEach((byte) => { hash ^= byte; hash = Math.imul(hash, 16777619); });
  return `local:${(hash >>> 0).toString(16).padStart(8, '0')}:${bytes.length}`;
}

export async function verifyPassphrase(passphrase, expectedHash) {
  return (await hashPassphrase(passphrase)) === expectedHash;
}

const patchById = (items = [], id, patch) => {
  const existing = items.find((item) => item.id === id);
  return existing
    ? items.map((item) => item.id === id ? { ...item, ...patch, id } : item)
    : [...items, { id, ...patch }];
};

export function applyProductPatch(overrides = {}, id, patch) {
  return { ...overrides, products: patchById(overrides.products, id, patch) };
}

export function applyCategoryPatch(overrides = {}, id, patch) {
  return { ...overrides, categories: patchById(overrides.categories, id, patch) };
}

export function applySitePatch(overrides = {}, section, patch) {
  return { ...overrides, site: { ...(overrides.site ?? {}), [section]: { ...(overrides.site?.[section] ?? {}), ...patch } } };
}

export function readImageFile(file) {
  if (!ALLOWED_IMAGE_TYPES.has(file?.type)) return Promise.reject(new Error('Choose a JPG, PNG, or WebP image.'));
  if (file.size > MAX_IMAGE_BYTES) return Promise.reject(new Error('Images must be 5 MB or smaller.'));
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('The selected image could not be read.'));
    reader.readAsDataURL(file);
  });
}
