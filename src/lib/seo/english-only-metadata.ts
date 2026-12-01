import type { Metadata } from 'next';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { withTrailingSlash } from '@/lib/seo/locale-alternates';

/**
 * English-body pages (trust/legal, blogs, programmatic English articles).
 * Locale-prefixed rewrites stay reachable for UX but must not index as
 * independent translated landings or advertise fake hreflang pairs.
 *
 * Server-only — do not import from Client Components.
 */
export async function englishOnlyPageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  openGraph?: Metadata['openGraph'];
  keywords?: Metadata['keywords'];
}): Promise<Metadata> {
  const locale = await getRequestLocale();
  const path = withTrailingSlash(opts.path);

  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    robots:
      locale === 'en'
        ? { index: true, follow: true }
        : { index: false, follow: true },
    alternates: {
      canonical: path,
      languages: {
        en: path,
        'x-default': path,
      },
    },
    openGraph: {
      type: 'website',
      ...opts.openGraph,
      title: opts.title,
      description: opts.description,
      url: path,
    },
  };
}
