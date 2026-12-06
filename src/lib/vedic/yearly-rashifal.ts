/**
 * Yearly rashifal from the slow-planet transits of a calendar year.
 *
 * Scans the year day by day for the sidereal (Lahiri) signs of Jupiter, Saturn
 * and Rahu (mean node, as in the Kundli engine; Ketu is opposite), refines each
 * sign change to the minute, and scores every month per Moon sign.
 */
import { findNextLunarEclipse, findNextSolarEclipse, getMeanLunarNode, getTropicalLongitude, getTropicalMoonLongitude, getTropicalSunLongitude } from '../astronomy/engine';
import { getAyanamsa, toSidereal } from '../astronomy/ayanamsa';

import { RASHIFAL_YEAR } from './rashi-slugs';

export { RASHIFAL_YEAR };

export type SlowPlanet = 'Jupiter' | 'Saturn' | 'Rahu';

export interface SignSpan {
  rashi: number;
  start: Date;
  end: Date;
}

export interface YearEclipse {
  type: 'solar' | 'lunar';
  kind: string;
  date: Date;
  rashi: number;
}

export interface YearTransits {
  year: number;
  spans: Record<SlowPlanet, SignSpan[]>;
  eclipses: YearEclipse[];
}

const IST_OFFSET_MS = 5.5 * 3_600_000;
/** Midnight IST at the start of a day, as a UTC instant. */
const istMidnight = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d) - IST_OFFSET_MS);

function siderealLon(planet: SlowPlanet | 'Sun' | 'Moon', at: Date): number {
  const trop =
    planet === 'Rahu' ? getMeanLunarNode(at)
      : planet === 'Moon' ? getTropicalMoonLongitude(at)
        : planet === 'Sun' ? getTropicalSunLongitude(at)
          : getTropicalLongitude(planet, at);
  return toSidereal(trop, getAyanamsa(at, 'lahiri'));
}

const rashiAt = (planet: SlowPlanet, at: Date) => Math.floor(siderealLon(planet, at) / 30) % 12;

function refine(planet: SlowPlanet, lo: number, hi: number, fromRashi: number): Date {
  while (hi - lo > 60_000) {
    const mid = (lo + hi) / 2;
    if (rashiAt(planet, new Date(mid)) === fromRashi) lo = mid;
    else hi = mid;
  }
  return new Date(hi);
}

function scanSpans(planet: SlowPlanet, year: number): SignSpan[] {
  const start = istMidnight(year, 0, 1);
  const end = istMidnight(year + 1, 0, 1);
  const spans: SignSpan[] = [];
  let current = rashiAt(planet, start);
  let spanStart = start;
  for (let t = start.getTime() + 86_400_000; t <= end.getTime(); t += 86_400_000) {
    const r = rashiAt(planet, new Date(t));
    if (r === current) continue;
    const at = refine(planet, t - 86_400_000, t, current);
    spans.push({ rashi: current, start: spanStart, end: at });
    current = r;
    spanStart = at;
  }
  spans.push({ rashi: current, start: spanStart, end });
  return spans;
}

function yearEclipses(year: number): YearEclipse[] {
  const start = istMidnight(year, 0, 1);
  const end = istMidnight(year + 1, 0, 1);
  const out: YearEclipse[] = [];
  for (const find of [findNextSolarEclipse, findNextLunarEclipse]) {
    let from = start;
    for (let guard = 0; guard < 6; guard++) {
      const e = find(from);
      if (!e || e.date >= end) break;
      const body = e.type === 'solar' ? 'Sun' : 'Moon';
      out.push({ type: e.type, kind: e.kind, date: e.date, rashi: Math.floor(siderealLon(body, e.date) / 30) % 12 });
      from = new Date(e.date.getTime() + 86_400_000);
    }
  }
  return out.sort((a, b) => a.date.getTime() - b.date.getTime());
}

let cached: YearTransits | null = null;

export function yearTransits(): YearTransits {
  if (cached) return cached;
  const year = RASHIFAL_YEAR;
  cached = {
    year,
    spans: { Jupiter: scanSpans('Jupiter', year), Saturn: scanSpans('Saturn', year), Rahu: scanSpans('Rahu', year) },
    eclipses: yearEclipses(year),
  };
  return cached;
}

export const houseFrom = (rashi: number, planetRashi: number) => ((planetRashi - rashi + 12) % 12) + 1;
export const ketuRashi = (rahuRashi: number) => (rahuRashi + 6) % 12;

const JUPITER_GOOD = new Set([2, 5, 7, 9, 11]);
const MALEFIC_GOOD = new Set([3, 6, 11]);
const SADE_SATI = new Set([12, 1, 2]);
const DHAIYA = new Set([4, 8]);

export const jupiterFavourable = (house: number) => JUPITER_GOOD.has(house);
export const maleficFavourable = (house: number) => MALEFIC_GOOD.has(house);
export const inSadeSati = (house: number) => SADE_SATI.has(house);
export const inDhaiya = (house: number) => DHAIYA.has(house);

function signAt(spans: SignSpan[], at: Date): number {
  return (spans.find((s) => at >= s.start && at < s.end) ?? spans[spans.length - 1]).rashi;
}

export interface MonthOutlook {
  month: number;
  score: number;
  jupiterHouse: number;
  saturnHouse: number;
  rahuHouse: number;
}

export interface SignYear {
  rashi: number;
  months: MonthOutlook[];
  /** 1–5, average of the monthly scores. */
  overall: number;
  bestMonths: number[];
  hardMonths: number[];
  sadeSati: boolean;
  dhaiya: boolean;
}

/** Monthly 1–5 rating at mid-month: Jupiter ±1, Saturn ±1, Rahu ±1 around a neutral 3. */
export function signYear(t: YearTransits, rashi: number): SignYear {
  const months: MonthOutlook[] = [];
  for (let m = 0; m < 12; m++) {
    const mid = istMidnight(t.year, m, 15);
    const jupiterHouse = houseFrom(rashi, signAt(t.spans.Jupiter, mid));
    const saturnHouse = houseFrom(rashi, signAt(t.spans.Saturn, mid));
    const rahuHouse = houseFrom(rashi, signAt(t.spans.Rahu, mid));
    let score = 3;
    score += jupiterFavourable(jupiterHouse) ? 1 : [6, 8, 12].includes(jupiterHouse) ? -1 : 0;
    score += maleficFavourable(saturnHouse) ? 1 : inSadeSati(saturnHouse) || inDhaiya(saturnHouse) ? -1 : 0;
    score += maleficFavourable(rahuHouse) ? 1 : [1, 7, 8, 12].includes(rahuHouse) ? -1 : 0;
    months.push({ month: m, score: Math.min(5, Math.max(1, score)), jupiterHouse, saturnHouse, rahuHouse });
  }
  const avg = months.reduce((a, b) => a + b.score, 0) / 12;
  const max = Math.max(...months.map((x) => x.score));
  const min = Math.min(...months.map((x) => x.score));
  const saturnHouses = t.spans.Saturn.map((s) => houseFrom(rashi, s.rashi));
  return {
    rashi,
    months,
    overall: Math.round(avg),
    bestMonths: max > min ? months.filter((x) => x.score === max).map((x) => x.month) : [],
    hardMonths: max > min ? months.filter((x) => x.score === min).map((x) => x.month) : [],
    sadeSati: saturnHouses.some(inSadeSati),
    dhaiya: saturnHouses.some(inDhaiya),
  };
}
