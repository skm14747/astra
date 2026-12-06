import { describe, expect, it } from 'vitest';
import { RASHI_SLUGS, istDateKey, rashiForecast, rashifalDay } from '@/lib/vedic/rashifal';
import { RASHIFAL_COPY } from '@/content/rashifal';
import { isKnownDynamicSlug } from '@/lib/seo/route-slugs';
import { getPlanetSpeed, getTropicalLongitude } from '@/lib/astronomy/engine';
import { getAyanamsa } from '@/lib/astronomy/ayanamsa';
import { signYear, yearTransits } from '@/lib/vedic/yearly-rashifal';
import { VIVAH_NAKSHATRAS, vivahYear } from '@/lib/vedic/vivah-muhurat';

describe('daily rashifal engine', () => {
  const day = rashifalDay('2026-12-06');

  it('uses real sidereal positions at Delhi sunrise', () => {
    expect(day.moonRashi).toBe(6); // Tula
    expect(day.jupiterRashi).toBe(4); // Simha
    expect(day.saturnRashi).toBe(11); // Meena
    expect(day.nakshatraIndex).toBe(14); // Swati
    expect(day.varaIndex).toBe(0); // Sunday
  });

  it('counts the Moon house from each sign', () => {
    expect(rashiForecast(day, 6).moonHouse).toBe(1);
    expect(rashiForecast(day, 0).moonHouse).toBe(7);
    expect(rashiForecast(day, 11).chandrashtama).toBe(true);
  });

  it('marks Sade Sati and Dhaiya from Saturn', () => {
    expect(rashiForecast(day, 0).saturnPhase).toBe('sade-sati-1');
    expect(rashiForecast(day, 11).saturnPhase).toBe('sade-sati-2');
    expect(rashiForecast(day, 10).saturnPhase).toBe('sade-sati-3');
    expect(rashiForecast(day, 8).saturnPhase).toBe('dhaiya-4');
    expect(rashiForecast(day, 4).saturnPhase).toBe('dhaiya-8');
  });

  it('is deterministic and scores within 1–5', () => {
    const again = rashifalDay('2026-12-06');
    for (let i = 0; i < 12; i++) {
      const f = rashiForecast(day, i);
      expect(f).toEqual(rashiForecast(again, i));
      expect(f.score).toBeGreaterThanOrEqual(1);
      expect(f.score).toBeLessThanOrEqual(5);
    }
  });

  it('finds the Moon sign change before the next sunrise', () => {
    for (const key of ['2026-12-07', '2026-12-08', '2026-12-09']) {
      const d = rashifalDay(key);
      if (!d.moonIngress) continue;
      expect(d.moonIngress.rashi).toBe((d.moonRashi + 1) % 12);
      expect(d.moonIngress.at.getTime()).toBeGreaterThan(d.sunrise.getTime());
    }
    expect([7, 8, 9].some((n) => rashifalDay(`2026-12-0${n}`).moonIngress)).toBe(true);
  });

  it('keys the day in IST', () => {
    expect(istDateKey(new Date('2026-12-06T19:00:00Z'))).toBe('2026-12-07');
    expect(istDateKey(new Date('2026-12-06T18:00:00Z'))).toBe('2026-12-06');
  });
});

describe('geocentric planet longitudes', () => {
  const sid = (p: string, iso: string) => {
    const d = new Date(iso);
    return (((getTropicalLongitude(p, d) - getAyanamsa(d, 'lahiri')) % 360) + 360) % 360;
  };

  it('matches known sidereal ingresses', () => {
    expect(Math.floor(sid('Saturn', '2025-03-28T12:00:00Z') / 30)).toBe(10);
    expect(Math.floor(sid('Saturn', '2025-03-30T12:00:00Z') / 30)).toBe(11);
    expect(Math.floor(sid('Jupiter', '2025-05-13T12:00:00Z') / 30)).toBe(1);
    expect(Math.floor(sid('Jupiter', '2025-05-15T12:00:00Z') / 30)).toBe(2);
  });

  it('detects retrograde motion', () => {
    expect(getPlanetSpeed('Mercury', new Date('2025-03-25T00:00:00Z'))).toBeLessThan(0);
    expect(getPlanetSpeed('Mercury', new Date('2025-05-01T00:00:00Z'))).toBeGreaterThan(0);
  });
});

describe('rashifal copy and routes', () => {
  it('has a reading for every house in every language', () => {
    for (const copy of Object.values(RASHIFAL_COPY)) {
      expect(copy.houses).toHaveLength(12);
      expect(copy.names).toHaveLength(12);
      for (const h of copy.houses) for (const v of Object.values(h)) expect(v.length).toBeGreaterThan(20);
    }
  });

  it('accepts only known rashi slugs', () => {
    for (const slug of RASHI_SLUGS) expect(isKnownDynamicSlug(`/rashifal/${slug}/`)).toBe(true);
    expect(isKnownDynamicSlug('/rashifal/aries/')).toBe(false);
  });
});

describe('yearly rashifal 2027', () => {
  const t = yearTransits();
  const ist = (d: Date) => new Date(d.getTime() + 5.5 * 3_600_000).toISOString().slice(0, 10);

  it('finds Saturn entering Aries in June and retrograding back in October', () => {
    expect(t.spans.Saturn.map((s) => s.rashi)).toEqual([11, 0, 11]);
    expect(ist(t.spans.Saturn[1].start)).toBe('2027-06-03');
    expect(ist(t.spans.Saturn[2].start)).toBe('2027-10-20');
  });

  it('tracks Jupiter through Leo, back to Cancer, then Virgo', () => {
    expect(t.spans.Jupiter.map((s) => s.rashi)).toEqual([4, 3, 4, 5]);
  });

  it('marks Sade Sati signs from Saturn', () => {
    const sade = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((i) => signYear(t, i).sadeSati);
    expect(sade).toEqual([0, 1, 10, 11]);
  });

  it('accepts only real yearly URLs', () => {
    expect(isKnownDynamicSlug('/rashifal/2027/')).toBe(true);
    expect(isKnownDynamicSlug('/rashifal/2027/mesh/')).toBe(true);
    expect(isKnownDynamicSlug('/rashifal/2026/mesh/')).toBe(false);
    expect(isKnownDynamicSlug('/rashifal/2027/aries/')).toBe(false);
  });
});

describe('vivah muhurat 2027', () => {
  const v = vivahYear();

  it('finds a full wedding calendar with no Tuesdays', () => {
    expect(v.days.length).toBeGreaterThan(50);
    expect(v.days.every((d) => d.weekday !== 2)).toBe(true);
    expect(v.days.every((d) => d.windows.every((w) => w.nakshatras.every((n) => VIVAH_NAKSHATRAS.has(n))))).toBe(true);
  });

  it('skips Kharmas and Chaturmas', () => {
    const dates = v.days.map((d) => d.date);
    expect(dates.some((d) => d >= '2027-01-01' && d < '2027-01-15')).toBe(false);
    expect(dates.some((d) => d > '2027-07-14' && d < '2027-11-10')).toBe(false);
    expect(dates.some((d) => d >= '2027-12-17')).toBe(false);
  });

  it('dates Devshayani and Devuthani Ekadashi by udaya tithi', () => {
    expect(v.devshayani).toBe('2027-07-14');
    expect(v.devuthani).toBe('2027-11-10');
  });

});
