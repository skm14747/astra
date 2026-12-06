/**
 * Public paths whose body exists only in English. A locale-prefixed request for one of
 * them redirects to the English URL, and locale-aware links point straight at English,
 * so no page renders English content inside another language's chrome.
 *
 * Imported by middleware: keep this module free of content and page-graph imports.
 */

const ALWAYS_ENGLISH = [
  '/astrology/',
  '/nakshatras/',
  '/learn/',
  '/about/',
  '/contact/',
  '/disclaimer/',
  '/editorial-policy/',
  '/editorial-team/',
  '/methodology/',
  '/privacy/',
  '/terms/',
  '/horoscope/',
];

/** Sections that are native only in the listed locales. */
const NATIVE_IN: { prefix: string; locales: readonly string[] }[] = [
  { prefix: '/rashifal/', locales: ['hi'] },
  { prefix: '/vivah-muhurat/', locales: ['hi'] },
  // Untranslated posts in these locales redirect from the post page itself.
  { prefix: '/blog/', locales: ['hi', 'es', 'pt'] },
];

const PANCHANG_DATE = /^\/vedic\/panchang\/(month\/)?\d{4}-\d{2}(-\d{2})?\/$/;
const PANCHANG_DATE_NATIVE: readonly string[] = ['ne', 'hi'];

export function isEnglishOnlyPath(locale: string, path: string): boolean {
  if (locale === 'en') return false;
  const p = path.endsWith('/') ? path : `${path}/`;
  if (ALWAYS_ENGLISH.some((prefix) => p.startsWith(prefix))) return true;
  // The blog index is English-only; translated posts live under /<locale>/blog/<slug>/.
  if (p === '/blog/') return true;
  const section = NATIVE_IN.find((s) => p.startsWith(s.prefix));
  if (section) return !section.locales.includes(locale);
  if (PANCHANG_DATE.test(p)) return !PANCHANG_DATE_NATIVE.includes(locale);
  return false;
}
