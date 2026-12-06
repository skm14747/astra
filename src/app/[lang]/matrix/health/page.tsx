'use client';
import { useMemo } from 'react';
import { useProfile } from '@/lib/profile/context';
import { useSettings } from '@/lib/settings/context';
import EmptyState from '@/components/shared/EmptyState';
import { calculateMatrix } from '@/lib/matrix/core';
import { useLocalizedArcana } from '@/lib/matrix/arcana-i18n';
import { getChakraName } from '@/lib/vedic/domain-i18n';
import type { Lang } from '@/lib/vedic/types';
import { useT } from '@/lib/i18n';
import SeoIntro from '@/components/seo/SeoIntro';
import RelatedTools from '@/components/seo/RelatedTools';
import { MATRIX_SEO } from '../seo';

export default function MatrixHealthPage() {
  const { activeProfile } = useProfile();

  const { language } = useSettings();
  const t = useT();
  const arcana = useLocalizedArcana();
  const lang = language as Lang;
  const chart = useMemo(() => {
    if (!activeProfile) return null;
    const [y, m, d] = activeProfile.dateOfBirth.split('-').map(Number);
    return calculateMatrix(d, m, y);
  }, [activeProfile]);

  if (!chart) return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-8">
      <EmptyState icon="🧘" title={t('matrixHealth.title')} description={t('empty.matrixHealth')}  titleAs="h2" />
      <SeoIntro headingKey="seo.matrixHealth.heading" textKey="seo.matrixHealth.text" />
      {MATRIX_SEO.health.relatedTools && <RelatedTools tools={MATRIX_SEO.health.relatedTools} />}
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-8">
      <div>
        <div className="zodiac-divider mb-3">
          <span className="text-xs text-fuchsia-400/40">🧘 ✦ ◇</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">{t('matrixHealth.title')}</h2>
        <p className="text-zinc-400 mt-1">{t('matrixHealth.subtitle')}</p>
      </div>

      {/* Summary hero */}
      {(() => {
        const chakras = chart.healthCard.chakras;
        const totals = chakras.map(c => c.physics + c.energy + c.emotions);
        const maxIdx = totals.indexOf(Math.max(...totals));
        const minIdx = totals.indexOf(Math.min(...totals));
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="glass-card rounded-xl p-4 text-center matrix-glow">
              <div className="text-[10px] text-zinc-500 mb-1">{t('matrixHealth.strongestChakra')}</div>
              <div className="text-lg font-bold text-pink-400">{getChakraName(chakras[maxIdx].key, lang)}</div>
              <div className="text-xs text-zinc-500 mt-0.5">{t('common.total')}: {totals[maxIdx]}</div>
            </div>
            <div className="glass-card rounded-xl p-4 text-center">
              <div className="text-[10px] text-zinc-500 mb-1">{t('matrixHealth.weakestChakra')}</div>
              <div className="text-lg font-bold text-zinc-300">{getChakraName(chakras[minIdx].key, lang)}</div>
              <div className="text-xs text-zinc-500 mt-0.5">{t('common.total')}: {totals[minIdx]}</div>
            </div>
            <div className="glass-card rounded-xl p-4 text-center">
              <div className="text-[10px] text-zinc-500 mb-1">{t('matrixHealth.dominantColumn')}</div>
              <div className="text-lg font-bold text-zinc-300">
                {(() => {
                  const pSum = chakras.reduce((a, c) => a + c.physics, 0);
                  const eSum = chakras.reduce((a, c) => a + c.energy, 0);
                  const emSum = chakras.reduce((a, c) => a + c.emotions, 0);
                  const max = Math.max(pSum, eSum, emSum);
                  return max === pSum ? t('matrixHealth.physics') : max === eSum ? t('matrixHealth.energy') : t('matrixHealth.emotions');
                })()}
              </div>
            </div>
          </div>
        );
      })()}

      <div className="section-title mb-3">{t('matrixHealth.chakraMatrix')}</div>
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-left py-3 px-5 text-zinc-400 text-xs font-medium">{t('matrixHealth.chakra')}</th>
                <th className="text-center py-3 px-3 text-zinc-400 text-xs font-medium">{t('matrixHealth.physics')}</th>
                <th className="text-center py-3 px-3 text-zinc-500 text-[10px]">{t('matrixHealth.arcana')}</th>
                <th className="text-center py-3 px-3 text-zinc-400 text-xs font-medium">{t('matrixHealth.energy')}</th>
                <th className="text-center py-3 px-3 text-zinc-500 text-[10px]">{t('matrixHealth.arcana')}</th>
                <th className="text-center py-3 px-3 text-zinc-400 text-xs font-medium">{t('matrixHealth.emotions')}</th>
                <th className="text-center py-3 px-3 text-zinc-500 text-[10px]">{t('matrixHealth.arcana')}</th>
              </tr>
            </thead>
            <tbody>
              {chart.healthCard.chakras.map((c, i) => (
                <tr key={c.key} className={`border-b border-white/[0.03] ${i % 2 === 0 ? 'bg-white/[0.01]' : ''}`}>
                  <td className="py-3 px-5 font-medium text-zinc-200">{getChakraName(c.key, lang)}</td>
                  <td className="py-3 px-3 text-center text-lg font-bold text-violet-400">{c.physics}</td>
                  <td className="py-3 px-3 text-center text-[10px] text-zinc-600">{arcana(c.physics).name}</td>
                  <td className="py-3 px-3 text-center text-lg font-bold text-pink-400">{c.energy}</td>
                  <td className="py-3 px-3 text-center text-[10px] text-zinc-600">{arcana(c.energy).name}</td>
                  <td className="py-3 px-3 text-center text-lg font-bold text-yellow-400">{c.emotions}</td>
                  <td className="py-3 px-3 text-center text-[10px] text-zinc-600">{arcana(c.emotions).name}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-white/[0.08] font-bold bg-white/[0.02]">
                <td className="py-3 px-5 text-zinc-100">{t('common.totals')}</td>
                <td className="py-3 px-3 text-center text-lg text-violet-300">{chart.healthCard.totals.physics}</td>
                <td className="py-3 px-3 text-center text-[10px] text-zinc-500">{arcana(chart.healthCard.totals.physics).name}</td>
                <td className="py-3 px-3 text-center text-lg text-pink-300">{chart.healthCard.totals.energy}</td>
                <td className="py-3 px-3 text-center text-[10px] text-zinc-500">{arcana(chart.healthCard.totals.energy).name}</td>
                <td className="py-3 px-3 text-center text-lg text-yellow-300">{chart.healthCard.totals.emotions}</td>
                <td className="py-3 px-3 text-center text-[10px] text-zinc-500">{arcana(chart.healthCard.totals.emotions).name}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <SeoIntro headingKey="seo.matrixHealth.heading" textKey="seo.matrixHealth.text" />
      {MATRIX_SEO.health.relatedTools && <RelatedTools tools={MATRIX_SEO.health.relatedTools} />}
    </div>
  );
}
