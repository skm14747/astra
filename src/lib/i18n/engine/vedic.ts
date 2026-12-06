import type { Lang } from '@/lib/vedic/types';
import { useSettings } from '@/lib/settings/context';
import { createEngine, type EngineParams } from './core';
import { VEDIC_EN, type VedicKey } from './vedic-en';
import { VEDIC_HI } from './vedic-hi';
import { VEDIC_NE } from './vedic-ne';
import { VEDIC_PT } from './vedic-pt';
import { VEDIC_ES } from './vedic-es';
import { VEDIC_JA } from './vedic-ja';
import { VEDIC_FR } from './vedic-fr';
import { VEDIC_KO } from './vedic-ko';

export const vedicEngine = createEngine<VedicKey>(VEDIC_EN, {
  hi: VEDIC_HI,
  ne: VEDIC_NE,
  pt: VEDIC_PT,
  es: VEDIC_ES,
  ja: VEDIC_JA,
  fr: VEDIC_FR,
  ko: VEDIC_KO,
});

export type { VedicKey };

/** `vt(key, params)` for page copy and `L(text)` for English strings returned by engines. */
export function useVedicText() {
  const lang = useSettings().language as Lang;
  return {
    lang,
    vt: (key: VedicKey, params?: EngineParams) => vedicEngine.t(key, lang, params),
    L: (text: string | undefined | null) => vedicEngine.localize(text, lang),
  };
}
