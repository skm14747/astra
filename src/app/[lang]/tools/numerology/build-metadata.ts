import type { Metadata } from 'next';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { withTrailingSlash } from '@/lib/seo/locale-alternates';
import { NUMEROLOGY_SEO } from './seo';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';

/**
 * English-hardcoded numerology tool bodies — index English only; locale rewrites stay noindex.
 * Server-only — do not import from Client Components.
 * Pages that need SEO copy should import `NUMEROLOGY_SEO` from `./seo` instead.
 */
export async function buildNumerologyMetadata(slug: string): Promise<Metadata> {
  const seo = NUMEROLOGY_SEO[slug];
  if (!seo) return {};
  const canonical = withTrailingSlash(seo.canonical);
  const locale = await getRequestLocale();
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
    },
  };
}
