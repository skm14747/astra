import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { serverT } from '@/lib/i18n/server';
import { VEDIC_HUB_COPY } from '@/content/learn';
import { CLUSTERS, PAGE_NODES, clusterMembers, nodeFor, pillarLinks, urlFor } from '@/lib/seo/page-graph';
import { localeSeo } from '@/lib/seo/page-metadata';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const copy = VEDIC_HUB_COPY[locale] ?? VEDIC_HUB_COPY.en!;
  return {
    title: copy.title,
    description: copy.description,
    ...localeSeo('/vedic/', locale),
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: urlFor(locale, '/vedic/'),
      type: 'website',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: copy.title }],
    },
  };
}

export default async function VedicHubPage() {
  const locale = await getRequestLocale();
  const copy = VEDIC_HUB_COPY[locale] ?? VEDIC_HUB_COPY.en!;
  const t = serverT(locale);
  const guides = pillarLinks(locale);
  const vedicClusters = CLUSTERS.filter((c) => c.id !== 'numerology');
  const listed = new Set<string>();
  const groups = vedicClusters.map((c) => {
    const tools = clusterMembers(locale, c.id).tools.filter((l) => l.path.startsWith('/vedic/') && !listed.has(l.path));
    tools.forEach((l) => listed.add(l.path));
    return { cluster: c, guide: guides.find((g) => g.path === c.hub), tools };
  });
  const remaining = PAGE_NODES.filter(
    (n) => n.locale === locale && n.type === 'tool' && n.indexable && n.path.startsWith('/vedic/') && !listed.has(n.path),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      <BreadcrumbJsonLd items={[{ name: t('breadcrumb.home'), href: '/' }, { name: copy.heading, href: '/vedic/' }]} />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-zinc-500">
        <ol className="flex flex-wrap items-center gap-1">
          <li><a href={urlFor(locale, '/')} className="hover:text-zinc-300 transition-colors">{t('breadcrumb.home')}</a></li>
          <li className="flex items-center gap-1">
            <span aria-hidden="true" className="text-zinc-600">/</span>
            <span className="text-zinc-300" aria-current="page">{copy.heading}</span>
          </li>
        </ol>
      </nav>

      <header className="mb-10 max-w-3xl">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{copy.heading}</h1>
        <div className="mt-5 space-y-4">
          {copy.intro.map((p) => (
            <p key={p.slice(0, 48)} className="text-base text-zinc-400 leading-relaxed">{p}</p>
          ))}
        </div>
      </header>

      <section aria-labelledby="vedic-clusters">
        <h2 id="vedic-clusters" className="font-display text-xl font-semibold text-zinc-100 mb-6">{copy.clustersHeading}</h2>
        <div className="space-y-10">
          {groups.map(({ cluster, guide, tools }) => (
            <section key={cluster.id} aria-label={cluster.name[locale]}>
              <h3 className="font-display text-lg font-semibold text-zinc-200 mb-1">
                {guide ? (
                  <a href={guide.url} className="hover:text-violet-300 transition-colors">{cluster.name[locale]}</a>
                ) : (
                  cluster.name[locale]
                )}
              </h3>
              {guide && nodeFor(locale, cluster.hub)?.description && (
                <p className="text-sm text-zinc-500 mb-3 max-w-3xl">{nodeFor(locale, cluster.hub)?.description}</p>
              )}
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-3">
                {tools.map((l) => (
                  <li key={l.path}>
                    <a
                      href={l.url}
                      className="block h-full rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 hover:border-violet-500/30 hover:bg-white/[0.04] transition-colors"
                    >
                      <span className="block text-sm font-semibold text-violet-300">{l.anchor}</span>
                      {l.description && <span className="mt-1 block text-xs text-zinc-500 leading-relaxed">{l.description}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      {remaining.length > 0 && (
        <section className="mt-12" aria-labelledby="vedic-more">
          <h2 id="vedic-more" className="font-display text-xl font-semibold text-zinc-100 mb-4">{copy.allToolsHeading}</h2>
          <ul className="flex flex-wrap gap-2">
            {remaining.map((n) => (
              <li key={n.path}>
                <a
                  href={n.url}
                  className="inline-block px-4 py-2 rounded-full text-sm text-zinc-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.04] hover:border-violet-500/30 transition-colors"
                >
                  {n.title.split(/\s+[—|–-]\s+|:\s+/)[0]}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
