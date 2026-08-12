import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import translations from './translations.json';

// Helper function that takes the user-friendly { key: { en: "A", hu: "B" } } format
// and dynamically parses it into the { en: { key: "A" }, hu: { key: "B" } } format that i18next expects.
function transformTranslations(input) {
  const result = { en: {}, hu: {} };
  
  function recurse(obj, currentPathEn, currentPathHu) {
    for (const key in obj) {
      if (obj[key] && typeof obj[key] === 'object' && ('en' in obj[key] || 'hu' in obj[key])) {
        // We found a leaf node with translations
        if ('en' in obj[key]) currentPathEn[key] = obj[key].en;
        if ('hu' in obj[key]) currentPathHu[key] = obj[key].hu;
      } else if (obj[key] && typeof obj[key] === 'object') {
        // It's a nested category (like "navbar")
        currentPathEn[key] = {};
        currentPathHu[key] = {};
        recurse(obj[key], currentPathEn[key], currentPathHu[key]);
      }
    }
  }
  
  recurse(translations, result.en, result.hu);
  return result;
}

const parsedTranslations = transformTranslations(translations);

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: parsedTranslations.en
      },
      hu: {
        translation: parsedTranslations.hu
      }
    },
    lng: 'en', // Default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // React already escapes values
    }
  });

export default i18n;
