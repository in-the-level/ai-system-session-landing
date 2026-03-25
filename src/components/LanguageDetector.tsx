'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { locales, defaultLocale, Locale } from '@/lib/i18n/config';

export default function LanguageDetector() {
  const router = useRouter();

  useEffect(() => {
    // Get browser language
    const browserLang = navigator.language || (navigator as any).userLanguage;
    const langCode = browserLang.split('-')[0].toLowerCase();

    // Check if we support this language
    const matchedLocale = locales.find((l) => l === langCode) || defaultLocale;

    // Check if user has a saved preference
    const savedLocale = localStorage.getItem('preferred-locale') as Locale | null;
    const targetLocale = savedLocale || matchedLocale;

    // Redirect to the appropriate locale
    router.replace(`/${targetLocale}`);
  }, [router]);

  return null;
}
