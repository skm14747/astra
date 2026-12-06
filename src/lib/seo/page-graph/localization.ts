import type { SiteLocale } from '@/lib/i18n/locales';
import { VEDIC_SEO_LOCALES } from '@/app/[lang]/vedic/seo';
import { publisherGuide } from '@/content/publisher-guides';
import { NATIVE_REVIEW_REQUIRED, NATIVE_REVIEWED, localizedTool } from '@/content/localized-tools';
import type { Localization } from './types';

const MIN_FAQS = 3;

/**
 * Locale URLs that already earn Search Console clicks (export ending 2026-12-04).
 * They stay indexable while their localization is below `full`.
 */
export const GSC_PROTECTED_URLS: ReadonlySet<string> = new Set([
  '/ko/vedic/upapada/', '/ja/vedic/shadbala/', '/ko/vedic/jaimini/', '/es/vedic/varshphal/',
  '/ko/vedic/shadbala/', '/es/matrix/chart/', '/es/vedic/kundli/', '/ja/vedic/ashtakavarga/',
  '/fr/vedic/compatibility/', '/es/vedic/predictions/', '/pt/vedic/yogas/', '/ko/vedic/kundli/',
  '/fr/matrix/chart/', '/es/vedic/kp/', '/pt/vedic/divisional/', '/pt/vedic/dashas/',
  '/pt/vedic/navamsa/', '/ja/vedic/jaimini/', '/ja/vedic/panchang/', '/es/vedic/sade-sati/',
  '/ko/vedic/dashas/', '/es/vedic/divisional/', '/ja/matrix/chart/', '/es/vedic/shadbala/',
  '/pt/vedic/compatibility/', '/ko/vedic/ashtakavarga/', '/ne/vedic/upapada/', '/pt/vedic/remedies/',
  '/hi/matrix/chart/', '/ko/vedic/nakshatra/', '/ko/vedic/divisional/', '/pt/vedic/nadi/',
  '/es/vedic/health/', '/ja/vedic/dashas/', '/ja/vedic/wealth/', '/es/vedic/remedies/',
  '/ko/vedic/varshphal/', '/fr/matrix/health/', '/hi/vedic/compatibility/',
]);

/** `/vedic/sade-sati/` → `sade-sati`; `/matrix/chart/` → `matrix/chart`; numerology/western keep their folder. */
export function toolKeyForPath(path: string): string | null {
  const parts = path.split('/').filter(Boolean);
  if (parts[0] === 'vedic' && parts.length === 2) return parts[1];
  if (parts[0] === 'matrix' && parts.length === 2) return `matrix/${parts[1]}`;
  if (parts[0] === 'tools' && (parts[1] === 'numerology' || parts[1] === 'western')) {
    return parts.length === 2 ? `${parts[1]}/hub` : `${parts[1]}/${parts[2]}`;
  }
  return null;
}

const MATRIX_GUIDE_KEYS: Record<string, string> = {
  'matrix/chart': 'matrixChart',
  'matrix/health': 'matrixHealth',
  'matrix/timeline': 'matrixTimeline',
  'matrix/compatibility': 'matrixCompat',
};

/** Publisher-guide text key for a tool key (`sade-sati` → `seo.sadeSati.text`). */
export function guideKeyForTool(toolKey: string): string | null {
  if (MATRIX_GUIDE_KEYS[toolKey]) return `seo.${MATRIX_GUIDE_KEYS[toolKey]}.text`;
  if (toolKey.includes('/')) return null;
  const camel = toolKey.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
  return `seo.${camel}.text`;
}

export interface ToolLocalizationParts {
  title: boolean;
  intro: boolean;
  faqs: boolean;
  reviewed: boolean;
}

export function toolLocalizationParts(locale: SiteLocale, toolKey: string): ToolLocalizationParts {
  const copy = localizedTool(locale, toolKey);
  const guideKey = guideKeyForTool(toolKey);
  const title = Boolean(copy?.title || VEDIC_SEO_LOCALES[locale]?.[toolKey]?.title);
  const intro = Boolean(copy?.intro?.length || (guideKey && publisherGuide(guideKey, locale)));
  const faqs = (copy?.faqs?.length ?? 0) >= MIN_FAQS;
  const reviewed =
    !NATIVE_REVIEW_REQUIRED.includes(locale) || Boolean(NATIVE_REVIEWED[locale]?.includes(toolKey));
  return { title, intro, faqs, reviewed };
}

export function toolLocalization(locale: SiteLocale, toolKey: string): Localization {
  if (locale === 'en') return 'full';
  const p = toolLocalizationParts(locale, toolKey);
  if (p.title && p.intro && p.faqs && p.reviewed) return 'full';
  if (p.title || p.intro || p.faqs) return 'partial';
  return 'none';
}
