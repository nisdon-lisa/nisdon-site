export const CONTENT_SCHEMA_VERSION = 1;
const DEFAULT_STORAGE_KEY = 'nisdon-site-content-v1';

const clone = (value) => JSON.parse(JSON.stringify(value));

const mergeObject = (base, patch) => {
  if (!patch || typeof patch !== 'object' || Array.isArray(patch)) return base;
  const result = { ...base };
  Object.entries(patch).forEach(([key, value]) => {
    result[key] = value && typeof value === 'object' && !Array.isArray(value)
      ? mergeObject(base?.[key] ?? {}, value)
      : value;
  });
  return result;
};

const mergeById = (base = [], patches = []) => {
  const patchMap = new Map(patches.filter((item) => item?.id).map((item) => [item.id, item]));
  const merged = base.map((item) => mergeObject(item, patchMap.get(item.id)));
  const knownIds = new Set(base.map((item) => item.id));
  patches.filter((item) => item?.id && !knownIds.has(item.id)).forEach((item) => merged.push(clone(item)));
  return merged;
};

const migrateOverrides = (defaults, overrides) => {
  if (!Array.isArray(overrides?.products)) return { overrides, changed: false };

  const defaultProducts = new Map((defaults?.products ?? []).map((product) => [product.id, product]));
  let changed = false;
  const products = overrides.products.map((patch) => {
    const defaultProduct = defaultProducts.get(patch?.id);
    if (defaultProduct?.contentRevision && patch?.contentRevision !== defaultProduct.contentRevision) {
      const migratedPatch = {
        id: patch.id,
        ...(patch.image ? { image: patch.image } : {}),
        ...(patch.imageData ? { imageData: patch.imageData } : {}),
        contentRevision: defaultProduct.contentRevision,
      };
      changed = true;
      return migratedPatch;
    }
    if (!defaultProduct?.name || patch?.name !== `NISDON ${defaultProduct.name}`) return patch;

    const { name: _staleName, ...rest } = patch;
    changed = true;
    return rest;
  });

  return changed ? { overrides: { ...overrides, products }, changed: true } : { overrides, changed: false };
};

export function mergeContent(defaults, overrides = {}) {
  return {
    ...clone(defaults),
    products: mergeById(defaults.products, overrides.products),
    categories: mergeById(defaults.categories, overrides.categories),
    site: mergeObject(defaults.site, overrides.site),
  };
}

export function exportContent(overrides = {}) {
  return JSON.stringify({
    version: CONTENT_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    overrides,
  }, null, 2);
}

export function importContent(json) {
  let parsed;
  try {
    parsed = JSON.parse(json);
  } catch {
    throw new Error('The selected backup is not valid JSON.');
  }
  if (parsed?.version !== CONTENT_SCHEMA_VERSION) {
    throw new Error(`Unsupported content backup version. Expected version ${CONTENT_SCHEMA_VERSION}.`);
  }
  if (!parsed.overrides || typeof parsed.overrides !== 'object' || Array.isArray(parsed.overrides)) {
    throw new Error('The backup does not contain valid content overrides.');
  }
  return parsed.overrides;
}

export function createContentStore({ storage = globalThis.localStorage, defaults, key = DEFAULT_STORAGE_KEY }) {
  let memoryOverrides = {};

  const readOverrides = () => {
    try {
      const raw = storage?.getItem(key);
      if (!raw) return memoryOverrides;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return memoryOverrides;

      const migrated = migrateOverrides(defaults, parsed);
      if (migrated.changed) {
        memoryOverrides = clone(migrated.overrides);
        try { storage?.setItem(key, JSON.stringify(memoryOverrides)); } catch { /* keep migrated data in memory */ }
      }
      return migrated.overrides;
    } catch {
      return memoryOverrides;
    }
  };

  const writeOverrides = (overrides) => {
    memoryOverrides = clone(overrides ?? {});
    try {
      storage?.setItem(key, JSON.stringify(memoryOverrides));
    } catch {
      // Browser privacy modes and storage quotas should not make the editor crash.
    }
  };

  return {
    load: () => mergeContent(defaults, readOverrides()),
    save: (overrides) => writeOverrides(overrides),
    reset: () => {
      memoryOverrides = {};
      try { storage?.removeItem(key); } catch { /* ignore unavailable storage */ }
    },
    getOverrides: () => clone(readOverrides()),
  };
}
