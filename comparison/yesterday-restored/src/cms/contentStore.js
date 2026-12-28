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
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : memoryOverrides;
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
