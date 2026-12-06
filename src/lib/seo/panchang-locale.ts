import type { Metadata } from 'next';
import type { SiteLocale } from '@/lib/i18n/locales';
import { getNakshatraName, getWeekdayName } from '@/lib/vedic/domain-i18n';

/**
 * Locales whose Panchang date/month pages have native metadata, body text and
 * local timings, and are therefore indexable.
 */
export const PANCHANG_DATE_LOCALES: readonly SiteLocale[] = ['en', 'ne', 'hi'];

export interface PanchangPlace {
  observer: { latitude: number; longitude: number };
  timeZone: string;
}

const DELHI: PanchangPlace = { observer: { latitude: 28.6139, longitude: 77.209 }, timeZone: 'Asia/Kolkata' };
const KATHMANDU: PanchangPlace = { observer: { latitude: 27.7172, longitude: 85.324 }, timeZone: 'Asia/Kathmandu' };

export function panchangPlace(locale: SiteLocale): PanchangPlace {
  return locale === 'ne' ? KATHMANDU : DELHI;
}

const INDEX_ROBOTS = {
  index: true,
  follow: true,
  googleBot: { index: true, follow: true, 'max-image-preview': 'large' as const, 'max-snippet': -1 },
};

/** Self-canonical; indexable with reciprocal hreflang only for PANCHANG_DATE_LOCALES. */
export function panchangSeo(path: string, locale: SiteLocale): Pick<Metadata, 'alternates' | 'robots'> {
  const canonical = locale === 'en' ? path : `/${locale}${path}`;
  if (!PANCHANG_DATE_LOCALES.includes(locale)) {
    return { alternates: { canonical }, robots: { index: false, follow: true } };
  }
  const languages: Record<string, string> = {};
  for (const l of PANCHANG_DATE_LOCALES) languages[l] = l === 'en' ? path : `/${l}${path}`;
  languages['x-default'] = path;
  return { alternates: { canonical, languages }, robots: INDEX_ROBOTS };
}

const DEVANAGARI_DIGITS = '०१२३४५६७८९';
export const toDevanagariDigits = (v: string | number) => String(v).replace(/\d/g, (d) => DEVANAGARI_DIGITS[+d]);

export const NE_MONTHS = [
  'जनवरी', 'फेब्रुअरी', 'मार्च', 'अप्रिल', 'मे', 'जुन',
  'जुलाई', 'अगस्ट', 'सेप्टेम्बर', 'अक्टोबर', 'नोभेम्बर', 'डिसेम्बर',
];

const NE_TITHI_BASE = [
  'प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पञ्चमी', 'षष्ठी', 'सप्तमी',
  'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी',
];

/** Tithi index 0–29 (0 = Shukla Pratipada, 14 = Purnima, 29 = Amavasya). */
export function neTithiName(index: number): string {
  if (index === 14) return 'पूर्णिमा';
  if (index === 29) return 'औंसी';
  const paksha = index < 15 ? 'शुक्ल' : 'कृष्ण';
  return `${paksha} ${NE_TITHI_BASE[index % 15]}`;
}

export const neNakshatraName = (index: number) => getNakshatraName(index, 'ne');
export const neWeekdayName = (index: number) => getWeekdayName(index, 'ne');

/** `०६:५२` style 24-hour time in the place's zone. */
export function neTime(d: Date | null, timeZone: string): string {
  if (!d) return '—';
  const t = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
  return toDevanagariDigits(t);
}

/** `06:52` style 24-hour time in the place's zone. */
export function hiTime(d: Date | null, timeZone: string): string {
  if (!d) return '—';
  return new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
}
