import type { Metadata } from 'next';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { localeSeo } from '@/lib/seo/page-metadata';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import LocaleLink from '@/components/shared/LocaleLink';
import { RASHIFAL_YEAR } from '@/lib/vedic/rashi-slugs';
import { HoroscopeRankingToday, OtherSigns, RashifalFaq, RashifalMethod } from '@/components/rashifal/Rashifal';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';

const TITLE = "Today's Horoscope Ranking — All 12 Signs Ranked by Moon Transit";
const DESCRIPTION =
  "Today's horoscope for Aries to Pisces, ranked from best to most challenging day using the real Moon, Jupiter and Saturn transits. Vedic Moon-sign readings with career, love and health.";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return {
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: locale === 'en' ? '/horoscope/today/' : `/${locale}/horoscope/today/`,
      type: 'website',
      images: [{ url: `${BASE_URL}/api/og?tool=rashifal&title=${encodeURIComponent("Today's Horoscope")}`, width: 1200, height: 630 }],
    },
    ...localeSeo('/horoscope/today/', locale),
  };
}

const FAQS = [
  {
    question: 'Is this a Sun-sign or Moon-sign horoscope?',
    answer:
      'It is a Vedic Moon-sign horoscope. Western newspaper horoscopes use your Sun sign in the tropical zodiac; Vedic astrology reads the day from your Moon sign (Chandra Rashi) in the sidereal zodiac. Your Moon sign is often different from your Sun sign — generate a free Kundli to find yours.',
  },
  {
    question: 'How is the ranking decided?',
    answer:
      "Each sign gets a 1–5 rating from three transits: the Moon's house counted from the sign (the strongest daily factor), Jupiter's house (favourable in the 2nd, 5th, 7th, 9th and 11th) and Saturn's house (Sade Sati and Dhaiya lower the rating). Ties are broken by the Moon, then Jupiter.",
  },
  {
    question: 'Why is my sign ranked low today?',
    answer:
      'A low rank usually means the Moon is in the 4th, 8th or 12th house from your sign, or Saturn is in a Sade Sati or Dhaiya position. The Moon moves on in about two and a quarter days, so daily rankings rotate quickly. Your own birth chart can override this general reading.',
  },
];

export default async function HoroscopeTodayPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', href: '/' }, { name: "Today's Horoscope", href: '/horoscope/today' }]} />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-6">
        <Breadcrumbs items={[{ label: "Today's Horoscope", href: '/horoscope/today' }]} />
      </div>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-10">
        <header className="space-y-3">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">Today&apos;s Horoscope: All 12 Signs Ranked</h1>
          <p className="text-zinc-400 leading-relaxed max-w-3xl">
            Every sign ranked from the best to the most challenging day, worked out from the real positions of the Moon,
            Jupiter and Saturn at Delhi sunrise. Readings follow Vedic astrology, so look up your <strong>Moon sign</strong>,
            not your Sun sign. Each entry links to the full daily{' '}
            <LocaleLink href="/rashifal/" className="text-amber-300 hover:text-amber-200">rashifal</LocaleLink> for that sign. Planning
            ahead? Read the{' '}
            <LocaleLink href={`/rashifal/${RASHIFAL_YEAR}/`} className="text-amber-300 hover:text-amber-200">{RASHIFAL_YEAR} yearly horoscope</LocaleLink>.
          </p>
        </header>
        <HoroscopeRankingToday />
        <div className="border-t border-white/[0.04] pt-8 space-y-10">
          <RashifalMethod lang="en" />
          <RashifalFaq faqs={FAQS} title="Frequently asked questions" />
          <OtherSigns lang="en" />
        </div>
      </div>
    </>
  );
}
