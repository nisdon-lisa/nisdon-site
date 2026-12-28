import { DEFAULT_LANGUAGE, isSupportedLanguage } from './languages';
import { translations } from './translations';

const interpolate = (value, params) => value.replace(/\{([^}]+)\}/g, (match, key) => (
  Object.prototype.hasOwnProperty.call(params, key) ? String(params[key]) : match
));

export function createTranslator(language) {
  const locale = isSupportedLanguage(language) ? language : DEFAULT_LANGUAGE;
  return (key, params = {}) => {
    const value = translations[locale]?.[key] ?? translations.en?.[key];
    return typeof value === 'string' ? interpolate(value, params) : '';
  };
}
