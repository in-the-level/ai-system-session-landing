'use client';

import { useTranslations } from 'next-intl';

export default function TensionSection() {
  const t = useTranslations('tension');

  return (
    <section className="py-64 max-w-7xl mx-auto px-8 text-center">
      <h2 className="font-headline text-5xl md:text-7xl font-extrabold mb-10 tracking-tight">
        {t('title')}
      </h2>
      <p className="text-on-surface-variant text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-medium">
        {t('description')}
      </p>
    </section>
  );
}
