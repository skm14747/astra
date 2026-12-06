'use client';

import { useMemo } from 'react';
import { useProfileChart } from '@/hooks/useProfileChart';
import EmptyState from '@/components/shared/EmptyState';
import { detectKaalSarpDosha } from '@/lib/vedic/doshas';
import { useT } from '@/lib/i18n';
import { useSettings } from '@/lib/settings/context';
import type { Lang } from '@/lib/vedic/types';
import { getPlanetName, getRashiNameByKey } from '@/lib/vedic/domain-i18n';
import { useVedicText, type VedicKey } from '@/lib/i18n/engine/vedic';

const KAAL_SARP_TYPES_INFO: Record<number, { name: string; meaning: string; area: string }> = {
  1: { name: 'Anant', meaning: 'Infinite serpent (Shesha)', area: 'Personality, health, and overall life path' },
  2: { name: 'Kulik', meaning: 'Venomous serpent', area: 'Wealth, family, and speech' },
  3: { name: 'Vasuki', meaning: 'King of serpents', area: 'Siblings, courage, and communication' },
  4: { name: 'Shankhapal', meaning: 'Conch serpent', area: 'Home, mother, and mental peace' },
  5: { name: 'Padma', meaning: 'Lotus serpent', area: 'Children, education, and creativity' },
  6: { name: 'Mahapadma', meaning: 'Great lotus serpent', area: 'Enemies, debts, and health issues' },
  7: { name: 'Takshak', meaning: 'Treasurer serpent', area: 'Marriage, partnerships, and business' },
  8: { name: 'Karkotak', meaning: 'Coiled serpent', area: 'Longevity, sudden events, and occult' },
  9: { name: 'Shankhachur', meaning: 'Crest jewel serpent', area: 'Fortune, dharma, and father' },
  10: { name: 'Ghatak', meaning: 'Deadly serpent', area: 'Career, authority, and public image' },
  11: { name: 'Vishdhar', meaning: 'Poison-bearing serpent', area: 'Income, gains, and elder siblings' },
  12: { name: 'Sheshnag', meaning: 'Final serpent', area: 'Expenses, foreign lands, and liberation' },
};

