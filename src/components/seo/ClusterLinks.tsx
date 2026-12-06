import { getRequestLocale } from '@/lib/i18n/request-locale';
import { serverT } from '@/lib/i18n/server';
import { pillarFor, relatedArticles, relatedTools } from '@/lib/seo/page-graph';

/**
 * Server-rendered, same-language internal links from the page graph:
 * cluster pillar, related calculators and related reading.
 * Targets are filtered to pages indexable in the current locale.
 */
export default async function ClusterLinks({ path }: { path: string }) {
  const locale = await getRequestLocale();
  const t = serverT(locale);
  const slashed = path.endsWith('/') ? path : `${path}/`;
  const pillar = pillarFor(locale, slashed);
  const tools = relatedTools(locale, slashed);
  const articles = relatedArticles(locale, slashed);
  if (!pillar && !tools.length && !articles.length) return null;

  const chip =
    'inline-block px-4 py-2 rounded-full text-sm text-zinc-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.04] hover:border-violet-500/30 transition-colors';

  return (
    <nav aria-label={t('related.title')} className="mx-auto max-w-5xl px-4 sm:px-6 pb-12">
      <div className="border-t border-white/[0.04] pt-8 space-y-6">
        {pillar && (
          <p className="text-sm text-zinc-500">
            {t('related.guide')}:{' '}
            <a href={pillar.url} className="text-violet-400 hover:text-violet-300 underline-offset-2 hover:underline">
              {pillar.anchor}
            </a>
          </p>
        )}
        {tools.length > 0 && (
          <div>
            <h2 className="text-sm font-medium text-zinc-400 mb-3">{t('related.title')}</h2>
            <ul className="flex flex-wrap gap-2">
              {tools.map((l) => (
                <li key={l.path}>
                  <a href={l.url} className={chip}>{l.anchor}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {articles.length > 0 && (
          <div>
            <h2 className="text-sm font-medium text-zinc-400 mb-3">{t('related.articles')}</h2>
            <ul className="space-y-2">
              {articles.map((l) => (
                <li key={l.path}>
                  <a href={l.url} className="text-sm text-violet-400 hover:text-violet-300 underline-offset-2 hover:underline">
                    {l.anchor}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
