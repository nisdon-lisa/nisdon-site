import { DEFAULT_LANGUAGE, isSupportedLanguage } from './languages';

export const MARKETING_IMAGE_KEYS = [
  'global-supply',
  'lightweight-shoe',
  'heavy-duty-boot',
  'manufacturing-warehousing',
  'manufacturing-process',
  'quality-control',
  'compliance-documents',
  'customization-cooperation',
];

const englishSources = {
  'global-supply': new URL('../assets/global-footwear-supply-partner-banner-gaomi.png', import.meta.url).href,
  'lightweight-shoe': new URL('../assets/lightweight-custom-safety-shoe-poster.png', import.meta.url).href,
  'heavy-duty-boot': new URL('../assets/heavy-industrial-safety-boot-poster.png', import.meta.url).href,
  'manufacturing-warehousing': new URL('../assets/capabilities/manufacturing-warehousing.png', import.meta.url).href,
  'manufacturing-process': new URL('../assets/capabilities/manufacturing-process.png', import.meta.url).href,
  'quality-control': new URL('../assets/capabilities/quality-control.png', import.meta.url).href,
  'compliance-documents': new URL('../assets/capabilities/compliance-documents.png', import.meta.url).href,
  'customization-cooperation': new URL('../assets/capabilities/customization-cooperation.png', import.meta.url).href,
};

const localizedSources = import.meta.glob('../assets/localized-marketing/**/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});

const normalizedLanguage = (language) => isSupportedLanguage(language) ? language : DEFAULT_LANGUAGE;

export function resolveMarketingImageSource(key, language, sources = localizedSources) {
  if (!MARKETING_IMAGE_KEYS.includes(key)) return null;
  const selectedLanguage = normalizedLanguage(language);
  if (selectedLanguage === DEFAULT_LANGUAGE) return englishSources[key];
  return sources[`../assets/localized-marketing/${key}/${key}.${selectedLanguage}.svg`] ?? englishSources[key];
}

export function getMarketingImage(key, language) {
  const src = resolveMarketingImageSource(key, language);
  return src ? {
    src,
    altKey: `marketingImages.${key}`,
  } : null;
}

export function getHeroPoster() {
  return localizedSources['../assets/localized-marketing/hero/hero.language-neutral.svg']
    ?? new URL('../assets/hero-page-01-refined.png', import.meta.url).href;
}
