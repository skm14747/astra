import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { serverT } from '@/lib/i18n/server';
import { breadcrumbTrail, toolAnchor, urlFor } from '@/lib/seo/page-graph';

/**
 * Graph-driven breadcrumbs (visible trail + BreadcrumbList JSON-LD) for tool layouts.
 * `path` is the English tool path; `label` is the English page label, replaced by the
 * native short label when the locale has one.
 */
export default async function ToolBreadcrumbs({ path, label }: { path: string; label: string }) {
  const locale = await getRequestLocale();
  const t = serverT(locale);
  const slashed = path.endsWith('/') ? path : `${path}/`;
  const name = locale === 'en' ? label : toolAnchor(locale, slashed) ?? label;
  const trail = breadcrumbTrail(locale, slashed, name, { home: t('breadcrumb.home'), vedicHub: t('footer.vedicHub') });

  return (
    <>
      <BreadcrumbJsonLd items={trail.map((c) => ({ name: c.name, href: c.path }))} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-zinc-500">
          <ol className="flex flex-wrap items-center gap-1">
            {trail.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1">
                {i > 0 && <span aria-hidden="true" className="text-zinc-600">/</span>}
                {i === trail.length - 1 ? (
                  <span className="text-zinc-300" aria-current="page">{c.name}</span>
                ) : (
                  <a href={urlFor(locale, c.path)} className="hover:text-zinc-300 transition-colors">{c.name}</a>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </>
  );
}
