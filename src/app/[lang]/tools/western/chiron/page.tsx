'use client';
import { useMemo } from 'react';
import { useProfileChart } from '@/hooks/useProfileChart';
import EmptyState from '@/components/shared/EmptyState';
import { getChiron } from '@/lib/astronomy/asteroids';
import { toolsEngine, useToolsT, type ToolsKey } from '@/lib/i18n/engine/tools';
import { westernSeo } from '../seo';
import SeoIntro from '@/components/seo/SeoIntro';
import ToolFaqs from '@/components/seo/ToolFaqs';
import LocaleLink from '@/components/shared/LocaleLink';

export default function ChironPage() {
  const tt = useToolsT();
  const seo = westernSeo('chiron', tt);
  const { chart } = useProfileChart();
  const data = useMemo(() => chart ? getChiron(chart.birthData.date) : null, [chart]);

  if (!data) return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-8">
      <EmptyState icon="🏥" title={tt('chiron.h1')} description={tt('chiron.emptyDesc')} />
      <SeoIntro heading={seo.seoIntro.heading} text={seo.seoIntro.text} />
      {seo.faqs && <ToolFaqs faqs={seo.faqs} />}
    </div>
  );

  const woundKey = `chiron.wound.${data.signName}` as ToolsKey;
  const interp = woundKey in toolsEngine.en
    ? { wound: tt(woundKey), gift: tt(`chiron.gift.${data.signName}` as ToolsKey) }
    : null;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-8">
      <div>
        <div className="zodiac-divider mb-3"><span className="text-xs text-teal-400/40">🏥 {tt('chiron.badge')}</span></div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{tt('chiron.h1')}</h1>
        <p className="text-zinc-400 mt-1">{tt('chiron.subtitle')}</p>
      </div>

      <div className="glass-card rounded-2xl p-6 vedic-glow">
        <div className="text-xs text-teal-400/80 tracking-wider font-medium mb-1">{tt('chiron.yours')}</div>
        <div className="text-3xl text-white font-display font-bold">{tt('common.sign', { s: data.signName })}</div>
        <div className="text-sm text-zinc-400 mt-1">{tt('chiron.position', { d: data.degreeInSign.toFixed(2), s: data.signName })}</div>
      </div>

      {interp && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-semibold text-zinc-100 text-lg mb-3">{tt('chiron.wound')}</h2>
            <p className="text-zinc-300 text-sm leading-relaxed">{interp.wound}</p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-semibold text-zinc-100 text-lg mb-3">{tt('chiron.gift')}</h2>
            <p className="text-zinc-300 text-sm leading-relaxed">{interp.gift}</p>
          </div>
        </div>
      )}

      <SeoIntro heading={seo.seoIntro.heading} text={seo.seoIntro.text} />
      {seo.faqs && <ToolFaqs faqs={seo.faqs} />}
      {seo.relatedTools && (
        <div className="flex flex-wrap gap-2">
          {seo.relatedTools.map(t => (
            <LocaleLink key={t.href} href={t.href} className="text-sm text-violet-400 hover:text-violet-300 bg-violet-600/10 rounded-lg px-3 py-1.5 transition-colors">{t.label}</LocaleLink>
          ))}
        </div>
      )}
    </div>
  );
}
