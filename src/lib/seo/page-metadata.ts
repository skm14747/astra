import type { Metadata } from 'next';
import type { SiteLocale } from '@/lib/i18n/locales';
import { alternates, isIndexable } from '@/lib/seo/page-graph';
import { withTrailingSlash } from '@/lib/seo/locale-alternates';

/**
 * Canonical, hreflang and robots for a locale page, driven by the page graph's
 * localization gate so metadata always agrees with the sitemaps.
 * Pages below the gate get a self-canonical, noindex and no hreflang cluster.
 */
export function localeSeo(englishPath: string, locale: SiteLocale): Pick<Metadata, 'alternates' | 'robots'> {
  const path = withTrailingSlash(englishPath);
  const canonical = locale === 'en' ? path : `/${locale}${path}`;
  if (!isIndexable(locale, path)) {
    return { alternates: { canonical }, robots: { index: false, follow: true } };
  }
  const languages = alternates(path);
  const clustered = Object.keys(languages).filter((l) => l !== 'x-default').length > 1;
  return {
    alternates: clustered ? { canonical, languages } : { canonical },
    robots: INDEX_ROBOTS,
  };
}

/** Child `robots` replaces the root layout's object, so repeat the googleBot directives. */
const INDEX_ROBOTS: Metadata['robots'] = {
  index: true,
  follow: true,
  googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
};
