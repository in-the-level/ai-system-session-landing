'use client';

import { useTranslations } from 'next-intl';

export default function CTASection() {
  const t = useTranslations('cta');

  return (
    <section id="cta" className="max-w-7xl mx-auto px-8 py-64">
      <div className="bg-surface-container border border-white/5 rounded-sm p-12 md:p-24 text-center max-w-4xl mx-auto relative overflow-hidden">
        <h2 className="font-headline text-3xl md:text-4xl font-extrabold mb-6 tracking-tight relative">
          {t('title')}
        </h2>

        <p className="text-on-surface-variant text-lg max-w-xl mx-auto mb-16 leading-relaxed relative">
          {t('description')}
        </p>

        <div className="max-w-md mx-auto text-left relative">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-[9px] font-black text-on-surface-variant uppercase tracking-widest mb-3">
                {t('emailLabel')}
              </label>
              <input
                type="email"
                placeholder={t('emailPlaceholder')}
                className="w-full bg-black border border-white/10 rounded-sm px-5 py-4 text-on-surface text-sm focus:border-primary transition-all outline-none"
              />
            </div>

            <div>
              <label className="block text-[9px] font-black text-on-surface-variant uppercase tracking-widest mb-3">
                {t('workflowLabel')}
              </label>
              <textarea
                rows={4}
                placeholder={t('workflowPlaceholder')}
                className="w-full bg-black border border-white/10 rounded-sm px-5 py-4 text-on-surface text-sm focus:border-primary transition-all outline-none resize-none"
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white py-5 rounded-sm font-bold text-lg transition-all active:scale-[0.98]"
              >
                {t('submit')}
              </button>
              <p className="mt-4 text-center text-[9px] font-bold text-on-surface-variant/40 uppercase tracking-widest">
                {t('weekly')}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
