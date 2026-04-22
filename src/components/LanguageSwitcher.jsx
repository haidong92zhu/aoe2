import { useLanguage } from '../contexts/LanguageContext';
import './LanguageSwitcher.css';

function LanguageSwitcher() {
  const { language, setLanguage, languages, currentLanguage } = useLanguage();

  return (
    <div className="language-switcher">
      <button
        className="language-button"
        onClick={() => {
          const currentIndex = languages.findIndex(l => l.code === language);
          const nextIndex = (currentIndex + 1) % languages.length;
          setLanguage(languages[nextIndex].code);
        }}
        title={currentLanguage.name}
      >
        <span className="language-flag">{currentLanguage.flag}</span>
        <span className="language-code">{currentLanguage.code}</span>
      </button>
    </div>
  );
}

export default LanguageSwitcher;
