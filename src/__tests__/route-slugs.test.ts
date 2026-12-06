import { describe, expect, it } from 'vitest';
import { isKnownDynamicSlug } from '@/lib/seo/route-slugs';
import { ALL_NAKSHATRA_SLUGS } from '@/lib/astrology/nakshatra-articles';
import { BLOG_POSTS } from '@/content/blog';

describe('isKnownDynamicSlug', () => {
  it('accepts every generated slug', () => {
    for (const slug of ALL_NAKSHATRA_SLUGS) expect(isKnownDynamicSlug(`/nakshatras/${slug}/`)).toBe(true);
    for (const post of BLOG_POSTS) expect(isKnownDynamicSlug(`/blog/${post.slug}/`)).toBe(true);
    expect(isKnownDynamicSlug('/astrology/sun-in-1st-house/')).toBe(true);
  });

  it('rejects unknown slugs and impossible dates', () => {
    expect(isKnownDynamicSlug('/blog/not-a-post/')).toBe(false);
    expect(isKnownDynamicSlug('/astrology/sun-in-13th-house/')).toBe(false);
    expect(isKnownDynamicSlug('/nakshatras/foo/')).toBe(false);
    expect(isKnownDynamicSlug('/vedic/panchang/2026-02-31/')).toBe(false);
    expect(isKnownDynamicSlug('/vedic/panchang/month/2026-13/')).toBe(false);
  });

  it('leaves static routes alone', () => {
    for (const p of ['/', '/blog/', '/vedic/kundli/', '/vedic/panchang/', '/vedic/panchang/2027-03-15/', '/vedic/panchang/month/2027-03/']) {
      expect(isKnownDynamicSlug(p)).toBe(true);
    }
  });
});
