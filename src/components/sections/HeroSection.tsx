'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function HeroSection() {
  const t = useTranslations('hero');

  return (
    <section className="hero-height flex flex-col justify-center max-w-7xl mx-auto px-8 pt-32 pb-24">
      <div className="max-w-6xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white/5 border border-white/10 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">
            {t('badge')}
          </span>
        </div>

        <h1 className="font-headline text-5xl md:text-[6.5rem] lg:text-[7.2rem] font-extrabold tracking-tight leading-[0.9] mb-8">
          {t('title')}{' '}
          <span className="text-gradient">{t('titleHighlight')}</span>{' '}
          {t('titleSuffix')}
        </h1>

        <p className="text-xl md:text-2xl text-on-surface-variant max-w-2xl mb-12 leading-tight">
          {t('subtitle')}
        </p>

        <div className="flex flex-col items-start gap-4 mb-16">
          <Link
            href="#cta"
            className="bg-primary hover:bg-primary/90 text-white px-12 py-6 rounded-sm font-bold text-xl transition-all active:scale-95 shadow-lg"
          >
            {t('cta')}
          </Link>
          <div className="flex flex-col gap-2">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">
              {t('availability')}
            </p>
            <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-[0.2em]">
              {t('practical')}
            </p>
          </div>
        </div>

        <div className="text-[10px] font-medium text-on-surface-variant/20 uppercase tracking-[0.3em] border-t border-white/5 pt-8 inline-block">
          {t('footer')}
        </div>
      </div>
    </section>
  );
}
