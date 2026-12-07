import type { NextConfig } from "next";

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(self), interest-cohort=()',
  },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://analytics.ahrefs.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https:",
      "connect-src 'self' https:",
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
    ].join('; '),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  cacheComponents: true,
  experimental: {
    globalNotFound: true,
  },
  partialPrefetching: true,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: '/sitemaps/sitemap/:id.xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/vedic/gun-milan',
        destination: '/vedic/compatibility/',
        permanent: true,
      },
      {
        source: '/vedic/gun-milan/',
        destination: '/vedic/compatibility/',
        permanent: true,
      },
      {
        source: '/:locale(hi|ne|pt|es|ja|fr|ko)/vedic/gun-milan',
        destination: '/:locale/vedic/compatibility/',
        permanent: true,
      },
      {
        source: '/:locale(hi|ne|pt|es|ja|fr|ko)/vedic/gun-milan/',
        destination: '/:locale/vedic/compatibility/',
        permanent: true,
      },
      {
        source: '/hi/horoscope/today',
        destination: '/hi/rashifal/',
        permanent: true,
      },
      {
        source: '/hi/horoscope/today/',
        destination: '/hi/rashifal/',
        permanent: true,
      },
    ];
  },
  headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
