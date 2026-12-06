import { describe, expect, it } from 'vitest';
import { Observer } from 'astronomy-engine';
import { VEDIC_EN } from '@/lib/i18n/engine/vedic-en';
import { VEDIC_HI } from '@/lib/i18n/engine/vedic-hi';
import { VEDIC_NE } from '@/lib/i18n/engine/vedic-ne';
import { VEDIC_PT } from '@/lib/i18n/engine/vedic-pt';
import { VEDIC_ES } from '@/lib/i18n/engine/vedic-es';
import { VEDIC_JA } from '@/lib/i18n/engine/vedic-ja';
import { VEDIC_FR } from '@/lib/i18n/engine/vedic-fr';
import { VEDIC_KO } from '@/lib/i18n/engine/vedic-ko';
import { TOOLS_EN } from '@/lib/i18n/engine/tools-en';
import { TOOLS_HI } from '@/lib/i18n/engine/tools-hi';
import { TOOLS_NE } from '@/lib/i18n/engine/tools-ne';
import { TOOLS_PT } from '@/lib/i18n/engine/tools-pt';
import { TOOLS_ES } from '@/lib/i18n/engine/tools-es';
import { TOOLS_JA } from '@/lib/i18n/engine/tools-ja';
import { TOOLS_FR } from '@/lib/i18n/engine/tools-fr';
import { TOOLS_KO } from '@/lib/i18n/engine/tools-ko';
import { vedicEngine } from '@/lib/i18n/engine/vedic';
import { generateKundli } from '@/lib/vedic/core';
import { detectAllYogas } from '@/lib/vedic/yogas';
import { detectAllDoshas } from '@/lib/vedic/doshas';
import { generateExpandedRemedies } from '@/lib/vedic/remedies';
import { getAllNadiPoints } from '@/lib/vedic/nadi';

const tokens = (s: string) => (s.match(/\{[a-z][a-z0-9]*\}/g) ?? []).sort().join(' ');

const DICTS = {
  vedic: { en: VEDIC_EN, hi: VEDIC_HI, ne: VEDIC_NE, pt: VEDIC_PT, es: VEDIC_ES, ja: VEDIC_JA, fr: VEDIC_FR, ko: VEDIC_KO },
  tools: { en: TOOLS_EN, hi: TOOLS_HI, ne: TOOLS_NE, pt: TOOLS_PT, es: TOOLS_ES, ja: TOOLS_JA, fr: TOOLS_FR, ko: TOOLS_KO },
} as const;

describe('engine dictionaries', () => {
  for (const [name, { en, ...locales }] of Object.entries(DICTS)) {
    for (const [lang, dict] of Object.entries(locales)) {
      it(`${name}-${lang} has every key with matching placeholders`, () => {
        const src = en as Record<string, string>;
        const loc = dict as Record<string, string>;
        expect(Object.keys(loc).sort()).toEqual(Object.keys(src).sort());
        const broken = Object.keys(src).filter((k) => tokens(src[k]) !== tokens(loc[k]));
        expect(broken).toEqual([]);
      });
    }
  }
});

describe('vedic engine output localization', () => {
  const chart = generateKundli({ date: new Date('1990-05-15T04:30:00Z'), observer: new Observer(28.61, 77.21, 0) });

  it('translates yoga, dosha, remedy and nadi text into Hindi', () => {
    const texts = [
      ...detectAllYogas(chart).flatMap((y) => [y.name, y.description, y.strength]),
      ...detectAllDoshas(chart).flatMap((d) => [d.name, d.description, d.severity]),
      ...generateExpandedRemedies(chart).flatMap((r) => [r.recommendation, r.details]),
      ...getAllNadiPoints(chart).flatMap((n) => [n.name, n.description]),
    ].filter((s): s is string => Boolean(s));
    expect(texts.length).toBeGreaterThan(20);
    const untranslated = texts.filter((s) => vedicEngine.localize(s, 'hi') === s);
    expect(untranslated).toEqual([]);
  });

  it('fills templates with localized planets and leaves English untouched', () => {
    expect(vedicEngine.localize('House 7', 'en')).toBe('House 7');
    expect(vedicEngine.t('ks.house', 'en', { h: 7 })).toBe('House 7');
    expect(vedicEngine.t('ks.house', 'hi', { h: 7 })).toMatch(/7/);
    expect(vedicEngine.t('ks.house', 'hi', { h: 7 })).not.toMatch(/House/);
  });
});