export default function KaalSarpDoshaPage() {
  const { chart } = useProfileChart();
  const { language } = useSettings();
  const t = useT();
  const lang = language as Lang;
  const { L, vt } = useVedicText();

  const result = useMemo(() => {
    if (!chart) return null;
    return detectKaalSarpDosha(chart);
  }, [chart]);

  const rahuHouse = chart ? chart.planets.Rahu?.house ?? 0 : 0;
  const typeInfo = KAAL_SARP_TYPES_INFO[rahuHouse];

  if (!chart) {
    return (
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-8">
        <EmptyState icon="🐍" title={t('kaalSarp.title')} description={t('kaalSarp.subtitle')}  titleAs="h2" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div>
        <div className="zodiac-divider mb-3">
          <span className="text-xs text-purple-400/40">☊ ✦ ☋</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">{t('kaalSarp.title')}</h2>
        <p className="text-zinc-400 mt-1">{t('kaalSarp.subtitle')}</p>
      </div>

      {/* Status card */}
      {result && (
        <div className={`glass-card rounded-2xl p-6 vedic-glow relative overflow-hidden border-l-4 ${
          result.isActive ? 'border-l-purple-500' : 'border-l-emerald-500'
        }`}>
          <div className="flex items-start gap-4">
            <span className="text-4xl">{result.isActive ? '🐍' : '🟢'}</span>
            <div>
              <h2 className="text-xl font-display font-bold text-white">
                {result.isActive ? t('kaalSarp.present') : t('kaalSarp.notPresent')}
              </h2>
              <p className="text-zinc-400 mt-1">{L(result.description)}</p>
              {result.type && result.isActive && (
                <p className="text-purple-400/80 mt-2 text-sm">🔮 {t('kaalSarp.type')}: {L(result.type)}</p>
              )}
              {result.severity && result.isActive && (
                <span className={`inline-block mt-2 planet-badge ${
                  result.severity === 'severe' ? '!bg-red-500/12 !border-red-500/20 !text-red-400' : '!bg-yellow-500/12 !border-yellow-500/20 !text-yellow-400'
                }`}>
                  {result.severity === 'severe' ? t('kaalSarp.full') : t('kaalSarp.partial')}
                </span>
              )}
              {result.cancellation && (
                <p className="text-emerald-400/80 mt-2 text-sm">✓ {L(result.cancellation)}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Rahu-Ketu axis */}
      {chart && (
        <section>
          <h2 className="section-title mb-4">{t('kaalSarp.axis')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-lg">☊</div>
                <div>
                  <div className="text-sm font-semibold text-zinc-300">{getPlanetName('Rahu', lang)} ({t('rpt.th.house')} {chart.planets.Rahu.house})</div>
                  <div className="text-xs text-zinc-500">{getRashiNameByKey(chart.planets.Rahu.rashiName, lang)} · {chart.planets.Rahu.degree.toFixed(1)}°</div>
                </div>
              </div>
              <div className="text-xs text-zinc-400">
                {t('kaalSarp.rahuDesc', { h: chart.planets.Rahu.house })}
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-lg">☋</div>
                <div>
                  <div className="text-sm font-semibold text-zinc-300">{getPlanetName('Ketu', lang)} ({t('rpt.th.house')} {chart.planets.Ketu.house})</div>
                  <div className="text-xs text-zinc-500">{getRashiNameByKey(chart.planets.Ketu.rashiName, lang)} · {chart.planets.Ketu.degree.toFixed(1)}°</div>
                </div>
              </div>
              <div className="text-xs text-zinc-400">
                {t('kaalSarp.ketuDesc', { h: chart.planets.Ketu.house })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Type info */}
      {result?.isActive && typeInfo && (
        <section>
          <h2 className="section-title mb-4">{vt('ks.heading', { x: typeInfo.name })}</h2>
          <div className="glass-card rounded-2xl p-5">
            <div className="text-sm text-zinc-400 leading-relaxed space-y-3">
              <p><strong className="text-zinc-200">{vt('ks.name')}</strong> {L(typeInfo.name)} ({vt(`ks.meaning.${rahuHouse}` as VedicKey)})</p>
              <p><strong className="text-zinc-200">{vt('ks.rahuPosition')}</strong> {vt('ks.house', { h: rahuHouse })}</p>
              <p><strong className="text-zinc-200">{vt('ks.primaryArea')}</strong> {vt(`ks.area.${rahuHouse}` as VedicKey)}</p>
              <p>
                {lang === 'en'
                  ? vt('ks.para', { x: typeInfo.name, o: rahuHouse === 1 ? '1st' : rahuHouse === 2 ? '2nd' : rahuHouse === 3 ? '3rd' : `${rahuHouse}th`, x2: typeInfo.area.toLowerCase() })
                  : vt('ks.para', { x: typeInfo.name, o: rahuHouse, x2: vt(`ks.area.${rahuHouse}` as VedicKey) })}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 12 Types reference */}
      <section>
        <h2 className="section-title mb-4">{t('kaalSarp.types')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {Object.entries(KAAL_SARP_TYPES_INFO).map(([house, info]) => (
            <div key={house} className={`glass-card rounded-xl px-4 py-3 ${
              +house === rahuHouse && result?.isActive ? 'ring-1 ring-purple-500/40 bg-purple-500/5' : ''
            }`}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-zinc-300">{L(info.name)}</span>
                <span className="text-xs text-zinc-500">{vt('ks.rahuInH', { h: house })}</span>
              </div>
              <div className="text-xs text-zinc-500 mt-1">{vt(`ks.area.${house}` as VedicKey)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Remedies */}
      {result?.isActive && (
        <section>
          <h2 className="section-title mb-4">{t('kaalSarp.remedies')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: '🕉️', title: vt('ks.rem.puja'), text: vt('ks.rem.puja.d') },
              { icon: '💎', title: vt('ks.rem.gems'), text: vt('ks.rem.gems.d') },
              { icon: '🐍', title: vt('ks.rem.nag'), text: vt('ks.rem.nag.d') },
              { icon: '📿', title: vt('ks.rem.mantras'), text: vt('ks.rem.mantras.d') },
            ].map(r => (
              <div key={r.title} className="glass-card rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xl">{r.icon}</span>
                  <span className="font-semibold text-zinc-200">{r.title}</span>
                </div>
                <p className="text-sm text-zinc-400">{r.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
