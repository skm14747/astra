'use client';

import { useMemo } from 'react';
import { useProfileChart } from '@/hooks/useProfileChart';
import EmptyState from '@/components/shared/EmptyState';
import { detectMangalDosha } from '@/lib/vedic/doshas';
import { useT } from '@/lib/i18n';
import { useVedicText, type VedicKey } from '@/lib/i18n/engine/vedic';
import { getPlanetName } from '@/lib/vedic/domain-i18n';

const MANGLIK_HOUSES = [1, 2, 4, 7, 8, 12];
const HOUSE_AREAS: Record<number, VedicKey> = {
  1: 'mangal.area.1', 2: 'mangal.area.2', 4: 'mangal.area.4', 7: 'mangal.area.7', 8: 'mangal.area.8', 12: 'mangal.area.12',
};

export default function MangalDoshaPage() {
  const { chart } = useProfileChart();
  const t = useT();
  const { L, vt, lang } = useVedicText();

  const result = useMemo(() => {
    if (!chart) return null;
    return detectMangalDosha(chart);
  }, [chart]);

  const marsHouse = chart ? chart.planets.Mars?.house ?? 0 : 0;

  if (!chart) {
    return (
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-8">
        <EmptyState icon="♂" title={t('mangalDosha.title')} description={t('mangalDosha.subtitle')}  titleAs="h2" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div>
        <div className="zodiac-divider mb-3">
          <span className="text-xs text-red-400/40">♂ ✦ ♂</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">{t('mangalDosha.title')}</h2>
        <p className="text-zinc-400 mt-1">{t('mangalDosha.subtitle')}</p>
      </div>

      {/* Status card */}
      {result && (
        <div className={`glass-card rounded-2xl p-6 vedic-glow relative overflow-hidden border-l-4 ${
          result.isActive ? 'border-l-red-500' : result.cancellation ? 'border-l-yellow-500' : 'border-l-emerald-500'
        }`}>
          <div className="flex items-start gap-4">
            <span className="text-4xl">{result.isActive ? '🔴' : result.cancellation ? '🟡' : '🟢'}</span>
            <div>
              <h2 className="text-xl font-display font-bold text-white">
                {result.isActive ? t('mangalDosha.present') : result.cancellation ? t('mangalDosha.cancelled') : t('mangalDosha.notPresent')}
              </h2>
              <p className="text-zinc-400 mt-1">{L(result.description)}</p>
              {result.cancellation && (
                <p className="text-yellow-400/80 mt-2 text-sm">⚡ {t('mangalDosha.cancellation')}: {L(result.cancellation)}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mars placement */}
      <section>
        <h2 className="section-title mb-4">{t('mangalDosha.placement')}</h2>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-2xl">♂</div>
            <div>
              <div className="text-lg font-display font-bold text-white">{t('mangalDosha.marsInHouse', { h: marsHouse })}</div>
              <div className="text-sm text-zinc-400">
                {MANGLIK_HOUSES.includes(marsHouse) ? t('mangalDosha.isManglikHouse') : t('mangalDosha.isNonManglikHouse')}
              </div>
            </div>
          </div>
          {HOUSE_AREAS[marsHouse] && (
            <p className="text-sm text-zinc-400 leading-relaxed border-t border-white/[0.04] pt-4">
              {vt(`mangal.effect.${marsHouse}` as VedicKey)}
            </p>
          )}
        </div>
      </section>

      {/* House grid */}
      <section>
        <h2 className="section-title mb-4">{t('mangalDosha.housesOverview')}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {MANGLIK_HOUSES.map(h => (
            <div key={h} className={`glass-card rounded-xl p-4 ${marsHouse === h ? 'ring-1 ring-red-500/40 bg-red-500/5' : ''}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-zinc-300">{vt('ks.house', { h })}</span>
                {marsHouse === h && <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-400">♂ {getPlanetName('Mars', lang)}</span>}
              </div>
              <div className="text-xs text-zinc-500">
                {vt(HOUSE_AREAS[h])}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Remedies section */}
      {result?.isActive && (
        <section>
          <h2 className="section-title mb-4">{t('mangalDosha.remedies')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: '💎', title: vt('mangal.rem.gem'), text: vt('mangal.rem.gem.d') },
              { icon: '🕉️', title: vt('mangal.rem.mantra'), text: vt('mangal.rem.mantra.d') },
              { icon: '🪔', title: vt('mangal.rem.ritual'), text: vt('mangal.rem.ritual.d') },
              { icon: '🙏', title: vt('mangal.rem.charity'), text: vt('mangal.rem.charity.d') },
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
