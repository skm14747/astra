import type { MetadataRoute } from 'next';
import type { SiteLocale } from '@/lib/i18n/locales';
import { BLOG_POSTS } from '@/content/blog';
import { PAGE_NODES, alternates } from '@/lib/seo/page-graph';
import type { PageNode } from '@/lib/seo/page-graph';
import { PANCHANG_DATE_LOCALES, panchangWindowDates, panchangWindowMonths } from '@/lib/seo/panchang-locale';
import LASTMOD from './lastmod.json';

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

const DAILY_HUBS = new Set(['/horoscope/today/', '/rashifal/', '/vedic/panchang/']);
const isDaily = (p: string) => DAILY_HUBS.has(p) || /^\/rashifal\/[a-z]+\/$/.test(p);

const LASTMOD_ROUTES = Object.entries(LASTMOD as Record<string, string>).map(([route, date]) => ({
  parts: route.split('/').filter(Boolean),
  date: new Date(`${date}T00:00:00Z`),
}));

/**
 * Last content change for a locale-free path, from `lastmod.json`
 * (regenerate with `npm run seo:lastmod`). Literal route folders win over `[param]` ones.
 */
export function lastModifiedFor(path: string): Date | undefined {
  const parts = path.split('/').filter(Boolean);
  let best: Date | undefined;
  let bestDynamic = Infinity;
  for (const route of LASTMOD_ROUTES) {
    if (route.parts.length !== parts.length) continue;
    if (!route.parts.every((seg, i) => seg === parts[i] || /^\[.+\]$/.test(seg))) continue;
    const dynamic = route.parts.filter((seg, i) => seg !== parts[i]).length;
    if (dynamic < bestDynamic) {
      best = route.date;
      bestDynamic = dynamic;
    }
  }
  return best;
}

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

/** Daily Panchang dates and month pages in the sitemap: exactly the indexable window. */
export function panchangSitemapSlugs(now: Date): { dates: string[]; months: string[] } {
  return { dates: panchangWindowDates(now), months: panchangWindowMonths(now) };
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
    lastModified: post ? new Date(post.date) : isDaily(node.path) ? now : lastModifiedFor(node.path) ?? now,
    changeFrequency: isDaily(node.path) ? 'daily' : base.changeFrequency,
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
      entries.push({ url: absolute(e.path), lastModified: lastModifiedFor(e.path) ?? now, changeFrequency: e.changeFrequency, priority: e.priority });
    }
  }

  if (PANCHANG_DATE_LOCALES.includes(locale)) {
    const { dates, months } = panchangSitemapSlugs(now);
    const today = now.toISOString().slice(0, 10);
    const thisMonth = today.slice(0, 7);
    const dateTemplate = lastModifiedFor('/vedic/panchang/[date]/') ?? now;
    const monthTemplate = lastModifiedFor('/vedic/panchang/month/[month]/') ?? now;
    for (const slug of dates) {
      entries.push({ url: absolute(`${prefix}/vedic/panchang/${slug}/`), lastModified: dateTemplate, changeFrequency: 'daily', priority: slug === today ? 0.9 : 0.6, alternates: panchangAlternates(`/vedic/panchang/${slug}/`) });
    }
    for (const slug of months) {
      entries.push({ url: absolute(`${prefix}/vedic/panchang/month/${slug}/`), lastModified: monthTemplate, changeFrequency: 'monthly', priority: slug === thisMonth ? 0.8 : 0.5, alternates: panchangAlternates(`/vedic/panchang/month/${slug}/`) });
    }
  }

  return entries;
}
