import type { Metadata } from 'next';
import type { SiteLocale } from '@/lib/i18n/locales';

export type HubMetaKey = 'home' | 'tools' | 'howItWorks';

interface HubMeta {
  title: string;
  description: string;
}

/** Native `<title>` and meta description for dictionary-driven hubs. Home titles are absolute (no brand suffix). */
export const HUB_META: Record<SiteLocale, Record<HubMetaKey, HubMeta>> = {
  en: {
    home: {
      title: 'Astra Destiny — Free Vedic Astrology & Kundli',
      description: 'Free Vedic astrology with 294 Jyotish algorithms across 46 calculators — Kundli, Dasha, Yogas, Nakshatra & Milan. astronomy-engine (VSOP87), free.',
    },
    tools: {
      title: 'Free Vedic Astrology Calculators & Tools',
      description: 'Browse all 46 Astra Destiny astrology calculators powered by 294 Jyotish algorithms — Kundli, Dasha, Kundli Milan, Panchang, Nakshatra, Dosha checks, and more.',
    },
    howItWorks: {
      title: 'How It Works — Calculation Methodology',
      description: 'Learn how Astra Destiny calculates Vedic astrology charts using astronomy-engine (VSOP87), Lahiri Ayanamsa, BPHS rules, and client-side astronomy. 294 algorithms explained.',
    },
  },
  hi: {
    home: {
      title: 'मुफ्त जन्म कुंडली, राशिफल और गुण मिलान — वैदिक ज्योतिष | Astra Destiny',
      description: 'मुफ्त वैदिक ज्योतिष: जन्म कुंडली, आज का राशिफल, विंशोत्तरी दशा, 36 गुण मिलान, पंचांग और दोष जांच — 46 कैलकुलेटर, सारी गणना आपके फोन में।',
    },
    tools: {
      title: 'सभी मुफ्त ज्योतिष कैलकुलेटर — कुंडली, दशा, मिलान, पंचांग',
      description: 'Astra Destiny के सभी 46 मुफ्त वैदिक ज्योतिष कैलकुलेटर: जन्म कुंडली, महादशा, कुंडली मिलान, पंचांग, नक्षत्र, मांगलिक और साढ़े साती जांच।',
    },
    howItWorks: {
      title: 'गणना कैसे होती है — कुंडली की विधि',
      description: 'Astra Destiny कुंडली कैसे बनाता है: astronomy-engine (VSOP87) से ग्रह स्थिति, लाहिरी अयनांश, बृहत् पराशर होरा शास्त्र के नियम, और सारी गणना आपके ब्राउज़र में।',
    },
  },
  ne: {
    home: {
      title: 'निःशुल्क चिना (जन्म कुण्डली), राशिफल र कुण्डली मिलान | Astra Destiny',
      description: 'निःशुल्क वैदिक ज्योतिष: जन्म कुण्डली (चिना), आजको राशिफल, विंशोत्तरी दशा, कुण्डली मिलान, पञ्चाङ्ग र दोष जाँच — ४६ क्याल्कुलेटर, सबै गणना तपाईंको फोनमै।',
    },
    tools: {
      title: 'सबै निःशुल्क ज्योतिष क्याल्कुलेटर — कुण्डली, दशा, मिलान, पञ्चाङ्ग',
      description: 'Astra Destiny का सबै ४६ निःशुल्क वैदिक ज्योतिष क्याल्कुलेटर: जन्म कुण्डली, महादशा, कुण्डली मिलान, पञ्चाङ्ग, नक्षत्र, मंगल दोष र साढेसाती।',
    },
    howItWorks: {
      title: 'गणना कसरी हुन्छ — कुण्डलीको विधि',
      description: 'Astra Destiny ले कुण्डली कसरी बनाउँछ: astronomy-engine (VSOP87) बाट ग्रह स्थिति, लाहिरी अयनांश, बृहत् पराशर होरा शास्त्रका नियम, र सबै गणना ब्राउजरमै।',
    },
  },
  pt: {
    home: {
      title: 'Mapa Astral Védico Grátis, Kundli e Compatibilidade | Astra Destiny',
      description: 'Astrologia védica grátis: mapa astral sideral (kundli), dashas, compatibilidade, nakshatra e panchang — 46 calculadoras que rodam no seu navegador.',
    },
    tools: {
      title: 'Calculadoras de Astrologia Védica Grátis',
      description: 'Todas as 46 calculadoras grátis da Astra Destiny: mapa astral védico, dashas, compatibilidade, panchang, nakshatra, Sade Sati e Mangal Dosha.',
    },
    howItWorks: {
      title: 'Como Funciona — Metodologia de Cálculo',
      description: 'Como a Astra Destiny calcula o mapa védico: posições do astronomy-engine (VSOP87), ayanamsa Lahiri, regras do BPHS e todos os cálculos no seu navegador.',
    },
  },
  es: {
    home: {
      title: 'Carta Astral Védica Gratis, Kundli y Compatibilidad | Astra Destiny',
      description: 'Astrología védica gratis: carta astral sideral (kundli), dashas, compatibilidad, nakshatra y panchang — 46 calculadoras que funcionan en tu navegador.',
    },
    tools: {
      title: 'Calculadoras de Astrología Védica Gratis',
      description: 'Las 46 calculadoras gratis de Astra Destiny: carta astral védica, dashas, compatibilidad, panchang, nakshatra, Sade Sati y Mangal Dosha.',
    },
    howItWorks: {
      title: 'Cómo Funciona — Metodología de Cálculo',
      description: 'Cómo calcula Astra Destiny la carta védica: posiciones de astronomy-engine (VSOP87), ayanamsa Lahiri, reglas del BPHS y todos los cálculos en tu navegador.',
    },
  },
  ja: {
    home: {
      title: '無料インド占星術 — ホロスコープ・相性占い・ナクシャトラ | Astra Destiny',
      description: '無料のインド占星術(ヴェーダ占星術)。出生ホロスコープ、ダシャー、相性占い、ナクシャトラ、パンチャーンガなど46種類の計算をブラウザ内で行います。',
    },
    tools: {
      title: '無料インド占星術ツール一覧',
      description: 'Astra Destiny の無料インド占星術ツール46種類:出生ホロスコープ、ダシャー、相性占い、パンチャーンガ、ナクシャトラ、サディサティ。',
    },
    howItWorks: {
      title: '計算の仕組み — 計算方法',
      description: 'Astra Destiny の計算方法:astronomy-engine(VSOP87)による惑星位置、ラヒリ・アヤナムシャ、BPHS の規則。計算はすべてブラウザ内で行われます。',
    },
  },
  fr: {
    home: {
      title: 'Thème Astral Védique Gratuit, Kundli et Compatibilité | Astra Destiny',
      description: 'Astrologie védique gratuite : thème astral sidéral (kundli), dashas, compatibilité, nakshatra et panchang — 46 calculateurs qui tournent dans votre navigateur.',
    },
    tools: {
      title: 'Calculateurs d’Astrologie Védique Gratuits',
      description: 'Les 46 calculateurs gratuits d’Astra Destiny : thème astral védique, dashas, compatibilité, panchang, nakshatra, Sade Sati et Mangal Dosha.',
    },
    howItWorks: {
      title: 'Comment ça marche — Méthode de calcul',
      description: 'Comment Astra Destiny calcule le thème védique : positions d’astronomy-engine (VSOP87), ayanamsa Lahiri, règles du BPHS, et tous les calculs dans votre navigateur.',
    },
  },
  ko: {
    home: {
      title: '무료 베다 점성술 — 출생 차트·궁합·낙샤트라 | Astra Destiny',
      description: '무료 베다(인도) 점성술: 출생 차트(쿤달리), 다샤, 궁합, 낙샤트라, 판창가 등 46가지 계산기를 브라우저에서 바로 사용하세요.',
    },
    tools: {
      title: '무료 베다 점성술 계산기 전체',
      description: 'Astra Destiny의 무료 베다 점성술 계산기 46종: 출생 차트, 다샤, 궁합, 판창가, 낙샤트라, 사데 사티, 망갈 도샤.',
    },
    howItWorks: {
      title: '계산 원리 — 계산 방법',
      description: 'Astra Destiny의 계산 방법: astronomy-engine(VSOP87) 행성 위치, 라히리 아야남샤, BPHS 규칙, 모든 계산은 브라우저 안에서 이루어집니다.',
    },
  },
};

