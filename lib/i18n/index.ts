import { dictionaries } from './dictionaries';
import type { Locale } from '../types';

export type { Locale };
export type Dictionary = (typeof dictionaries)['en'] | (typeof dictionaries)['ar'];

export const locales: Locale[] = ['ar', 'en'];
export const defaultLocale: Locale = 'ar';

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] || dictionaries[defaultLocale];
}

export function getDirection(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function getLocalizedValue<T>(obj: { ar: T; en: T }, locale: Locale): T {
  return locale === 'ar' ? obj.ar : obj.en;
}
