import type { ReactNode } from 'react';
import type { SiteLocale } from '@/lib/i18n/locales';
import { isIndexable } from '@/lib/seo/page-graph';

/**
 * Contextual links from editorial prose to the page that owns a term.
 * Terms are specific enough that every mention is about the target page;
 * generic words ("transits", "remedies", "longevity") are left out on purpose.
 * Within a target, list longer phrases first.
 */
const TERMS: Partial<Record<SiteLocale, readonly (readonly [string, string])[]>> = {
  en: [
    ['Vimshottari dasha', '/vedic/dashas/'],
    ['mahadasha', '/vedic/dashas/'],
    ['Sade Sati', '/vedic/sade-sati/'],
    ['Navamsa', '/vedic/navamsa/'],
    ['Navamsha', '/vedic/navamsa/'],
    ['Ashtakavarga', '/vedic/ashtakavarga/'],
    ['Shadbala', '/vedic/shadbala/'],
    ['Mangal Dosha', '/vedic/mangal-dosha/'],
    ['Manglik', '/vedic/mangal-dosha/'],
    ['Kaal Sarp', '/vedic/kaal-sarp-dosha/'],
    ['Gajakesari', '/vedic/yogas/'],
    ['Raja Yoga', '/vedic/yogas/'],
    ['Dhana Yoga', '/vedic/yogas/'],
    ['Darakaraka', '/vedic/darakaraka/'],
    ['Atmakaraka', '/vedic/atmakaraka/'],
    ['Upapada', '/vedic/upapada/'],
    ['Karakamsha', '/vedic/karakamsha/'],
    ['Arudha Pada', '/vedic/arudha-pada/'],
    ['Chara Karakas', '/vedic/jaimini/'],
    ['Chara Dasha', '/vedic/jaimini/'],
    ['Dasamsa', '/vedic/career/'],
    ['Indu Lagna', '/vedic/wealth/'],
    ['Bhrigu Bindu', '/vedic/nadi/'],
    ['Varshaphal', '/vedic/varshphal/'],
    ['Varshphal', '/vedic/varshphal/'],
    ['Kundli Milan', '/vedic/compatibility/'],
    ['kundli matching', '/vedic/compatibility/'],
    ['guna milan', '/vedic/compatibility/'],
    ['gun milan', '/vedic/compatibility/'],
    ['muhurta', '/vedic/muhurta/'],
    ['muhurat', '/vedic/muhurta/'],
    ['Choghadiya', '/vedic/choghadiya/'],
    ['marriage timing', '/astrology/marriage-timing/'],
    ['Matrix of Destiny', '/matrix/chart/'],
  ],
  hi: [
    ['विंशोत्तरी', '/vedic/dashas/'],
    ['महादशा', '/vedic/dashas/'],
    ['साढ़े साती', '/vedic/sade-sati/'],
    ['गोचर', '/vedic/transits/'],
    ['मंगल दोष', '/vedic/mangal-dosha/'],
    ['मांगलिक', '/vedic/mangal-dosha/'],
    ['कालसर्प', '/vedic/kaal-sarp-dosha/'],
    ['काल सर्प', '/vedic/kaal-sarp-dosha/'],
    ['कुंडली मिलान', '/vedic/compatibility/'],
    ['गुण मिलान', '/vedic/compatibility/'],
    ['नवांश', '/vedic/navamsa/'],
    ['वर्षफल', '/vedic/varshphal/'],
    ['चौघड़िया', '/vedic/choghadiya/'],
    ['राजयोग', '/vedic/yogas/'],
  ],
};

const WORD = '[\\p{L}\\p{M}\\p{N}-]';

function pattern(term: string): RegExp {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?<!${WORD})${escaped}(?!${WORD})`, 'iu');
}

const COMPILED = Object.fromEntries(
  Object.entries(TERMS).map(([locale, terms]) => [locale, terms!.map(([term, path]) => ({ re: pattern(term), path }))]),
) as Partial<Record<SiteLocale, { re: RegExp; path: string }[]>>;

export type ProseLinker = (text: string) => ReactNode;

/**
 * Returns a function that links the first mention of each term across all the
 * prose it is given, in render order. Use one linker per page so each target is
 * linked once and the page stays under `max` contextual links.
 */
export function createProseLinker(
  locale: SiteLocale,
  selfPath: string,
  { max = 4, skip = [] }: { max?: number; skip?: readonly string[] } = {},
): ProseLinker {
  const terms = (COMPILED[locale] ?? []).filter((t) => isIndexable(locale, t.path));
  const used = new Set<string>([selfPath, ...skip]);
  let count = 0;

  return function link(text: string): ReactNode {
    const out: ReactNode[] = [];
    let rest = text;
    while (count < max) {
      let best: { index: number; match: string; path: string } | null = null;
      for (const t of terms) {
        if (used.has(t.path)) continue;
        const m = t.re.exec(rest);
        if (m && (!best || m.index < best.index)) best = { index: m.index, match: m[0], path: t.path };
      }
      if (!best) break;
      used.add(best.path);
      count++;
      out.push(rest.slice(0, best.index));
      out.push(
        <a
          key={`${best.path}-${count}`}
          href={locale === 'en' ? best.path : `/${locale}${best.path}`}
          className="text-violet-400 hover:text-violet-300 underline-offset-2 hover:underline"
        >
          {best.match}
        </a>,
      );
      rest = rest.slice(best.index + best.match.length);
    }
    if (out.length === 0) return text;
    out.push(rest);
    return out;
  };
}
