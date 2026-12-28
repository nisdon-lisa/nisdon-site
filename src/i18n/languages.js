export const DEFAULT_LANGUAGE = 'en';
export const LANGUAGE_STORAGE_KEY = 'nisdon-language';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'zh', label: 'Chinese', nativeLabel: '中文' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية' },
  { code: 'vi', label: 'Vietnamese', nativeLabel: 'Tiếng Việt' },
  { code: 'de', label: 'German', nativeLabel: 'Deutsch' },
  { code: 'pl', label: 'Polish', nativeLabel: 'Polski' },
  { code: 'km', label: 'Khmer', nativeLabel: 'ភាសាខ្មែរ' },
  { code: 'it', label: 'Italian', nativeLabel: 'Italiano' },
];

export const isSupportedLanguage = (value) => SUPPORTED_LANGUAGES.some(({ code }) => code === value);
export const getTextDirection = (language) => language === 'ar' ? 'rtl' : 'ltr';
