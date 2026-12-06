'use client';
import { useState, useMemo } from 'react';
import { calculateLifePath } from '@/lib/numerology/core';
import { getLifePathMeaning, LIFE_PATH_NUMBERS } from '@/lib/numerology/interpretations';
import { useToolsT } from '@/lib/i18n/engine/tools';
import { numerologySeo } from '../seo';
import SeoIntro from '@/components/seo/SeoIntro';
import ToolFaqs from '@/components/seo/ToolFaqs';
import LocaleLink from '@/components/shared/LocaleLink';

export default function LifePathPage() {
  const tt = useToolsT();
  const seo = numerologySeo('life-path', tt);
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [calculated, setCalculated] = useState(false);

  const result = useMemo(() => {
    if (!calculated || !day || !month || !year) return null;
    const d = parseInt(day, 10), m = parseInt(month, 10), y = parseInt(year, 10);
    if (isNaN(d) || isNaN(m) || isNaN(y) || d < 1 || d > 31 || m < 1 || m > 12 || y < 1900) return null;
    return calculateLifePath(d, m, y);
  }, [calculated, day, month, year]);

  const meaning = result ? getLifePathMeaning(result.number, tt) : null;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-8">
      <div>
        <div className="zodiac-divider mb-3">
          <span className="text-xs text-emerald-400/40">🔢 {tt('num.lifePath.badge')}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{tt('num.lifePath.h1')}</h1>
        <p className="text-zinc-400 mt-1">{tt('num.lifePath.subtitle')}</p>
      </div>

      <div className="glass-card rounded-2xl p-6">
        <div className="grid grid-cols-3 gap-3 max-w-md">
          <div>
            <label className="text-sm text-zinc-400 block mb-1">{tt('common.day')}</label>
            <input type="number" min="1" max="31" value={day} onChange={e => { setDay(e.target.value); setCalculated(false); }} placeholder={tt('common.dd')} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40" />
          </div>
          <div>
            <label className="text-sm text-zinc-400 block mb-1">{tt('common.month')}</label>
            <input type="number" min="1" max="12" value={month} onChange={e => { setMonth(e.target.value); setCalculated(false); }} placeholder={tt('common.mm')} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40" />
          </div>
          <div>
            <label className="text-sm text-zinc-400 block mb-1">{tt('common.year')}</label>
            <input type="number" min="1900" max="2030" value={year} onChange={e => { setYear(e.target.value); setCalculated(false); }} placeholder={tt('common.yyyy')} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40" />
          </div>
        </div>
        <button onClick={() => setCalculated(true)} disabled={!day || !month || !year} className="mt-4 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-colors">
          {tt('num.lifePath.calculate')}
        </button>
      </div>

      {result && meaning && (
        <>
          <div className="glass-card rounded-2xl p-6 vedic-glow">
            <div className="text-xs text-emerald-400/80 font-medium mb-1">{tt('num.lifePath.yourNumber')}</div>
            <div className="text-4xl text-white font-display font-bold">{result.number}</div>
            <div className="text-lg text-emerald-400 mt-1">{meaning.title}</div>
            <div className="text-xs text-zinc-500 mt-2">
              {tt('num.lifePath.formula', { m: result.monthReduced, d: result.dayReduced, y: result.yearReduced, t: result.monthReduced + result.dayReduced + result.yearReduced, n: result.number })}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-semibold text-zinc-100 text-lg mb-3">{tt('num.lifePath.detailHeading', { n: result.number, title: meaning.title })}</h2>
            <p className="text-zinc-300 text-sm leading-relaxed">{meaning.overview}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              <div className="bg-white/[0.03] rounded-xl p-3">
                <div className="text-xs text-emerald-400 uppercase mb-1">{tt('common.strengths')}</div>
                <ul className="text-zinc-300 text-sm space-y-1">{meaning.strengths.map(s => <li key={s}>• {s}</li>)}</ul>
              </div>
              <div className="bg-white/[0.03] rounded-xl p-3">
                <div className="text-xs text-amber-400 uppercase mb-1">{tt('common.challenges')}</div>
                <ul className="text-zinc-300 text-sm space-y-1">{meaning.challenges.map(c => <li key={c}>• {c}</li>)}</ul>
              </div>
              <div className="bg-white/[0.03] rounded-xl p-3">
                <div className="text-xs text-cyan-400 uppercase mb-1">{tt('common.bestCareers')}</div>
                <ul className="text-zinc-300 text-sm space-y-1">{meaning.careers.map(c => <li key={c}>• {c}</li>)}</ul>
              </div>
            </div>
          </div>

          {/* All Life Path meanings reference */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-semibold text-zinc-100 text-lg mb-4">{tt('num.lifePath.allNumbers')}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {LIFE_PATH_NUMBERS.map(num => ({ num: String(num), m: getLifePathMeaning(num, tt)! })).map(({ num, m }) => (
                <div key={num} className={`bg-white/[0.03] rounded-xl p-3 ${String(result.number) === num ? 'ring-2 ring-emerald-500/40' : ''}`}>
                  <div className="text-lg font-bold text-emerald-400">{num}</div>
                  <div className="text-sm text-zinc-300">{m.title}</div>
                  <div className="text-xs text-zinc-500 mt-1">{m.keywords.slice(0, 2).join(', ')}</div>
                </div>
              ))}
            </div>
          </div>
        </>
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
