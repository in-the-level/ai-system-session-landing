'use client';

import { useTranslations } from 'next-intl';

export default function ExampleSection() {
  const t = useTranslations('example');

  return (
    <section className="py-64 bg-surface-container-low border-y border-white/5">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="font-headline text-4xl md:text-6xl font-extrabold mb-8 tracking-tight leading-tight">
              {t('title')}
            </h2>
            <p className="text-on-surface-variant text-xl leading-relaxed mb-12 max-w-lg">
              {t('description')}
            </p>

            <div className="p-6 rounded-sm border border-white/10 bg-white/[0.02] flex items-start gap-4 max-w-md">
              <svg
                className="text-primary w-6 h-6 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                />
              </svg>
              <div>
                <h4 className="text-sm font-bold mb-1 uppercase tracking-wider">
                  {t('systemLogic')}
                </h4>
                <p className="text-on-surface-variant text-sm">
                  {t('systemLogicDesc')}
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white/5 p-px rounded-sm shadow-2xl">
              <div className="bg-surface-container p-8 md:p-12 border border-white/10 rounded-sm">
                <div className="flex items-center justify-between mb-12">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(88,86,214,0.6)]"></div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
                      {t('blueprint')}
                    </span>
                  </div>
                  <div className="px-3 py-1 bg-white/5 rounded-sm text-[9px] font-bold text-on-surface-variant uppercase tracking-widest border border-white/10">
                    {t('version')}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-6 bg-black/40 border border-white/5 rounded-sm">
                    <div className="text-[9px] font-black text-primary uppercase tracking-widest mb-3 flex items-center gap-2">
                      {t('scope')}
                    </div>
                    <div className="text-xl font-medium">{t('scopeValue')}</div>
                  </div>

                  <div className="p-6 bg-black/40 border border-white/5 rounded-sm">
                    <div className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest mb-3">
                      {t('guardrails')}
                    </div>
                    <div className="text-xl font-medium">{t('guardrailsValue')}</div>
                  </div>

                  <div className="p-6 bg-black/40 border border-white/5 rounded-sm">
                    <div className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest mb-3">
                      {t('evidence')}
                    </div>
                    <div className="text-xl font-medium">{t('evidenceValue')}</div>
                  </div>
                </div>

                <div className="mt-12 flex flex-col items-center gap-4">
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                  <span className="text-[9px] font-bold text-on-surface-variant/30 uppercase tracking-[0.4em]">
                    {t('outputEngine')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
