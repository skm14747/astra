import { useCallback } from 'react';
import type { Lang } from '@/lib/vedic/types';
import { useSettings } from '@/lib/settings/context';
import { createEngine, type EngineParams } from './core';
import { TOOLS_EN, type ToolsKey } from './tools-en';
import { TOOLS_HI } from './tools-hi';
import { TOOLS_NE } from './tools-ne';
import { TOOLS_PT } from './tools-pt';
import { TOOLS_ES } from './tools-es';
import { TOOLS_JA } from './tools-ja';
import { TOOLS_FR } from './tools-fr';
import { TOOLS_KO } from './tools-ko';

export type { ToolsKey };
export type ToolsT = (key: ToolsKey, params?: EngineParams) => string;

export const toolsEngine = createEngine<ToolsKey>(TOOLS_EN, {
  hi: TOOLS_HI,
  ne: TOOLS_NE,
  pt: TOOLS_PT,
  es: TOOLS_ES,
  ja: TOOLS_JA,
  fr: TOOLS_FR,
  ko: TOOLS_KO,
});

export function toolsT(locale: string): ToolsT {
  return (key, params) => toolsEngine.t(key, locale as Lang, params);
}

export function useToolsT(): ToolsT {
  const { language } = useSettings();
  return useCallback<ToolsT>((key, params) => toolsEngine.t(key, language as Lang, params), [language]);
}
