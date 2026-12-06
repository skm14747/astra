'use client';
import { useMemo } from 'react';
import { useProfileChart } from '@/hooks/useProfileChart';
import EmptyState from '@/components/shared/EmptyState';
import { getNorthNodeSign } from '@/lib/astronomy/asteroids';
import { toolsEngine, useToolsT, type ToolsKey } from '@/lib/i18n/engine/tools';
import { westernSeo } from '../seo';
import SeoIntro from '@/components/seo/SeoIntro';
import ToolFaqs from '@/components/seo/ToolFaqs';
import LocaleLink from '@/components/shared/LocaleLink';

export default function NorthNodePage() {
  const tt = useToolsT();
  const seo = westernSeo('north-node', tt);
  const { chart } = useProfileChart();

  const data = useMemo(() => {
    if (!chart) return null;
    const rahuLon = chart.planets.Rahu?.siderealLongitude ?? chart.planets.Rahu?.longitude ?? 0;
    const tropicalLon = rahuLon; // Already in tropical for Western interpretation
    const nn = getNorthNodeSign(tropicalLon);
    const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
    const southSign = SIGNS[(nn.sign + 6) % 12];
    return { ...nn, southSign, longitude: tropicalLon };
  }, [chart]);

  if (!data) return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-8">
      <EmptyState icon="☊" title={tt('northNode.h1')} description={tt('northNode.emptyDesc')} />
      <SeoIntro heading={seo.seoIntro.heading} text={seo.seoIntro.text} />
      {seo.faqs && <ToolFaqs faqs={seo.faqs} />}
    </div>
  );

  const northKey = `northNode.north.${data.signName}` as ToolsKey;
  const axis = northKey in toolsEngine.en
    ? { north: tt(northKey), south: tt(`northNode.south.${data.signName}` as ToolsKey) }
    : null;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-8">
      <div>
        <div className="zodiac-divider mb-3"><span className="text-xs text-indigo-400/40">☊ {tt('northNode.badge')}</span></div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{tt('northNode.h1')}</h1>
        <p className="text-zinc-400 mt-1">{tt('northNode.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 vedic-glow">
          <div className="text-xs text-indigo-400/80 font-medium mb-1">{tt('northNode.northLabel')}</div>
          <div className="text-3xl text-white font-display font-bold">☊ {tt('common.sign', { s: data.signName })}</div>
          <div className="text-sm text-zinc-400 mt-1">{data.degreeInSign.toFixed(2)}°</div>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <div className="text-xs text-orange-400/80 font-medium mb-1">{tt('northNode.southLabel')}</div>
          <div className="text-3xl text-white font-display font-bold">☋ {tt('common.sign', { s: data.southSign })}</div>
          <div className="text-sm text-zinc-400 mt-1">{tt('northNode.opposite')}</div>
        </div>
      </div>

      {axis && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-semibold text-indigo-400 text-lg mb-3">☊ {tt('northNode.growToward', { s: data.signName })}</h2>
            <p className="text-zinc-300 text-sm leading-relaxed">{axis.north}</p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-semibold text-orange-400 text-lg mb-3">☋ {tt('northNode.release', { s: data.southSign })}</h2>
            <p className="text-zinc-300 text-sm leading-relaxed">{axis.south}</p>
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
