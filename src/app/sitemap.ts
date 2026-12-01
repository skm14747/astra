import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/content/blog';
import { ALL_SLUGS as PLANET_IN_HOUSE_ROUTES } from '@/lib/astrology/planet-in-house';
import { ALL_NAKSHATRA_SLUGS } from '@/lib/astrology/nakshatra-articles';
import { SITE_LOCALES, type SiteLocale } from '@/lib/i18n/locales';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';

const LOCALES = SITE_LOCALES;
type Locale = SiteLocale;

const VEDIC_ROUTES = [
  'kundli', 'divisional', 'yogas', 'remedies',
  'dashas', 'transits', 'nakshatra', 'kp',
  'panchang', 'muhurta', 'ashtakavarga',
  'compatibility',
  'shadbala', 'jaimini', 'career', 'wealth',
  'health', 'predictions', 'nadi', 'report',
  'mangal-dosha', 'kaal-sarp-dosha', 'navamsa',
  'sade-sati', 'choghadiya', 'hora',
  'atmakaraka', 'darakaraka', 'upapada', 'karakamsha', 'arudha-pada', 'varshphal',
] as const;

const NUMEROLOGY_ROUTES = ['', 'life-path', 'destiny-number', 'personal-year', 'lo-shu-grid'] as const;

const WESTERN_ROUTES = ['lilith', 'chiron', 'saturn-return', 'north-node', 'synastry'] as const;

const MATRIX_ROUTES = ['chart', 'health', 'timeline', 'compatibility'] as const;

/**
 * Sitemap locale policy
 *
 * MULTILINGUAL (all LOCALES + reciprocal hreflang) — visible body localizes via useT / VEDIC_SEO_LOCALES:
 *   - Home, /tools, /how-it-works, horoscope hubs
 *   - VEDIC_ROUTES
 *   - MATRIX_ROUTES
 *
 * EN-ONLY (English URL only; locale-prefixed rewrites must not be clustered as translations):
 *   - Trust/legal: /about, /methodology, /contact, /editorial-*, /privacy, /terms, /disclaimer
 *   - Blog index + blog posts (English articles)
 *   - /astrology hub + planet-in-house slugs (English bodies)
 *   - /nakshatras hub + nakshatra slugs (English bodies)
 *   - Love routes (English bodies)
 *   - Panchang date/month pages (English bodies; non-en noindex via getRequestLocale)
 *   - Numerology + western tool pages (English-hardcoded page bodies; non-en noindex)
 */

/**
 * Normalizes URL with trailing slash matching next.config.ts `trailingSlash: true`.
 * Root:
 *   en → https://astradestiny.com/
 *   hi → https://astradestiny.com/hi/
 * Path:
 *   en → https://astradestiny.com/vedic/kundli/
 *   hi → https://astradestiny.com/hi/vedic/kundli/
 */
function formatUrl(locale: Locale, path: string): string {
  const cleanPath = path === '/' ? '' : path.replace(/^\/+/, '').replace(/\/+$/, '');
  if (locale === 'en') {
    return cleanPath ? `${BASE_URL}/${cleanPath}/` : `${BASE_URL}/`;
  }
  return cleanPath ? `${BASE_URL}/${locale}/${cleanPath}/` : `${BASE_URL}/${locale}/`;
}

function alternates(path: string): MetadataRoute.Sitemap[number]['alternates'] {
  return {
    languages: Object.fromEntries(
      LOCALES.map((locale) => [locale, formatUrl(locale, path)]),
    ),
  };
}

