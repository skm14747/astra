import { headers } from 'next/headers';
import { SITE_LOCALES, type SiteLocale } from './locales';

export { SITE_LOCALES, type SiteLocale };

/** Locale of the URL the visitor opened, forwarded by middleware. Server-only. */
export async function getRequestLocale(): Promise<SiteLocale> {
  const headerList = await headers();
  const value = headerList.get('x-locale');
  if (value && (SITE_LOCALES as readonly string[]).includes(value)) return value as SiteLocale;
  return 'en';
}
