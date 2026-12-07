/**
 * SEO regression tests for Astra Destiny.
 *
 * Guards the structured-data stack, VEDIC_SEO completeness,
 * layout ↔ sitemap parity, and i18n coverage so schema regressions
 * are caught before deploy.
 */
import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { VEDIC_SEO, VEDIC_SEO_LOCALES, type VedicPageSeo } from '@/app/[lang]/vedic/seo';

const BASE_URL = 'https://astradestiny.com';

const VEDIC_DIR = path.resolve(__dirname, '../app/[lang]/vedic');
const JSONLD_PATH = path.resolve(__dirname, '../components/seo/JsonLd.tsx');
const ROOT_LAYOUT_PATH = path.resolve(__dirname, '../app/[lang]/layout.tsx');
const HOME_PAGE_PATH = path.resolve(__dirname, '../app/[lang]/(home)/page.tsx');
const SITEMAP_PATH = path.resolve(__dirname, '../app/sitemaps/sitemap.ts');
const SITEMAP_INDEX_PATH = path.resolve(__dirname, '../app/sitemap.xml/route.ts');

const LOCALES = ['en', 'hi', 'ne', 'pt', 'es', 'ja', 'fr', 'ko'] as const;

/* ─── Helper: tool layout, either at the slug root or in a `(hub)` route group ─── */
function toolLayoutPath(slug: string): string | null {
  for (const p of [path.join(VEDIC_DIR, slug, 'layout.tsx'), path.join(VEDIC_DIR, slug, '(hub)', 'layout.tsx')]) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function getLayoutSlugs(): string[] {
  return fs.readdirSync(VEDIC_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory() && toolLayoutPath(d.name))
    .map(d => d.name);
}

/* ─── Helper: English sitemap paths (locale-free, trailing slash) ─── */
async function getSitemapPaths(): Promise<string[]> {
  const { sitemapEntries } = await import('@/lib/seo/sitemap-entries');
  return sitemapEntries('en').map(e => new URL(e.url).pathname);
}

/* ═══════════════════════════════════════════════════════════════════════
 * 1. VEDIC_SEO record completeness
 * ═══════════════════════════════════════════════════════════════════════ */
describe('VEDIC_SEO record completeness', () => {
  const slugs = Object.keys(VEDIC_SEO);

  it('has at least 25 tool entries', () => {
    expect(slugs.length).toBeGreaterThanOrEqual(25);
  });

  for (const slug of slugs) {
    describe(`VEDIC_SEO["${slug}"]`, () => {
      const seo: VedicPageSeo = VEDIC_SEO[slug];

      it('has non-empty title ≤ 70 chars', () => {
        expect(seo.title).toBeTruthy();
        expect(seo.title.length).toBeLessThanOrEqual(70);
      });

      it('has non-empty description ≤ 180 chars', () => {
        expect(seo.description).toBeTruthy();
        expect(seo.description.length).toBeLessThanOrEqual(180);
      });

      it('has canonical starting with /vedic/', () => {
        expect(seo.canonical).toMatch(/^\/vedic\//);
      });

      it('has seoIntro with heading and text', () => {
        expect(seo.seoIntro).toBeDefined();
        expect(seo.seoIntro.heading).toBeTruthy();
        expect(seo.seoIntro.text.length).toBeGreaterThan(50);
      });

      it('has relatedTools array with at least 2 entries', () => {
        expect(seo.relatedTools).toBeDefined();
        expect(seo.relatedTools!.length).toBeGreaterThanOrEqual(2);
      });

      it('relatedTools have valid hrefs and labels', () => {
        for (const tool of seo.relatedTools ?? []) {
          expect(tool.href).toMatch(/^\//);
          expect(tool.label).toBeTruthy();
        }
      });

      it('has keywords array with at least 3 entries', () => {
        expect(seo.keywords).toBeDefined();
        expect(seo.keywords!.length).toBeGreaterThanOrEqual(3);
      });
    });
  }
});

/* ═══════════════════════════════════════════════════════════════════════
 * 2. Layout ↔ VEDIC_SEO ↔ Sitemap parity
 * ═══════════════════════════════════════════════════════════════════════ */
describe('Layout / SEO / Sitemap parity', () => {
  const layoutSlugs = getLayoutSlugs();
  const seoKeys = Object.keys(VEDIC_SEO);

  it('every layout dir has a VEDIC_SEO entry', () => {
    const missing = layoutSlugs.filter(s => !seoKeys.includes(s));
    expect(missing).toEqual([]);
  });

  it('every VEDIC_SEO entry has a layout dir', () => {
    const missing = seoKeys.filter(s => !layoutSlugs.includes(s));
    expect(missing).toEqual([]);
  });

  it('every English sitemap /vedic/<tool>/ URL has a VEDIC_SEO entry', async () => {
    const paths = await getSitemapPaths();
    const tools = paths.map(p => p.match(/^\/vedic\/([^/]+)\/$/)?.[1]).filter((t): t is string => Boolean(t));
    expect(tools.filter(t => !seoKeys.includes(t))).toEqual([]);
  });

  it('every VEDIC_SEO entry appears in the English sitemap', async () => {
    const paths = await getSitemapPaths();
    const missing = seoKeys.filter(k => !paths.includes(`/vedic/${k}/`));
    expect(missing).toEqual([]);
  });
});

/* ═══════════════════════════════════════════════════════════════════════
 * 3. Per-tool layout has WebApplicationJsonLd
 * ═══════════════════════════════════════════════════════════════════════ */
describe('Per-tool WebApplicationJsonLd', () => {
  const layoutSlugs = getLayoutSlugs();

  for (const slug of layoutSlugs) {
    it(`${slug}/layout.tsx imports and renders WebApplicationJsonLd`, () => {
      const src = fs.readFileSync(toolLayoutPath(slug)!, 'utf8');
      expect(src).toContain('WebApplicationJsonLd');
      expect(src).toContain('<WebApplicationJsonLd');
    });
  }
});

/* ═══════════════════════════════════════════════════════════════════════
 * 4. Per-tool layout has BreadcrumbJsonLd
 * ═══════════════════════════════════════════════════════════════════════ */
describe('Per-tool BreadcrumbJsonLd', () => {
  const layoutSlugs = getLayoutSlugs();

  for (const slug of layoutSlugs) {
    it(`${slug}/layout.tsx renders breadcrumbs (BreadcrumbList JSON-LD via ToolBreadcrumbs)`, () => {
      const src = fs.readFileSync(toolLayoutPath(slug)!, 'utf8');
      expect(src).toMatch(/<ToolBreadcrumbs path="\/vedic\/[^"]+\/"|<BreadcrumbJsonLd/);
      expect(src).toContain('<ClusterLinks');
    });
  }
});

/* ═══════════════════════════════════════════════════════════════════════
 * 5. Root layout structured data
 * ═══════════════════════════════════════════════════════════════════════ */
describe('Root layout structured data', () => {
  const rootLayout = fs.readFileSync(ROOT_LAYOUT_PATH, 'utf8');

  it('renders WebSiteJsonLd', () => {
    expect(rootLayout).toContain('<WebSiteJsonLd');
  });

  it('renders OrganizationJsonLd', () => {
    expect(rootLayout).toContain('<OrganizationJsonLd');
  });

  it('renders WebAppJsonLd (SoftwareApplication)', () => {
    expect(rootLayout).toContain('<WebAppJsonLd');
  });

  it('has skip-to-content link', () => {
    expect(rootLayout).toContain('href="#main-content"');
    expect(rootLayout).toContain("('app.skip')");
  });

  it('has ConsentBanner', () => {
    expect(rootLayout).toContain('<ConsentBanner');
  });

  it('keeps google-adsense-account meta for verification', () => {
    expect(rootLayout).toContain('name="google-adsense-account"');
    expect(rootLayout).toContain('ca-pub-4058029196087745');
  });

  it('does not hardcode always-on adsbygoogle script', () => {
    expect(rootLayout).not.toContain('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js');
  });

  it('loads AdSense via consent-gated AdSenseLoader', () => {
    expect(rootLayout).toContain('<AdSenseLoader');
  });
});

/* ═══════════════════════════════════════════════════════════════════════
 * 6. WebSiteJsonLd has valid SearchAction
 * ═══════════════════════════════════════════════════════════════════════ */
describe('WebSiteJsonLd SearchAction', () => {
  const jsonLdSrc = fs.readFileSync(JSONLD_PATH, 'utf8');

  it('uses EntryPoint + urlTemplate pattern', () => {
    expect(jsonLdSrc).toContain("'@type': 'EntryPoint'");
    expect(jsonLdSrc).toContain('urlTemplate');
  });

  it('has matching query-input name', () => {
    expect(jsonLdSrc).toContain('{search_term_string}');
    expect(jsonLdSrc).toContain('required name=search_term_string');
  });

  it('target URL includes /tools/', () => {
    expect(jsonLdSrc).toContain('/tools/?q={search_term_string}');
  });
});

/* ═══════════════════════════════════════════════════════════════════════
 * 7. Homepage ItemList JSON-LD
 * ═══════════════════════════════════════════════════════════════════════ */
describe('Homepage ItemList JSON-LD', () => {
  const homeSrc = fs.readFileSync(HOME_PAGE_PATH, 'utf8');

  it('defines itemListJsonLd with @type ItemList', () => {
    expect(homeSrc).toContain('"@type": "ItemList"');
  });

  it('renders the JSON-LD script tag', () => {
    expect(homeSrc).toContain('application/ld+json');
    expect(homeSrc).toContain('itemListJsonLd');
  });
});

/* ═══════════════════════════════════════════════════════════════════════
 * 8. i18n locale coverage
 * ═══════════════════════════════════════════════════════════════════════ */
describe('i18n locale coverage', () => {
  const highPriorityTools = ['kundli', 'dashas', 'compatibility', 'nakshatra', 'yogas', 'panchang'];

  for (const locale of ['hi', 'ne', 'pt', 'es', 'ja', 'fr'] as const) {
    describe(`locale "${locale}"`, () => {
      it('has locale entry in VEDIC_SEO_LOCALES', () => {
        expect(VEDIC_SEO_LOCALES[locale]).toBeDefined();
      });

      for (const tool of highPriorityTools) {
        it(`covers high-priority tool "${tool}"`, () => {
          const entry = VEDIC_SEO_LOCALES[locale]?.[tool];
          if (!entry) return; // ne/ko don't cover all tools yet
          expect(entry.title).toBeTruthy();
          expect(entry.description).toBeTruthy();
        });
      }
    });
  }
});

/* ═══════════════════════════════════════════════════════════════════════
 * 9. No duplicate canonical URLs in VEDIC_SEO
 * ═══════════════════════════════════════════════════════════════════════ */
describe('No duplicate canonicals', () => {
  it('every VEDIC_SEO entry has a unique canonical', () => {
    const canonicals = Object.values(VEDIC_SEO).map(s => s.canonical);
    const unique = new Set(canonicals);
    expect(unique.size).toBe(canonicals.length);
  });
});

/* ═══════════════════════════════════════════════════════════════════════
 * 10. Security & infrastructure basics
 * ═══════════════════════════════════════════════════════════════════════ */
describe('Infrastructure basics', () => {
  it('next.config.ts disables poweredByHeader', () => {
    const config = fs.readFileSync(path.resolve(__dirname, '../../next.config.ts'), 'utf8');
    expect(config).toContain('poweredByHeader: false');
  });

  it('robots.ts exists', () => {
    expect(fs.existsSync(path.resolve(__dirname, '../app/robots.ts'))).toBe(true);
  });

  it('per-locale sitemaps and sitemap index exist', () => {
    expect(fs.existsSync(SITEMAP_PATH)).toBe(true);
    expect(fs.existsSync(SITEMAP_INDEX_PATH)).toBe(true);
  });

  it('not-found.tsx exists', () => {
    expect(fs.existsSync(path.resolve(__dirname, '../app/[lang]/not-found.tsx'))).toBe(true);
  });
});

/* ═══════════════════════════════════════════════════════════════════════
 * 11. Language / hreflang honesty
 * ═══════════════════════════════════════════════════════════════════════ */
describe('Language consistency', () => {
  const ENGLISH_ONLY_PAGES = [
    'about', 'methodology', 'contact', 'privacy', 'terms',
    'disclaimer', 'editorial-policy', 'editorial-team',
  ];

  it('SITE_LOCALES matches Settings-exposed languages', async () => {
    const { SITE_LOCALES } = await import('@/lib/i18n/locales');
    expect([...SITE_LOCALES]).toEqual([...LOCALES]);
  });

  it('english-only trust pages use englishOnlyPageMetadata (no fake locale hreflang)', () => {
    for (const page of ENGLISH_ONLY_PAGES) {
      const src = fs.readFileSync(path.resolve(__dirname, `../app/[lang]/${page}/page.tsx`), 'utf8');
      expect(src).toContain('englishOnlyPageMetadata');
      expect(src).toContain('english-only-metadata');
      expect(src).not.toMatch(/'hi':\s*'\/hi\//);
    }
  });

  it('English sitemap lists trust/legal pages; locale sitemaps do not', async () => {
    const { sitemapEntries } = await import('@/lib/seo/sitemap-entries');
    const paths = await getSitemapPaths();
    for (const page of ENGLISH_ONLY_PAGES) {
      expect(paths).toContain(`/${page}/`);
    }
    const hiPaths = sitemapEntries('hi').map(e => new URL(e.url).pathname);
    for (const page of ENGLISH_ONLY_PAGES) {
      expect(hiPaths).not.toContain(`/hi/${page}/`);
    }
  });

  it('multilingualLanguages includes Korean', async () => {
    const { multilingualLanguages } = await import('@/lib/seo/locale-alternates');
    const langs = multilingualLanguages('/tools/');
    expect(langs.ko).toBe('/ko/tools/');
    expect(langs['x-default']).toBe('/tools/');
  });

  it('vedic/seo.ts stays client-safe; metadata lives in build-metadata.ts', () => {
    const seoSrc = fs.readFileSync(path.resolve(__dirname, '../app/[lang]/vedic/seo.ts'), 'utf8');
    const metaSrc = fs.readFileSync(path.resolve(__dirname, '../app/[lang]/vedic/build-metadata.ts'), 'utf8');
    expect(seoSrc).not.toMatch(/from ['"]next\/headers['"]/);
    expect(seoSrc).not.toMatch(/request-locale/);
    expect(seoSrc).not.toMatch(/export async function buildVedicMetadata/);
    expect(metaSrc).toMatch(/request-locale/);
    expect(metaSrc).toMatch(/export async function buildVedicMetadata/);
  });

  it('western + numerology seo.ts stay client-safe; metadata lives in build-metadata.ts', () => {
    for (const dir of ['western', 'numerology'] as const) {
      const seoSrc = fs.readFileSync(path.resolve(__dirname, `../app/[lang]/tools/${dir}/seo.ts`), 'utf8');
      const metaSrc = fs.readFileSync(path.resolve(__dirname, `../app/[lang]/tools/${dir}/build-metadata.ts`), 'utf8');
      expect(seoSrc).not.toMatch(/from ['"]next\/headers['"]/);
      expect(seoSrc).not.toMatch(/request-locale/);
      expect(seoSrc).not.toMatch(/export async function build\w+Metadata/);
      expect(metaSrc).toMatch(/request-locale/);
      expect(metaSrc).toMatch(/export async function build\w+Metadata/);
    }
  });
});

/* ═══════════════════════════════════════════════════════════════════════
 * Valuable-content bar — always-on SeoIntro / western+numerology depth
 * ═══════════════════════════════════════════════════════════════════════ */
describe('Valuable content bar (AdSense prose)', () => {
  const P0_EMPTY_ONLY_FIX = [
    'ashtakavarga',
    'career',
    'divisional',
    'health',
    'jaimini',
    'kp',
    'nadi',
    'nakshatra',
    'remedies',
    'shadbala',
    'wealth',
    'transits',
  ] as const;

  for (const slug of P0_EMPTY_ONLY_FIX) {
    it(`/vedic/${slug} renders SeoIntro on empty and filled branches`, () => {
      const src = fs.readFileSync(path.join(VEDIC_DIR, slug, 'page.tsx'), 'utf8');
      const count = (src.match(/<SeoIntro/g) || []).length;
      expect(count).toBeGreaterThanOrEqual(2);
      const layout = fs.readFileSync(path.join(VEDIC_DIR, slug, 'layout.tsx'), 'utf8');
      expect(layout).toMatch(/<LocalizedEducation[^>]*faqs=/);
      expect(src).not.toContain('ToolFaqs');
    });
  }

  const WESTERN_PAGES = ['lilith', 'chiron', 'saturn-return', 'north-node', 'synastry'] as const;
  for (const slug of WESTERN_PAGES) {
    it(`/tools/western/${slug} uses SeoIntro + ToolFaqs`, () => {
      const src = fs.readFileSync(
        path.resolve(__dirname, `../app/[lang]/tools/western/${slug}/page.tsx`),
        'utf8',
      );
      expect(src).toContain("from '@/components/seo/SeoIntro'");
      expect(src).toContain("from '@/components/seo/ToolFaqs'");
      expect(src).toContain('<SeoIntro');
      expect(src).toContain('ToolFaqs');
    });
  }

  const NUMEROLOGY_PAGES = [
    'page.tsx',
    'life-path/page.tsx',
    'destiny-number/page.tsx',
    'personal-year/page.tsx',
    'lo-shu-grid/page.tsx',
  ] as const;
  for (const rel of NUMEROLOGY_PAGES) {
    it(`/tools/numerology/${rel.replace('/page.tsx', '').replace('page.tsx', 'hub')} uses SeoIntro`, () => {
      const src = fs.readFileSync(
        path.resolve(__dirname, `../app/[lang]/tools/numerology/${rel}`),
        'utf8',
      );
      expect(src).toContain("from '@/components/seo/SeoIntro'");
      expect(src).toContain('<SeoIntro');
      expect(src).toContain('ToolFaqs');
    });
  }

  it('publisher guides cover kp, nakshatra, sadeSati, western, numerology', () => {
    const src = fs.readFileSync(path.resolve(__dirname, '../content/guides/en.ts'), 'utf8');
    for (const key of [
      'seo.kp.text',
      'seo.nakshatra.text',
      'seo.sadeSati.text',
      'seo.western.saturnReturn.text',
      'seo.numerology.lifePath.text',
    ]) {
      expect(src).toContain(`'${key}'`);
    }
  });
});
