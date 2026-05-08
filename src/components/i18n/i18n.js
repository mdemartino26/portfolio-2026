import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "portfolio": "Portfolio",
      "scroll": "SCROLL TO DISCOVER",
      "change_lang": "ES"
    }
  },
  es: {
    translation: {
      "portfolio": "Portafolio",
      "scroll": "HACÉ SCROLL PARA DESCUBRIR",
      "change_lang": "EN"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'es', // Idioma por defecto
    interpolation: { escapeValue: false }
  });

export default i18n;