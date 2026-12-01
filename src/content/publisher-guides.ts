import { enGuides } from './guides/en';
import { hiGuides } from './guides/hi';
import { neGuides } from './guides/ne';
import { ptGuides } from './guides/pt';
import { esGuides } from './guides/es';
import { jaGuides } from './guides/ja';
import { frGuides } from './guides/fr';
import { koGuides } from './guides/ko';

/**
 * Longer explanations for tool pages. All SITE_LOCALES that ship real guide
 * copy are listed here — not EN/HI only. Locales without a key fall back to
 * the dictionary `seo.*.text` via SeoIntro.
 */
const BY_LOCALE: Record<string, Record<string, string[]>> = {
  en: enGuides,
  hi: hiGuides,
  ne: neGuides,
  pt: ptGuides,
  es: esGuides,
  ja: jaGuides,
  fr: frGuides,
  ko: koGuides,
};

export function publisherGuide(
  textKey: string,
  locale: string,
): { paragraphs: string[] } | null {
  const paragraphs = BY_LOCALE[locale]?.[textKey];
  if (!paragraphs || paragraphs.length === 0) return null;
  return { paragraphs };
}
