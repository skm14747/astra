import { calculateAscendant } from '@/lib/vedic/core';
import { getAyanamsa, toSidereal } from '@/lib/astronomy/ayanamsa';
import { browserTimeZone, isValidTimeZone, zonedWallTimeToUtc } from '@/lib/time/zoned';
import { PROFILE_SCHEMA_VERSION, needsMigration } from './schema';
import type { BirthProfile } from './types';

/** Zone in which `timeOfBirth` is interpreted: birth place, then legacy save-time zone, then viewer. */
export function profileTimeZone(profile: Pick<BirthProfile, 'birthTimeZone' | 'timezone'>): string {
  if (isValidTimeZone(profile.birthTimeZone)) return profile.birthTimeZone;
  if (isValidTimeZone(profile.timezone)) return profile.timezone;
  return browserTimeZone();
}

/** The single conversion from a stored profile to the UTC birth instant. */
export function profileInstant(profile: Pick<BirthProfile, 'dateOfBirth' | 'timeOfBirth' | 'birthTimeZone' | 'timezone'>): Date {
  return zonedWallTimeToUtc(profile.dateOfBirth, profile.timeOfBirth || '12:00', profileTimeZone(profile));
}

function lagnaRashi(date: Date, latitude: number, longitude: number): number {
  const sidereal = toSidereal(calculateAscendant(date, { latitude, longitude }), getAyanamsa(date, 'lahiri'));
  return Math.floor(sidereal / 30);
}

/**
 * Upgrades a pre-v2 profile. Before v2 the birth time was read in the viewer's zone,
 * so `viewerZone` reproduces the chart the user has been seeing.
 */
export function migrateProfile(
  profile: BirthProfile,
  lookupZone: (latitude: number, longitude: number) => string | null,
  viewerZone: string,
): BirthProfile {
  if (!needsMigration(profile)) return profile;
  const resolved = lookupZone(profile.latitude, profile.longitude);
  const birthTimeZone = isValidTimeZone(resolved) ? resolved : profileTimeZone(profile);
  const time = profile.timeOfBirth || '12:00';
  const before = zonedWallTimeToUtc(profile.dateOfBirth, time, viewerZone);
  const after = zonedWallTimeToUtc(profile.dateOfBirth, time, birthTimeZone);
  const lagnaChanged =
    before.getTime() !== after.getTime() &&
    lagnaRashi(before, profile.latitude, profile.longitude) !== lagnaRashi(after, profile.latitude, profile.longitude);
  return {
    ...profile,
    birthTimeZone,
    timeKnown: profile.timeKnown ?? true,
    schemaVersion: PROFILE_SCHEMA_VERSION,
    ...(lagnaChanged ? { needsReview: true } : {}),
  };
}
