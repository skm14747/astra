import type { SiteLocale } from '@/lib/i18n/locales';

export type PageType = 'home' | 'hub' | 'tool' | 'pillar' | 'article' | 'programmatic';

export type ClusterId =
  | 'birth-chart'
  | 'dasha-timing'
  | 'yogas-doshas'
  | 'compatibility'
  | 'jaimini'
  | 'panchang-muhurta'
  | 'numerology';

/**
 * full    — title, description, intro and FAQs written natively (and native-reviewed where required)
 * partial — some localized copy exists, page still leans on English
 * none    — English body only
 */
export type Localization = 'full' | 'partial' | 'none';

export type LinkPlacement = 'intro' | 'body' | 'related-tools' | 'related-articles' | 'breadcrumb' | 'hub' | 'nav';

export interface PageNode {
  /** `${locale}:${path}` */
  id: string;
  locale: SiteLocale;
  /** English path with trailing slash — shared by every translation of the page. */
  path: string;
  /** Public URL path for this locale (`/hi/vedic/kundli/`). */
  url: string;
  type: PageType;
  cluster: ClusterId | null;
  title: string;
  localization: Localization;
  indexable: boolean;
  /** Indexed only because Search Console shows clicks on the locale URL. */
  protectedByClicks: boolean;
  /** Groups translations; equal to `path`. */
  equivalentId: string;
  /** One-line summary in the page's language, when available. */
  description?: string;
}

export interface LinkEdge {
  from: string;
  to: string;
  anchor: string;
  placement: LinkPlacement;
}
