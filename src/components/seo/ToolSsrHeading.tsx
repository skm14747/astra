import { getRequestLocale } from '@/lib/i18n/request-locale';
import { localizedTool } from '@/content/localized-tools';
import { VEDIC_SEO_LOCALES } from '@/app/[lang]/vedic/seo';
import { toolAnchor } from '@/lib/seo/page-graph';

/** `sade-sati` → `/vedic/sade-sati/`; `matrix/chart` → `/matrix/chart/`. */
function toolPath(toolKey: string): string {
  return toolKey.includes('/') ? `/${toolKey}/` : `/vedic/${toolKey}/`;
}

/**
 * Always-present document H1 for client-rendered tool pages.
 * Keeps h1_count ≥ 1 in raw HTML for crawlers that do not wait on hydration.
 * With `toolKey`, non-English requests use the localized heading/title and description,
 * falling back to the native tool label and no subtitle rather than English copy.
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
      heading = copy?.heading ?? copy?.title ?? meta?.title ?? toolAnchor(locale, toolPath(toolKey)) ?? title;
      sub = copy?.description ?? meta?.description;
    }
  }
  return (
    <header className="mx-auto max-w-5xl px-4 sm:px-6 pt-8 pb-2">
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{heading}</h1>
      {sub ? <p className="text-zinc-400 mt-1">{sub}</p> : null}
    </header>
  );
}