const OG_LOCALE: Record<SiteLocale, string> = {
  en: 'en_US', hi: 'hi_IN', ne: 'ne_NP', pt: 'pt_BR', es: 'es_ES', ja: 'ja_JP', fr: 'fr_FR', ko: 'ko_KR',
};

const HUB_PATH: Record<HubMetaKey, string> = { home: '/', tools: '/tools/', howItWorks: '/how-it-works/' };
const OG_IMAGE = { url: '/og-image.png', width: 1200, height: 630, alt: 'Astra Destiny' };

/** Child `openGraph` replaces the root object, so url and image are repeated here. */
export function hubMetadata(key: HubMetaKey, locale: SiteLocale): Metadata {
  const m = HUB_META[locale][key];
  const ogTitle = key === 'home' ? m.title : `${m.title} | Astra Destiny`;
  const url = locale === 'en' ? HUB_PATH[key] : `/${locale}${HUB_PATH[key]}`;
  return {
    title: key === 'home' ? { absolute: m.title } : m.title,
    description: m.description,
    openGraph: {
      title: ogTitle,
      description: m.description,
      url,
      locale: OG_LOCALE[locale],
      type: 'website',
      siteName: 'Astra Destiny',
      images: [OG_IMAGE],
    },
    twitter: { card: 'summary_large_image', title: ogTitle, description: m.description, images: [OG_IMAGE.url] },
  };
}
