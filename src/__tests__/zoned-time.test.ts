import { describe, expect, it } from 'vitest';
import tzLookup from '@photostructure/tz-lookup';
import { formatUtcOffset, isValidTimeZone, zonedWallTimeToUtc, zoneLabel } from '@/lib/time/zoned';
import { migrateProfile, profileInstant } from '@/lib/profile/instant';
import { needsMigration, PROFILE_SCHEMA_VERSION } from '@/lib/profile/schema';
import type { BirthProfile } from '@/lib/profile/types';

const iso = (d: Date) => d.toISOString().slice(0, 16);

describe('zonedWallTimeToUtc', () => {
  it.each([
    ['Varanasi', '1990-01-15', '06:00', 'Asia/Kolkata', '1990-01-15T00:30'],
    ['Kolkata, wartime +6:30', '1943-06-01', '06:00', 'Asia/Kolkata', '1943-05-31T23:30'],
    ['Kathmandu +5:45', '2000-03-01', '06:00', 'Asia/Kathmandu', '2000-03-01T00:15'],
    ['New York, summer time', '1995-07-04', '06:00', 'America/New_York', '1995-07-04T10:00'],
    ['London, winter', '1980-12-01', '23:30', 'Europe/London', '1980-12-01T23:30'],
    ['Sao Paulo, crosses UTC midnight', '2010-05-10', '22:15', 'America/Sao_Paulo', '2010-05-11T01:15'],
  ])('%s', (_label, date, time, zone, expected) => {
    expect(iso(zonedWallTimeToUtc(date, time, zone))).toBe(expected);
  });

  it('moves a wall time skipped by a DST jump forward', () => {
    expect(iso(zonedWallTimeToUtc('2024-03-10', '02:30', 'America/New_York'))).toBe('2024-03-10T07:30');
  });

  it('picks the first occurrence of a repeated wall time', () => {
    expect(iso(zonedWallTimeToUtc('2024-11-03', '01:30', 'America/New_York'))).toBe('2024-11-03T05:30');
  });
});

describe('zone helpers', () => {
  it('formats offsets', () => {
    expect(formatUtcOffset(5.5 * 3600_000)).toBe('UTC+5:30');
    expect(formatUtcOffset(-4 * 3600_000)).toBe('UTC−4');
    expect(formatUtcOffset(0)).toBe('UTC+0');
  });

  it('labels a zone with the offset in effect at the given instant', () => {
    expect(zoneLabel('Asia/Kolkata', new Date('1943-05-31T23:30Z'))).toBe('Asia/Kolkata (UTC+6:30)');
    expect(zoneLabel('America/New_York', new Date('1995-07-04T10:00Z'))).toBe('America/New York (UTC−4)');
  });

  it('validates zone ids', () => {
    expect(isValidTimeZone('Asia/Kathmandu')).toBe(true);
    expect(isValidTimeZone('Mars/Olympus')).toBe(false);
    expect(isValidTimeZone(undefined)).toBe(false);
  });
});

const legacyVaranasi: BirthProfile = {
  id: 'p1',
  name: 'Asha',
  dateOfBirth: '1990-01-15',
  timeOfBirth: '06:00',
  city: 'Varanasi',
  latitude: 25.3176,
  longitude: 82.9739,
  timezone: 'America/New_York',
  createdAt: 0,
};

describe('profileInstant', () => {
  it('reads the birth time in the birth zone, not the viewer zone', () => {
    expect(iso(profileInstant({ ...legacyVaranasi, birthTimeZone: 'Asia/Kolkata' }))).toBe('1990-01-15T00:30');
  });

  it('falls back to the legacy save-time zone before migration', () => {
    expect(iso(profileInstant(legacyVaranasi))).toBe('1990-01-15T11:00');
  });
});

describe('migrateProfile', () => {
  it('fills the birth zone from coordinates and flags a changed lagna', () => {
    const migrated = migrateProfile(legacyVaranasi, tzLookup, 'America/New_York');
    expect(migrated.birthTimeZone).toBe('Asia/Kolkata');
    expect(migrated.schemaVersion).toBe(PROFILE_SCHEMA_VERSION);
    expect(migrated.timeKnown).toBe(true);
    expect(migrated.needsReview).toBe(true);
    expect(needsMigration(migrated)).toBe(false);
  });

  it('does not flag profiles whose chart is unchanged', () => {
    const migrated = migrateProfile({ ...legacyVaranasi, timezone: 'Asia/Kolkata' }, tzLookup, 'Asia/Kolkata');
    expect(migrated.birthTimeZone).toBe('Asia/Kolkata');
    expect(migrated.needsReview).toBeUndefined();
  });

  it('keeps the legacy zone when the lookup fails', () => {
    const migrated = migrateProfile(legacyVaranasi, () => null, 'Asia/Kolkata');
    expect(migrated.birthTimeZone).toBe('America/New_York');
  });

  it('is a no-op for current profiles', () => {
    const current = { ...legacyVaranasi, birthTimeZone: 'Asia/Kolkata', schemaVersion: PROFILE_SCHEMA_VERSION };
    expect(migrateProfile(current, () => 'Europe/London', 'Europe/London')).toBe(current);
  });
});
