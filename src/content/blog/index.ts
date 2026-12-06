import type { SiteLocale } from '@/lib/i18n/locales';

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  keywords: string[];
  readingTime: string;
  category: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'what-is-kundli-vedic-birth-chart-guide',
    title: 'What is a Kundli? Complete Guide to Your Vedic Birth Chart',
    description: 'Learn what a Kundli (Janam Kundli) is, how it is calculated, what the 12 houses and 9 planets mean, and how to read your Vedic birth chart for life predictions.',
    date: '2026-11-10',
    author: 'Astra Destiny Editorial Team',
    keywords: ['kundli', 'janam kundli', 'vedic birth chart', 'how to read kundli', 'kundli houses'],
    readingTime: '8 min',
    category: 'Vedic Basics',
  },
  {
    slug: 'mangal-dosha-complete-guide',
    title: 'Mangal Dosha (Manglik): Effects, Cancellation & Remedies',
    description: 'Everything about Mangal Dosha — how it forms, which houses create Manglik status, the 8 cancellation conditions, and proven Vedic remedies for marriage compatibility.',
    date: '2026-11-08',
    author: 'Astra Destiny Editorial Team',
    keywords: ['mangal dosha', 'manglik dosha', 'mangal dosha remedies', 'manglik marriage', 'kuja dosha'],
    readingTime: '10 min',
    category: 'Doshas',
  },
  {
    slug: 'vimshottari-dasha-guide',
    title: 'Vimshottari Dasha System Explained: Mahadasha, Antardasha & Timing',
    description: 'Master the Vimshottari Dasha system — learn how Mahadasha and Antardasha periods are calculated, what each planet\'s Dasha means, and how to time life events.',
    date: '2026-11-06',
    author: 'Astra Destiny Editorial Team',
    keywords: ['vimshottari dasha', 'mahadasha', 'antardasha', 'dasha periods', 'vedic timing'],
    readingTime: '12 min',
    category: 'Dashas',
  },
  {
    slug: 'navamsa-d9-chart-marriage',
    title: 'Navamsa (D9) Chart: The Key to Marriage & Soul Purpose',
    description: 'Understand the Navamsa chart — how to calculate D9, what Vargottama planets mean, reading the D9 for marriage, spouse prediction, and dharmic purpose.',
    date: '2026-11-04',
    author: 'Astra Destiny Editorial Team',
    keywords: ['navamsa chart', 'D9 chart', 'vargottama', 'navamsa marriage', 'navamsa spouse'],
    readingTime: '9 min',
    category: 'Divisional Charts',
  },
  {
    slug: 'sade-sati-saturn-transit-survival-guide',
    title: 'Sade Sati: Saturn\'s 7.5-Year Transit — Phases, Effects & Survival Guide',
    description: 'Navigate Sade Sati with confidence — understand the 3 phases of Saturn\'s 7.5-year transit, its effects on each Moon sign, and practical remedies to thrive during this period.',
    date: '2026-11-02',
    author: 'Astra Destiny Editorial Team',
    keywords: ['sade sati', 'saturn transit', 'sade sati remedies', 'shani sade sati', 'sade sati effects'],
    readingTime: '11 min',
    category: 'Transits',
  },
  {
    slug: 'mercury-retrograde-march-2026',
    title: 'Mercury Retrograde in Aries — March 2026: Survival Guide & Vedic Remedies',
    description: 'Mercury retrograde March 2026 in Aries: dates, affected signs, do\'s and don\'ts, shadow periods, and Vedic remedies. Complete guide to surviving Budh Vakri.',
    date: '2026-02-16',
    author: 'Astra Destiny Editorial Team',
    keywords: ['mercury retrograde march 2026', 'mercury retrograde aries', 'budh vakri 2026', 'mercury retrograde dates 2026'],
    readingTime: '7 min',
    category: 'Transits',
  },
  {
    slug: 'solar-eclipse-august-2026',
    title: 'Annular Solar Eclipse August 2026 — Vedic Significance, Sutak & Remedies',
    description: 'Solar eclipse August 12, 2026 in Cancer (Ashlesha nakshatra): Vedic significance, Grahan Sutak timing, do\'s and don\'ts, mantras, and which signs are most affected.',
    date: '2026-08-02',
    author: 'Astra Destiny Editorial Team',
    keywords: ['solar eclipse august 2026', 'surya grahan 2026', 'annular eclipse 2026', 'eclipse ashlesha'],
    readingTime: '6 min',
    category: 'Eclipses',
  },
  {
    slug: 'diwali-2026-lakshmi-puja-muhurat',
    title: 'Diwali 2026 — Lakshmi Puja Muhurat, Puja Vidhi & Complete Guide',
    description: 'Diwali 2026 date, Lakshmi Puja muhurat timing, step-by-step puja vidhi, Dhanteras shopping muhurat, mantras, and regional celebrations across India and Nepal.',
    date: '2026-10-25',
    author: 'Astra Destiny Editorial Team',
    keywords: ['diwali 2026', 'lakshmi puja muhurat 2026', 'diwali date 2026', 'दीपावली 2026', 'dhanteras 2026'],
    readingTime: '8 min',
    category: 'Festivals',
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find(p => p.slug === slug);
}

