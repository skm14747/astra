import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { localeSeo } from '@/lib/seo/page-metadata';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { YearlySignBody } from '@/components/rashifal/Yearly';
import { RASHIFAL_COPY, rashifalLocale } from '@/content/rashifal';
import { YEARLY_COPY } from '@/content/rashifal/yearly';
import { RASHI_SLUGS, rashiIndexForSlug } from '@/lib/vedic/rashi-slugs';
import { RASHIFAL_YEAR } from '@/lib/vedic/yearly-rashifal';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';

type Props = { params: Promise<{ rashi: string }> };

export function generateStaticParams() {
  return RASHI_SLUGS.map((rashi) => ({ rashi }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { rashi } = await params;
  const i = rashiIndexForSlug(rashi);
  if (i < 0) return {};
  const locale = await getRequestLocale();
  const lang = rashifalLocale(locale);
  const { names, latin } = RASHIFAL_COPY[lang];
  const { sign } = YEARLY_COPY[lang];
  const path = `/rashifal/${RASHIFAL_YEAR}/${rashi}/`;
  const title = sign.title(names[i], latin[i], RASHIFAL_YEAR);
  const description = sign.description(names[i], latin[i], RASHIFAL_YEAR);
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: locale === 'en' ? path : `/${locale}${path}`,
      type: 'article',
      images: [{ url: `${BASE_URL}/api/og?tool=rashifal&title=${encodeURIComponent(sign.h1(names[i], RASHIFAL_YEAR))}`, width: 1200, height: 630 }],
    },
    ...localeSeo(path, locale),
  };
}

export default async function YearlySignPage({ params }: Props) {
  const { rashi } = await params;
  const i = rashiIndexForSlug(rashi);
  if (i < 0) notFound();
  const lang = rashifalLocale(await getRequestLocale());
  const name = RASHIFAL_COPY[lang].names[i];
  const { sign, hub } = YEARLY_COPY[lang];
  const crumb = lang === 'hi' ? 'राशिफल' : 'Rashifal';

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: lang === 'hi' ? 'होम' : 'Home', href: '/' },
          { name: crumb, href: '/rashifal' },
          { name: hub.h1(RASHIFAL_YEAR), href: `/rashifal/${RASHIFAL_YEAR}` },
          { name: sign.h1(name, RASHIFAL_YEAR), href: `/rashifal/${RASHIFAL_YEAR}/${rashi}` },
        ]}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-6">
        <Breadcrumbs
          items={[
            { label: crumb, href: '/rashifal' },
            { label: String(RASHIFAL_YEAR), href: `/rashifal/${RASHIFAL_YEAR}` },
            { label: name, href: `/rashifal/${RASHIFAL_YEAR}/${rashi}` },
          ]}
        />
      </div>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-10">
        <header>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            {sign.h1(name, RASHIFAL_YEAR)}
            {lang === 'en' && (
              <span className="block text-lg font-normal text-zinc-500 mt-1">
                {RASHIFAL_COPY.hi.names[i]} राशिफल {RASHIFAL_YEAR}
              </span>
            )}
          </h1>
        </header>
        <YearlySignBody lang={lang} rashi={i} />
      </div>
    </>
  );
}
