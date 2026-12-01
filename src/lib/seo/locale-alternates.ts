import type { Metadata } from 'next';
import { SITE_LOCALES, type SiteLocale } from '@/lib/i18n/locales';

/** Ensure path has a trailing slash to match next.config.ts `trailingSlash: true`. */
export function withTrailingSlash(path: string): string {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

/**
 * Reciprocal hreflang cluster for pages whose visible body is translated
 * in every Settings locale (dictionary / useT content).
 * Safe for client bundles (no next/headers).
 */
export function multilingualLanguages(englishPath: string): Record<string, string> {
  const path = withTrailingSlash(englishPath);
  const languages: Record<string, string> = {
    en: path,
    'x-default': path,
  };
  for (const locale of SITE_LOCALES) {
    if (locale === 'en') continue;
    languages[locale] = `/${locale}${path}`;
  }
  return languages;
}

export function multilingualAlternates(
  englishPath: string,
  locale: SiteLocale = 'en',
): NonNullable<Metadata['alternates']> {
  const path = withTrailingSlash(englishPath);
  return {
    canonical: locale === 'en' ? path : `/${locale}${path}`,
    languages: multilingualLanguages(path),
  };
}
