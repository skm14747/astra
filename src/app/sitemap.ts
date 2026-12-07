import type { MetadataRoute } from 'next';
import { SITE_LOCALES } from '@/lib/i18n/locales';
import { sitemapEntries } from '@/lib/seo/sitemap-entries';

/** Every indexable URL in every locale, in one /sitemap.xml (well under the 50,000-URL limit). */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return SITE_LOCALES.flatMap((locale) => sitemapEntries(locale, now));
}
