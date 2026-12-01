import type { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';

/** Search / AI answer bots — keep allowed explicitly (GEO recommendation). */
const SEARCH_BOTS = [
  'Googlebot',
  'Google-Extended',
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'Applebot',
] as const;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/private/'],
      },
      ...SEARCH_BOTS.map((userAgent) => ({
        userAgent,
        allow: '/' as const,
        disallow: ['/api/', '/private/'],
      })),
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
