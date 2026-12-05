
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import bnTranslation from './locales/bn/translation.json';
import enTranslation from './locales/en/translation.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      bn: {
        translation: bnTranslation
      },
      en: {
        translation: enTranslation
      }
    },

    lng: 'bn',
    fallbackLng: 'en',

    interpolation: {
      escapeValue: false
    },

    react: {
      useSuspense: false
    }
  });

export default i18n;
