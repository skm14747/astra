'use client';
import { useMemo } from 'react';
import { useProfileChart } from '@/hooks/useProfileChart';
import EmptyState from '@/components/shared/EmptyState';
import { getMeanLilith } from '@/lib/astronomy/asteroids';
import { toolsEngine, useToolsT, type ToolsKey } from '@/lib/i18n/engine/tools';
import { westernSeo } from '../seo';
import SeoIntro from '@/components/seo/SeoIntro';
import ToolFaqs from '@/components/seo/ToolFaqs';
import LocaleLink from '@/components/shared/LocaleLink';

export default function LilithPage() {
  const tt = useToolsT();
  const seo = westernSeo('lilith', tt);
  const { chart } = useProfileChart();

  const data = useMemo(() => {
    if (!chart) return null;
    const birthDate = chart.birthData.date;
    return getMeanLilith(birthDate);
  }, [chart]);

  if (!data) return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-8">
      <EmptyState icon="🌑" title={tt('lilith.h1')} description={tt('lilith.emptyDesc')} />
      <SeoIntro heading={seo.seoIntro.heading} text={seo.seoIntro.text} />
      {seo.faqs && <ToolFaqs faqs={seo.faqs} />}
      {seo.relatedTools && (
        <div className="flex flex-wrap gap-2 mt-6">
          {seo.relatedTools.map(t => (
            <LocaleLink key={t.href} href={t.href} className="text-sm text-violet-400 hover:text-violet-300 bg-violet-600/10 rounded-lg px-3 py-1.5 transition-colors">{t.label}</LocaleLink>
          ))}
        </div>
      )}
    </div>
  );

  const interpKey = `lilith.sign.${data.signName}` as ToolsKey;
  const interp = interpKey in toolsEngine.en ? tt(interpKey) : '';

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-8">
      <div>
        <div className="zodiac-divider mb-3"><span className="text-xs text-purple-400/40">🌑 {tt('lilith.badge')}</span></div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{tt('lilith.h1')}</h1>
        <p className="text-zinc-400 mt-1">{tt('lilith.subtitle')}</p>
      </div>

      <div className="glass-card rounded-2xl p-6 vedic-glow relative overflow-hidden">
        <div className="cosmic-orb w-28 h-28 bg-purple-600/8 -top-8 -right-8" />
        <div className="relative z-10">
          <div className="text-xs text-purple-400/80 tracking-wider font-medium mb-1">{tt('lilith.yours')}</div>
          <div className="text-3xl text-white font-display font-bold">{tt('common.sign', { s: data.signName })}</div>
          <div className="text-sm text-zinc-400 mt-1">{tt('lilith.position', { d: data.degreeInSign.toFixed(2), s: data.signName, n: data.longitude.toFixed(2) })}</div>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6">
        <h2 className="font-semibold text-zinc-100 text-lg mb-3">{tt('lilith.inSign', { s: data.signName })}</h2>
        <p className="text-zinc-300 text-sm leading-relaxed">{interp}</p>
      </div>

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
