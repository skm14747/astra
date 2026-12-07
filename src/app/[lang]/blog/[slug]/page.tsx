import type { Metadata } from 'next';
import LocaleLink from '@/components/shared/LocaleLink';
import { notFound, permanentRedirect } from 'next/navigation';
import { BLOG_POSTS, BLOG_UI, blogTranslation, getBlogPost } from '@/content/blog';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import AdSlot from '@/components/ads/AdSlot';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { pillarFor, relatedArticles, relatedTools } from '@/lib/seo/page-graph';
import { localeSeo } from '@/lib/seo/page-metadata';
import type { SiteLocale } from '@/lib/i18n/locales';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';

export async function generateStaticParams() {
  return BLOG_POSTS.map(post => ({ slug: post.slug }));
}

function localizedPost(locale: SiteLocale, post: NonNullable<ReturnType<typeof getBlogPost>>) {
  const tr = locale === 'en' ? undefined : blogTranslation(locale, post.slug);
  return {
    translated: Boolean(tr),
    title: tr?.title ?? post.title,
    description: tr?.description ?? post.description,
    readingTime: tr?.readingTime ?? post.readingTime,
    category: tr?.category ?? post.category,
  };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: 'Not Found' };

  const locale = await getRequestLocale();
  const canonical = `/blog/${post.slug}/`;
  const { title, description } = localizedPost(locale, post);

  return {
    title,
    description,
    keywords: post.keywords,
    ...localeSeo(canonical, locale),
    openGraph: {
      title,
      description,
      url: locale === 'en' ? canonical : `/${locale}${canonical}`,
      type: 'article',
      siteName: 'Astra Destiny',
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const locale = await getRequestLocale();
  const ui = BLOG_UI[locale] ?? BLOG_UI.en;
  const local = localizedPost(locale, post);
  if (locale !== 'en' && !local.translated) permanentRedirect(`/blog/${post.slug}/`);
  const ArticleContent = local.translated
    ? (await import(`@/content/blog/${locale}/${slug}`)).default
    : (await import(`@/content/blog/${slug}`)).default;
  const pageUrl = `${BASE_URL}${locale === 'en' ? '' : `/${locale}`}/blog/${post.slug}/`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: local.title,
    description: local.description,
    inLanguage: local.translated ? locale : 'en',
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      name: post.author,
      url: `${BASE_URL}/editorial-team/`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Astra Destiny',
      url: BASE_URL,
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
  };

  const graphPath = `/blog/${post.slug}/`;
  const tools = relatedTools(locale, graphPath);
  const reading = relatedArticles(locale, graphPath);
  const pillar = pillarFor(locale, graphPath);

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-8 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbJsonLd items={[
        { name: ui.home, href: '/' },
        ...(locale === 'en' ? [{ name: ui.blog, href: '/blog' }] : []),
        { name: local.title, href: `/blog/${post.slug}` },
      ]} />

      {/* Header */}
      <header>
        <div className="flex items-center gap-3 mb-4">
          <LocaleLink href={locale === 'en' ? '/blog' : '/'} className="text-sm text-violet-400 hover:text-violet-300 transition">
            ← {locale === 'en' ? ui.blog : ui.home}
          </LocaleLink>
          <span className="text-zinc-700">·</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20">
            {local.category}
          </span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
          {local.title}
        </h1>
        <div className="flex items-center gap-4 mt-4 text-sm text-zinc-500">
          <LocaleLink href="/editorial-team" className="text-violet-400 hover:text-violet-300 transition">
            {post.author}
          </LocaleLink>
          <span>·</span>
          <time dateTime={post.date}>
            {new Date(post.date + 'T00:00:00').toLocaleDateString(ui.dateLocale, { month: 'long', day: 'numeric', year: 'numeric' })}
          </time>
          <span>·</span>
          <span>{ui.read.replace('{t}', local.readingTime)}</span>
        </div>
      </header>

      {/* Content */}
      <div className="prose prose-invert prose-zinc max-w-none
        prose-headings:font-display prose-headings:text-zinc-200
        prose-h2:text-xl prose-h2:mt-10 prose-h2:mb-4
        prose-h3:text-lg prose-h3:mt-6 prose-h3:mb-3
        prose-p:text-zinc-400 prose-p:leading-relaxed
        prose-a:text-violet-400 prose-a:no-underline hover:prose-a:underline
        prose-strong:text-zinc-200
        prose-li:text-zinc-400
        prose-blockquote:border-l-violet-500/40 prose-blockquote:text-zinc-400
        prose-table:text-sm
        prose-th:text-zinc-300 prose-th:border-white/10
        prose-td:border-white/[0.06] prose-td:text-zinc-400
      ">
        <ArticleContent />
      </div>

      {/* Ad slot */}
      <AdSlot format="auto" />

      {/* About this article */}
      <aside className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 space-y-2">
        <h2 className="font-display text-sm font-semibold text-zinc-200">{ui.aboutHeading}</h2>
        {locale !== 'en' && <p className="text-sm text-zinc-500 leading-relaxed">{ui.aboutBody}</p>}
        {locale === 'en' && <p className="text-sm text-zinc-500 leading-relaxed">
          Written by the{' '}
          <LocaleLink href="/editorial-team" className="text-violet-400 hover:text-violet-300 transition">
            Astra Destiny Editorial Team
          </LocaleLink>
          . Educational material only — not a personal reading. Calculations on this site use Lahiri ayanamsa and
          run in your browser; methods are documented on our{' '}
          <LocaleLink href="/methodology" className="text-violet-400 hover:text-violet-300 transition">
            methodology
          </LocaleLink>{' '}
          page. Review and sourcing standards:{' '}
          <LocaleLink href="/editorial-policy" className="text-violet-400 hover:text-violet-300 transition">
            editorial policy
          </LocaleLink>
          . Corrections:{' '}
          <a href="mailto:contact@astradestiny.com" className="text-violet-400 hover:text-violet-300 transition">
            contact@astradestiny.com
          </a>
          .
        </p>}
      </aside>

      {/* CTA */}
      <div className="glass-card rounded-2xl p-6 text-center">
        <h2 className="font-display text-lg font-semibold text-white mb-2">{ui.ctaHeading}</h2>
        <p className="text-sm text-zinc-400 mb-4">
          {ui.ctaBody}
        </p>
        <div className="flex flex-wrap gap-2 justify-center">
          {tools.map((l, i) => (
            <a
              key={l.path}
              href={l.url}
              className={i === 0
                ? 'px-4 py-2 rounded-full text-sm text-white bg-violet-600 hover:bg-violet-500 transition'
                : 'px-4 py-2 rounded-full text-sm text-zinc-300 bg-white/[0.05] hover:bg-white/[0.08] transition border border-white/[0.06]'}
            >
              {l.anchor}
            </a>
          ))}
        </div>
      </div>

      {/* Related reading from the page graph (same language, same cluster first) */}
      {(reading.length > 0 || pillar) && (
        <nav className="mt-8 pt-6 border-t border-white/[0.04]" aria-label="Related reading">
          {pillar && (
            <p className="text-sm text-zinc-500 mb-4">
              {ui.topicGuide}{' '}
              <a href={pillar.url} className="text-violet-400 hover:text-violet-300 transition">{pillar.anchor}</a>
            </p>
          )}
          {reading.length > 0 && (
            <>
              <h2 className="text-sm font-medium text-zinc-400 mb-4">{ui.relatedReading}</h2>
              <div className="grid gap-3">
                {reading.map(l => (
                  <a
                    key={l.path}
                    href={l.url}
                    className="glass-card rounded-xl p-4 hover:border-violet-500/30 transition-colors flex justify-between items-center"
                  >
                    <div>
                      <div className="font-medium text-sm text-zinc-200">{l.anchor}</div>
                      {l.description && <div className="text-xs text-zinc-500 mt-1">{l.description}</div>}
                    </div>
                    <span className="text-zinc-600 text-lg">→</span>
                  </a>
                ))}
              </div>
            </>
          )}
        </nav>
      )}
    </article>
  );
}
