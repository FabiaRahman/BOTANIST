
import { useTranslation } from 'react-i18next';

export default function LanguageSwitch() {
  const { i18n } = useTranslation();

  const language = i18n.language.startsWith('bn') ? 'bn' : 'en';

  const toggleLanguage = () => {
    const nextLanguage = language === 'bn' ? 'en' : 'bn';
    i18n.changeLanguage(nextLanguage);
  };

  return (
    <button
      type="button"
      className={`language-switch ${
        language === 'bn' ? 'is-bangla' : 'is-english'
      }`}
      onClick={toggleLanguage}
      aria-label="Switch application language"
      title="Switch Language"
    >
      <span className="language-switch-thumb" />

      <span className="language-option language-option-bn">
        বাং
      </span>

      <span className="language-option language-option-en">
        EN
      </span>
    </button>
  );
}
