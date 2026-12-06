import type { Metadata } from 'next';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { localeSeo } from '@/lib/seo/page-metadata';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { YearlyHubBody } from '@/components/rashifal/Yearly';
import { rashifalLocale } from '@/content/rashifal';
import { YEARLY_COPY } from '@/content/rashifal/yearly';
import { RASHIFAL_YEAR } from '@/lib/vedic/yearly-rashifal';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';
const PATH = `/rashifal/${RASHIFAL_YEAR}/`;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { hub } = YEARLY_COPY[rashifalLocale(locale)];
  const title = hub.title(RASHIFAL_YEAR);
  const description = hub.description(RASHIFAL_YEAR);
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: locale === 'en' ? PATH : `/${locale}${PATH}`,
      type: 'website',
      images: [{ url: `${BASE_URL}/api/og?tool=rashifal&title=${encodeURIComponent(hub.h1(RASHIFAL_YEAR))}`, width: 1200, height: 630 }],
    },
    ...localeSeo(PATH, locale),
  };
}

export default async function YearlyRashifalPage() {
  const lang = rashifalLocale(await getRequestLocale());
  const { hub } = YEARLY_COPY[lang];
  const crumb = lang === 'hi' ? 'राशिफल' : 'Rashifal';
  const yearCrumb = hub.h1(RASHIFAL_YEAR);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: lang === 'hi' ? 'होम' : 'Home', href: '/' },
          { name: crumb, href: '/rashifal' },
          { name: yearCrumb, href: `/rashifal/${RASHIFAL_YEAR}` },
        ]}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-6">
        <Breadcrumbs items={[{ label: crumb, href: '/rashifal' }, { label: String(RASHIFAL_YEAR), href: `/rashifal/${RASHIFAL_YEAR}` }]} />
      </div>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-10">
        <header className="space-y-3">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{yearCrumb}</h1>
          {hub.intro(RASHIFAL_YEAR).map((p) => (
            <p key={p.slice(0, 32)} className="text-zinc-400 leading-relaxed max-w-3xl">{p}</p>
          ))}
        </header>
        <YearlyHubBody lang={lang} />
      </div>
    </>
  );
}
