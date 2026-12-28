export function auditGalleryLocalization({ products, files, classify, copy, languages, ignoredMissing = [] }) {
  const available = new Set(files);
  const ignored = new Set(ignoredMissing);
  const referenced = [...new Set(products.flatMap((product) => (product.gallery ?? []).map((item) => item.image)))];
  const issues = [];
  const totals = { referenced: referenced.length, localized: 0, photo: 0, physicalTextOnly: 0, languages: languages.length };

  for (const filename of referenced) {
    if (!available.has(filename) && !ignored.has(filename)) {
      issues.push(`Missing gallery asset: ${filename}`);
      continue;
    }
    if (!available.has(filename)) continue;
    const classification = classify(filename);
    if (classification === 'localized') totals.localized += 1;
    else if (classification === 'photo') totals.photo += 1;
    else if (classification === 'physical-text-only') totals.physicalTextOnly += 1;
    else issues.push(`Invalid classification: ${filename}/${classification}`);
  }

  for (const [key, translations] of Object.entries(copy)) {
    for (const language of languages) {
      const lines = translations[language];
      if (!Array.isArray(lines) || lines.join(' ').trim() === '') issues.push(`Missing translation: ${key}/${language}`);
    }
  }

  return { issues, totals };
}
