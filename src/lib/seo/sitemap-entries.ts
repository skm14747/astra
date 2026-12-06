import type { MetadataRoute } from 'next';
import type { SiteLocale } from '@/lib/i18n/locales';
import { BLOG_POSTS } from '@/content/blog';
import { PAGE_NODES, alternates } from '@/lib/seo/page-graph';
import type { PageNode } from '@/lib/seo/page-graph';
import { PANCHANG_DATE_LOCALES } from '@/lib/seo/panchang-locale';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';
const OG_IMAGE = `${BASE_URL}/og-image.png`;

type Entry = MetadataRoute.Sitemap[number];
type Freq = NonNullable<Entry['changeFrequency']>;

const absolute = (url: string) => `${BASE_URL}${url}`;

const TYPE_DEFAULTS: Record<PageNode['type'], { priority: number; changeFrequency: Freq }> = {
  home: { priority: 1.0, changeFrequency: 'weekly' },
  hub: { priority: 0.9, changeFrequency: 'weekly' },
  pillar: { priority: 0.8, changeFrequency: 'weekly' },
  tool: { priority: 0.8, changeFrequency: 'weekly' },
  article: { priority: 0.6, changeFrequency: 'monthly' },
  programmatic: { priority: 0.6, changeFrequency: 'monthly' },
};

const DAILY_HUBS = new Set(['/horoscope/today/', '/rashifal/']);

/** English-only pages outside the link graph (trust/legal, love editorial). */
const EN_EXTRAS: { path: string; priority: number; changeFrequency: Freq }[] = [
  { path: '/horoscope/love/', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/about/', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/methodology/', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/contact/', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/editorial-policy/', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/editorial-team/', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/privacy/', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/terms/', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/disclaimer/', priority: 0.3, changeFrequency: 'yearly' },
];

/** Daily Panchang dates (today + 30) and month pages (current + 6) that are in the sitemap. */
export function panchangSitemapSlugs(now: Date): { dates: string[]; months: string[] } {
  const dates: string[] = [];
  for (let i = 0; i <= 30; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() + i);
    dates.push(d.toISOString().slice(0, 10));
  }
  const months: string[] = [];
  for (let offset = 0; offset <= 6; offset++) {
    const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
  }
  return { dates, months };
}


function nodeEntry(node: PageNode, now: Date): Entry {
  const base = TYPE_DEFAULTS[node.type];
  const isEn = node.locale === 'en';
  const priority = isEn ? base.priority : Math.max(0.3, Number((base.priority - 0.1).toFixed(1)));
  const post = node.path.startsWith('/blog/') ? BLOG_POSTS.find((p) => `/blog/${p.slug}/` === node.path) : undefined;
  const languages = Object.fromEntries(Object.entries(alternates(node.path)).map(([l, u]) => [l, absolute(u)]));
  const hasCluster = Object.keys(languages).filter((l) => l !== 'x-default').length > 1;
  return {
    url: absolute(node.url),
    lastModified: post ? new Date(post.date) : now,
    changeFrequency: DAILY_HUBS.has(node.path) || /^\/rashifal\/[a-z]+\/$/.test(node.path) ? 'daily' : base.changeFrequency,
    priority,
    images: isEn && (node.type === 'home' || node.type === 'tool') ? [OG_IMAGE] : undefined,
    alternates: hasCluster ? { languages } : undefined,
  };
}

function panchangAlternates(path: string): { languages: Record<string, string> } | undefined {
  if (PANCHANG_DATE_LOCALES.length < 2) return undefined;
  const languages: Record<string, string> = {};
  for (const l of PANCHANG_DATE_LOCALES) languages[l] = absolute(l === 'en' ? path : `/${l}${path}`);
  languages['x-default'] = absolute(path);
  return { languages };
}

/** Sitemap entries for one locale: indexable graph nodes plus locale-specific extras. */
export function sitemapEntries(locale: SiteLocale, now: Date = new Date()): MetadataRoute.Sitemap {
  const entries = PAGE_NODES.filter((n) => n.locale === locale && n.indexable).map((n) => nodeEntry(n, now));
  const prefix = locale === 'en' ? '' : `/${locale}`;

  if (locale === 'en') {
    for (const e of EN_EXTRAS) {
      entries.push({ url: absolute(e.path), lastModified: now, changeFrequency: e.changeFrequency, priority: e.priority });
    }
  }

  if (PANCHANG_DATE_LOCALES.includes(locale)) {
    const { dates, months } = panchangSitemapSlugs(now);
    dates.forEach((slug, i) => {
      entries.push({ url: absolute(`${prefix}/vedic/panchang/${slug}/`), lastModified: now, changeFrequency: 'daily', priority: i === 0 ? 0.9 : 0.6, alternates: panchangAlternates(`/vedic/panchang/${slug}/`) });
    });
    months.forEach((slug, i) => {
      entries.push({ url: absolute(`${prefix}/vedic/panchang/month/${slug}/`), lastModified: now, changeFrequency: 'monthly', priority: i === 0 ? 0.8 : 0.5, alternates: panchangAlternates(`/vedic/panchang/month/${slug}/`) });
    });
  }

  return entries;
}
