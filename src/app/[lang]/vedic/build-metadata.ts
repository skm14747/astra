import type { Metadata } from 'next';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import type { SiteLocale } from '@/lib/i18n/locales';
import { withTrailingSlash } from '@/lib/seo/locale-alternates';
import { localeSeo } from '@/lib/seo/page-metadata';
import { localizedTool } from '@/content/localized-tools';
import { HUB_META } from '@/content/hub-meta';
import { toolAnchor } from '@/lib/seo/page-graph';
import { VEDIC_SEO, VEDIC_SEO_LOCALES } from './seo';

const OG_LOCALE_MAP: Record<SiteLocale, string> = {
  en: 'en_US', hi: 'hi_IN', ne: 'ne_NP', pt: 'pt_BR',
  es: 'es_MX', ja: 'ja_JP', fr: 'fr_FR', ko: 'ko_KR',
};

/**
 * Locale-aware metadata for Vedic tool layouts (server-only).
 * Reads the `[lang]` root param. Do not import from Client Components —
 * pages that need SEO copy should import `VEDIC_SEO` from `./seo` instead.
 *
 * Title/description use `VEDIC_SEO_LOCALES` when present, then the native tool label,
 * and only English for `en`.
 * Robots and hreflang come from the page graph's localization gate: locale URLs
 * below `full` (and not protected by GSC clicks) are noindex and left out of
 * the hreflang cluster.
 */
export async function buildVedicMetadata(slug: string): Promise<Metadata> {
  const locale = await getRequestLocale();

  const seo = VEDIC_SEO[slug];
  if (!seo) return {};

  const copy = locale === 'en' ? undefined : localizedTool(locale, slug);
  const localeOverride = VEDIC_SEO_LOCALES[locale]?.[slug];
  const nativeLabel = locale === 'en' ? undefined : toolAnchor(locale, withTrailingSlash(seo.canonical));
  const title = copy?.title ?? localeOverride?.title ?? nativeLabel ?? seo.title;
  const description =
    copy?.description ?? localeOverride?.description ?? (nativeLabel ? HUB_META[locale].tools.description : seo.description);

  const canonical = withTrailingSlash(seo.canonical);
  const localeCanonical = locale === 'en' ? canonical : `/${locale}${canonical}`;
  const ogUrl = `/api/og?tool=${encodeURIComponent(slug)}&title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    keywords: seo.keywords,
    ...localeSeo(canonical, locale),
    openGraph: {
      title,
      description,
      url: localeCanonical,
      type: 'website',
      locale: OG_LOCALE_MAP[locale],
      siteName: 'Astra Destiny',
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
