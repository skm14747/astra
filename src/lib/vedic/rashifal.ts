/**
 * Daily Rashifal from real transits.
 *
 * For each Moon sign (Chandra Rashi) the day's reading is derived from:
 * - the transit Moon's house counted from that sign at Delhi sunrise (classical Chandra gochar),
 * - the Moon's sign change before the next sunrise, if any,
 * - Jupiter's and Saturn's houses from the sign (Guru gochar, Sade Sati, Dhaiya).
 * No randomness: the same date always yields the same reading.
 */
import { getSunrise, getSunset, getTropicalLongitude, getTropicalMoonLongitude } from '../astronomy/engine';
import { getAyanamsa, toSidereal } from '../astronomy/ayanamsa';
import { calculatePanchang } from './panchang';
import { getAllMuhurtas } from './muhurta';

export { RASHI_SLUGS, rashiIndexForSlug, type RashiSlug } from './rashi-slugs';

export type RashiLord = 'Sun' | 'Moon' | 'Mars' | 'Mercury' | 'Jupiter' | 'Venus' | 'Saturn';

export const RASHI_LORDS: readonly RashiLord[] = [
  'Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury',
  'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter',
];

/** Classical planetary numbers (Sun 1 … Mars 9). */
export const LORD_NUMBER: Record<RashiLord, number> = {
  Sun: 1, Moon: 2, Jupiter: 3, Mercury: 5, Venus: 6, Saturn: 8, Mars: 9,
};

/** Devanagari name syllables (nakshatra padas) used for naming in each rashi. */
export const NAME_SYLLABLES: readonly string[] = [
  'चू, चे, चो, ला, ली, लू, ले, लो, अ',
  'इ, उ, ए, ओ, वा, वी, वू, वे, वो',
  'का, की, कू, घ, ङ, छ, के, को, ह',
  'ही, हू, हे, हो, डा, डी, डू, डे, डो',
  'मा, मी, मू, मे, मो, टा, टी, टू, टे',
  'टो, पा, पी, पू, ष, ण, ठ, पे, पो',
  'रा, री, रू, रे, रो, ता, ती, तू, ते',
  'तो, ना, नी, नू, ने, नो, या, यी, यू',
  'ये, यो, भा, भी, भू, धा, फा, ढा, भे',
  'भो, जा, जी, खी, खू, खे, खो, गा, गी',
  'गू, गे, गो, सा, सी, सू, से, सो, दा',
  'दी, दू, थ, झ, ञ, दे, दो, चा, ची',
];

export type MoonTone = 'good' | 'mixed' | 'bad';

const MOON_TONE: readonly MoonTone[] = [
  'good', 'mixed', 'good', 'bad', 'mixed', 'good',
  'good', 'bad', 'mixed', 'good', 'good', 'bad',
];

export const moonTone = (house: number): MoonTone => MOON_TONE[house - 1];

const JUPITER_GOOD = new Set([2, 5, 7, 9, 11]);
const SATURN_GOOD = new Set([3, 6, 11]);

export type SaturnPhase = 'sade-sati-1' | 'sade-sati-2' | 'sade-sati-3' | 'dhaiya-4' | 'dhaiya-8' | 'good' | 'neutral';

function saturnPhase(house: number): SaturnPhase {
  if (house === 12) return 'sade-sati-1';
  if (house === 1) return 'sade-sati-2';
  if (house === 2) return 'sade-sati-3';
  if (house === 4) return 'dhaiya-4';
  if (house === 8) return 'dhaiya-8';
  return SATURN_GOOD.has(house) ? 'good' : 'neutral';
}

export const DELHI = { latitude: 28.6139, longitude: 77.209 };
export const IST = 'Asia/Kolkata';

export interface RashifalDay {
  /** YYYY-MM-DD in IST. */
  dateKey: string;
  sunrise: Date;
  moonRashi: number;
  /** Moon enters the next sign before the following sunrise. */
  moonIngress: { at: Date; rashi: number } | null;
  jupiterRashi: number;
  saturnRashi: number;
  tithiIndex: number;
  nakshatraIndex: number;
  varaIndex: number;
  rahuKaal: { start: Date; end: Date } | null;
  abhijit: { start: Date; end: Date } | null;
}

export interface RashiForecast {
  rashi: number;
  moonHouse: number;
  moonHouseAfterIngress: number | null;
  tone: MoonTone;
  chandrashtama: boolean;
  jupiterHouse: number;
  jupiterFavourable: boolean;
  saturnHouse: number;
  saturnPhase: SaturnPhase;
  /** 1–5 */
  score: number;
  lord: RashiLord;
  luckyNumber: number;
}

