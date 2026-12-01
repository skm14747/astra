/** All Settings-exposed interface locales (must stay in sync with Settings UI). */
export const SITE_LOCALES = ['en', 'hi', 'ne', 'pt', 'es', 'ja', 'fr', 'ko'] as const;
export type SiteLocale = (typeof SITE_LOCALES)[number];
