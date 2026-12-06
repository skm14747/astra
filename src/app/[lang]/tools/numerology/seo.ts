/** Client-safe SEO copy for numerology tools. Server metadata: `./build-metadata`. */
import { TOOLS_EN, type ToolsKey } from '@/lib/i18n/engine/tools-en';

export type NumerologyPageSeo = {
  title: string;
  description: string;
  canonical: string;
  keywords?: string[];
  seoIntro: {
    heading: string;
    text: string;
  };
  faqs?: { question: string; answer: string }[];
  relatedTools?: { href: string; label: string }[];
};

type NumerologySeoConfig = {
  title: ToolsKey;
  description: ToolsKey;
  canonical: string;
  keywords?: string[];
  seoIntro: { heading: ToolsKey; paragraphs: ToolsKey[] };
  faqs?: { question: ToolsKey; answer: ToolsKey }[];
  relatedTools?: { href: string; label: ToolsKey }[];
};

const NUMEROLOGY_SEO_CONFIG = {
  hub: {
    title: 'num.hub.metaTitle',
    description: 'num.hub.metaDescription',
    canonical: '/tools/numerology',
    keywords: ['numerology calculator', 'free numerology calculator', 'numerology by date of birth', 'life path number', 'destiny number', 'numerology chart', 'numerology calculator free', 'numerology reading free'],
    seoIntro: {
      heading: 'num.hub.intro.heading',
      paragraphs: ['num.hub.intro.p1', 'num.hub.intro.p2', 'num.hub.intro.p3'],
    },
    faqs: [
      { question: 'num.hub.faq1.q', answer: 'num.hub.faq1.a' },
      { question: 'num.hub.faq2.q', answer: 'num.hub.faq2.a' },
      { question: 'num.hub.faq3.q', answer: 'num.hub.faq3.a' },
    ],
    relatedTools: [
      { href: '/tools/numerology/life-path', label: 'related.lifePath' },
      { href: '/tools/numerology/destiny-number', label: 'related.destiny' },
      { href: '/tools/numerology/personal-year', label: 'related.personalYear' },
      { href: '/tools/numerology/lo-shu-grid', label: 'related.loShu' },
      { href: '/vedic/kundli', label: 'related.kundli' },
    ],
  },
  'life-path': {
    title: 'num.lifePath.metaTitle',
    description: 'num.lifePath.metaDescription',
    canonical: '/tools/numerology/life-path',
    keywords: ['life path number calculator', 'life path number', 'numerology life path', 'life path number meaning', 'free life path calculator', 'life path by date of birth'],
    seoIntro: {
      heading: 'num.lifePath.intro.heading',
      paragraphs: ['num.lifePath.intro.p1', 'num.lifePath.intro.p2', 'num.lifePath.intro.p3'],
    },
    faqs: [
      { question: 'num.lifePath.faq1.q', answer: 'num.lifePath.faq1.a' },
      { question: 'num.lifePath.faq2.q', answer: 'num.lifePath.faq2.a' },
      { question: 'num.lifePath.faq3.q', answer: 'num.lifePath.faq3.a' },
    ],
    relatedTools: [
      { href: '/tools/numerology', label: 'related.fullProfile' },
      { href: '/tools/numerology/destiny-number', label: 'related.destiny' },
      { href: '/tools/numerology/personal-year', label: 'related.personalYear' },
      { href: '/vedic/kundli', label: 'related.kundli' },
    ],
  },
  'destiny-number': {
    title: 'num.destiny.metaTitle',
    description: 'num.destiny.metaDescription',
    canonical: '/tools/numerology/destiny-number',
    keywords: ['destiny number calculator', 'expression number', 'destiny number meaning', 'numerology by name', 'name numerology calculator', 'free destiny number calculator'],
    seoIntro: {
      heading: 'num.destiny.intro.heading',
      paragraphs: ['num.destiny.intro.p1', 'num.destiny.intro.p2', 'num.destiny.intro.p3'],
    },
    faqs: [
      { question: 'num.destiny.faq1.q', answer: 'num.destiny.faq1.a' },
      { question: 'num.destiny.faq2.q', answer: 'num.destiny.faq2.a' },
      { question: 'num.destiny.faq3.q', answer: 'num.destiny.faq3.a' },
    ],
    relatedTools: [
      { href: '/tools/numerology', label: 'related.fullProfile' },
      { href: '/tools/numerology/life-path', label: 'related.lifePath' },
      { href: '/tools/numerology/personal-year', label: 'related.personalYear' },
    ],
  },
  'personal-year': {
    title: 'num.personalYear.metaTitle',
    description: 'num.personalYear.metaDescription',
    canonical: '/tools/numerology/personal-year',
    keywords: ['personal year number calculator', 'personal year numerology', 'numerology forecast', 'personal year meaning', 'free personal year calculator', 'numerology year calculator'],
    seoIntro: {
      heading: 'num.personalYear.intro.heading',
      paragraphs: ['num.personalYear.intro.p1', 'num.personalYear.intro.p2', 'num.personalYear.intro.p3'],
    },
    faqs: [
      { question: 'num.personalYear.faq1.q', answer: 'num.personalYear.faq1.a' },
      { question: 'num.personalYear.faq2.q', answer: 'num.personalYear.faq2.a' },
      { question: 'num.personalYear.faq3.q', answer: 'num.personalYear.faq3.a' },
    ],
    relatedTools: [
      { href: '/tools/numerology', label: 'related.fullProfile' },
      { href: '/tools/numerology/life-path', label: 'related.lifePath' },
      { href: '/vedic/dashas', label: 'related.dashas' },
      { href: '/vedic/predictions', label: 'related.predictions' },
    ],
  },
  'lo-shu-grid': {
    title: 'num.loShu.metaTitle',
    description: 'num.loShu.metaDescription',
    canonical: '/tools/numerology/lo-shu-grid',
    keywords: ['lo shu grid calculator', 'lo shu grid numerology', 'numerology grid', 'lo shu missing numbers', 'free lo shu calculator', 'lo shu grid birth date'],
    seoIntro: {
      heading: 'num.loShu.intro.heading',
      paragraphs: ['num.loShu.intro.p1', 'num.loShu.intro.p2', 'num.loShu.intro.p3'],
    },
    faqs: [
      { question: 'num.loShu.faq1.q', answer: 'num.loShu.faq1.a' },
      { question: 'num.loShu.faq2.q', answer: 'num.loShu.faq2.a' },
      { question: 'num.loShu.faq3.q', answer: 'num.loShu.faq3.a' },
    ],
    relatedTools: [
      { href: '/tools/numerology', label: 'related.fullProfile' },
      { href: '/tools/numerology/life-path', label: 'related.lifePath' },
      { href: '/matrix/chart', label: 'related.matrix' },
    ],
  },
} satisfies Record<string, NumerologySeoConfig>;

export type NumerologySlug = keyof typeof NUMEROLOGY_SEO_CONFIG;

export function numerologySeo(slug: NumerologySlug, tt: (key: ToolsKey) => string = key => TOOLS_EN[key]): NumerologyPageSeo {
  const c: NumerologySeoConfig = NUMEROLOGY_SEO_CONFIG[slug];
  return {
    title: tt(c.title),
    description: tt(c.description),
    canonical: c.canonical,
    keywords: c.keywords,
    seoIntro: { heading: tt(c.seoIntro.heading), text: c.seoIntro.paragraphs.map(p => tt(p)).join('\n\n') },
    faqs: c.faqs?.map(f => ({ question: tt(f.question), answer: tt(f.answer) })),
    relatedTools: c.relatedTools?.map(r => ({ href: r.href, label: tt(r.label) })),
  };
}

export const NUMEROLOGY_SEO: Record<string, NumerologyPageSeo> = Object.fromEntries(
  (Object.keys(NUMEROLOGY_SEO_CONFIG) as NumerologySlug[]).map(slug => [slug, numerologySeo(slug)]),
);
