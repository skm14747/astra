const partsFormatters = new Map<string, Intl.DateTimeFormat>();

function partsFormatter(timeZone: string): Intl.DateTimeFormat {
  let fmt = partsFormatters.get(timeZone);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    partsFormatters.set(timeZone, fmt);
  }
  return fmt;
}

export function isValidTimeZone(timeZone: string | undefined | null): timeZone is string {
  if (!timeZone) return false;
  try {
    partsFormatter(timeZone);
    return true;
  } catch {
    return false;
  }
}

/** Offset of `timeZone` from UTC at `instantMs`, in milliseconds (east positive). */
export function zoneOffsetMs(timeZone: string, instantMs: number): number {
  const parts: Record<string, number> = {};
  for (const p of partsFormatter(timeZone).formatToParts(new Date(instantMs))) {
    if (p.type !== 'literal') parts[p.type] = Number(p.value);
  }
  const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
  return asUtc - Math.floor(instantMs / 1000) * 1000;
}

/**
 * Converts a wall-clock date and time in `timeZone` to a UTC instant.
 * Wall times skipped by a DST jump resolve forward; repeated ones resolve to the first occurrence.
 */
export function zonedWallTimeToUtc(dateISO: string, timeHHMM: string, timeZone: string): Date {
  const [y, m, d] = dateISO.split('-').map(Number);
  const [hr, min] = timeHHMM.split(':').map(Number);
  const wallAsUtc = Date.UTC(y, m - 1, d, hr || 0, min || 0);
  const firstOffset = zoneOffsetMs(timeZone, wallAsUtc);
  let instant = wallAsUtc - firstOffset;
  const secondOffset = zoneOffsetMs(timeZone, instant);
  if (secondOffset !== firstOffset) {
    const retry = wallAsUtc - secondOffset;
    instant = zoneOffsetMs(timeZone, retry) === secondOffset ? retry : Math.max(instant, retry);
  }
  return new Date(instant);
}

export function formatUtcOffset(offsetMs: number): string {
  const sign = offsetMs < 0 ? '−' : '+';
  const totalMin = Math.round(Math.abs(offsetMs) / 60000);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `UTC${sign}${h}${m ? `:${String(m).padStart(2, '0')}` : ''}`;
}

/** e.g. "Asia/Kolkata (UTC+5:30)", with the offset in effect at `at`. */
export function zoneLabel(timeZone: string, at: Date): string {
  return `${timeZone.replace(/_/g, ' ')} (${formatUtcOffset(zoneOffsetMs(timeZone, at.getTime()))})`;
}

export function browserTimeZone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

let tzLookupPromise: Promise<(lat: number, lon: number) => string> | null = null;

/** Lazily loads the coordinate→IANA zone table (~70 KB) on first use. */
export function loadTzLookup(): Promise<(lat: number, lon: number) => string> {
  tzLookupPromise ??= import('@photostructure/tz-lookup').then(mod => {
    const fn = (mod as unknown as { default?: unknown }).default ?? mod;
    return fn as (lat: number, lon: number) => string;
  });
  return tzLookupPromise;
}

export async function timeZoneForCoordinates(latitude: number, longitude: number): Promise<string | null> {
  try {
    const lookup = await loadTzLookup();
    const zone = lookup(latitude, longitude);
    return isValidTimeZone(zone) ? zone : null;
  } catch {
    return null;
  }
}
