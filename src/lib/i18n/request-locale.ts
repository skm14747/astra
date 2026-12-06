import { lang } from 'next/root-params';
import { SITE_LOCALES, type SiteLocale } from './locales';

export { SITE_LOCALES, type SiteLocale };

/**
 * Locale of the public URL, from the `app/[lang]` root segment. Middleware rewrites
 * unprefixed English URLs to `/en/...`, so this is static per prerendered page.
 * Server Components only (not Route Handlers or Client Components).
 */
export async function getRequestLocale(): Promise<SiteLocale> {
  const value = await lang();
  if (value && (SITE_LOCALES as readonly string[]).includes(value)) return value as SiteLocale;
  return 'en';
}
