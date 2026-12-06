import { SITE_LOCALES, type SiteLocale } from '@/lib/i18n/locales';
import { isEnglishOnlyPath } from '@/lib/seo/english-only';
import { VEDIC_SEO, VEDIC_SEO_LOCALES } from '@/app/[lang]/vedic/seo';
import { MATRIX_SEO } from '@/app/[lang]/matrix/seo';
import { NUMEROLOGY_SEO } from '@/app/[lang]/tools/numerology/seo';
import { WESTERN_SEO } from '@/app/[lang]/tools/western/seo';
import { BLOG_POSTS, blogTranslation } from '@/content/blog';
import { LEARN_COPY, VEDIC_HUB_COPY } from '@/content/learn';
import { NATIVE_REVIEW_REQUIRED, NATIVE_REVIEWED, localizedTool } from '@/content/localized-tools';
import { ALL_SLUGS as PLANET_IN_HOUSE_SLUGS } from '@/lib/astrology/planet-in-house';
import { ALL_NAKSHATRA_SLUGS } from '@/lib/astrology/nakshatra-articles';
import { RASHI_SLUGS } from '@/lib/vedic/rashi-slugs';
import { RASHIFAL_COPY, RASHIFAL_LOCALES, rashifalLocale } from '@/content/rashifal';
import { YEARLY_COPY } from '@/content/rashifal/yearly';
import { VIVAH_COPY } from '@/content/vivah';
import { VIVAH_YEAR } from '@/lib/vedic/vivah-year';
import { RASHIFAL_YEAR } from '@/lib/vedic/rashi-slugs';
import { CLUSTERS, clusterForPath } from './clusters';
import { GSC_PROTECTED_URLS, toolKeyForPath, toolLocalization } from './localization';
import type { Localization, PageNode, PageType } from './types';

export function localeUrl(locale: SiteLocale, path: string): string {
  return locale === 'en' || isEnglishOnlyPath(locale, path) ? path : `/${locale}${path}`;
}

function reviewed(locale: SiteLocale, key: string): boolean {
  return !NATIVE_REVIEW_REQUIRED.includes(locale) || Boolean(NATIVE_REVIEWED[locale]?.includes(key));
}

function makeNode(
  locale: SiteLocale,
  path: string,
  type: PageType,
  title: string,
  localization: Localization,
  description?: string,
): PageNode {
  const url = localeUrl(locale, path);
  const protectedByClicks = locale !== 'en' && localization !== 'full' && GSC_PROTECTED_URLS.has(url);
  return {
    id: `${locale}:${path}`,
    locale,
    path,
    url,
    type,
    cluster: clusterForPath(path),
    title,
    localization,
    indexable: localization === 'full' || protectedByClicks,
    protectedByClicks,
    equivalentId: path,
    description,
  };
}

const slash = (p: string) => (p.endsWith('/') ? p : `${p}/`);
const shortTitle = (t: string) => t.split(/\s+[—|–-]\s+|:\s+/)[0].trim();

/** Hubs whose body is fully driven by translated dictionaries. */
const DICTIONARY_HUBS: { path: string; title: string; type: PageType }[] = [
  { path: '/', title: 'Astra Destiny', type: 'home' },
  { path: '/tools/', title: 'All Astrology Tools', type: 'hub' },
  { path: '/how-it-works/', title: 'How It Works', type: 'hub' },
  { path: '/horoscope/today/', title: "Today's Horoscope", type: 'hub' },
];

const EN_ONLY_HUBS: { path: string; title: string }[] = [
  { path: '/astrology/', title: 'Planets in Houses' },
  { path: '/nakshatras/', title: 'The 27 Nakshatras' },
  { path: '/blog/', title: 'Astrology Guides' },
];

const ASTROLOGY_EDITORIALS: { path: string; title: string }[] = [
  { path: '/astrology/venus-mars-compatibility/', title: 'Venus–Mars Compatibility' },
  { path: '/astrology/darakaraka-spouse/', title: 'Darakaraka and Your Spouse' },
  { path: '/astrology/marriage-timing/', title: 'Marriage Timing in Vedic Astrology' },
  { path: '/astrology/synastry-aspects/', title: 'Synastry Aspects' },
];

