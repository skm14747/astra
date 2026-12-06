/**
 * Localizes English strings produced by calculation engines and page constants.
 *
 * An English source dictionary maps short keys to English text or templates.
 * Placeholders are typed by their first letter:
 *   {p…} planet name   {s…} sign name   {l…} comma-separated planet list
 *   {k…} nakshatra     {o…} ordinal ("4th" → 4)   {x…} free text (localized recursively)
 *   anything else      number
 * `localize(text, lang)` recognises the English output (exact or template match)
 * and re-renders it with the locale template; unknown text is returned unchanged.
 */
import type { Lang } from '@/lib/vedic/types';
import { getPlanetName, getRashiNameByKey, getNakshatraName } from '@/lib/vedic/domain-i18n';
import { NAKSHATRA_NAMES, RASHI_NAMES } from '@/lib/vedic/constants';

export type EngineParams = Record<string, string | number>;

const PLANETS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu', 'Ascendant'];
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const alt = (xs: readonly string[]) => [...xs].sort((a, b) => b.length - a.length).map(esc).join('|');
const PLANET_RE = alt(PLANETS);
const PIECE: Record<string, string> = {
  p: `(${PLANET_RE})`,
  s: `(${alt(RASHI_NAMES)})`,
  l: `((?:${PLANET_RE})(?:, (?:${PLANET_RE}))*)`,
  k: `(${alt(NAKSHATRA_NAMES)})`,
  o: '(\\d+)(?:st|nd|rd|th)',
  x: '(.+?)',
};
const NUMBER = '(-?\\d+(?:\\.\\d+)?)';
const PLACEHOLDER = /\{([a-z][a-z0-9]*)\}/g;
const LIST_SEP: Partial<Record<Lang, string>> = { ja: '、' };

interface Compiled<K> {
  key: K;
  re: RegExp;
  names: string[];
  literal: number;
}

export function createEngine<K extends string>(en: Record<K, string>, dicts: Partial<Record<Lang, Record<K, string>>>) {
  let exact: Map<string, K> | null = null;
  let templates: Compiled<K>[] = [];

  function compile() {
    exact = new Map();
    templates = [];
    for (const key of Object.keys(en) as K[]) {
      const src = en[key];
      const names: string[] = [];
      if (!PLACEHOLDER.test(src)) {
        exact.set(src, key);
        continue;
      }
      PLACEHOLDER.lastIndex = 0;
      let pattern = '';
      let last = 0;
      let literal = 0;
      for (const m of src.matchAll(PLACEHOLDER)) {
        const lit = src.slice(last, m.index);
        pattern += esc(lit);
        literal += lit.length;
        pattern += PIECE[m[1][0]] ?? NUMBER;
        names.push(m[1]);
        last = m.index! + m[0].length;
      }
      const tail = src.slice(last);
      pattern += esc(tail);
      literal += tail.length;
      templates.push({ key, re: new RegExp(`^${pattern}$`), names, literal });
    }
    templates.sort((a, b) => b.literal - a.literal);
  }

  function value(name: string, raw: string, lang: Lang): string {
    switch (name[0]) {
      case 'p':
        return getPlanetName(raw, lang);
      case 's':
        return getRashiNameByKey(raw, lang);
      case 'l':
        return raw.split(', ').map((p) => getPlanetName(p, lang)).join(LIST_SEP[lang] ?? ', ');
      case 'k': {
        const i = (NAKSHATRA_NAMES as readonly string[]).indexOf(raw);
        return i === -1 ? raw : getNakshatraName(i, lang);
      }
      case 'x': {
        const whole = localize(raw, lang);
        if (whole !== raw || !raw.includes(', ')) return whole;
        return raw.split(', ').map((part) => localize(part, lang)).join(LIST_SEP[lang] ?? ', ');
      }
      default:
        return raw;
    }
  }

  function fill(template: string, params: EngineParams, lang: Lang, raw: boolean): string {
    return template.replace(PLACEHOLDER, (m, name: string) => {
      if (!(name in params)) return m;
      const v = String(params[name]);
      return raw ? v : value(name, v, lang);
    });
  }

  function t(key: K, lang: Lang, params?: EngineParams): string {
    const template = dicts[lang]?.[key] ?? en[key];
    if (!params) return template;
    return lang === 'en' ? fill(template, params, lang, true) : fill(template, params, lang, false);
  }

  function localize(text: string | undefined | null, lang: Lang): string {
    if (!text) return text ?? '';
    if (lang === 'en' || !dicts[lang]) return text;
    if (!exact) compile();
    const hit = exact!.get(text);
    if (hit) return dicts[lang]![hit] ?? text;
    for (const c of templates) {
      const m = c.re.exec(text);
      if (!m) continue;
      const params: EngineParams = {};
      c.names.forEach((n, i) => (params[n] = m[i + 1]));
      return t(c.key, lang, params);
    }
    return text;
  }

  return { t, localize, en };
}
