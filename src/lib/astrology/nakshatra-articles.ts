/**
 * Nakshatra article data for 27 programmatic SEO pages.
 * Extends existing NAKSHATRA_PROFILES with slug mapping and SEO metadata.
 */

import { NAKSHATRA_PROFILES, type NakshatraProfile } from '@/lib/vedic/interpretations/nakshatra-text';

export interface NakshatraArticle {
  index: number;
  slug: string;
  profile: NakshatraProfile;
  title: string;
  description: string;
  keywords: string[];
  degreeRange: string;
  rashi: string;
  pada: string[];
}

import { NAKSHATRA_META } from '@/lib/astrology/nakshatra-meta';

export const ALL_NAKSHATRA_SLUGS = NAKSHATRA_META.map(m => m.slug);

export function getNakshatraArticle(slug: string): NakshatraArticle | null {
  const idx = NAKSHATRA_META.findIndex(m => m.slug === slug);
  if (idx === -1) return null;
  const meta = NAKSHATRA_META[idx];
  const profile = NAKSHATRA_PROFILES[idx];
  if (!profile) return null;

  return {
    index: idx,
    slug: meta.slug,
    profile,
    title: `${profile.name} Nakshatra — Personality, Compatibility & Career`,
    description: `Complete guide to ${profile.name} Nakshatra (${meta.degreeRange}): personality traits, deity ${profile.deity}, strengths, challenges, career paths, and compatibility in Vedic astrology.`,
    keywords: [
      `${profile.name.toLowerCase()} nakshatra`,
      `${profile.name.toLowerCase()} nakshatra characteristics`,
      `${profile.name.toLowerCase()} nakshatra personality`,
      `${profile.name.toLowerCase()} nakshatra compatibility`,
      `${profile.name.toLowerCase()} nakshatra career`,
    ],
    degreeRange: meta.degreeRange,
    rashi: meta.rashi,
    pada: meta.pada,
  };
}