export interface BlogTranslationMeta {
  title: string;
  description: string;
  readingTime: string;
  category: string;
}

/**
 * Native translations of English posts. A locale URL of a post is indexable only
 * when it has an entry here and a body in `src/content/blog/<locale>/<slug>.tsx`.
 */
export const BLOG_TRANSLATIONS: Partial<Record<SiteLocale, Record<string, BlogTranslationMeta>>> = {
  hi: {
    'what-is-kundli-vedic-birth-chart-guide': {
      title: 'कुंडली क्या है? जन्म कुंडली पढ़ने की पूरी गाइड',
      description: 'जन्म कुंडली क्या होती है, कैसे बनती है, 12 भाव और 9 ग्रह क्या दर्शाते हैं, और अपनी कुंडली कैसे पढ़ें — सरल हिंदी में पूरी जानकारी।',
      readingTime: '8 मिनट',
      category: 'वैदिक मूल बातें',
    },
    'mangal-dosha-complete-guide': {
      title: 'मांगलिक दोष (मंगल दोष): प्रभाव, परिहार और उपाय',
      description: 'मंगल दोष कैसे बनता है, किन भावों से व्यक्ति मांगलिक होता है, शास्त्रीय परिहार (दोष भंग) क्या हैं और विवाह मिलान में इसे कैसे देखें।',
      readingTime: '10 मिनट',
      category: 'दोष',
    },
    'vimshottari-dasha-guide': {
      title: 'विंशोत्तरी दशा: महादशा, अंतर्दशा और समय निर्धारण',
      description: 'विंशोत्तरी दशा कैसे निकाली जाती है, हर ग्रह की महादशा का अर्थ, अंतर्दशा की गणना और दशा से जीवन की घटनाओं का समय कैसे देखें।',
      readingTime: '12 मिनट',
      category: 'दशा',
    },
    'sade-sati-saturn-transit-survival-guide': {
      title: 'शनि की साढ़े साती: तीन चरण, प्रभाव और उपाय',
      description: 'शनि की साढ़े साती के तीन चरण, हर चंद्र राशि पर प्रभाव, ढैय्या से अंतर, और इस दौर को समझदारी से पार करने के व्यावहारिक उपाय।',
      readingTime: '11 मिनट',
      category: 'गोचर',
    },
  },
  es: {
    'what-is-kundli-vedic-birth-chart-guide': {
      title: '¿Qué es una kundli? Guía de la carta astral védica',
      description: 'Qué es la kundli o carta astral védica, por qué tu signo sale distinto al del horóscopo occidental, qué significan las 12 casas y cómo leerla paso a paso.',
      readingTime: '8 min',
      category: 'Fundamentos védicos',
    },
    'sade-sati-saturn-transit-survival-guide': {
      title: 'Sade Sati de Saturno: fases, efectos y cómo atravesarlo',
      description: 'Las tres fases del Sade Sati, por qué se mide desde tu Luna sidérea, cuándo no es negativo, qué es el Dhaiya y consejos prácticos para estos siete años y medio.',
      readingTime: '9 min',
      category: 'Tránsitos',
    },
  },
  pt: {
    'what-is-kundli-vedic-birth-chart-guide': {
      title: 'O que é uma kundli? Guia do mapa astral védico',
      description: 'O que é a kundli (mapa astral védico), por que seu signo muda em relação ao horóscopo ocidental, o que significam as 12 casas e como ler o mapa passo a passo.',
      readingTime: '8 min',
      category: 'Fundamentos védicos',
    },
    'navamsa-d9-chart-marriage': {
      title: 'Navamsa (D9): o mapa védico do casamento e do propósito',
      description: 'Como o Navamsa (D9) é calculado, o que são planetas vargottama, como ler o casamento na sétima casa do D9 e os erros mais comuns na interpretação.',
      readingTime: '9 min',
      category: 'Mapas divisionais',
    },
  },
};

