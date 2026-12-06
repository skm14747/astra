/**
 * Vivah (wedding) muhurat calendar for a year, for Delhi.
 *
 * A moment qualifies when the Moon is in a classical marriage nakshatra, the
 * tithi is not Rikta (4, 9, 14) or Amavasya, and Bhadra (Vishti karana) is not
 * running. Whole periods are excluded: Kharmas (Sun in Dhanu or Meena),
 * Chaturmas (Devshayani to Devuthani Ekadashi), Holashtak, combust Jupiter or
 * Venus, and Tuesdays. Lunar months are amanta, named from the Sun's sign at
 * the preceding new moon. Lagna shuddhi and the couple's own charts are not
 * considered.
 */
import { getPlanetEcliptic, getSunrise, getTropicalMoonLongitude, getTropicalSunLongitude } from '../astronomy/engine';
import { getAyanamsa } from '../astronomy/ayanamsa';

import { VIVAH_YEAR } from './vivah-year';

export { VIVAH_YEAR };

const DELHI = { latitude: 28.6139, longitude: 77.209 };
const IST_OFFSET_MS = 5.5 * 3_600_000;
const DAY = 86_400_000;
const STEP = 10 * 60_000;
const MIN_WINDOW = 30 * 60_000;

/** Rohini, Mrigashira, Magha, Uttara Phalguni, Hasta, Swati, Anuradha, Mula, Uttara Ashadha, Uttara Bhadrapada, Revati. */
export const VIVAH_NAKSHATRAS = new Set([3, 4, 9, 11, 12, 14, 16, 18, 20, 25, 26]);
const RIKTA = new Set([4, 9, 14]);
const JUPITER_COMBUST_ORB = 11;
const VENUS_COMBUST_ORB = 10;
const MASA = { ashadha: 3, kartika: 7, phalguna: 11 };

const norm = (x: number) => ((x % 360) + 360) % 360;
const istMidnight = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d) - IST_OFFSET_MS);

function elongation(at: Date): number {
  return norm(getTropicalMoonLongitude(at) - getTropicalSunLongitude(at));
}

function sunRashi(at: Date): number {
  return Math.floor(norm(getTropicalSunLongitude(at) - getAyanamsa(at, 'lahiri')) / 30);
}

/** New moons (elongation crossing 0°) between two instants. */
function newMoons(from: Date, to: Date): Date[] {
  const out: Date[] = [];
  let prev = elongation(from);
  for (let t = from.getTime() + DAY / 4; t <= to.getTime(); t += DAY / 4) {
    const e = elongation(new Date(t));
    if (e < prev) {
      let lo = t - DAY / 4;
      let hi = t;
      while (hi - lo > 60_000) {
        const mid = (lo + hi) / 2;
        if (elongation(new Date(mid)) > 180) lo = mid;
        else hi = mid;
      }
      out.push(new Date(hi));
    }
    prev = e;
  }
  return out;
}

export type ExclusionReason = 'kharmas' | 'chaturmas' | 'holashtak' | 'guru-asta' | 'shukra-asta';

export interface VivahWindow {
  start: Date;
  end: Date;
  nakshatras: number[];
  /** 0–29 */
  tithis: number[];
}

export interface VivahDay {
  /** YYYY-MM-DD (IST civil date of the sunrise that starts the Hindu day). */
  date: string;
  weekday: number;
  windows: VivahWindow[];
}

export interface VivahYear {
  year: number;
  days: VivahDay[];
  /** Per month (0–11): exclusion reasons that blocked most of the month, in order of days blocked. */
  monthBlocks: ExclusionReason[][];
  /** First and last blocked Hindu days (IST dates, YYYY-MM-DD). */
  periods: Record<ExclusionReason, { first: string; last: string }[]>;
  /** Observed (udaya tithi) dates, YYYY-MM-DD. */
  devshayani: string | null;
  devuthani: string | null;
}

interface MonthInfo {
  start: Date;
  masa: number;
  adhika: boolean;
}

function lunarMonths(year: number): MonthInfo[] {
  const nms = newMoons(istMidnight(year - 1, 10, 1), istMidnight(year + 1, 2, 1));
  return nms.map((start, i) => {
    const rashi = sunRashi(start);
    const nextRashi = i + 1 < nms.length ? sunRashi(nms[i + 1]) : (rashi + 1) % 12;
    return { start, masa: (rashi + 1) % 12, adhika: rashi === nextRashi };
  });
}

function monthAt(months: MonthInfo[], at: Date): MonthInfo {
  let m = months[0];
  for (const x of months) if (x.start <= at) m = x;
  return m;
}

/** Ordinal position inside the year's lunar calendar: masa*30 + tithi, comparable across months. */
function lunarPosition(months: MonthInfo[], at: Date, tithi: number): number {
  const m = monthAt(months, at);
  return m.adhika ? -1 : m.masa * 30 + tithi;
}

const CHATURMAS_START = MASA.ashadha * 30 + 10;
const CHATURMAS_END = MASA.kartika * 30 + 10;
const HOLASHTAK_START = MASA.phalguna * 30 + 7;
const HOLASHTAK_END = MASA.phalguna * 30 + 14;

function blockAt(months: MonthInfo[], at: Date, tithi: number, sunLon: number): ExclusionReason | null {
  const pos = lunarPosition(months, at, tithi);
  const rashi = Math.floor(norm(sunLon - getAyanamsa(at, 'lahiri')) / 30);
  if (rashi === 8 || rashi === 11) return 'kharmas';
  if (pos >= CHATURMAS_START && pos <= CHATURMAS_END) return 'chaturmas';
  if (pos >= HOLASHTAK_START && pos <= HOLASHTAK_END) return 'holashtak';
  const sep = (planet: string) => {
    const d = Math.abs(norm(getPlanetEcliptic(planet, at).lon - sunLon));
    return Math.min(d, 360 - d);
  };
  if (sep('Jupiter') < JUPITER_COMBUST_ORB) return 'guru-asta';
  if (sep('Venus') < VENUS_COMBUST_ORB) return 'shukra-asta';
  return null;
}

