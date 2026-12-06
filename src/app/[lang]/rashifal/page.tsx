import type { Metadata } from 'next';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { localeSeo } from '@/lib/seo/page-metadata';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { RashifalFaq, RashifalHubToday, RashifalMethod } from '@/components/rashifal/Rashifal';
import { RASHIFAL_COPY, rashifalLocale } from '@/content/rashifal';
import LocaleLink from '@/components/shared/LocaleLink';
import { RASHIFAL_YEAR } from '@/lib/vedic/rashi-slugs';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { hub } = RASHIFAL_COPY[rashifalLocale(locale)];
  return {
    title: hub.title,
    description: hub.description,
    openGraph: {
      title: hub.title,
      description: hub.description,
      url: locale === 'en' ? '/rashifal/' : `/${locale}/rashifal/`,
      type: 'website',
      images: [{ url: `${BASE_URL}/api/og?tool=rashifal&title=${encodeURIComponent(hub.h1)}`, width: 1200, height: 630 }],
    },
    ...localeSeo('/rashifal/', locale),
  };
}

export default async function RashifalPage() {
  const lang = rashifalLocale(await getRequestLocale());
  const copy = RASHIFAL_COPY[lang];
  const crumb = lang === 'hi' ? 'राशिफल' : 'Rashifal';

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: lang === 'hi' ? 'होम' : 'Home', href: '/' }, { name: crumb, href: '/rashifal' }]} />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-6">
        <Breadcrumbs items={[{ label: crumb, href: '/rashifal' }]} />
      </div>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-10">
        <header className="space-y-3">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{copy.hub.h1}</h1>
          {copy.hub.intro.map((p) => (
            <p key={p.slice(0, 32)} className="text-zinc-400 leading-relaxed max-w-3xl">{p}</p>
          ))}
          <LocaleLink href={`/rashifal/${RASHIFAL_YEAR}/`} className="inline-block text-amber-300 hover:text-amber-200 font-medium">
            {lang === 'hi' ? `राशिफल ${RASHIFAL_YEAR}: सभी राशियों का वार्षिक राशिफल` : `Rashifal ${RASHIFAL_YEAR}: yearly horoscope for every sign`} →
          </LocaleLink>
        </header>
        <RashifalHubToday lang={lang} />
        <div className="border-t border-white/[0.04] pt-8 space-y-10">
          <RashifalMethod lang={lang} />
          <RashifalFaq faqs={copy.hubFaqs} title={copy.labels.faq} />
        </div>
      </div>
    </>
  );
}
