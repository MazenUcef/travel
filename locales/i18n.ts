import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';

import english from '@/locales/lang/English/translation.json';
import polish from '@/locales/lang/Polish/translation.json';
import czech from '@/locales/lang/Czech/translation.json';

const supportedLngs = ['en', 'pl', 'cz'] as const;
type SupportedLanguage = typeof supportedLngs[number];

const resources = {
  en: { translation: english },
  pl: { translation: polish },
  cz: { translation: czech },
};


const languageDetector = {
  type: 'languageDetector' as const,
  async: true,
  detect: async (callback: (lng: string | readonly string[] | undefined) => void) => {
    try {

      const savedLanguage = await AsyncStorage.getItem('user-language');
      if (savedLanguage && supportedLngs.includes(savedLanguage as SupportedLanguage)) {
        return callback(savedLanguage as SupportedLanguage);
      }

      const deviceLanguage = Localization.getLocales()[0].languageCode;
      if (supportedLngs.includes(deviceLanguage as SupportedLanguage)) {
        return callback(deviceLanguage as SupportedLanguage);
      }

      return callback('en');
    } catch (error) {
      console.log('Error detecting language', error);
      return callback('en');
    }
  },
  init: () => {},
  cacheUserLanguage: async (lng: SupportedLanguage) => {
    try {
      await AsyncStorage.setItem('user-language', lng);
    } catch (error) {
      console.log('Error saving language preference', error);
    }
  },
};

i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs: [...supportedLngs],
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });

export default i18n;