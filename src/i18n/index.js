import zhCN from './zh-CN';
import enUS from './en-US';

const translations = {
  'zh-CN': zhCN,
  'en-US': enUS,
};

export const languages = [
  { code: 'zh-CN', name: '中文', flag: '🇨🇳' },
  { code: 'en-US', name: 'English', flag: '🇺🇸' },
];

export const defaultLanguage = 'zh-CN';

export const getTranslation = (lang = defaultLanguage, path = '') => {
  const keys = path.split('.');
  let value = translations[lang] || translations[defaultLanguage];

  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key];
    } else {
      // Fallback to default language
      value = translations[defaultLanguage];
      for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
          value = value[k];
        } else {
          return path; // Return path if translation not found
        }
      }
      break;
    }
  }

  return value;
};

export default translations;
