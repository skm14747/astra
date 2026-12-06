/**
 * Editorial link plan, written once in English paths and applied in every locale
 * where both ends exist and the target is indexable. Order = priority.
 */
export interface CuratedLinks {
  tools?: string[];
  articles?: string[];
}

export const CURATED_LINKS: Record<string, CuratedLinks> = {
  '/blog/what-is-kundli-vedic-birth-chart-guide/': {
    tools: ['/vedic/kundli/', '/vedic/divisional/', '/vedic/nakshatra/'],
    articles: ['/blog/navamsa-d9-chart-marriage/', '/blog/vimshottari-dasha-guide/', '/astrology/', '/nakshatras/'],
  },
  '/blog/mangal-dosha-complete-guide/': {
    tools: ['/vedic/mangal-dosha/', '/vedic/compatibility/', '/vedic/remedies/'],
    articles: ['/blog/navamsa-d9-chart-marriage/', '/astrology/marriage-timing/', '/blog/what-is-kundli-vedic-birth-chart-guide/'],
  },
  '/blog/vimshottari-dasha-guide/': {
    tools: ['/vedic/dashas/', '/vedic/predictions/', '/vedic/transits/'],
    articles: ['/blog/sade-sati-saturn-transit-survival-guide/', '/blog/what-is-kundli-vedic-birth-chart-guide/', '/astrology/marriage-timing/'],
  },
  '/blog/navamsa-d9-chart-marriage/': {
    tools: ['/vedic/navamsa/', '/vedic/divisional/', '/vedic/darakaraka/'],
    articles: ['/astrology/darakaraka-spouse/', '/astrology/marriage-timing/', '/blog/mangal-dosha-complete-guide/'],
  },
  '/blog/sade-sati-saturn-transit-survival-guide/': {
    tools: ['/vedic/sade-sati/', '/vedic/transits/', '/vedic/remedies/'],
    articles: ['/blog/vimshottari-dasha-guide/', '/blog/mercury-retrograde-march-2026/', '/blog/what-is-kundli-vedic-birth-chart-guide/'],
  },
  '/blog/mercury-retrograde-march-2026/': {
    tools: ['/vedic/transits/', '/vedic/panchang/', '/vedic/muhurta/'],
    articles: ['/blog/solar-eclipse-august-2026/', '/blog/sade-sati-saturn-transit-survival-guide/', '/blog/vimshottari-dasha-guide/'],
  },
  '/blog/solar-eclipse-august-2026/': {
    tools: ['/vedic/transits/', '/vedic/panchang/', '/vedic/muhurta/'],
    articles: ['/blog/mercury-retrograde-march-2026/', '/blog/diwali-2026-lakshmi-puja-muhurat/', '/blog/sade-sati-saturn-transit-survival-guide/'],
  },
  '/blog/diwali-2026-lakshmi-puja-muhurat/': {
    tools: ['/vedic/muhurta/', '/vedic/panchang/', '/vedic/choghadiya/'],
    articles: ['/blog/solar-eclipse-august-2026/', '/blog/mercury-retrograde-march-2026/', '/blog/what-is-kundli-vedic-birth-chart-guide/'],
  },
  '/astrology/venus-mars-compatibility/': {
    tools: ['/vedic/compatibility/', '/tools/western/synastry/', '/matrix/compatibility/'],
    articles: ['/astrology/synastry-aspects/', '/astrology/marriage-timing/', '/blog/navamsa-d9-chart-marriage/'],
  },
  '/astrology/darakaraka-spouse/': {
    tools: ['/vedic/darakaraka/', '/vedic/upapada/', '/vedic/navamsa/'],
    articles: ['/blog/navamsa-d9-chart-marriage/', '/astrology/marriage-timing/', '/astrology/venus-mars-compatibility/'],
  },
  '/astrology/marriage-timing/': {
    tools: ['/vedic/dashas/', '/vedic/upapada/', '/vedic/compatibility/'],
    articles: ['/astrology/darakaraka-spouse/', '/blog/navamsa-d9-chart-marriage/', '/blog/mangal-dosha-complete-guide/'],
  },
  '/astrology/synastry-aspects/': {
    tools: ['/tools/western/synastry/', '/vedic/compatibility/', '/matrix/compatibility/'],
    articles: ['/astrology/venus-mars-compatibility/', '/astrology/marriage-timing/', '/blog/navamsa-d9-chart-marriage/'],
  },
  '/vedic/kundli/': {
    articles: ['/blog/what-is-kundli-vedic-birth-chart-guide/', '/astrology/', '/nakshatras/'],
  },
  '/vedic/nakshatra/': {
    articles: ['/nakshatras/', '/blog/what-is-kundli-vedic-birth-chart-guide/'],
  },
  '/vedic/atmakaraka/': {
    tools: ['/vedic/darakaraka/', '/vedic/karakamsha/', '/vedic/jaimini/'],
    articles: ['/astrology/darakaraka-spouse/'],
  },
  '/vedic/darakaraka/': {
    tools: ['/vedic/atmakaraka/', '/vedic/upapada/', '/vedic/navamsa/'],
    articles: ['/astrology/darakaraka-spouse/', '/blog/navamsa-d9-chart-marriage/', '/astrology/marriage-timing/'],
  },
  '/vedic/dashas/': {
    articles: ['/blog/vimshottari-dasha-guide/', '/astrology/marriage-timing/', '/blog/sade-sati-saturn-transit-survival-guide/'],
  },
  '/vedic/mangal-dosha/': {
    articles: ['/blog/mangal-dosha-complete-guide/', '/astrology/marriage-timing/'],
  },
};
