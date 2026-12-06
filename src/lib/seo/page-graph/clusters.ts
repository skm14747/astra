import type { SiteLocale } from '@/lib/i18n/locales';
import type { ClusterId } from './types';

export interface ClusterDef {
  id: ClusterId;
  /** Pillar hub path (English, trailing slash). */
  hub: string;
  name: Record<SiteLocale, string>;
  tools: string[];
  articles: string[];
  /** Path prefixes of programmatic pages that belong to the cluster. */
  programmaticPrefixes: string[];
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: 'birth-chart',
    hub: '/learn/birth-chart/',
    name: {
      en: 'Birth Chart (Kundli)',
      hi: 'जन्म कुंडली',
      ne: 'जन्म कुण्डली',
      pt: 'Mapa Astral Védico',
      es: 'Carta Astral Védica',
      ja: 'ホロスコープ(出生図)',
      fr: 'Thème Astral Védique',
      ko: '출생 차트(쿤들리)',
    },
    tools: [
      '/vedic/kundli/', '/vedic/divisional/', '/vedic/navamsa/', '/vedic/nakshatra/',
      '/vedic/shadbala/', '/vedic/ashtakavarga/', '/vedic/kp/', '/vedic/report/',
      '/tools/western/lilith/', '/tools/western/chiron/', '/tools/western/north-node/',
    ],
    articles: ['/blog/what-is-kundli-vedic-birth-chart-guide/', '/astrology/', '/nakshatras/'],
    programmaticPrefixes: ['/astrology/', '/nakshatras/'],
  },
  {
    id: 'dasha-timing',
    hub: '/learn/dasha-timing/',
    name: {
      en: 'Dasha & Life Timing',
      hi: 'दशा और समय',
      ne: 'दशा र समय',
      pt: 'Dashas e Ciclos de Vida',
      es: 'Dashas y Ciclos de Vida',
      ja: 'ダシャーと人生のタイミング',
      fr: 'Dashas et Cycles de Vie',
      ko: '다샤와 인생 타이밍',
    },
    tools: [
      '/vedic/dashas/', '/vedic/sade-sati/', '/vedic/varshphal/', '/vedic/transits/',
      '/vedic/predictions/', '/vedic/career/', '/vedic/wealth/', '/vedic/health/',
      '/tools/western/saturn-return/',
    ],
    articles: [
      '/blog/vimshottari-dasha-guide/', '/blog/sade-sati-saturn-transit-survival-guide/',
      '/blog/mercury-retrograde-march-2026/', '/blog/solar-eclipse-august-2026/',
    ],
    programmaticPrefixes: [],
  },
  {
    id: 'yogas-doshas',
    hub: '/learn/yogas-doshas/',
    name: {
      en: 'Yogas & Doshas',
      hi: 'योग और दोष',
      ne: 'योग र दोष',
      pt: 'Yogas e Doshas',
      es: 'Yogas y Doshas',
      ja: 'ヨーガとドーシャ',
      fr: 'Yogas et Doshas',
      ko: '요가와 도샤',
    },
    tools: ['/vedic/yogas/', '/vedic/mangal-dosha/', '/vedic/kaal-sarp-dosha/', '/vedic/remedies/'],
    articles: ['/blog/mangal-dosha-complete-guide/'],
    programmaticPrefixes: [],
  },
  {
    id: 'compatibility',
    hub: '/learn/compatibility/',
    name: {
      en: 'Compatibility & Marriage',
      hi: 'कुंडली मिलान और विवाह',
      ne: 'कुण्डली मिलान र विवाह',
      pt: 'Compatibilidade Amorosa',
      es: 'Compatibilidad Amorosa',
      ja: '相性占いと結婚',
      fr: 'Compatibilité Amoureuse',
      ko: '궁합과 결혼',
    },
    tools: ['/vedic/compatibility/', '/vedic/upapada/', '/matrix/compatibility/', '/tools/western/synastry/'],
    articles: [
      '/blog/navamsa-d9-chart-marriage/', '/astrology/venus-mars-compatibility/',
      '/astrology/synastry-aspects/', '/astrology/marriage-timing/',
    ],
    programmaticPrefixes: [],
  },
  {
    id: 'jaimini',
    hub: '/learn/jaimini/',
    name: {
      en: 'Jaimini Astrology',
      hi: 'जैमिनी ज्योतिष',
      ne: 'जैमिनी ज्योतिष',
      pt: 'Astrologia Jaimini',
      es: 'Astrología Jaimini',
      ja: 'ジャイミニ占星術',
      fr: 'Astrologie Jaimini',
      ko: '자이미니 점성술',
    },
    tools: [
      '/vedic/jaimini/', '/vedic/atmakaraka/', '/vedic/darakaraka/', '/vedic/karakamsha/',
      '/vedic/arudha-pada/', '/vedic/nadi/',
    ],
    articles: ['/astrology/darakaraka-spouse/'],
    programmaticPrefixes: [],
  },
  {
    id: 'panchang-muhurta',
    hub: '/learn/panchang-muhurta/',
    name: {
      en: 'Panchang & Muhurta',
      hi: 'पंचांग और मुहूर्त',
      ne: 'पञ्चाङ्ग र साइत',
      pt: 'Panchang e Muhurta',
      es: 'Panchang y Muhurta',
      ja: 'パンチャーンガと吉時',
      fr: 'Panchang et Muhurta',
      ko: '판창과 길시',
    },
    tools: ['/vedic/panchang/', '/vedic/choghadiya/', '/vedic/hora/', '/vedic/muhurta/'],
    articles: ['/blog/diwali-2026-lakshmi-puja-muhurat/'],
    programmaticPrefixes: ['/vedic/panchang/'],
  },
  {
    id: 'numerology',
    hub: '/learn/numerology/',
    name: {
      en: 'Numerology & Destiny Matrix',
      hi: 'अंक ज्योतिष और डेस्टिनी मैट्रिक्स',
      ne: 'अंक ज्योतिष र डेस्टिनी म्याट्रिक्स',
      pt: 'Numerologia e Matriz do Destino',
      es: 'Numerología y Matriz del Destino',
      ja: '数秘術と運命のマトリックス',
      fr: 'Numérologie et Matrice du Destin',
      ko: '수비학과 운명 매트릭스',
    },
    tools: [
      '/tools/numerology/', '/tools/numerology/life-path/', '/tools/numerology/destiny-number/',
      '/tools/numerology/personal-year/', '/tools/numerology/lo-shu-grid/',
      '/matrix/chart/', '/matrix/health/', '/matrix/timeline/',
    ],
    articles: [],
    programmaticPrefixes: [],
  },
];

export const CLUSTER_BY_ID = Object.fromEntries(CLUSTERS.map((c) => [c.id, c])) as Record<ClusterId, ClusterDef>;

export function clusterForPath(path: string): ClusterId | null {
  for (const c of CLUSTERS) {
    if (c.hub === path || c.tools.includes(path) || c.articles.includes(path)) return c.id;
  }
  for (const c of CLUSTERS) {
    if (c.programmaticPrefixes.some((p) => path.startsWith(p) && path !== p)) return c.id;
  }
  return null;
}
