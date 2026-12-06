import type { SiteLocale } from './locales';
import { en, type TranslationKey } from './en';
import { hi } from './hi';
import { ne } from './ne';
import { pt } from './pt';
import { es } from './es';
import { ja } from './ja';
import { fr } from './fr';
import { ko } from './ko';

export const DICTS: Record<SiteLocale, Record<string, string>> = { en, hi, ne, pt, es, ja, fr, ko };

/** Translation lookup for Server Components (no settings context). */
export function serverT(locale: SiteLocale) {
  return (key: TranslationKey): string => DICTS[locale]?.[key] ?? DICTS.en[key] ?? key;
}
