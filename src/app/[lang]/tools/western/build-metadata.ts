import type { Metadata } from 'next';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { withTrailingSlash } from '@/lib/seo/locale-alternates';
import { toolsT } from '@/lib/i18n/engine/tools';
import { WESTERN_SEO, westernSeo, type WesternSlug } from './seo';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';

/**
 * English-hardcoded Western tool bodies — index English only; locale rewrites stay noindex.
 * Server-only — do not import from Client Components.
 * Pages that need SEO copy should use `westernSeo` from `./seo` instead.
 */
export async function buildWesternMetadata(slug: string): Promise<Metadata> {
  if (!WESTERN_SEO[slug]) return {};
  const locale = await getRequestLocale();
  const seo = locale === 'en' ? WESTERN_SEO[slug] : westernSeo(slug as WesternSlug, toolsT(locale));
  const canonical = withTrailingSlash(seo.canonical);
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    robots: locale === 'en'
      ? { index: true, follow: true }
      : { index: false, follow: true },
    alternates: {
      canonical: `${BASE_URL}${canonical}`,
      languages: {
        en: `${BASE_URL}${canonical}`,
        'x-default': `${BASE_URL}${canonical}`,
      },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `${BASE_URL}${canonical}`,
      siteName: 'Astra Destiny',
      type: 'website',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: seo.title }],
    },
  };
}