function buildNodes(): PageNode[] {
  const nodes: PageNode[] = [];

  for (const locale of SITE_LOCALES) {
    for (const hub of DICTIONARY_HUBS) {
      if (hub.path === '/horoscope/today/') {
        if (locale !== 'hi') nodes.push(makeNode(locale, hub.path, hub.type, hub.title, locale === 'en' ? 'full' : 'none'));
        continue;
      }
      nodes.push(makeNode(locale, hub.path, hub.type, hub.title, 'full'));
    }

    const rashifal = RASHIFAL_COPY[rashifalLocale(locale)];
    const rashifalLoc: Localization = RASHIFAL_LOCALES.includes(locale) ? 'full' : 'none';
    nodes.push(makeNode(locale, '/rashifal/', 'hub', rashifal.hub.title, rashifalLoc, rashifal.hub.description));
    RASHI_SLUGS.forEach((slug, i) => {
      const name = rashifal.names[i];
      nodes.push(
        makeNode(locale, `/rashifal/${slug}/`, 'programmatic', rashifal.sign.title(name, rashifal.latin[i]), rashifalLoc, rashifal.sign.description(name, rashifal.latin[i])),
      );
    });

    const yearly = YEARLY_COPY[rashifalLocale(locale)];
    const yearPath = `/rashifal/${RASHIFAL_YEAR}/`;
    nodes.push(makeNode(locale, yearPath, 'hub', yearly.hub.title(RASHIFAL_YEAR), rashifalLoc, yearly.hub.description(RASHIFAL_YEAR)));
    RASHI_SLUGS.forEach((slug, i) => {
      const name = rashifal.names[i];
      nodes.push(
        makeNode(
          locale,
          `${yearPath}${slug}/`,
          'programmatic',
          yearly.sign.title(name, rashifal.latin[i], RASHIFAL_YEAR),
          rashifalLoc,
          yearly.sign.description(name, rashifal.latin[i], RASHIFAL_YEAR),
        ),
      );
    });

    const vivah = VIVAH_COPY[rashifalLocale(locale)];
    nodes.push(makeNode(locale, `/vivah-muhurat/${VIVAH_YEAR}/`, 'programmatic', vivah.title(VIVAH_YEAR), rashifalLoc, vivah.description(VIVAH_YEAR)));

    const vedicHub = VEDIC_HUB_COPY[locale];
    nodes.push(
      makeNode(
        locale,
        '/vedic/',
        'hub',
        vedicHub?.title ?? 'Vedic Astrology Calculators',
        vedicHub ? (locale === 'en' || reviewed(locale, 'vedic/hub') ? 'full' : 'partial') : 'none',
      ),
    );

    for (const cluster of CLUSTERS) {
      const copy = LEARN_COPY[locale]?.[cluster.id];
      const loc: Localization = copy
        ? locale === 'en' || reviewed(locale, `learn/${cluster.id}`) ? 'full' : 'partial'
        : 'none';
      nodes.push(makeNode(locale, cluster.hub, 'pillar', copy?.title ?? cluster.name[locale], loc, copy?.description));
    }

    for (const [slug, seo] of Object.entries(VEDIC_SEO)) {
      const path = slash(seo.canonical);
      const key = toolKeyForPath(path) ?? slug;
      const copy = localizedTool(locale, key);
      const override = VEDIC_SEO_LOCALES[locale]?.[slug];
      const title = copy?.title ?? override?.title ?? seo.title;
      const description = copy?.description ?? override?.description ?? (locale === 'en' ? seo.description : undefined);
      nodes.push(makeNode(locale, path, 'tool', title, toolLocalization(locale, key), description));
    }

    for (const [slug, seo] of Object.entries(MATRIX_SEO)) {
      const path = `/matrix/${slug}/`;
      const key = `matrix/${slug}`;
      const copy = localizedTool(locale, key);
      const title = copy?.title ?? seo.title;
      const description = copy?.description ?? (locale === 'en' ? seo.description : undefined);
      nodes.push(makeNode(locale, path, 'tool', title, toolLocalization(locale, key), description));
    }

    for (const post of BLOG_POSTS) {
      const path = `/blog/${post.slug}/`;
      if (locale === 'en') {
        nodes.push(makeNode(locale, path, 'article', post.title, 'full', post.description));
        continue;
      }
      const tr = blogTranslation(locale, post.slug);
      if (tr) nodes.push(makeNode(locale, path, 'article', tr.title, reviewed(locale, `blog/${post.slug}`) ? 'full' : 'partial'));
    }

    if (locale !== 'en') continue;

    for (const hub of EN_ONLY_HUBS) nodes.push(makeNode(locale, hub.path, 'hub', hub.title, 'full'));
    for (const a of ASTROLOGY_EDITORIALS) nodes.push(makeNode(locale, a.path, 'article', a.title, 'full'));
    for (const [slug, seo] of Object.entries(NUMEROLOGY_SEO)) {
      const path = slug === 'hub' ? '/tools/numerology/' : `/tools/numerology/${slug}/`;
      nodes.push(makeNode(locale, path, 'tool', seo.title, 'full', seo.description));
    }
    for (const [slug, seo] of Object.entries(WESTERN_SEO)) {
      nodes.push(makeNode(locale, `/tools/western/${slug}/`, 'tool', seo.title, 'full', seo.description));
    }
    for (const slug of PLANET_IN_HOUSE_SLUGS) {
      nodes.push(makeNode(locale, `/astrology/${slug}/`, 'programmatic', slug.replace(/-/g, ' '), 'full'));
    }
    for (const slug of ALL_NAKSHATRA_SLUGS) {
      nodes.push(makeNode(locale, `/nakshatras/${slug}/`, 'programmatic', `${slug} nakshatra`, 'full'));
    }
  }

  return nodes;
}

export const PAGE_NODES: readonly PageNode[] = buildNodes();

export const NODE_BY_ID: ReadonlyMap<string, PageNode> = new Map(PAGE_NODES.map((n) => [n.id, n]));

export function nodeFor(locale: SiteLocale, path: string): PageNode | undefined {
  return NODE_BY_ID.get(`${locale}:${slash(path)}`);
}

export { shortTitle };
