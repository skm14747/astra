'use client';
import { useToolsT } from '@/lib/i18n/engine/tools';
import { westernSeo } from '../seo';
import SeoIntro from '@/components/seo/SeoIntro';
import ToolFaqs from '@/components/seo/ToolFaqs';
import LocaleLink from '@/components/shared/LocaleLink';

export default function SynastryPage() {
  const tt = useToolsT();
  const seo = westernSeo('synastry', tt);
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-8">
      <div>
        <div className="zodiac-divider mb-3"><span className="text-xs text-rose-400/40">💞 {tt('synastry.badge')}</span></div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{tt('synastry.h1')}</h1>
        <p className="text-zinc-400 mt-1">{tt('synastry.subtitle')}</p>
      </div>

      <div className="glass-card rounded-2xl p-6">
        <p className="text-zinc-300 text-sm mb-4">{tt('synastry.intro')}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <LocaleLink href="/vedic/compatibility" className="glass-card rounded-xl p-4 hover:bg-white/5 transition-colors block">
            <div className="text-lg font-semibold text-violet-400">♥ {tt('synastry.milan')}</div>
            <p className="text-zinc-400 text-sm mt-1">{tt('synastry.milanDesc')}</p>
          </LocaleLink>
          <LocaleLink href="/vedic/darakaraka" className="glass-card rounded-xl p-4 hover:bg-white/5 transition-colors block">
            <div className="text-lg font-semibold text-rose-400">💑 {tt('synastry.darakaraka')}</div>
            <p className="text-zinc-400 text-sm mt-1">{tt('synastry.darakarakaDesc')}</p>
          </LocaleLink>
        </div>
      </div>

      {/* Key Synastry Concepts */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="font-semibold text-zinc-100 text-lg mb-4">{tt('synastry.keyAspects')}</h2>
        <div className="space-y-3">
          {(['sunMoon', 'venusMars', 'moonMoon', 'saturn', 'jupiter', 'pluto'] as const).map(id => ({
            id,
            aspect: tt(`synastry.aspect.${id}.name`),
            meaning: tt(`synastry.aspect.${id}.meaning`),
            type: tt(`synastry.aspect.${id}.type`),
          })).map(a => (
            <div key={a.id} className="flex items-start gap-3 bg-white/[0.03] rounded-xl px-4 py-3">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-600/20 text-rose-400 shrink-0">{a.type}</span>
              <div>
                <div className="text-zinc-200 text-sm font-medium">{a.aspect}</div>
                <div className="text-zinc-400 text-xs mt-0.5">{a.meaning}</div>
              </div>
            </div>
          ))}
        </div>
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
