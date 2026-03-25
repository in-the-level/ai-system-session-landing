'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  return (
    <footer className="bg-black border-t border-white/5 w-full py-16">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-12 text-[9px] font-bold uppercase tracking-[0.25em] text-on-surface-variant/60">
        <div className="text-on-surface text-xs tracking-tighter">
          {t('brand')}
        </div>

        <div className="flex gap-10">
          <Link href="#" className="hover:text-primary transition-colors">
            {nav('approach')}
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            {nav('founder')}
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            {nav('privacy')}
          </Link>
        </div>

        <div>{t('copyright')}</div>
      </div>
    </footer>
  );
}
