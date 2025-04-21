import { locale, loadMessages } from 'devextreme/localization';
import enMessages from 'devextreme/localization/messages/en.json';
import arMessages from 'devextreme/localization/messages/ar.json';

export const setupDevExtreme = (userLocale: string = 'en') => {
  // Load translations
  loadMessages({
    en: enMessages,
    ar: arMessages,
  });

  // Set locale (use 'ar' for UAE Arabic, 'en' for English)
  locale(userLocale);
};