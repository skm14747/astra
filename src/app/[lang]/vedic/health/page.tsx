'use client';
import { useProfileChart } from '@/hooks/useProfileChart';
import EmptyState from '@/components/shared/EmptyState';
import { analyzeHealth } from '@/lib/vedic/health';
import SeoIntro from '@/components/seo/SeoIntro';
import { useT } from '@/lib/i18n';
import { useVedicText } from '@/lib/i18n/engine/vedic';
import { getPlanetName } from '@/lib/vedic/domain-i18n';

export default function HealthPage() {
  const { chart } = useProfileChart();

  const t = useT();
  const { L, vt, lang } = useVedicText();
  if (!chart) return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-8">
      <EmptyState icon="🏥" title={t('health.title')} description={t('empty.health')}  titleAs="h2" />
      <SeoIntro headingKey="seo.health.heading" textKey="seo.health.text" />
    </div>
  );

  const health = analyzeHealth(chart);
  const tierColor = health.ayushTier === 'Deerghayu' ? 'text-emerald-400' : health.ayushTier === 'Madhyayu' ? 'text-amber-400' : 'text-red-400';

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-8">
      <div>
        <div className="zodiac-divider mb-3"><span className="text-xs text-violet-400/40">🏥</span></div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">{t('health.title')}</h2>
        <p className="text-zinc-400 mt-1">{t('health.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-6 text-center">
          <div className="text-xs text-zinc-500 mb-2">{t('health.ayushTier')}</div>
          <div className={`text-2xl font-bold ${tierColor}`}>{L(health.ayushTier)}</div>
          <div className="text-xs text-zinc-500 mt-1">
            {vt(health.ayushTier === 'Deerghayu' ? 'ayush.long' : health.ayushTier === 'Madhyayu' ? 'ayush.medium' : 'ayush.short')}
          </div>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <div className="text-xs text-zinc-500 mb-2">{t('health.maraka')}</div>
          <div className="text-zinc-200">{health.marakaLords.map((p) => getPlanetName(p, lang)).join(', ')}</div>
          <div className="text-xs text-zinc-500 mt-1">{t('rpt.th.house')} 2 & 7</div>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <div className="text-xs text-zinc-500 mb-2">{t('health.badhaka')}</div>
          <div className="text-zinc-200">{getPlanetName(health.badhakaLord, lang)} ({t('rpt.th.house')} {health.badhakaHouse})</div>
          <div className="text-xs text-zinc-500 mt-1">{t('rpt.lord')}</div>
        </div>
      </div>

      {health.vulnerableAreas.length > 0 && (
        <div className="glass-card rounded-2xl p-6">
          <h2 className="font-semibold text-zinc-100 text-lg mb-4">{t('health.vulnerable')}</h2>
          <div className="space-y-2">
            {health.vulnerableAreas.map((area, i) => (
              <div key={i} className="flex items-center gap-3 bg-amber-500/5 rounded-xl px-4 py-3">
                <span className="text-amber-400">⚠</span>
                <span className="text-zinc-300 text-sm">{L(area)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <SeoIntro headingKey="seo.health.heading" textKey="seo.health.text" />
    </div>
  );
}
