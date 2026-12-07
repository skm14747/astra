import type { Metadata } from 'next';
import { getArticleData } from '@/lib/astrology/planet-in-house';
import { RICH_ARTICLES } from '@/lib/astrology/rich-articles';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import PageAdWrapper from '@/components/ads/PageAdWrapper';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleData(slug);
  if (!article) return {};

  const locale = await getRequestLocale();
  const englishPath = `/astrology/${slug}/`;
  const indexable = locale === 'en';

  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: true },
    alternates: {
      canonical: englishPath,
      languages: {
        en: englishPath,
        'x-default': englishPath,
      },
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: englishPath,
      siteName: 'Astra Destiny',
      type: 'article',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: article.title }],
    },
  };
}

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleData(slug);
  const label = article ? `${article.planetName} in ${article.house}${article.house === 1 ? 'st' : article.house === 2 ? 'nd' : article.house === 3 ? 'rd' : 'th'} House` : slug;

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', href: '/' }, { name: 'Astrology', href: '/astrology' }, { name: label, href: `/astrology/${slug}` }]} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6">
        <Breadcrumbs items={[{ label: 'Astrology', href: '/astrology' }, { label, href: `/astrology/${slug}` }]} />
      </div>
      {RICH_ARTICLES[slug] ? (
        <PageAdWrapper>{children}</PageAdWrapper>
      ) : (
        children
      )}
    </>
  );
}
