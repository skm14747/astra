import type { SiteLocale } from '@/lib/i18n/locales';
import type { ClusterId } from '@/lib/seo/page-graph/types';
import { enLearn } from './en';

export interface LearnCopy {
  title: string;
  description: string;
  intro: string[];
  toolsHeading: string;
  articlesHeading: string;
  faqs?: { question: string; answer: string }[];
}

export type LearnMap = Partial<Record<ClusterId, LearnCopy>>;

export const LEARN_COPY: Partial<Record<SiteLocale, LearnMap>> = {
  en: enLearn,
};

export interface VedicHubCopy {
  title: string;
  description: string;
  intro: string[];
}

/** Copy for the `/vedic/` hub that lists every cluster. */
export const VEDIC_HUB_COPY: Partial<Record<SiteLocale, VedicHubCopy>> = {};

export function learnCopy(locale: SiteLocale, cluster: ClusterId): LearnCopy | undefined {
  return LEARN_COPY[locale]?.[cluster];
}
