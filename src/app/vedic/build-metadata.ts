import type { Metadata } from 'next';
import { headers } from 'next/headers';
import type { SiteLocale } from '@/lib/i18n/locales';
import { multilingualLanguages, withTrailingSlash } from '@/lib/seo/locale-alternates';
import { VEDIC_SEO, VEDIC_SEO_LOCALES } from './seo';

const OG_LOCALE_MAP: Record<SiteLocale, string> = {
  en: 'en_US', hi: 'hi_IN', ne: 'ne_NP', pt: 'pt_BR',
  es: 'es_MX', ja: 'ja_JP', fr: 'fr_FR', ko: 'ko_KR',
};

/**
 * Locale-aware metadata for Vedic tool layouts (server-only).
 * Reads `x-locale` from middleware. Do not import from Client Components —
 * pages that need SEO copy should import `VEDIC_SEO` from `./seo` instead.
 *
 * Honesty note: UI strings are translated via `useT()` for all SITE_LOCALES.
 * Title/description use `VEDIC_SEO_LOCALES` when present and fall back to English
 * metadata otherwise (flagship tools should keep locale entries current as
 * non-EN traffic grows). Hreflang lists UI locales — we do not noindex
 * calculator locale URLs because the body UI is real, not a stub landing.
 * Publisher guides ship for all eight locales on the flagship five.
 */
export async function buildVedicMetadata(slug: string): Promise<Metadata> {
  const headersList = await headers();
  const locale = (headersList.get('x-locale') || 'en') as SiteLocale;

  const seo = VEDIC_SEO[slug];
  if (!seo) return {};

  const localeOverride = VEDIC_SEO_LOCALES[locale]?.[slug];
  const title = localeOverride?.title ?? seo.title;
  const description = localeOverride?.description ?? seo.description;

  const canonical = withTrailingSlash(seo.canonical);
  const localeCanonical = locale === 'en' ? canonical : `/${locale}${canonical}`;
  const ogUrl = `/api/og?tool=${encodeURIComponent(slug)}&title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    keywords: seo.keywords,
    alternates: {
      canonical: localeCanonical,
      languages: multilingualLanguages(canonical),
    },
    openGraph: {
      title,
      description,
      url: localeCanonical,
      type: 'website',
      locale: OG_LOCALE_MAP[locale],
      images: [{ url: ogUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogUrl],
    },
  };
}
