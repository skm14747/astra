import { Suspense } from 'react';

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';

export function WebSiteJsonLd() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Astra Destiny',
        url: BASE_URL,
        description: 'Free Vedic astrology calculators with 294 Jyotish algorithms across 46 calculators — Kundli, Dasha, Yogas, Nakshatra, Kundli Milan & more.',
        inLanguage: ['en', 'hi', 'ne', 'pt', 'es', 'ja', 'fr', 'ko'],
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${BASE_URL}/tools/?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Astra Destiny',
        url: BASE_URL,
        logo: `${BASE_URL}/og-image.png`,
        description: 'Free Vedic astrology calculator platform with astronomy-engine (VSOP87) positions and BPHS-accurate algorithms.',
        // Populate only with live reciprocal profiles (GitHub / X / YouTube). Never invent URLs.
        sameAs: [],
      }}
    />
  );
}

export function WebAppJsonLd() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Astra Destiny',
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'Web',
        description:
          'Free Vedic astrology calculator with 294 Jyotish algorithms across 46 calculators — Kundli, Dasha timelines, Yogas, Nakshatra, Kundli Milan & more.',
        url: BASE_URL,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        screenshot: `${BASE_URL}/og-image.png`,
        featureList: [
          'Kundli (Birth Chart)',
          'Vimshottari Dasha Timeline',
          'Yoga & Dosha Analysis',
          'Kundli Milan (Compatibility)',
          'Daily Panchang',
          'Muhurta Finder',
          'Shadbala Calculator',
          'Jaimini Astrology',
          'Nadi Astrology',
          'KP System',
          'Ashtakavarga',
          'Divisional Charts (D1-D60)',
          'Career, Wealth & Health Analysis',
          'Vedic Remedies',
        ],
      }}
    />
  );
}

/** Ensure path has a trailing slash to match next.config.ts `trailingSlash: true`. */
function withTrailingSlash(path: string): string {
  return path.endsWith('/') ? path : `${path}/`;
}

async function BreadcrumbJsonLdInner({
  items,
}: {
  items: { name: string; href: string }[];
}) {
  const { getRequestLocale } = await import('@/lib/i18n/request-locale');
  const { serverT } = await import('@/lib/i18n/server');
  const locale = await getRequestLocale();
  const prefix = locale === 'en' ? '' : `/${locale}`;
  const home = serverT(locale)('breadcrumb.home');

  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.href === '/' && item.name === 'Home' ? home : item.name,
          item: `${BASE_URL}${prefix}${withTrailingSlash(item.href)}`,
        })),
      }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; href: string }[] }) {
  return (
    <Suspense fallback={null}>
      <BreadcrumbJsonLdInner items={items} />
    </Suspense>
  );
}

/**
 * FAQ rich results were retired for most sites (Google, May 2026).
 * Keep visible ToolFaqs for users/AdSense prose; do not emit FAQPage JSON-LD.
 * See seo/faqpage-policy.md
 */
export function FAQJsonLd(_props: {
  faqs: { question: string; answer: string }[];
}) {
  return null;
}

export function WebApplicationJsonLd({
  slug,
  name,
  description,
  url,
}: {
  slug: string;
  name: string;
  description: string;
  url: string;
}) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name,
        description,
        url: `${BASE_URL}${withTrailingSlash(url)}`,
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'Web',
        browserRequirements: 'Requires JavaScript',
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        provider: {
          '@type': 'Organization',
          name: 'Astra Destiny',
          url: BASE_URL,
        },
      }}
    />
  );
}

export function HowToJsonLd({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
}) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name,
        description,
        step: steps.map((step, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: step.name,
          text: step.text,
        })),
      }}
    />
  );
}
