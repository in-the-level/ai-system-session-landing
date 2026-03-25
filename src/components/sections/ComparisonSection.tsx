'use client';

import { useTranslations } from 'next-intl';

const XIcon = () => (
  <svg className="text-white/20 text-2xl" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const CheckIcon = () => (
  <svg className="text-primary text-2xl" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default function ComparisonSection() {
  const t = useTranslations('comparison');

  return (
    <section className="py-64 bg-surface-container border-y border-white/5">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-px bg-white/5 border border-white/5">
          <div className="p-16 md:p-24 bg-surface">
            <h4 className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.3em] mb-12">
              {t('mostSessions')}
            </h4>
            <ul className="space-y-10">
              <li className="flex items-center gap-5 text-on-surface-variant text-xl">
                <XIcon />
                {t('most.tools')}
              </li>
              <li className="flex items-center gap-5 text-on-surface-variant text-xl">
                <XIcon />
                {t('most.highLevel')}
              </li>
              <li className="flex items-center gap-5 text-on-surface-variant text-xl">
                <XIcon />
                {t('most.noImplementation')}
              </li>
            </ul>
          </div>

          <div className="p-16 md:p-24 bg-primary/[0.03]">
            <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-12">
              {t('thisSession')}
            </h4>
            <ul className="space-y-10">
              <li className="flex items-center gap-5 text-on-surface text-xl font-bold">
                <CheckIcon />
                {t('this.realWorkflow')}
              </li>
              <li className="flex items-center gap-5 text-on-surface text-xl font-bold">
                <CheckIcon />
                {t('this.workingSystem')}
              </li>
              <li className="flex items-center gap-5 text-on-surface text-xl font-bold">
                <CheckIcon />
                {t('this.executionPath')}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
