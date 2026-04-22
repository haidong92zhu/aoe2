import { createContext, useContext, useState, useEffect } from 'react';
import { defaultLanguage, getTranslation, languages } from '../i18n';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    // Try to get language from localStorage
    const savedLang = localStorage.getItem('preferred-language');
    if (savedLang && languages.find(l => l.code === savedLang)) {
      return savedLang;
    }
    // Try to detect browser language
    const browserLang = navigator.language || navigator.userLanguage;
    if (browserLang.startsWith('zh')) {
      return 'zh-CN';
    } else if (browserLang.startsWith('en')) {
      return 'en-US';
    }
    return defaultLanguage;
  });

  const setLanguage = (lang) => {
    setLanguageState(lang);
    localStorage.setItem('preferred-language', lang);
    document.documentElement.lang = lang;
  };

  const t = (path) => getTranslation(language, path);

  const currentLanguage = languages.find(l => l.code === language) || languages[0];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, languages, currentLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;
