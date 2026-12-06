import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { STATIC_SIBLINGS, isKnownDynamicSlug } from '@/lib/seo/route-slugs';
import { ALL_NAKSHATRA_SLUGS } from '@/lib/astrology/nakshatra-articles';
import { BLOG_POSTS } from '@/content/blog';

describe('isKnownDynamicSlug', () => {
  it('accepts every generated slug', () => {
    for (const slug of ALL_NAKSHATRA_SLUGS) expect(isKnownDynamicSlug(`/nakshatras/${slug}/`)).toBe(true);
    for (const post of BLOG_POSTS) expect(isKnownDynamicSlug(`/blog/${post.slug}/`)).toBe(true);
    expect(isKnownDynamicSlug('/astrology/sun-in-1st-house/')).toBe(true);
    expect(isKnownDynamicSlug('/learn/birth-chart/')).toBe(true);
  });

  it('rejects unknown slugs and impossible dates', () => {
    expect(isKnownDynamicSlug('/blog/not-a-post/')).toBe(false);
    expect(isKnownDynamicSlug('/astrology/sun-in-13th-house/')).toBe(false);
    expect(isKnownDynamicSlug('/nakshatras/foo/')).toBe(false);
    expect(isKnownDynamicSlug('/learn/not-a-cluster/')).toBe(false);
    expect(isKnownDynamicSlug('/vedic/panchang/2026-02-31/')).toBe(false);
    expect(isKnownDynamicSlug('/vedic/panchang/month/2026-13/')).toBe(false);
  });

  it('STATIC_SIBLINGS matches the static folders next to each [slug] route', () => {
    for (const [segment, listed] of Object.entries(STATIC_SIBLINGS)) {
      const dir = path.resolve(__dirname, `../app/[lang]/${segment}`);
      const folders = fs.readdirSync(dir, { withFileTypes: true })
        .filter(d => d.isDirectory() && !d.name.startsWith('['))
        .map(d => d.name)
        .sort();
      expect([...listed].sort()).toEqual(folders);
      for (const f of folders) expect(isKnownDynamicSlug(`/${segment}/${f}/`)).toBe(true);
    }
  });

  it('leaves static routes alone', () => {
    for (const p of ['/', '/blog/', '/vedic/kundli/', '/vedic/panchang/', '/vedic/panchang/2027-03-15/', '/vedic/panchang/month/2027-03/']) {
      expect(isKnownDynamicSlug(p)).toBe(true);
    }
  });
});