const rashiOf = (lon: number) => Math.floor(lon / 30) % 12;

function siderealRashi(planet: string, at: Date): number {
  const trop = planet === 'Moon' ? getTropicalMoonLongitude(at) : getTropicalLongitude(planet, at);
  return rashiOf(toSidereal(trop, getAyanamsa(at, 'lahiri')));
}

export function istDateKey(now: Date): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: IST, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

function findMoonIngress(from: Date, to: Date): { at: Date; rashi: number } | null {
  const startRashi = siderealRashi('Moon', from);
  const endRashi = siderealRashi('Moon', to);
  if (startRashi === endRashi) return null;
  let lo = from.getTime();
  let hi = to.getTime();
  while (hi - lo > 30_000) {
    const mid = (lo + hi) / 2;
    if (siderealRashi('Moon', new Date(mid)) === startRashi) lo = mid;
    else hi = mid;
  }
  return { at: new Date(hi), rashi: (startRashi + 1) % 12 };
}

/** The day's transit facts for an IST calendar date (YYYY-MM-DD). */
export function rashifalDay(dateKey: string): RashifalDay {
  const [y, m, d] = dateKey.split('-').map(Number);
  const anchor = new Date(Date.UTC(y, m - 1, d, 0, 30));
  const sunrise = getSunrise(anchor, DELHI) ?? new Date(Date.UTC(y, m - 1, d, 1, 15));
  const nextSunrise = getSunrise(new Date(anchor.getTime() + 86_400_000), DELHI) ?? new Date(sunrise.getTime() + 86_400_000);
  const sunset = getSunset(anchor, DELHI);
  const panchang = calculatePanchang(sunrise, DELHI, 'lahiri');

  let rahuKaal: RashifalDay['rahuKaal'] = null;
  let abhijit: RashifalDay['abhijit'] = null;
  if (sunset) {
    const prevSunset = new Date(sunrise.getTime() - 12 * 3_600_000);
    const muhurtas = getAllMuhurtas(sunrise, sunset, prevSunset, panchang.vara.index);
    const rahu = muhurtas.find((x) => x.name === 'Rahu Kalam');
    const abh = muhurtas.find((x) => x.name === 'Abhijit Muhurta');
    if (rahu) rahuKaal = { start: rahu.start, end: rahu.end };
    if (abh) abhijit = { start: abh.start, end: abh.end };
  }

  return {
    dateKey,
    sunrise,
    moonRashi: siderealRashi('Moon', sunrise),
    moonIngress: findMoonIngress(sunrise, nextSunrise),
    jupiterRashi: siderealRashi('Jupiter', sunrise),
    saturnRashi: siderealRashi('Saturn', sunrise),
    tithiIndex: panchang.tithi.index,
    nakshatraIndex: panchang.nakshatra.index,
    varaIndex: panchang.vara.index,
    rahuKaal,
    abhijit,
  };
}

const houseFrom = (rashi: number, planetRashi: number) => ((planetRashi - rashi + 12) % 12) + 1;

const MOON_POINTS: Record<MoonTone, number> = { good: 2, mixed: 1, bad: 0 };

export function rashiForecast(day: RashifalDay, rashi: number): RashiForecast {
  const moonHouse = houseFrom(rashi, day.moonRashi);
  const jupiterHouse = houseFrom(rashi, day.jupiterRashi);
  const saturnHouse = houseFrom(rashi, day.saturnRashi);
  const phase = saturnPhase(saturnHouse);
  const tone = moonTone(moonHouse);
  const jupiterFavourable = JUPITER_GOOD.has(jupiterHouse);
  const saturnPoints = phase === 'good' ? 1 : phase === 'neutral' ? 0 : -1;
  const total = MOON_POINTS[tone] + (jupiterFavourable ? 1 : 0) + saturnPoints;
  const lord = RASHI_LORDS[rashi];
  return {
    rashi,
    moonHouse,
    moonHouseAfterIngress: day.moonIngress ? houseFrom(rashi, day.moonIngress.rashi) : null,
    tone,
    chandrashtama: moonHouse === 8,
    jupiterHouse,
    jupiterFavourable,
    saturnHouse,
    saturnPhase: phase,
    score: Math.min(5, Math.max(1, total + 1)),
    lord,
    luckyNumber: LORD_NUMBER[lord],
  };
}
