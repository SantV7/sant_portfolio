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
      pt: { translation: ptBrJson } 
    },
    lng: 'pt', 
    fallbackLng: 'pt',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;