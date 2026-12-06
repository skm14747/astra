/**
 * Numerology interpretation texts for Life Path, Destiny, Soul Urge,
 * Personality, Personal Year, and Lo Shu missing/present numbers.
 * Copy lives in the tools dictionary (`@/lib/i18n/engine/tools-en`).
 */
import { TOOLS_EN, type ToolsKey } from '@/lib/i18n/engine/tools-en';

export interface NumberMeaning {
  title: string;
  keywords: string[];
  overview: string;
  strengths: string[];
  challenges: string[];
  careers: string[];
}

export interface PersonalYearMeaning {
  title: string;
  theme: string;
  advice: string;
}

type Translate = (key: ToolsKey) => string;

const english: Translate = key => TOOLS_EN[key];

export const LIFE_PATH_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33] as const;
export const PERSONAL_YEAR_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;
const LO_SHU_DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

const LIST_SIZES = { keyword: 4, strength: 5, challenge: 4, career: 5 } as const;

function list(n: number, item: keyof typeof LIST_SIZES, tr: Translate): string[] {
  return Array.from({ length: LIST_SIZES[item] }, (_, i) => tr(`num.lp.${n}.${item}${i + 1}` as ToolsKey));
}

export function getLifePathMeaning(number: number, tr: Translate = english): NumberMeaning | null {
  if (!(LIFE_PATH_NUMBERS as readonly number[]).includes(number)) return null;
  return {
    title: tr(`num.lp.${number}.title` as ToolsKey),
    keywords: list(number, 'keyword', tr),
    overview: tr(`num.lp.${number}.overview` as ToolsKey),
    strengths: list(number, 'strength', tr),
    challenges: list(number, 'challenge', tr),
    careers: list(number, 'career', tr),
  };
}

export function getPersonalYearMeaning(number: number, tr: Translate = english): PersonalYearMeaning | null {
  if (!(PERSONAL_YEAR_NUMBERS as readonly number[]).includes(number)) return null;
  return {
    title: tr(`num.py.${number}.title` as ToolsKey),
    theme: tr(`num.py.${number}.theme` as ToolsKey),
    advice: tr(`num.py.${number}.advice` as ToolsKey),
  };
}

export function getLoShuMissing(number: number, tr: Translate = english): string {
  return tr(`num.loShu.missing.${number}` as ToolsKey);
}

export function getLoShuPresent(number: number, tr: Translate = english): string {
  return tr(`num.loShu.present.${number}` as ToolsKey);
}

export const LIFE_PATH_MEANINGS: Record<number, NumberMeaning> = Object.fromEntries(
  LIFE_PATH_NUMBERS.map(n => [n, getLifePathMeaning(n)!]),
);

export const PERSONAL_YEAR_MEANINGS: Record<number, PersonalYearMeaning> = Object.fromEntries(
  PERSONAL_YEAR_NUMBERS.map(n => [n, getPersonalYearMeaning(n)!]),
);

export const LO_SHU_MISSING: Record<number, string> = Object.fromEntries(
  LO_SHU_DIGITS.map(n => [n, getLoShuMissing(n)]),
);

export const LO_SHU_PRESENT: Record<number, string> = Object.fromEntries(
  LO_SHU_DIGITS.map(n => [n, getLoShuPresent(n)]),
);
