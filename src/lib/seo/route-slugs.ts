import { ALL_SLUGS } from '@/lib/astrology/planet-in-house';
import { NAKSHATRA_META } from '@/lib/astrology/nakshatra-meta';
import { BLOG_POSTS } from '@/content/blog';

/**
 * Slug validation for dynamic routes, run in middleware. With Partial
 * Prerendering the static layout shell streams before a page's notFound()
 * runs, so unknown slugs would otherwise ship as 200 soft-404s.
 * Keep these imports free of heavy content modules.
 */
const ASTROLOGY = new Set(ALL_SLUGS);
const NAKSHATRAS = new Set(NAKSHATRA_META.map(m => m.slug));
const BLOG = new Set(BLOG_POSTS.map(p => p.slug));

function isRealDate(slug: string): boolean {
  const m = slug.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return false;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
}

function isRealMonth(slug: string): boolean {
  const m = slug.match(/^(\d{4})-(\d{2})$/);
  return !!m && +m[2] >= 1 && +m[2] <= 12;
}

/** `path` is the locale-free pathname, e.g. `/blog/foo/`. Returns false only for known dynamic routes with an unknown slug. */
export function isKnownDynamicSlug(path: string): boolean {
  const parts = path.split('/').filter(Boolean);
  if (parts.length !== 2 && parts.length !== 3 && parts.length !== 4) return true;
  const [a, b, c, d] = parts;
  if (parts.length === 2) {
    if (a === 'blog') return BLOG.has(b);
    if (a === 'astrology') return ASTROLOGY.has(b);
    if (a === 'nakshatras') return NAKSHATRAS.has(b);
    return true;
  }
  if (parts.length === 3 && a === 'vedic' && b === 'panchang') {
    return c === 'month' || isRealDate(c);
  }
  if (parts.length === 4 && a === 'vedic' && b === 'panchang' && c === 'month') {
    return isRealMonth(d);
  }
  return true;
}
