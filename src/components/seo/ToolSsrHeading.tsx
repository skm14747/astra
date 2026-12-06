import { getRequestLocale } from '@/lib/i18n/request-locale';
import { localizedTool } from '@/content/localized-tools';
import { VEDIC_SEO_LOCALES } from '@/app/[lang]/vedic/seo';

/**
 * Always-present document H1 for client-rendered tool pages.
 * Keeps h1_count ≥ 1 in raw HTML for crawlers that do not wait on hydration.
 * With `toolKey`, non-English requests use the localized heading/title and description.
 */
export default async function ToolSsrHeading({
  title,
  subtitle,
  toolKey,
}: {
  title: string;
  subtitle?: string;
  toolKey?: string;
}) {
  let heading = title;
  let sub = subtitle;
  if (toolKey) {
    const locale = await getRequestLocale();
    if (locale !== 'en') {
      const copy = localizedTool(locale, toolKey);
      const meta = VEDIC_SEO_LOCALES[locale]?.[toolKey];
      heading = copy?.heading ?? copy?.title ?? meta?.title ?? title;
      sub = copy?.description ?? meta?.description ?? subtitle;
    }
  }
  return (
    <header className="mx-auto max-w-5xl px-4 sm:px-6 pt-8 pb-2">
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{heading}</h1>
      {sub ? <p className="text-zinc-400 mt-1">{sub}</p> : null}
    </header>
  );
}
