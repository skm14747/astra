export const RASHI_SLUGS = [
  'mesh', 'vrishabh', 'mithun', 'kark', 'singh', 'kanya',
  'tula', 'vrishchik', 'dhanu', 'makar', 'kumbh', 'meen',
] as const;
export type RashiSlug = (typeof RASHI_SLUGS)[number];

export function rashiIndexForSlug(slug: string): number {
  return (RASHI_SLUGS as readonly string[]).indexOf(slug);
}

/** Year covered by the yearly rashifal pages (`/rashifal/<year>/`). The route folder is named after it. */
export const RASHIFAL_YEAR = 2027;
