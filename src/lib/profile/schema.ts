import type { BirthProfile } from './types';

export const PROFILE_SCHEMA_VERSION = 2;

export function needsMigration(profile: BirthProfile): boolean {
  return (profile.schemaVersion ?? 1) < PROFILE_SCHEMA_VERSION;
}
