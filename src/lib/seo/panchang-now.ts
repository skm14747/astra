import { cacheLife } from 'next/cache';

/** Current time for the Panchang index window, refreshed daily so prerendered pages roll forward. */
export async function panchangNow(): Promise<Date> {
  return new Date(await cachedNow());
}

async function cachedNow(): Promise<string> {
  'use cache';
  cacheLife('days');
  return new Date().toISOString();
}
