import { describe, it, expect } from 'vitest';
import {
  inPanchangDateWindow, inPanchangMonthWindow, panchangSeo, panchangWindowDates, panchangWindowMonths,
} from '@/lib/seo/panchang-locale';
import { lastModifiedFor, sitemapEntries } from '@/lib/seo/sitemap-entries';

const NOW = new Date('2026-12-07T10:00:00Z');

describe('Panchang index window', () => {
  it('covers 7 days back to 60 days ahead', () => {
    const dates = panchangWindowDates(NOW);
    expect(dates[0]).toBe('2026-11-30');
    expect(dates.at(-1)).toBe('2027-02-05');
    expect(inPanchangDateWindow('2026-12-07', NOW)).toBe(true);
    expect(inPanchangDateWindow('2026-11-29', NOW)).toBe(false);
    expect(inPanchangDateWindow('2028-10-01', NOW)).toBe(false);
  });

  it('covers last month to 12 months ahead across the year boundary', () => {
    const months = panchangWindowMonths(NOW);
    expect(months[0]).toBe('2026-11');
    expect(months.at(-1)).toBe('2027-12');
    expect(inPanchangMonthWindow('2025-08', NOW)).toBe(false);
    expect(inPanchangMonthWindow('2028-01', NOW)).toBe(false);
  });

  it('noindexes out-of-window pages even for indexable locales', () => {
    expect(panchangSeo('/vedic/panchang/2028-10-01/', 'en', false).robots).toEqual({ index: false, follow: true });
    expect(panchangSeo('/vedic/panchang/2026-12-07/', 'hi', true).robots).toMatchObject({ index: true });
  });

  it('every sitemap URL has a real lastmod, except daily pages', () => {
    for (const locale of ['en', 'hi', 'ne', 'ja'] as const) {
      for (const e of sitemapEntries(locale, NOW)) {
        const path = new URL(e.url).pathname.replace(/^\/(hi|ne|pt|es|ja|fr|ko)\//, '/');
        if (e.lastModified === NOW) {
          expect(path, e.url).toMatch(/^\/(horoscope\/today|rashifal|vedic\/panchang)\/([a-z]+\/)?$/);
        }
      }
    }
  });

  it('resolves literal route folders before dynamic ones', () => {
    expect(lastModifiedFor('/astrology/marriage-timing/')).toBeInstanceOf(Date);
    expect(lastModifiedFor('/vedic/panchang/2026-12-08/')).toEqual(lastModifiedFor('/vedic/panchang/[date]/'));
    expect(lastModifiedFor('/no/such/route/here/')).toBeUndefined();
  });

  it('sitemap lists exactly the window', () => {
    const urls = sitemapEntries('en', NOW).map((e) => new URL(e.url).pathname);
    const dates = urls.filter((u) => /^\/vedic\/panchang\/\d{4}-\d{2}-\d{2}\/$/.test(u));
    const months = urls.filter((u) => /^\/vedic\/panchang\/month\/\d{4}-\d{2}\/$/.test(u));
    expect(dates).toHaveLength(panchangWindowDates(NOW).length);
    expect(months).toHaveLength(panchangWindowMonths(NOW).length);
  });
});
