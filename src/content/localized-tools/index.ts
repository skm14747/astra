import type { SiteLocale } from '@/lib/i18n/locales';
import { hiTools } from './hi';
import { neTools } from './ne';
import { ptTools } from './pt';
import { esTools } from './es';
import { jaTools } from './ja';
import { frTools } from './fr';
import { koTools } from './ko';

export interface LocalizedFaq {
  question: string;
  answer: string;
}

/**
 * Native-language copy for a tool page. Keys are tool keys:
 * Vedic slug (`sade-sati`), `matrix/chart`, `numerology/life-path`, `western/synastry`.
 * Title/description fall back to `VEDIC_SEO_LOCALES`; intro falls back to the publisher guide.
 */
export interface LocalizedToolCopy {
  title?: string;
  description?: string;
  /** Page H1. Falls back to the localized title. */
  heading?: string;
  introHeading?: string;
  intro?: string[];
  faqs?: LocalizedFaq[];
}

export type LocalizedToolMap = Record<string, LocalizedToolCopy>;

export const LOCALIZED_TOOLS: Partial<Record<SiteLocale, LocalizedToolMap>> = {
  hi: hiTools,
  ne: neTools,
  pt: ptTools,
  es: esTools,
  ja: jaTools,
  fr: frTools,
  ko: koTools,
};

/** Locales whose drafts cannot count as fully localized until a native speaker signs off. */
export const NATIVE_REVIEW_REQUIRED: readonly SiteLocale[] = ['ja', 'ko', 'fr', 'ne'];

/** Tool keys a native reviewer has approved, per locale. */
export const NATIVE_REVIEWED: Partial<Record<SiteLocale, readonly string[]>> = {};

/** Fixed strings around localized tool copy (FAQ heading, calculation honesty notes). */
export const LOCALIZED_TOOL_UI: Record<SiteLocale, { faqHeading: string; vedicNote: string; matrixNote: string }> = {
  en: {
    faqHeading: 'Frequently asked questions',
    vedicNote: 'Planetary positions use astronomy-engine (VSOP87 / modern lunar models) with Lahiri Ayanamsa by default. Calculations run in your browser.',
    matrixNote: 'Matrix of Destiny math runs entirely in your browser from your birth date. No birth data is uploaded.',
  },
  hi: {
    faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
    vedicNote: 'ग्रह स्थितियाँ astronomy-engine (VSOP87 और आधुनिक चंद्र मॉडल) से निकाली जाती हैं और डिफ़ॉल्ट रूप से लाहिरी अयनांश लागू होता है। सारी गणना आपके ब्राउज़र में होती है।',
    matrixNote: 'डेस्टिनी मैट्रिक्स की गणना आपकी जन्म तिथि से पूरी तरह आपके ब्राउज़र में होती है। कोई जन्म विवरण सर्वर पर नहीं भेजा जाता।',
  },
  ne: {
    faqHeading: 'प्रायः सोधिने प्रश्नहरू',
    vedicNote: 'ग्रहको स्थिति astronomy-engine (VSOP87 र आधुनिक चन्द्र मोडेल) बाट निकालिन्छ र पूर्वनिर्धारित रूपमा लाहिरी अयनांश प्रयोग हुन्छ। सबै गणना तपाईंको ब्राउजरमै हुन्छ।',
    matrixNote: 'डेस्टिनी म्याट्रिक्सको गणना तपाईंको जन्म मितिबाट ब्राउजरमै हुन्छ। जन्म विवरण कुनै सर्भरमा पठाइँदैन।',
  },
  pt: {
    faqHeading: 'Perguntas frequentes',
    vedicNote: 'As posições planetárias vêm do astronomy-engine (VSOP87 e modelos lunares modernos), com ayanamsa Lahiri por padrão. Os cálculos rodam no seu navegador.',
    matrixNote: 'O cálculo da Matriz do Destino roda inteiramente no seu navegador a partir da data de nascimento. Nenhum dado é enviado.',
  },
  es: {
    faqHeading: 'Preguntas frecuentes',
    vedicNote: 'Las posiciones planetarias provienen de astronomy-engine (VSOP87 y modelos lunares modernos), con ayanamsa Lahiri por defecto. Los cálculos se hacen en tu navegador.',
    matrixNote: 'El cálculo de la Matriz del Destino se hace por completo en tu navegador a partir de tu fecha de nacimiento. No se envía ningún dato.',
  },
  ja: {
    faqHeading: 'よくある質問',
    vedicNote: '惑星位置は astronomy-engine(VSOP87・最新の月理論)で計算し、既定ではラヒリ・アヤナムシャを適用します。計算はすべてブラウザ内で行われます。',
    matrixNote: '運命のマトリックスの計算は生年月日からブラウザ内だけで行われ、データは送信されません。',
  },
  fr: {
    faqHeading: 'Questions fréquentes',
    vedicNote: 'Les positions planétaires proviennent d’astronomy-engine (VSOP87 et modèles lunaires modernes), avec l’ayanamsa Lahiri par défaut. Les calculs s’effectuent dans votre navigateur.',
    matrixNote: 'Le calcul de la Matrice du Destin s’effectue entièrement dans votre navigateur à partir de votre date de naissance. Aucune donnée n’est envoyée.',
  },
  ko: {
    faqHeading: '자주 묻는 질문',
    vedicNote: '행성 위치는 astronomy-engine(VSOP87·현대 달 이론)으로 계산하며 기본값으로 라히리 아야남샤를 적용합니다. 모든 계산은 브라우저에서 이루어집니다.',
    matrixNote: '운명 매트릭스 계산은 생년월일만으로 브라우저 안에서 이루어지며 데이터는 전송되지 않습니다.',
  },
};

export function localizedTool(locale: SiteLocale, key: string): LocalizedToolCopy | undefined {
  return LOCALIZED_TOOLS[locale]?.[key];
}
