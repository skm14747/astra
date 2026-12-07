import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BreadcrumbJsonLd, FAQJsonLd } from '@/components/seo/JsonLd';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { serverT } from '@/lib/i18n/server';
import { learnCopy } from '@/content/learn';
import { CLUSTERS, CLUSTER_BY_ID, clusterMembers, isIndexable, pillarLinks, urlFor } from '@/lib/seo/page-graph';
import type { ClusterId } from '@/lib/seo/page-graph';
import { localeSeo } from '@/lib/seo/page-metadata';
import { createProseLinker } from '@/lib/seo/prose-links';

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

function resolve(id: string) {
  return CLUSTER_BY_ID[id as ClusterId];
}

export async function generateMetadata({ params }: { params: Promise<{ cluster: string }> }): Promise<Metadata> {
  const { cluster: id } = await params;
  const cluster = resolve(id);
  if (!cluster) return {};
  const locale = await getRequestLocale();
  const copy = learnCopy(locale, cluster.id) ?? learnCopy('en', cluster.id);
  if (!copy) return {};
  return {
    title: copy.title,
    description: copy.description,
    ...localeSeo(cluster.hub, locale),
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: urlFor(locale, cluster.hub),
      type: 'article',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: copy.title }],
    },
  };
}

export default async function LearnClusterPage({ params }: { params: Promise<{ cluster: string }> }) {
  const { cluster: id } = await params;
  const cluster = resolve(id);
  if (!cluster) notFound();
  const locale = await getRequestLocale();
  const copy = learnCopy(locale, cluster.id) ?? learnCopy('en', cluster.id);
  if (!copy) notFound();

  const t = serverT(locale);
  const { tools, articles } = clusterMembers(locale, cluster.id);
  const otherGuides = pillarLinks(locale).filter((l) => l.path !== cluster.hub);
  const link = createProseLinker(locale, cluster.hub, { skip: [...tools, ...articles].map((l) => l.path) });
  const isVedic = cluster.id !== 'numerology';
  const trail = [
    { name: t('breadcrumb.home'), href: '/' },
    ...(isVedic && isIndexable(locale, '/vedic/') ? [{ name: t('footer.vedicHub'), href: '/vedic/' }] : []),
    { name: cluster.name[locale], href: cluster.hub },
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
      <BreadcrumbJsonLd items={trail} />
      <FAQJsonLd faqs={copy.faqs} />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-zinc-500">
        <ol className="flex flex-wrap items-center gap-1">
          {trail.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden="true" className="text-zinc-600">/</span>}
              {i === trail.length - 1 ? (
                <span className="text-zinc-300" aria-current="page">{c.name}</span>
              ) : (
                <a href={urlFor(locale, c.href)} className="hover:text-zinc-300 transition-colors">{c.name}</a>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <header className="mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{copy.heading}</h1>
        <div className="mt-5 space-y-4">
          {copy.intro.map((p) => (
            <p key={p.slice(0, 48)} className="text-base text-zinc-400 leading-relaxed">{link(p)}</p>
          ))}
        </div>
      </header>

      {tools.length > 0 && (
        <section className="mb-12" aria-labelledby="cluster-tools">
          <h2 id="cluster-tools" className="font-display text-xl font-semibold text-zinc-100 mb-4">{copy.toolsHeading}</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
      )}

      <div className="space-y-10">
        {copy.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-display text-xl font-semibold text-zinc-100 mb-3">{s.heading}</h2>
            <div className="space-y-4">
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 48)} className="text-sm sm:text-base text-zinc-400 leading-relaxed">{link(p)}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {articles.length > 0 && (
        <section className="mt-12" aria-labelledby="cluster-articles">
          <h2 id="cluster-articles" className="font-display text-xl font-semibold text-zinc-100 mb-4">{copy.articlesHeading}</h2>
          <ul className="space-y-3">
            {articles.map((l) => (
              <li key={l.path}>
                <a href={l.url} className="text-violet-400 hover:text-violet-300 underline-offset-2 hover:underline">{l.anchor}</a>
                {l.description && <p className="mt-0.5 text-xs text-zinc-500">{l.description}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12" aria-labelledby="cluster-faq">
        <h2 id="cluster-faq" className="font-display text-xl font-semibold text-zinc-100 mb-4">FAQ</h2>
        <dl className="space-y-5">
          {copy.faqs.map((f) => (
            <div key={f.question}>
              <dt className="text-sm font-medium text-zinc-200">{f.question}</dt>
              <dd className="mt-1.5 text-sm text-zinc-400 leading-relaxed">{link(f.answer)}</dd>
            </div>
          ))}
        </dl>
      </section>

      {otherGuides.length > 0 && (
        <nav className="mt-12 border-t border-white/[0.04] pt-8" aria-label={t('related.guide')}>
          <h2 className="text-sm font-medium text-zinc-400 mb-3">{t('related.guide')}</h2>
          <ul className="flex flex-wrap gap-2">
            {otherGuides.map((l) => (
              <li key={l.path}>
                <a
                  href={l.url}
                  className="inline-block px-4 py-2 rounded-full text-sm text-zinc-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.04] hover:border-violet-500/30 transition-colors"
                >
                  {l.anchor}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </article>
  );
}
