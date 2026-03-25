'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function TopNav() {
  const t = useTranslations('nav');

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-sm border-b border-white/5">
      <div className="flex justify-between items-center px-8 h-20 max-w-7xl mx-auto">
        <div className="text-lg font-extrabold tracking-tighter font-headline text-on-surface">
          {t('brand')}
        </div>
        <div className="hidden md:flex gap-10 items-center">
          <div className="flex flex-col items-end">
            <Link
              href="#cta"
              className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-sm font-bold text-[11px] transition-all active:scale-95"
            >
              {t('cta')}
            </Link>
            <span className="text-[8px] text-on-surface-variant uppercase tracking-widest mt-1">
              {t('availability')}
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
