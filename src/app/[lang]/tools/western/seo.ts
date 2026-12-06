/** Client-safe SEO copy for Western tools. Server metadata: `./build-metadata`. */
import { TOOLS_EN, type ToolsKey } from '@/lib/i18n/engine/tools-en';

export type WesternPageSeo = {
  title: string;
  description: string;
  canonical: string;
  keywords?: string[];
  seoIntro: { heading: string; text: string };
  faqs?: { question: string; answer: string }[];
  relatedTools?: { href: string; label: string }[];
};

type WesternSeoConfig = {
  title: ToolsKey;
  description: ToolsKey;
  canonical: string;
  keywords?: string[];
  seoIntro: { heading: ToolsKey; paragraphs: ToolsKey[] };
  faqs?: { question: ToolsKey; answer: ToolsKey }[];
  relatedTools?: { href: string; label: ToolsKey }[];
};

const WESTERN_SEO_CONFIG = {
  lilith: {
    title: 'lilith.metaTitle',
    description: 'lilith.metaDescription',
    canonical: '/tools/western/lilith',
    keywords: ['lilith calculator', 'black moon lilith calculator', 'lilith sign calculator', 'lilith in signs', 'free lilith calculator', 'dark moon lilith'],
    seoIntro: {
      heading: 'lilith.intro.heading',
      paragraphs: ['lilith.intro.p1', 'lilith.intro.p2', 'lilith.intro.p3'],
    },
    faqs: [
      { question: 'lilith.faq1.q', answer: 'lilith.faq1.a' },
      { question: 'lilith.faq2.q', answer: 'lilith.faq2.a' },
      { question: 'lilith.faq3.q', answer: 'lilith.faq3.a' },
    ],
    relatedTools: [
      { href: '/tools/western/chiron', label: 'related.chiron' },
      { href: '/tools/western/north-node', label: 'related.northNode' },
      { href: '/vedic/kundli', label: 'related.kundli' },
    ],
  },
  chiron: {
    title: 'chiron.metaTitle',
    description: 'chiron.metaDescription',
    canonical: '/tools/western/chiron',
    keywords: ['chiron calculator', 'chiron sign calculator', 'chiron in signs', 'wounded healer astrology', 'free chiron calculator', 'chiron placement'],
    seoIntro: {
      heading: 'chiron.intro.heading',
      paragraphs: ['chiron.intro.p1', 'chiron.intro.p2', 'chiron.intro.p3'],
    },
    faqs: [
      { question: 'chiron.faq1.q', answer: 'chiron.faq1.a' },
      { question: 'chiron.faq2.q', answer: 'chiron.faq2.a' },
      { question: 'chiron.faq3.q', answer: 'chiron.faq3.a' },
    ],
    relatedTools: [
      { href: '/tools/western/lilith', label: 'related.lilith' },
      { href: '/tools/western/saturn-return', label: 'related.saturnReturn' },
      { href: '/vedic/remedies', label: 'related.remedies' },
    ],
  },
  'saturn-return': {
    title: 'saturnReturn.metaTitle',
    description: 'saturnReturn.metaDescription',
    canonical: '/tools/western/saturn-return',
    keywords: ['saturn return calculator', 'saturn return dates', 'saturn return meaning', 'when is my saturn return', 'free saturn return calculator', 'saturn return age'],
    seoIntro: {
      heading: 'saturnReturn.intro.heading',
      paragraphs: ['saturnReturn.intro.p1', 'saturnReturn.intro.p2', 'saturnReturn.intro.p3'],
    },
    faqs: [
      { question: 'saturnReturn.faq1.q', answer: 'saturnReturn.faq1.a' },
      { question: 'saturnReturn.faq2.q', answer: 'saturnReturn.faq2.a' },
      { question: 'saturnReturn.faq3.q', answer: 'saturnReturn.faq3.a' },
    ],
    relatedTools: [
      { href: '/vedic/sade-sati', label: 'related.sadeSati' },
      { href: '/tools/western/chiron', label: 'related.chiron' },
      { href: '/vedic/dashas', label: 'related.dashas' },
    ],
  },
  'north-node': {
    title: 'northNode.metaTitle',
    description: 'northNode.metaDescription',
    canonical: '/tools/western/north-node',
    keywords: ['north node calculator', 'north node sign', 'north node meaning', 'lunar node calculator', 'free north node calculator', 'true node calculator'],
    seoIntro: {
      heading: 'northNode.intro.heading',
      paragraphs: ['northNode.intro.p1', 'northNode.intro.p2', 'northNode.intro.p3'],
    },
    faqs: [
      { question: 'northNode.faq1.q', answer: 'northNode.faq1.a' },
      { question: 'northNode.faq2.q', answer: 'northNode.faq2.a' },
      { question: 'northNode.faq3.q', answer: 'northNode.faq3.a' },
    ],
    relatedTools: [
      { href: '/vedic/kundli', label: 'related.kundliRahuKetu' },
      { href: '/tools/western/lilith', label: 'related.lilith' },
      { href: '/vedic/nakshatra', label: 'related.nakshatra' },
    ],
  },
  synastry: {
    title: 'synastry.metaTitle',
    description: 'synastry.metaDescription',
    canonical: '/tools/western/synastry',
    keywords: ['synastry calculator', 'synastry chart', 'relationship astrology', 'compatibility chart', 'free synastry calculator', 'synastry aspects'],
    seoIntro: {
      heading: 'synastry.intro.heading',
      paragraphs: ['synastry.intro.p1', 'synastry.intro.p2', 'synastry.intro.p3'],
    },
    faqs: [
      { question: 'synastry.faq1.q', answer: 'synastry.faq1.a' },
      { question: 'synastry.faq2.q', answer: 'synastry.faq2.a' },
      { question: 'synastry.faq3.q', answer: 'synastry.faq3.a' },
    ],
    relatedTools: [
      { href: '/vedic/compatibility', label: 'related.compatibility' },
      { href: '/vedic/darakaraka', label: 'related.darakaraka' },
      { href: '/vedic/upapada', label: 'related.upapada' },
    ],
  },
} satisfies Record<string, WesternSeoConfig>;

export type WesternSlug = keyof typeof WESTERN_SEO_CONFIG;

export function westernSeo(slug: WesternSlug, tt: (key: ToolsKey) => string = key => TOOLS_EN[key]): WesternPageSeo {
  const c: WesternSeoConfig = WESTERN_SEO_CONFIG[slug];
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

export const WESTERN_SEO: Record<string, WesternPageSeo> = Object.fromEntries(
  (Object.keys(WESTERN_SEO_CONFIG) as WesternSlug[]).map(slug => [slug, westernSeo(slug)]),
);
