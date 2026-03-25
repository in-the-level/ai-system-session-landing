'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, Locale, localeNames } from '@/lib/i18n/config';

export default function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  // Get current locale from pathname
  const currentLocale = pathname.split('/')[1] as Locale || 'en';

  // Save locale preference when it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferred-locale', currentLocale);
    }
  }, [currentLocale]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Remove locale from pathname to get the base path
  const basePath = pathname.replace(/^\/(en|pt|es)/, '') || '/';

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-on-surface-variant hover:text-on-surface transition-colors uppercase tracking-wider"
      >
        <span>{localeNames[currentLocale]}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 py-2 bg-surface-container border border-white/10 rounded-sm shadow-xl min-w-[140px] z-50">
          {locales.map((locale) => (
            <Link
              key={locale}
              href={`/${locale}${basePath}`}
              onClick={() => {
                setIsOpen(false);
                localStorage.setItem('preferred-locale', locale);
              }}
              className={`block px-4 py-2 text-sm transition-colors ${
                locale === currentLocale
                  ? 'text-primary font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-white/5'
              }`}
            >
              {localeNames[locale]}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
