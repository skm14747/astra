import type { SiteLocale } from '@/lib/i18n/locales';
import { DICTS } from '@/lib/i18n/server';

/** Short link labels for tools that have no `related.*` dictionary key. */
const EXTRA_LABELS: Record<string, Record<SiteLocale, string>> = {
  'mangal-dosha': {
    en: 'Mangal Dosha Check', hi: 'मांगलिक दोष जाँच', ne: 'मंगल दोष जाँच', pt: 'Mangal Dosha',
    es: 'Mangal Dosha', ja: 'マンガル・ドーシャ', fr: 'Mangal Dosha', ko: '망글릭 도샤',
  },
  'kaal-sarp-dosha': {
    en: 'Kaal Sarp Dosha', hi: 'काल सर्प दोष', ne: 'काल सर्प दोष', pt: 'Kaal Sarp Dosha',
    es: 'Kaal Sarp Dosha', ja: 'カール・サルプ・ドーシャ', fr: 'Kaal Sarp Dosha', ko: '칼 사르프 도샤',
  },
  navamsa: {
    en: 'Navamsa (D9) Chart', hi: 'नवांश (D9) कुंडली', ne: 'नवांश (D9) कुण्डली', pt: 'Navamsa (D9)',
    es: 'Navamsa (D9)', ja: 'ナヴァムシャ(D9)', fr: 'Navamsa (D9)', ko: '나밤샤(D9)',
  },
  'sade-sati': {
    en: 'Sade Sati Check', hi: 'साढ़े साती जाँच', ne: 'साढे साती जाँच', pt: 'Sade Sati de Saturno',
    es: 'Sade Sati de Saturno', ja: 'サデ・サティ(土星)', fr: 'Sade Sati de Saturne', ko: '사데 사티(토성)',
  },
  choghadiya: {
    en: "Today's Choghadiya", hi: 'आज का चौघड़िया', ne: 'आजको चौघडिया', pt: 'Choghadiya de Hoje',
    es: 'Choghadiya de Hoy', ja: '今日のチョガディヤ', fr: 'Choghadiya du Jour', ko: '오늘의 초가디야',
  },
  hora: {
    en: 'Planetary Hora', hi: 'ग्रह होरा', ne: 'ग्रह होरा', pt: 'Hora Planetária',
    es: 'Hora Planetaria', ja: '惑星ホーラ', fr: 'Hora Planétaire', ko: '행성 호라',
  },
  atmakaraka: {
    en: 'Atmakaraka Calculator', hi: 'आत्मकारक गणना', ne: 'आत्मकारक गणना', pt: 'Atmakaraka',
    es: 'Atmakaraka', ja: 'アートマカーラカ', fr: 'Atmakaraka', ko: '아트마카라카',
  },
  darakaraka: {
    en: 'Darakaraka Calculator', hi: 'दारकारक गणना', ne: 'दारकारक गणना', pt: 'Darakaraka',
    es: 'Darakaraka', ja: 'ダーラカーラカ', fr: 'Darakaraka', ko: '다라카라카',
  },
  upapada: {
    en: 'Upapada Lagna', hi: 'उपपद लग्न', ne: 'उपपद लग्न', pt: 'Upapada Lagna',
    es: 'Upapada Lagna', ja: 'ウパパダ・ラグナ', fr: 'Upapada Lagna', ko: '우파파다 라그나',
  },
  karakamsha: {
    en: 'Karakamsha', hi: 'कारकांश', ne: 'कारकांश', pt: 'Karakamsha',
    es: 'Karakamsha', ja: 'カーラカームシャ', fr: 'Karakamsha', ko: '카라캄샤',
  },
  'arudha-pada': {
    en: 'Arudha Pada', hi: 'आरूढ़ पद', ne: 'आरूढ पद', pt: 'Arudha Pada',
    es: 'Arudha Pada', ja: 'アールーダ・パダ', fr: 'Arudha Pada', ko: '아루다 파다',
  },
  varshphal: {
    en: 'Varshphal (Annual Chart)', hi: 'वर्षफल', ne: 'वर्षफल', pt: 'Varshphal (Revolução Solar)',
    es: 'Varshphal (Revolución Solar)', ja: 'ヴァルシャパラ(年運)', fr: 'Varshphal (Révolution Solaire)', ko: '바르샤팔(연운)',
  },
};