const isVishti = (elong: number) => {
  const k = Math.floor(elong / 6);
  return k >= 1 && k <= 56 && (k - 1) % 7 === 6;
};

function istDate(d: Date): string {
  return new Date(d.getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);
}

function findTithiStart(months: MonthInfo[], year: number, masa: number, tithi: number): Date | null {
  const from = istMidnight(year, 0, 1).getTime() - 20 * DAY;
  const m = months.find((x) => x.masa === masa && !x.adhika && x.start.getTime() >= from);
  if (!m) return null;
  let t = m.start.getTime();
  const end = t + 31 * DAY;
  for (; t < end; t += STEP) if (Math.floor(elongation(new Date(t)) / 12) === tithi) return new Date(t);
  return null;
}

/** Civil date of the first sunrise at which the tithi starting at `start` is running. */
function udayaDate(start: Date | null): string | null {
  if (!start) return null;
  const tithi = Math.floor(elongation(start) / 12);
  for (let k = 0; k < 3; k++) {
    const civil = new Date(start.getTime() + IST_OFFSET_MS + k * DAY);
    const sunrise = getSunrise(new Date(Date.UTC(civil.getUTCFullYear(), civil.getUTCMonth(), civil.getUTCDate(), 0, 30)), DELHI);
    if (sunrise && sunrise >= start && Math.floor(elongation(sunrise) / 12) === tithi) return istDate(sunrise);
  }
  return istDate(start);
}

let cached: VivahYear | null = null;

export function vivahYear(): VivahYear {
  if (cached) return cached;
  const year = VIVAH_YEAR;
  const months = lunarMonths(year);
  const days: VivahDay[] = [];
  const blockCounts: Record<ExclusionReason, number>[] = Array.from({ length: 12 }, () => ({
    kharmas: 0, chaturmas: 0, holashtak: 0, 'guru-asta': 0, 'shukra-asta': 0,
  }));
  const periods: VivahYear['periods'] = { kharmas: [], chaturmas: [], holashtak: [], 'guru-asta': [], 'shukra-asta': [] };
  let openBlock = null as { reason: ExclusionReason; first: string; last: string } | null;

  for (let d = 0; d < 366; d++) {
    const anchor = new Date(Date.UTC(year, 0, 1 + d, 0, 30));
    if (anchor.getUTCFullYear() !== year) break;
    const sunrise = getSunrise(anchor, DELHI) ?? new Date(anchor.getTime() + 45 * 60_000);
    const next = getSunrise(new Date(anchor.getTime() + DAY), DELHI) ?? new Date(sunrise.getTime() + DAY);
    const sunriseSun = getTropicalSunLongitude(sunrise);
    const sunriseElong = elongation(sunrise);
    const dayBlock = blockAt(months, sunrise, Math.floor(sunriseElong / 12), sunriseSun);
    const month = anchor.getUTCMonth();

    const today = istDate(sunrise);
    if (dayBlock) blockCounts[month][dayBlock]++;
    if (dayBlock !== openBlock?.reason) {
      if (openBlock) periods[openBlock.reason].push({ first: openBlock.first, last: openBlock.last });
      openBlock = dayBlock ? { reason: dayBlock, first: today, last: today } : null;
    } else if (openBlock) {
      openBlock.last = today;
    }

    const weekday = new Date(sunrise.getTime() + IST_OFFSET_MS).getUTCDay();
    if (dayBlock || weekday === 2) continue;

    const windows: VivahWindow[] = [];
    let cur: VivahWindow | null = null;
    for (let t = sunrise.getTime(); t < next.getTime(); t += STEP) {
      const at = new Date(t);
      const elong = elongation(at);
      const tithi = Math.floor(elong / 12);
      const nak = Math.floor(norm(getTropicalMoonLongitude(at) - getAyanamsa(at, 'lahiri')) / (360 / 27));
      const ok =
        VIVAH_NAKSHATRAS.has(nak) &&
        !RIKTA.has((tithi % 15) + 1) &&
        tithi !== 29 &&
        !isVishti(elong) &&
        !blockAt(months, at, tithi, getTropicalSunLongitude(at));
      if (ok && cur) {
        cur.end = new Date(t + STEP);
        if (!cur.nakshatras.includes(nak)) cur.nakshatras.push(nak);
        if (!cur.tithis.includes(tithi)) cur.tithis.push(tithi);
      } else {
        if (cur && cur.end.getTime() - cur.start.getTime() >= MIN_WINDOW) windows.push(cur);
        cur = ok ? { start: at, end: new Date(t + STEP), nakshatras: [nak], tithis: [tithi] } : null;
      }
    }
    if (cur && cur.end.getTime() - cur.start.getTime() >= MIN_WINDOW) windows.push(cur);
    if (windows.length) days.push({ date: today, weekday, windows });
  }
  if (openBlock) periods[openBlock.reason].push({ first: openBlock.first, last: openBlock.last });

  const monthBlocks = blockCounts.map((c) =>
    (Object.entries(c) as [ExclusionReason, number][])
      .filter(([, n]) => n >= 7)
      .sort((a, b) => b[1] - a[1])
      .map(([r]) => r),
  );

  cached = {
    year,
    days,
    monthBlocks,
    periods,
    devshayani: udayaDate(findTithiStart(months, year, MASA.ashadha, 10)),
    devuthani: udayaDate(findTithiStart(months, year, MASA.kartika, 10)),
  };
  return cached;
}
