// src/i18n/i18n.ts
import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import en from './locales/en.json';
import hi from './locales/hi.json';
import ta from './locales/ta.json';
// import te from './locales/te.json';
// import kn from './locales/kn.json';
// import ml from './locales/ml.json';
// import mr from './locales/mr.json';
// import gu from './locales/gu.json';
// import bn from './locales/bn.json';
// import pa from './locales/pa.json';
// import ur from './locales/ur.json';
// import or from './locales/or.json';
// import as from './locales/as.json';


const LANGUAGE_KEY = 'APP_LANGUAGE';

const resources = {
  en: {translation: en},
  hi: {translation: hi},
  ta: {translation: ta},
  // te: {translation: te},
  // kn: {translation: kn},
  // ml: {translation: ml},
  // mr: {translation: mr},
  // gu: {translation: gu},
  // bn: {translation: bn},
  // pa: {translation: pa},
  // ur: {translation: ur},
  // or: {translation: or},
  // as: {translation: as},
  

  
  
};

i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    resources,
    fallbackLng: 'en',
    lng: 'en',
    interpolation: {escapeValue: false},
  });

export const changeLanguage = async (lang: string) => {
  await AsyncStorage.setItem(LANGUAGE_KEY, lang);
  await i18n.changeLanguage(lang);
};

export const getStoredLanguage = async () => {
  const lang = await AsyncStorage.getItem(LANGUAGE_KEY);
  if (lang) {
    await i18n.changeLanguage(lang);
  }
};

export default i18n;
