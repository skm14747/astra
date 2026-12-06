import type { MetadataRoute } from 'next';
import { SITE_LOCALES, isSiteLocale } from '@/lib/i18n/locales';
import { sitemapEntries } from '@/lib/seo/sitemap-entries';

/** One sitemap per locale at /sitemaps/sitemap/<locale>.xml, listed by the /sitemap.xml index. */
export async function generateSitemaps() {
  return SITE_LOCALES.map((id) => ({ id }));
}

export default async function sitemap(props: { id: Promise<string> }): Promise<MetadataRoute.Sitemap> {
  const id = await props.id;
  return isSiteLocale(id) ? sitemapEntries(id) : [];
}
