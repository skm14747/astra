export interface BirthProfile {
  id: string;
  name: string;
  dateOfBirth: string; // "YYYY-MM-DD"
  timeOfBirth: string; // "HH:MM", wall-clock time at the birth place
  city: string;
  latitude: number;
  longitude: number;
  /** Browser zone at save time. Pre-v2 profiles only; never use for chart math. */
  timezone: string;
  /** IANA zone of the birth place; `timeOfBirth` is interpreted in this zone. */
  birthTimeZone?: string;
  timeKnown?: boolean;
  schemaVersion?: number;
  /** Set by the v2 migration when the corrected birth instant changes the lagna. */
  needsReview?: boolean;
  createdAt: number;
}