/** Single English URL — no locale cluster (programmatic / English-only bodies). */
function enOnlyEntry(
  path: string,
  opts: {
    lastModified?: Date;
    changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
    priority: number;
    images?: string[];
  },
): MetadataRoute.Sitemap[number] {
  return {
    url: formatUrl('en', path),
    lastModified: opts.lastModified ?? new Date(),
    changeFrequency: opts.changeFrequency,
    priority: opts.priority,
    images: opts.images,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const ogImageUrl = `${BASE_URL}/og-image.png`;

  // --- MULTILINGUAL (translated calculator / hub UI) ---
  const MULTILINGUAL_STATIC: { path: string; changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly'; priority: number; hasImage?: boolean }[] = [
    { path: '/', changeFrequency: 'weekly', priority: 1.0, hasImage: true },
    { path: '/tools', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/how-it-works', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/horoscope/today', changeFrequency: 'daily', priority: 0.9 },
    { path: '/rashifal', changeFrequency: 'daily', priority: 0.9 },
  ];

  // --- EN-ONLY trust/legal (English bodies; incomplete locale rewrites stay noindex) ---
  const EN_ONLY_STATIC: { path: string; changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly'; priority: number }[] = [
    { path: '/about', changeFrequency: 'monthly', priority: 0.5 },
    { path: '/methodology', changeFrequency: 'monthly', priority: 0.5 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/editorial-policy', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/editorial-team', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/disclaimer', changeFrequency: 'yearly', priority: 0.3 },
  ];

  const staticEntries: MetadataRoute.Sitemap = [
    ...MULTILINGUAL_STATIC.flatMap(item =>
      LOCALES.map(locale => {
        const isDefault = locale === 'en';
        return {
          url: formatUrl(locale, item.path),
          lastModified: now,
          changeFrequency: item.changeFrequency,
          priority: isDefault ? item.priority : Math.max(0.3, Number((item.priority - 0.1).toFixed(1))),
          images: item.hasImage && isDefault ? [ogImageUrl] : undefined,
          alternates: alternates(item.path),
        };
      }),
    ),
    ...EN_ONLY_STATIC.map(item =>
      enOnlyEntry(item.path, {
        lastModified: now,
        changeFrequency: item.changeFrequency,
        priority: item.priority,
      }),
    ),
  ];

  const vedicEntries: MetadataRoute.Sitemap = VEDIC_ROUTES.flatMap(route => {
    const path = `/vedic/${route}`;
    return LOCALES.map(locale => {
      const isDefault = locale === 'en';
      return {
        url: formatUrl(locale, path),
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: isDefault ? 0.8 : 0.7,
        images: isDefault ? [ogImageUrl] : undefined,
        alternates: alternates(path),
      };
    });
  });

  const matrixEntries: MetadataRoute.Sitemap = MATRIX_ROUTES.flatMap(route => {
    const path = `/matrix/${route}`;
    return LOCALES.map(locale => {
      const isDefault = locale === 'en';
      return {
        url: formatUrl(locale, path),
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: isDefault ? 0.7 : 0.6,
        images: isDefault ? [ogImageUrl] : undefined,
        alternates: alternates(path),
      };
    });
  });

  // --- EN-ONLY: numerology + western (English-hardcoded bodies) ---
  const numerologyEntries: MetadataRoute.Sitemap = NUMEROLOGY_ROUTES.map(route => {
    const path = route ? `/tools/numerology/${route}` : '/tools/numerology';
    return enOnlyEntry(path, {
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
      images: [ogImageUrl],
    });
  });

  const westernEntries: MetadataRoute.Sitemap = WESTERN_ROUTES.map(route => {
    const path = `/tools/western/${route}`;
    return enOnlyEntry(path, {
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
      images: [ogImageUrl],
    });
  });

  // Daily / monthly panchang: English bodies; locale rewrites stay out of the sitemap.
  const panchangDates: MetadataRoute.Sitemap = [];
  for (let i = 0; i <= 30; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() + i);
    const dateStr = d.toISOString().slice(0, 10);
    panchangDates.push(
      enOnlyEntry(`/vedic/panchang/${dateStr}`, {
        lastModified: now,
        changeFrequency: 'daily',
        priority: i === 0 ? 0.9 : 0.6,
      }),
    );
  }

  const monthlyPanchang: MetadataRoute.Sitemap = [];
  for (let offset = 0; offset <= 6; offset++) {
    const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    const slug = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    monthlyPanchang.push(
      enOnlyEntry(`/vedic/panchang/month/${slug}`, {
        lastModified: now,
        changeFrequency: 'monthly',
        priority: offset === 0 ? 0.8 : 0.5,
      }),
    );
  }

  // Blog index + posts: English-only articles (no fake locale URLs).
  const blogEntries: MetadataRoute.Sitemap = [
    enOnlyEntry('/blog', {
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    }),
    ...BLOG_POSTS.map(post =>
      enOnlyEntry(`/blog/${post.slug}`, {
        lastModified: new Date(post.date),
        changeFrequency: 'monthly',
        priority: 0.6,
      }),
    ),
  ];

  // Astrology hub + planet-in-house slugs: English bodies.
  const planetInHouseEntries: MetadataRoute.Sitemap = [
    enOnlyEntry('/astrology', {
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    }),
    ...PLANET_IN_HOUSE_ROUTES.map(slug =>
      enOnlyEntry(`/astrology/${slug}`, {
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.6,
      }),
    ),
  ];

  // Nakshatras hub + slug articles: English bodies.
  const nakshatraEntries: MetadataRoute.Sitemap = [
    enOnlyEntry('/nakshatras', {
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    }),
    ...ALL_NAKSHATRA_SLUGS.map(slug =>
      enOnlyEntry(`/nakshatras/${slug}`, {
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.7,
      }),
    ),
  ];

  // Love routes: English-only bodies.
  const LOVE_ROUTES = [
    '/horoscope/love',
    '/astrology/venus-mars-compatibility',
    '/astrology/darakaraka-spouse',
    '/astrology/marriage-timing',
    '/astrology/synastry-aspects',
  ];
  const loveEntries: MetadataRoute.Sitemap = LOVE_ROUTES.map(path =>
    enOnlyEntry(path, {
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    }),
  );

  return [...staticEntries, ...vedicEntries, ...numerologyEntries, ...westernEntries, ...matrixEntries, ...planetInHouseEntries, ...nakshatraEntries, ...loveEntries, ...panchangDates, ...monthlyPanchang, ...blogEntries];
}
