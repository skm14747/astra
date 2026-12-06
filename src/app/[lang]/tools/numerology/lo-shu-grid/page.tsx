'use client';
import { useState, useMemo } from 'react';
import { calculateLoShuGrid } from '@/lib/numerology/core';
import { getLoShuMissing, getLoShuPresent } from '@/lib/numerology/interpretations';
import { useToolsT } from '@/lib/i18n/engine/tools';
import { numerologySeo } from '../seo';
import SeoIntro from '@/components/seo/SeoIntro';
import ToolFaqs from '@/components/seo/ToolFaqs';
import LocaleLink from '@/components/shared/LocaleLink';

const GRID_LABELS = [
  [4, 9, 2],
  [3, 5, 7],
  [8, 1, 6],
];

export default function LoShuGridPage() {
  const tt = useToolsT();
  const seo = numerologySeo('lo-shu-grid', tt);
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [calculated, setCalculated] = useState(false);

  const result = useMemo(() => {
    if (!calculated || !day || !month || !year) return null;
    const d = parseInt(day, 10), m = parseInt(month, 10), y = parseInt(year, 10);
    if (isNaN(d) || isNaN(m) || isNaN(y) || d < 1 || d > 31 || m < 1 || m > 12 || y < 1900) return null;
    return calculateLoShuGrid(d, m, y);
  }, [calculated, day, month, year]);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-8">
      <div>
        <div className="zodiac-divider mb-3">
          <span className="text-xs text-cyan-400/40">🐢 {tt('num.loShu.badge')}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{tt('num.loShu.h1')}</h1>
        <p className="text-zinc-400 mt-1">{tt('num.loShu.subtitle')}</p>
      </div>

      <div className="glass-card rounded-2xl p-6">
        <div className="grid grid-cols-3 gap-3 max-w-md">
          <div>
            <label className="text-sm text-zinc-400 block mb-1">{tt('common.day')}</label>
            <input type="number" min="1" max="31" value={day} onChange={e => { setDay(e.target.value); setCalculated(false); }} placeholder={tt('common.dd')} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/40" />
          </div>
          <div>
            <label className="text-sm text-zinc-400 block mb-1">{tt('common.month')}</label>
            <input type="number" min="1" max="12" value={month} onChange={e => { setMonth(e.target.value); setCalculated(false); }} placeholder={tt('common.mm')} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/40" />
          </div>
          <div>
            <label className="text-sm text-zinc-400 block mb-1">{tt('common.year')}</label>
            <input type="number" min="1900" max="2030" value={year} onChange={e => { setYear(e.target.value); setCalculated(false); }} placeholder={tt('common.yyyy')} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/40" />
          </div>
        </div>
        <button onClick={() => setCalculated(true)} disabled={!day || !month || !year} className="mt-4 px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-colors">
          {tt('num.loShu.generate')}
        </button>
      </div>

      {result && (
        <>
          {/* Grid Visualization */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-semibold text-zinc-100 text-lg mb-4">{tt('num.loShu.yourGrid')}</h2>
            <div className="flex justify-center mb-6">
              <div className="grid grid-cols-3 gap-2">
                {GRID_LABELS.map(row =>
                  row.map(num => {
                    const count = result.digitCounts[num];
                    return (
                      <div
                        key={num}
                        className={`w-20 h-20 flex flex-col items-center justify-center rounded-xl border-2 transition-colors ${
                          count > 0
                            ? 'bg-cyan-600/20 border-cyan-500/40 shadow-lg shadow-cyan-500/10'
                            : 'bg-white/[0.02] border-white/5'
                        }`}
                      >
                        <div className="text-xs text-zinc-500">{num}</div>
                        <div className={`text-xl font-bold ${count > 0 ? 'text-cyan-400' : 'text-zinc-700'}`}>
                          {count > 0 ? String(num).repeat(Math.min(count, 3)) : '—'}
                        </div>
                        {count > 1 && <div className="text-[10px] text-cyan-400/60">×{count}</div>}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-white/[0.03] rounded-xl p-3">
                <div className="text-xs text-cyan-400 mb-1">{tt('num.loShu.present')}</div>
                <div className="text-zinc-300">{result.presentNumbers.join(', ') || tt('common.none')}</div>
              </div>
              <div className="bg-white/[0.03] rounded-xl p-3">
                <div className="text-xs text-amber-400 mb-1">{tt('num.loShu.missing')}</div>
                <div className="text-zinc-300">{result.missingNumbers.join(', ') || tt('common.none')}</div>
              </div>
            </div>
          </div>

          {/* Planes Analysis */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-semibold text-zinc-100 text-lg mb-4">{tt('num.loShu.planesHeading')}</h2>
            <div className="space-y-3">
              {result.planes.map(plane => (
                <div key={plane.id} className="flex items-center justify-between bg-white/[0.03] rounded-xl px-4 py-3">
                  <div>
                    <span className="text-zinc-200 text-sm font-medium">{tt(`num.plane.${plane.id}.name`)}</span>
                    <span className="text-zinc-500 text-xs ml-2">({plane.numbers.join('-')})</span>
                    <p className="text-zinc-400 text-xs mt-0.5">{tt(`num.plane.${plane.id}.meaning`)}</p>
                  </div>
                  <div className={`text-sm font-bold ${plane.present === plane.total ? 'text-cyan-400' : plane.present === 0 ? 'text-red-400' : 'text-amber-400'}`}>
                    {plane.present}/{plane.total}
                    {plane.present === plane.total && ' ✓'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Missing Number Interpretations */}
          {result.missingNumbers.length > 0 && (
            <div className="glass-card rounded-2xl p-6">
              <h2 className="font-semibold text-zinc-100 text-lg mb-4">{tt('num.loShu.missingHeading')}</h2>
              <div className="space-y-3">
                {result.missingNumbers.map(n => (
                  <div key={n} className="bg-white/[0.03] rounded-xl p-3">
                    <p className="text-zinc-300 text-sm">{getLoShuMissing(n, tt)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Present Number Strengths */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-semibold text-zinc-100 text-lg mb-4">{tt('num.loShu.presentHeading')}</h2>
            <div className="space-y-3">
              {result.presentNumbers.map(n => (
                <div key={n} className="bg-white/[0.03] rounded-xl p-3">
                  <p className="text-zinc-300 text-sm">{getLoShuPresent(n, tt)}</p>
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
