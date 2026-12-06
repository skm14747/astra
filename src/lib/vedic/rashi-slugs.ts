export const RASHI_SLUGS = [
  'mesh', 'vrishabh', 'mithun', 'kark', 'singh', 'kanya',
  'tula', 'vrishchik', 'dhanu', 'makar', 'kumbh', 'meen',
] as const;
export type RashiSlug = (typeof RASHI_SLUGS)[number];

export function rashiIndexForSlug(slug: string): number {
  return (RASHI_SLUGS as readonly string[]).indexOf(slug);
}
