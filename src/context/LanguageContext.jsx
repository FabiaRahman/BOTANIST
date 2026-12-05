
import { useState } from 'react';
import { LanguageContext } from './LanguageContextValue';

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('bn');

  const toggleLanguage = () => {
    setLanguage((current) => current === 'bn' ? 'en' : 'bn');
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
