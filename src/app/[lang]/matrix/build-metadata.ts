import type { Metadata } from 'next';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { localizedTool } from '@/content/localized-tools';
import { withTrailingSlash } from '@/lib/seo/locale-alternates';
import { localeSeo } from '@/lib/seo/page-metadata';
import { HUB_META } from '@/content/hub-meta';
import { toolAnchor } from '@/lib/seo/page-graph';
import { MATRIX_SEO } from './seo';

/** Locale-aware Matrix of Destiny metadata; robots/hreflang follow the localization gate. */
export async function buildMatrixMetadata(slug: string): Promise<Metadata> {
  const seo = MATRIX_SEO[slug];
  if (!seo) return {};
  const locale = await getRequestLocale();
  const copy = localizedTool(locale, `matrix/${slug}`);
  const canonical = withTrailingSlash(seo.canonical);
  const nativeLabel = locale === 'en' ? undefined : toolAnchor(locale, canonical);
  const title = copy?.title ?? nativeLabel ?? seo.title;
  const description = copy?.description ?? (nativeLabel ? HUB_META[locale].tools.description : seo.description);
  const url = locale === 'en' ? canonical : `/${locale}${canonical}`;
  return {
    title,
    description,
    keywords: seo.keywords,
    ...localeSeo(canonical, locale),
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
  };
}
