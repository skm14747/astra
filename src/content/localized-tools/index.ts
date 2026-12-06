import type { SiteLocale } from '@/lib/i18n/locales';
import { hiTools } from './hi';
import { neTools } from './ne';
import { ptTools } from './pt';
import { esTools } from './es';
import { jaTools } from './ja';
import { frTools } from './fr';
import { koTools } from './ko';

export interface LocalizedFaq {
  question: string;
  answer: string;
}

/**
 * Native-language copy for a tool page. Keys are tool keys:
 * Vedic slug (`sade-sati`), `matrix/chart`, `numerology/life-path`, `western/synastry`.
 * Title/description fall back to `VEDIC_SEO_LOCALES`; intro falls back to the publisher guide.
 */
export interface LocalizedToolCopy {
  title?: string;
  description?: string;
  heading?: string;
  intro?: string[];
  faqs?: LocalizedFaq[];
}

export type LocalizedToolMap = Record<string, LocalizedToolCopy>;

export const LOCALIZED_TOOLS: Partial<Record<SiteLocale, LocalizedToolMap>> = {
  hi: hiTools,
  ne: neTools,
  pt: ptTools,
  es: esTools,
  ja: jaTools,
  fr: frTools,
  ko: koTools,
};

/** Locales whose drafts cannot count as fully localized until a native speaker signs off. */
export const NATIVE_REVIEW_REQUIRED: readonly SiteLocale[] = ['ja', 'ko', 'fr', 'ne'];

/** Tool keys a native reviewer has approved, per locale. */
export const NATIVE_REVIEWED: Partial<Record<SiteLocale, readonly string[]>> = {};

export function localizedTool(locale: SiteLocale, key: string): LocalizedToolCopy | undefined {
  return LOCALIZED_TOOLS[locale]?.[key];
}
