export const locales = ['en', 'pt', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  en: 'English',
  pt: 'Portuguese',
  es: 'Spanish',
};

export const localeFlags: Record<Locale, string> = {
  en: 'EN',
  pt: 'PT',
  es: 'ES',
};
