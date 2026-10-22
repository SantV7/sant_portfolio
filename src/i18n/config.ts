import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enJson from './locales/en.json';
import esJson from './locales/es.json';
import ptBrJson from './locales/pt_br.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enJson },
      es: { translation: esJson },
      'pt-BR': { translation: ptBrJson }
    },
    lng: 'pt-BR',
    fallbackLng: 'pt-BR',
    supportedLngs: ['pt-BR', 'en', 'es'],
    interpolation: {
      escapeValue: false
    }
  });

i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language;
});

document.documentElement.lang = i18n.language;

export default i18n;