export function blogTranslation(locale: SiteLocale, slug: string): BlogTranslationMeta | undefined {
  return BLOG_TRANSLATIONS[locale]?.[slug];
}

export interface BlogUi {
  blog: string;
  home: string;
  /** Reading-time label; `{t}` is replaced with the duration. */
  read: string;
  aboutHeading: string;
  aboutBody: string;
  ctaHeading: string;
  ctaBody: string;
  topicGuide: string;
  relatedReading: string;
  dateLocale: string;
}

export const BLOG_UI: Partial<Record<SiteLocale, BlogUi>> & { en: BlogUi } = {
  en: {
    blog: 'Blog',
    home: 'Home',
    read: '{t} read',
    aboutHeading: 'About this article',
    aboutBody: 'Educational material only — not a personal reading. Calculations on this site use Lahiri ayanamsa and run in your browser.',
    ctaHeading: 'Try These Tools Free',
    ctaBody: 'All calculations mentioned in this article are available in Astra — free, instant, and private.',
    topicGuide: 'Topic guide:',
    relatedReading: 'Related reading',
    dateLocale: 'en-US',
  },
  hi: {
    blog: 'ब्लॉग',
    home: 'होम',
    read: 'पढ़ने का समय: {t}',
    aboutHeading: 'इस लेख के बारे में',
    aboutBody: 'यह केवल शैक्षिक सामग्री है, व्यक्तिगत भविष्यवाणी नहीं। इस साइट की गणनाएँ लाहिरी अयनांश से आपके ब्राउज़र में होती हैं।',
    ctaHeading: 'ये टूल मुफ्त में आज़माएँ',
    ctaBody: 'इस लेख में बताई गई सभी गणनाएँ Astra पर मुफ्त, तुरंत और निजी रूप से उपलब्ध हैं।',
    topicGuide: 'विषय गाइड:',
    relatedReading: 'संबंधित लेख',
    dateLocale: 'hi-IN',
  },
  es: {
    blog: 'Blog',
    home: 'Inicio',
    read: '{t} de lectura',
    aboutHeading: 'Sobre este artículo',
    aboutBody: 'Material educativo, no una lectura personal. Los cálculos de este sitio usan ayanamsa Lahiri (zodiaco sidéreo) y se hacen en tu navegador.',
    ctaHeading: 'Prueba estas herramientas gratis',
    ctaBody: 'Todos los cálculos de este artículo están disponibles en Astra: gratis, al instante y privados.',
    topicGuide: 'Guía del tema:',
    relatedReading: 'Lecturas relacionadas',
    dateLocale: 'es-ES',
  },
  pt: {
    blog: 'Blog',
    home: 'Início',
    read: '{t} de leitura',
    aboutHeading: 'Sobre este artigo',
    aboutBody: 'Material educativo, não uma leitura pessoal. Os cálculos deste site usam ayanamsa Lahiri (zodíaco sideral) e rodam no seu navegador.',
    ctaHeading: 'Experimente estas ferramentas grátis',
    ctaBody: 'Todos os cálculos citados neste artigo estão disponíveis no Astra: grátis, instantâneos e privados.',
    topicGuide: 'Guia do tema:',
    relatedReading: 'Leituras relacionadas',
    dateLocale: 'pt-BR',
  },
};
