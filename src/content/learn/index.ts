import type { SiteLocale } from '@/lib/i18n/locales';
import type { ClusterId } from '@/lib/seo/page-graph/types';
import { enLearn, enVedicHub } from './en';
import { hiVedicHub } from './hi';

export interface LearnSection {
  heading: string;
  paragraphs: string[];
}

export interface LearnCopy {
  title: string;
  description: string;
  /** H1 shown on the pillar page. */
  heading: string;
  intro: string[];
  sections: LearnSection[];
  toolsHeading: string;
  articlesHeading: string;
  faqs: { question: string; answer: string }[];
}

export type LearnMap = Partial<Record<ClusterId, LearnCopy>>;

export const LEARN_COPY: Partial<Record<SiteLocale, LearnMap>> = {
  en: enLearn,
};

export interface VedicHubCopy {
  title: string;
  description: string;
  heading: string;
  intro: string[];
  clustersHeading: string;
  allToolsHeading: string;
}

/** Copy for the `/vedic/` hub that lists every cluster. */
export const VEDIC_HUB_COPY: Partial<Record<SiteLocale, VedicHubCopy>> = {
  en: enVedicHub,
  hi: hiVedicHub,
};

export function learnCopy(locale: SiteLocale, cluster: ClusterId): LearnCopy | undefined {
  return LEARN_COPY[locale]?.[cluster];
}
