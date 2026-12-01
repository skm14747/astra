'use client';
import { useState, useEffect } from 'react';
import { useProfileChart } from '@/hooks/useProfileChart';
import EmptyState from '@/components/shared/EmptyState';
import { calculateJaiminiData, getAmatyakarakaCareer, calculateCharaDasha, calculateBrahmaMaheshwaraRudra } from '@/lib/vedic/jaimini';
import { PLANET_GLYPH, RASHI_GLYPH } from '@/lib/vedic/glyphs';
import { RASHI_NAMES } from '@/lib/vedic/constants';
import type { Lang } from '@/lib/vedic/types';
import { getPlanetName, getRashiName } from '@/lib/vedic/domain-i18n';
import SeoIntro from '@/components/seo/SeoIntro';
import RelatedTools from '@/components/seo/RelatedTools';
import ToolFaqs from '@/components/seo/ToolFaqs';
import { VEDIC_SEO } from '../seo';
import { useT } from '@/lib/i18n';
import { useSettings } from '@/lib/settings/context';

export default function JaiminiPage() {
  const { chart } = useProfileChart();
  const [now, setNow] = useState<Date | null>(null);
  const { language } = useSettings();
  const t = useT();
  const lang = language as Lang;

  useEffect(() => { setNow(new Date()); }, []);

  if (!chart) return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-8">
      <EmptyState icon="◈" title={t('jaimini.title')} description={t('empty.jaimini')}  titleAs="h2" />
      <SeoIntro headingKey="seo.jaimini.heading" textKey="seo.jaimini.text" />
      {VEDIC_SEO.jaimini.faqs && <ToolFaqs faqs={VEDIC_SEO.jaimini.faqs} />}
      {VEDIC_SEO.jaimini.relatedTools && <RelatedTools tools={VEDIC_SEO.jaimini.relatedTools} />}
    </div>
  );

  const jaimini = calculateJaiminiData(chart);
  const career = getAmatyakarakaCareer(chart);
  const charaDasha = calculateCharaDasha(chart);
  const bmr = calculateBrahmaMaheshwaraRudra(chart);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-8">
      <div>
        <div className="zodiac-divider mb-3">
          <span className="text-xs text-violet-400/40">◈ Jaimini</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">{t('jaimini.title')}</h2>
        <p className="text-zinc-400 mt-1">{t('jaimini.subtitle')}</p>
      </div>

      {/* Chara Karakas */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="font-semibold text-zinc-100 text-lg mb-4">{t('jaimini.sevenKarakas')}</h2>
        <div className="space-y-3">
          {jaimini.charaKarakas.map(k => (
            <div key={k.type} className="flex items-center justify-between bg-white/[0.03] rounded-xl px-4 py-3">
              <div>
                <span className="text-violet-400 font-mono text-sm mr-2">{k.type}</span>
                <span className="text-zinc-300 text-sm">{k.fullName}</span>
              </div>
              <div className="text-right">
                <span className="text-zinc-100 font-medium">{PLANET_GLYPH[k.planet]} {getPlanetName(k.planet, lang)}</span>
                <span className="text-zinc-500 text-xs ml-2">{k.degreeInSign.toFixed(2)}°</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Karakamsha + Career + BMR */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-6">
          <h2 className="font-semibold text-zinc-100 text-lg mb-3">{t('jaimini.karakamsha')}</h2>
          <p className="text-2xl text-violet-400">
            {RASHI_GLYPH[RASHI_NAMES[jaimini.karakamsha]]} {jaimini.karakamshaName}
          </p>
          <p className="text-xs text-zinc-500 mt-1">AK sign in Navamsa (D9)</p>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <h2 className="font-semibold text-zinc-100 text-lg mb-3">{t('jaimini.amkCareer')}</h2>
          <p className="text-zinc-200">{PLANET_GLYPH[career.planet]} {getPlanetName(career.planet, lang)}</p>
          <p className="text-sm text-cyan-400 mt-1">{career.career}</p>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <h2 className="font-semibold text-zinc-100 text-lg mb-3">{t('jaimini.bmr')}</h2>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-zinc-400">{t('rpt.brahma')}</span><span className="text-zinc-200">{bmr.brahma}</span></div>
            <div className="flex justify-between"><span className="text-zinc-400">{t('rpt.maheshwara')}</span><span className="text-zinc-200">{bmr.maheshwara}</span></div>
            <div className="flex justify-between"><span className="text-zinc-400">{t('rpt.rudra')}</span><span className="text-zinc-200">{bmr.rudra}</span></div>
          </div>
        </div>
      </div>

      {/* Arudha Padas */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="font-semibold text-zinc-100 text-lg mb-4">{t('jaimini.arudhaPadas')}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {jaimini.arudhaPadas.map(a => (
            <div key={a.house} className="bg-white/[0.03] rounded-xl p-3 text-center">
              <div className="text-xs text-zinc-500">A{a.house}</div>
              <div className="text-zinc-100 font-medium mt-1">
                {RASHI_GLYPH[a.padaRashiName]} {a.padaRashiName}
              </div>
              <div className="text-xs text-zinc-500">Lord: {a.lord}{a.exceptionApplied ? ' *' : ''}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-zinc-600 mt-3">* Parashara exception applied (1st/7th rule → +9 signs)</p>
      </div>

      {/* Chara Dasha */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="font-semibold text-zinc-100 text-lg mb-4">{t('jaimini.charaDasha')}</h2>
        <div className="space-y-2">
          {charaDasha.map((d, i) => {
            const isCurrent = now ? now >= d.startDate && now < d.endDate : false;
            return (
              <div key={i} className={`flex items-center justify-between px-4 py-2 rounded-lg ${isCurrent ? 'bg-violet-600/20 border border-violet-500/30' : 'bg-white/[0.02]'}`}>
                <span className={`font-medium ${isCurrent ? 'text-violet-300' : 'text-zinc-300'}`}>{d.lord}</span>
                <div className="text-right text-sm">
                  <span className="text-zinc-400">{d.startDate.getFullYear()} – {d.endDate.getFullYear()}</span>
                  <span className="text-zinc-600 ml-2">({d.durationYears}y)</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <SeoIntro headingKey="seo.jaimini.heading" textKey="seo.jaimini.text" />
      {VEDIC_SEO.jaimini.faqs && <ToolFaqs faqs={VEDIC_SEO.jaimini.faqs} />}
      {VEDIC_SEO.jaimini.relatedTools && <RelatedTools tools={VEDIC_SEO.jaimini.relatedTools} />}
    </div>
  );
}
