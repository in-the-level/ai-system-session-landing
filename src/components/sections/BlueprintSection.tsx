'use client';

import { useTranslations } from 'next-intl';

export default function BlueprintSection() {
  const t = useTranslations('blueprint');

  return (
    <section className="py-64 bg-surface-container-low border-y border-white/5">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-12 gap-24">
          <div className="lg:col-span-4">
            <h2 className="font-headline text-4xl md:text-6xl font-extrabold sticky top-40 tracking-tight leading-tight">
              {t('title')}
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-48">
            <div className="relative pl-12 border-l border-white/5">
              <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-[#0F0F10]"></div>
              <h3 className="text-3xl font-bold mb-6">{t('steps.choose.title')}</h3>
              <p className="text-on-surface-variant text-xl leading-relaxed">
                {t('steps.choose.description')}
              </p>
            </div>

            <div className="relative pl-12 border-l border-white/5">
              <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-white/10 ring-4 ring-[#0F0F10]"></div>
              <h3 className="text-3xl font-bold mb-6">{t('steps.design.title')}</h3>
              <p className="text-on-surface-variant text-xl leading-relaxed">
                {t('steps.design.description')}
              </p>
            </div>

            <div className="relative pl-12 border-l border-white/5">
              <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-white/10 ring-4 ring-[#0F0F10]"></div>
              <h3 className="text-3xl font-bold mb-6">{t('steps.session.title')}</h3>
              <p className="text-on-surface-variant text-xl leading-relaxed">
                {t('steps.session.description')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