/** Extra natural anchors per target (English paths), so related-link blocks vary their wording. */
export const ANCHOR_VARIANTS: Record<string, Partial<Record<SiteLocale, string[]>>> = {
  '/blog/what-is-kundli-vedic-birth-chart-guide/': { en: ['how to read a Kundli', 'Kundli guide', 'what a birth chart shows', 'Janam Kundli explained'], hi: ['कुंडली कैसे पढ़ें', 'कुंडली गाइड', 'जन्म कुंडली क्या बताती है', 'जन्म कुंडली की पूरी जानकारी'], es: ['cómo leer una kundli', 'guía de la carta astral védica', 'qué muestra la carta védica', 'la kundli explicada'], pt: ['como ler uma kundli', 'guia do mapa astral védico', 'o que o mapa védico mostra', 'a kundli explicada'] },
  '/blog/navamsa-d9-chart-marriage/': { en: ['Navamsa and marriage', 'reading the D9 chart', 'D9 chart guide', 'Navamsa guide'], pt: ['Navamsa e casamento', 'como ler o D9', 'guia do Navamsa', 'o mapa do casamento'] },
  '/blog/mangal-dosha-complete-guide/': { en: ['Mangal Dosha guide', 'Manglik cancellation rules', 'Manglik remedies', 'what Mangal Dosha means'], hi: ['मांगलिक दोष गाइड', 'मंगल दोष के परिहार', 'मंगल दोष के उपाय', 'मांगलिक दोष क्या है'] },
  '/blog/sade-sati-saturn-transit-survival-guide/': { en: ['Sade Sati guide', 'Saturn’s 7.5-year transit', 'Sade Sati phases', 'surviving Sade Sati'], hi: ['साढ़े साती गाइड', 'शनि का साढ़े सात वर्ष का गोचर', 'साढ़े साती के तीन चरण', 'साढ़े साती के उपाय'], es: ['guía del Sade Sati', 'las fases del Sade Sati', 'cómo atravesar el Sade Sati', 'los 7 años y medio de Saturno'] },
  '/blog/vimshottari-dasha-guide/': { en: ['Vimshottari Dasha guide', 'how Mahadasha works', 'Mahadasha and Antardasha', 'dasha timing explained'], hi: ['विंशोत्तरी दशा गाइड', 'महादशा कैसे काम करती है', 'महादशा और अंतर्दशा', 'दशा से समय निर्धारण'] },
  '/blog/mercury-retrograde-march-2026/': { en: ['Mercury retrograde 2026', 'Budh Vakri guide', 'Mercury retrograde survival guide'] },
  '/blog/solar-eclipse-august-2026/': { en: ['August 2026 solar eclipse', 'Surya Grahan 2026', 'eclipse sutak guide'] },
  '/blog/diwali-2026-lakshmi-puja-muhurat/': { en: ['Diwali 2026 muhurat', 'Lakshmi Puja timing', 'Diwali puja guide'] },
  '/astrology/': { en: ['planets in houses', 'planet-in-house meanings', 'house placements explained', 'all 108 placements'] },
  '/nakshatras/': { en: ['the 27 nakshatras', 'nakshatra meanings', 'lunar mansions guide', 'nakshatra guide'] },
  '/astrology/marriage-timing/': { en: ['marriage timing', 'when marriage happens in a chart', 'timing of marriage', 'marriage timing guide'] },
  '/astrology/darakaraka-spouse/': { en: ['Darakaraka and spouse', 'what Darakaraka says about a partner', 'spouse indicator guide'] },
  '/astrology/venus-mars-compatibility/': { en: ['Venus–Mars compatibility', 'Venus and Mars in love', 'Venus–Mars guide'] },
  '/astrology/synastry-aspects/': { en: ['synastry aspects', 'relationship aspects guide', 'reading synastry'] },
  '/vedic/kundli/': { en: ['free Kundli calculator', 'birth chart calculator', 'Janam Kundli', 'your Vedic birth chart'], hi: ['फ्री कुंडली कैलकुलेटर', 'जन्म कुंडली बनाएँ', 'अपनी जन्म कुंडली'] },
  '/vedic/dashas/': { en: ['Dasha calculator', 'Mahadasha dates', 'Vimshottari Dasha calculator', 'your dasha timeline'], hi: ['दशा कैलकुलेटर', 'महादशा तिथियाँ', 'विंशोत्तरी दशा कैलकुलेटर'] },
  '/vedic/shadbala/': { en: ['Shadbala calculator', 'planet strength scores', 'six-fold strength', 'Shadbala strength'] },
  '/vedic/compatibility/': { en: ['Kundli matching', 'Gun Milan calculator', '36-guna matching', 'marriage compatibility check'], hi: ['कुंडली मिलान', 'गुण मिलान कैलकुलेटर', '36 गुण मिलान'] },
  '/vedic/navamsa/': { en: ['Navamsa calculator', 'D9 chart calculator', 'your Navamsa chart'], hi: ['नवमांश कैलकुलेटर', 'D9 कुंडली', 'अपनी नवमांश कुंडली'] },
  '/vedic/nakshatra/': { en: ['nakshatra calculator', 'find your nakshatra', 'birth star analysis'], hi: ['नक्षत्र कैलकुलेटर', 'अपना जन्म नक्षत्र जानें', 'नामाक्षर और नक्षत्र'] },
  '/vedic/divisional/': { en: ['divisional charts', 'Varga chart calculator', 'D1–D60 charts'] },
  '/vedic/yogas/': { en: ['yoga calculator', 'Raj Yoga check', 'yogas in your chart'], hi: ['योग कैलकुलेटर', 'राजयोग जाँच', 'कुंडली के योग'] },
  '/vedic/sade-sati/': { en: ['Sade Sati calculator', 'Saturn’s 7.5-year transit check', 'your Sade Sati dates'], es: ['calculadora de Sade Sati', 'tus fechas de Sade Sati', 'tránsito de Saturno sobre tu Luna'] },
  '/vedic/transits/': { en: ['planetary transits', 'Gochar today', 'transit calculator'], hi: ['ग्रह गोचर', 'आज का गोचर', 'गोचर कैलकुलेटर'] },
  '/vedic/upapada/': { en: ['Upapada Lagna calculator', 'Upapada for marriage', 'UL calculator'] },
  '/vedic/remedies/': { en: ['Vedic remedies', 'remedy suggestions', 'planetary remedies'] },
  '/vedic/panchang/': { en: ['today’s Panchang', 'daily Panchang', 'Tithi today'] },
  '/vedic/muhurta/': { en: ['Muhurta finder', 'auspicious time finder', 'Shubh Muhurat'] },
  '/tools/western/synastry/': { en: ['synastry calculator', 'relationship chart comparison', 'Western synastry'] },
  '/vedic/jaimini/': { en: ['Jaimini calculator', 'Chara Karakas', 'Jaimini Chara Dasha'] },
  '/vedic/darakaraka/': { en: ['find your Darakaraka', 'spouse planet finder', 'Darakaraka meaning'] },
  '/vedic/atmakaraka/': { en: ['find your Atmakaraka', 'soul planet finder', 'Atmakaraka meaning'] },
  '/tools/numerology/': { en: ['numerology calculator', 'numerology tools', 'free numerology reading'] },
  '/tools/numerology/life-path/': { en: ['life path number', 'life path calculator', 'your life path'] },
  '/tools/numerology/destiny-number/': { en: ['destiny number', 'expression number calculator', 'name numerology'] },
  '/tools/numerology/personal-year/': { en: ['personal year number', 'numerology year forecast', 'your personal year'] },
  '/tools/numerology/lo-shu-grid/': { en: ['Lo Shu grid', 'Lo Shu square', 'missing numbers grid'] },
  '/matrix/compatibility/': { en: ['Matrix compatibility', 'Destiny Matrix match', 'couple matrix'] },
};

const MATRIX_DICT_KEYS: Record<string, string> = {
  chart: 'related.matrixChart',
  health: 'related.matrixHealth',
  timeline: 'related.matrixTimeline',
  compatibility: 'related.matrixCompat',
};

/** Localized short anchor for a tool path, or null when no native label exists. */
export function toolAnchor(locale: SiteLocale, path: string): string | null {
  const parts = path.split('/').filter(Boolean);
  if (parts[0] === 'vedic' && parts[1]) {
    return EXTRA_LABELS[parts[1]]?.[locale] ?? DICTS[locale][`related.${parts[1]}`] ?? null;
  }
  if (parts[0] === 'matrix' && parts[1]) {
    const key = MATRIX_DICT_KEYS[parts[1]];
    return key ? DICTS[locale][key] ?? null : null;
  }
  return null;
}
