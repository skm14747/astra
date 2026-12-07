import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { localeSeo } from '@/lib/seo/page-metadata';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { createProseLinker } from '@/lib/seo/prose-links';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { OtherSigns, RashiAbout, RashiToday, RashifalFaq, RashifalMethod } from '@/components/rashifal/Rashifal';
import { RASHIFAL_COPY, rashifalLocale } from '@/content/rashifal';
import { LORD_NUMBER, NAME_SYLLABLES, RASHI_LORDS, RASHI_SLUGS, rashiIndexForSlug } from '@/lib/vedic/rashifal';
import { RASHIFAL_YEAR } from '@/lib/vedic/rashi-slugs';
import LocaleLink from '@/components/shared/LocaleLink';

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
  const copy = RASHIFAL_COPY[rashifalLocale(locale)];
  const path = `/rashifal/${rashi}/`;
  const title = copy.sign.title(copy.names[i], copy.latin[i]);
  const description = copy.sign.description(copy.names[i], copy.latin[i]);
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: locale === 'en' ? path : `/${locale}${path}`,
      type: 'article',
      images: [{ url: `${BASE_URL}/api/og?tool=rashifal&title=${encodeURIComponent(copy.sign.h1(copy.names[i]))}`, width: 1200, height: 630 }],
    },
    ...localeSeo(path, locale),
  };
}

export default async function RashiPage({ params }: Props) {
  const { rashi } = await params;
  const i = rashiIndexForSlug(rashi);
  if (i < 0) notFound();
  const lang = rashifalLocale(await getRequestLocale());
  const copy = RASHIFAL_COPY[lang];
  const name = copy.names[i];
  const hubLabel = lang === 'hi' ? 'राशिफल' : 'Rashifal';
  const lord = RASHI_LORDS[i];
  const faqs = copy.signFaqs({
    name,
    lord: copy.lords[lord],
    number: LORD_NUMBER[lord],
    color: copy.colors[lord],
    syllables: NAME_SYLLABLES[i],
  });

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: lang === 'hi' ? 'होम' : 'Home', href: '/' },
          { name: hubLabel, href: '/rashifal' },
          { name: copy.sign.h1(name), href: `/rashifal/${rashi}` },
        ]}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-6">
        <Breadcrumbs items={[{ label: hubLabel, href: '/rashifal' }, { label: name, href: `/rashifal/${rashi}` }]} />
      </div>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-10">
        <header>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            {copy.sign.h1(name)}
            {lang === 'en' && <span className="block text-lg font-normal text-zinc-500 mt-1">आज का {RASHIFAL_COPY.hi.names[i]} राशिफल</span>}
          </h1>
        </header>
        <RashiToday lang={lang} rashi={i} />
        <LocaleLink
          href={`/rashifal/${RASHIFAL_YEAR}/${rashi}/`}
          className="block glass-card rounded-2xl p-5 text-amber-200 hover:text-amber-100 font-medium"
        >
          {lang === 'hi' ? `${name} राशिफल ${RASHIFAL_YEAR} — पूरे साल का गुरु, शनि और राहु गोचर` : `${name} Rashifal ${RASHIFAL_YEAR} — the full year of Jupiter, Saturn and Rahu transits`} →
        </LocaleLink>
        <div className="border-t border-white/[0.04] pt-8 space-y-10">
          <RashiAbout lang={lang} rashi={i} />
          <RashifalFaq faqs={faqs} title={copy.labels.faq} link={createProseLinker(lang, `/rashifal/${rashi}/`)} />
          <RashifalMethod lang={lang} />
          <OtherSigns lang={lang} current={i} />
        </div>
      </div>
    </>
  );
}
