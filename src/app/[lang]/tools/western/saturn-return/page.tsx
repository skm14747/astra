'use client';
import { useMemo, useState, useEffect } from 'react';
import { useProfileChart } from '@/hooks/useProfileChart';
import { useSettings } from '@/lib/settings/context';
import EmptyState from '@/components/shared/EmptyState';
import { calculateSaturnReturns } from '@/lib/astronomy/asteroids';
import { toolsEngine, useToolsT, type ToolsKey } from '@/lib/i18n/engine/tools';
import { westernSeo } from '../seo';
import SeoIntro from '@/components/seo/SeoIntro';
import ToolFaqs from '@/components/seo/ToolFaqs';
import LocaleLink from '@/components/shared/LocaleLink';

export default function SaturnReturnPage() {
  const tt = useToolsT();
  const { language } = useSettings();
  const seo = westernSeo('saturn-return', tt);
  const { chart } = useProfileChart();
  const [clientNow, setClientNow] = useState<Date>(() => new Date(2026, 0, 1));

  useEffect(() => {
    setClientNow(new Date());
  }, []);

  const data = useMemo(() => {
    if (!chart) return null;
    const saturnLon = chart.planets.Saturn.siderealLongitude;
    const returns = calculateSaturnReturns(saturnLon, chart.birthData.date, 3);
    return { saturnLon, returns, now: clientNow };
  }, [chart, clientNow]);

  if (!data) return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-8">
      <EmptyState icon="🪐" title={tt('saturnReturn.h1')} description={tt('saturnReturn.emptyDesc')} />
      <SeoIntro heading={seo.seoIntro.heading} text={seo.seoIntro.text} />
      {seo.faqs && <ToolFaqs faqs={seo.faqs} />}
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-8">
      <div>
        <div className="zodiac-divider mb-3"><span className="text-xs text-yellow-400/40">🪐 {tt('saturnReturn.badge')}</span></div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{tt('saturnReturn.h1')}</h1>
        <p className="text-zinc-400 mt-1">{tt('saturnReturn.subtitle')}</p>
      </div>

      <div className="space-y-6">
        {data.returns.map(r => {
          const themeKey = `saturnReturn.return${r.returnNumber}`;
          const theme = `${themeKey}.title` in toolsEngine.en
            ? {
              title: tt(`${themeKey}.title` as ToolsKey),
              theme: tt(`${themeKey}.theme` as ToolsKey),
              advice: tt(`${themeKey}.advice` as ToolsKey),
            }
            : null;
          const isPast = r.approximateDate < data.now;
          const isActive = Math.abs(r.approximateDate.getTime() - data.now.getTime()) < 365.25 * 2 * 86400000;

          return (
            <div key={r.returnNumber} className={`glass-card rounded-2xl p-6 ${isActive ? 'vedic-glow ring-1 ring-yellow-500/30' : ''}`}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h2 className="font-semibold text-zinc-100 text-lg">{theme?.title}</h2>
                  <div className="text-sm text-zinc-400 mt-1">
                    {tt('saturnReturn.approx', { date: r.approximateDate.toLocaleDateString(language === 'en' ? 'en-IN' : language, { month: 'long', year: 'numeric' }), age: r.age })}
                  </div>
                </div>
                <span className={`text-xs px-2 py-1 rounded ${isPast ? 'bg-zinc-700 text-zinc-400' : isActive ? 'bg-yellow-600/20 text-yellow-400' : 'bg-blue-600/20 text-blue-400'}`}>
                  {isPast ? tt('saturnReturn.completed') : isActive ? tt('saturnReturn.active') : tt('saturnReturn.upcoming')}
                </span>
              </div>
              {theme && (
                <>
                  <p className="text-zinc-400 text-sm mb-2">{theme.theme}</p>
                  <p className="text-zinc-300 text-sm">{theme.advice}</p>
                </>
              )}
            </div>
          );
        })}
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
