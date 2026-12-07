import type { Metadata } from 'next';
import LocaleLink from '@/components/shared/LocaleLink';
import { calculatePanchang } from '@/lib/vedic/panchang';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import MonthPanchangView from '@/components/vedic/MonthPanchangView';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import {
  NE_MONTHS, inPanchangDateWindow, inPanchangMonthWindow, neNakshatraName, neTithiName, panchangPlace, panchangSeo, toDevanagariDigits,
} from '@/lib/seo/panchang-locale';
import { panchangNow } from '@/lib/seo/panchang-now';
import { getNakshatraName, getTithiName } from '@/lib/vedic/domain-i18n';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const MONTH_NAMES_HI = [
  'जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
  'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर',
];

function parseMonth(slug: string): { year: number; month: number } | null {
  const m = slug.match(/^(\d{4})-(\d{2})$/);
  if (!m) return null;
  const year = +m[1];
  const month = +m[2] - 1;
  if (month < 0 || month > 11) return null;
  return { year, month };
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export async function generateStaticParams() {
  const today = new Date();
  const params: { month: string }[] = [];
  for (let offset = -1; offset <= 6; offset++) {
    const d = new Date(today.getFullYear(), today.getMonth() + offset, 1);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    params.push({ month: `${yyyy}-${mm}` });
  }
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ month: string }> }): Promise<Metadata> {
  const { month: slug } = await params;
  const parsed = parseMonth(slug);
  if (!parsed) return { title: 'Monthly Panchang' };
  const name = MONTH_NAMES[parsed.month];
  const nameHi = MONTH_NAMES_HI[parsed.month];
  const locale = await getRequestLocale();
  const path = `/vedic/panchang/month/${slug}/`;
  const ne = locale === 'ne';
  const hi = locale === 'hi';
  const yearNe = toDevanagariDigits(parsed.year);
  const title = ne
    ? `${NE_MONTHS[parsed.month]} ${yearNe} को पञ्चाङ्ग — दैनिक तिथि र नक्षत्र पात्रो`
    : hi
      ? `${nameHi} ${parsed.year} का पंचांग — दैनिक तिथि, नक्षत्र और व्रत कैलेंडर`
      : `${name} ${parsed.year} Panchang (${nameHi} पंचांग) — Daily Tithi Calendar`;
  const description = ne
    ? `${NE_MONTHS[parsed.month]} ${yearNe} को पञ्चाङ्ग: हरेक दिनको तिथि, नक्षत्र, योग, करण र पक्ष, साथै पूर्णिमा, औंसी र एकादशीका मिति। काठमाडौंको समय।`
    : hi
      ? `${nameHi} ${parsed.year} का हिंदू पंचांग: हर दिन की तिथि, नक्षत्र, योग, करण और शुक्ल/कृष्ण पक्ष, साथ में पूर्णिमा, अमावस्या और एकादशी की तारीखें। नई दिल्ली का समय।`
      : `${nameHi} ${parsed.year} का पंचांग: Hindu calendar for ${name} ${parsed.year} with the Tithi, Nakshatra, Yoga, Karana and Shukla/Krishna Paksha for every day. New Delhi timings.`;
  return {
    title: { absolute: title },
    description,
    ...panchangSeo(path, locale, inPanchangMonthWindow(slug, await panchangNow())),
    openGraph: {
      title,
      description,
      url: locale === 'en' ? path : `/${locale}${path}`,
      type: 'article',
      siteName: 'Astra Destiny',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: title }],
    },
  };
}

export default async function MonthlyPanchangPage({ params }: { params: Promise<{ month: string }> }) {
  const { month: slug } = await params;
  const parsed = parseMonth(slug);

  if (!parsed) {
    return (
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
        <h1 className="font-display text-3xl font-bold text-white">Invalid Month</h1>
        <p className="text-zinc-400 mt-2">Use format YYYY-MM (e.g., 2026-11).</p>
        <LocaleLink href="/vedic/panchang" className="text-violet-400 hover:underline mt-4 inline-block">Back to Panchang</LocaleLink>
      </div>
    );
  }

  const { year, month } = parsed;
  const locale = await getRequestLocale();
  const ne = locale === 'ne';
  const hi = locale === 'hi';
  const place = panchangPlace(locale);
  const MONTHS = ne ? NE_MONTHS : hi ? MONTH_NAMES_HI : MONTH_NAMES;
  const monthName = MONTHS[month];
  const numDays = daysInMonth(year, month);
  const now = await panchangNow();

  const days = Array.from({ length: numDays }, (_, i) => {
    const date = new Date(Date.UTC(year, month, i + 1, 6, 0));
    const panchang = calculatePanchang(date, place.observer, 'lahiri');
    const dateStr = date.toISOString().slice(0, 10);
    return { day: i + 1, dateStr, weekday: date.getUTCDay(), panchang, follow: inPanchangDateWindow(dateStr, now) };
  });

  const prevMonth = new Date(year, month - 1, 1);
  const nextMonth = new Date(year, month + 1, 1);
  const prevSlug = `${prevMonth.getFullYear()}-${String(prevMonth.getMonth() + 1).padStart(2, '0')}`;
  const nextSlug = `${nextMonth.getFullYear()}-${String(nextMonth.getMonth() + 1).padStart(2, '0')}`;

  const ekadashi = days.filter(d => d.panchang.tithi.name.includes('Ekadashi'));
  const purnima = days.filter(d => d.panchang.tithi.name === 'Purnima');
  const amavasya = days.filter(d => d.panchang.tithi.name === 'Amavasya');
  const listDays = (rows: typeof days) =>
    rows.map(d => (ne ? toDevanagariDigits(d.day) : String(d.day))).join(', ') || (ne ? 'छैन' : hi ? 'कोई नहीं' : 'none');
  const first = days[0];
  const last = days[days.length - 1];

  return (
    <article className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-8">
      <BreadcrumbJsonLd items={[
        { name: ne ? 'गृहपृष्ठ' : hi ? 'होम' : 'Home', href: '/' },
        { name: ne ? 'पञ्चाङ्ग' : hi ? 'पंचांग' : 'Panchang', href: '/vedic/panchang' },
        { name: `${monthName} ${ne ? toDevanagariDigits(year) : year}`, href: `/vedic/panchang/month/${slug}` },
      ]} />

      <MonthPanchangView
        monthName={monthName}
        year={year}
        slug={slug}
        prevSlug={prevSlug}
        nextSlug={nextSlug}
        prevFollow={inPanchangMonthWindow(prevSlug, now)}
        nextFollow={inPanchangMonthWindow(nextSlug, now)}
        prevMonthName={MONTHS[prevMonth.getMonth()]}
        prevMonthYear={prevMonth.getFullYear()}
        nextMonthName={MONTHS[nextMonth.getMonth()]}
        nextMonthYear={nextMonth.getFullYear()}
        days={days}
        placeLabel={ne ? 'काठमाडौं (नेपाल समय)' : hi ? 'नई दिल्ली (IST)' : undefined}
      />

      {ne ? (
        <section className="mt-8 border-t border-white/[0.04] pt-8 space-y-4 max-w-3xl">
          <h2 className="font-display text-lg font-semibold text-zinc-300">
            {monthName} {toDevanagariDigits(year)} मा के-के छ
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            यो महिना {neTithiName(first.panchang.tithi.index)} तिथि र {neNakshatraName(first.panchang.nakshatra.index)} नक्षत्रबाट सुरु हुन्छ र {neTithiName(last.panchang.tithi.index)} तिथि, {neNakshatraName(last.panchang.nakshatra.index)} नक्षत्रमा सकिन्छ।
            पूर्णिमा: {listDays(purnima)} तारिख। औंसी: {listDays(amavasya)} तारिख। एकादशी: {listDays(ekadashi)} तारिख।
            माथिको हरेक पङ्क्ति काठमाडौंको बिहानको समयमा लाहिरी अयनांशबाट निकालिएको हो, त्यसैले सूर्योदयपछि फेरिने तिथि त्यस समयमा चलिरहेको तिथिमा गनिन्छ।
          </p>
          <p className="text-sm text-zinc-400 leading-relaxed">
            सूर्योदय, राहुकाल, गुलिक, यमगण्ड र अभिजित मुहूर्तका लागि मिति खोल्नुहोस्। यी समय दिनको लम्बाइमा भर पर्छन्।
            पूजा वा व्रतका लागि तिथिको समाप्ति समय चाहिएमा यो सारांश होइन, दैनिक पृष्ठ हेर्नुहोस्।
          </p>
        </section>
      ) : hi ? (
        <section className="mt-8 border-t border-white/[0.04] pt-8 space-y-4 max-w-3xl">
          <h2 className="font-display text-lg font-semibold text-zinc-300">
            {monthName} {year} में क्या है
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            यह महीना {getTithiName(first.panchang.tithi.index, 'hi')} तिथि और {getNakshatraName(first.panchang.nakshatra.index, 'hi')} नक्षत्र से शुरू होकर {getTithiName(last.panchang.tithi.index, 'hi')} तिथि, {getNakshatraName(last.panchang.nakshatra.index, 'hi')} नक्षत्र पर समाप्त होता है।
            पूर्णिमा: {listDays(purnima)} तारीख। अमावस्या: {listDays(amavasya)} तारीख। एकादशी: {listDays(ekadashi)} तारीख।
            ऊपर की हर पंक्ति नई दिल्ली के सुबह के समय लाहिरी अयनांश से निकाली गई है, इसलिए सूर्योदय के बाद बदलने वाली तिथि उस समय चल रही तिथि में गिनी जाती है।
          </p>
          <p className="text-sm text-zinc-400 leading-relaxed">
            सूर्योदय, राहुकाल, गुलिक, यमगंड और अभिजित मुहूर्त के लिए तारीख खोलें — ये समय उस दिन की लंबाई पर निर्भर करते हैं।
            पूजा या व्रत के लिए तिथि का समाप्ति समय चाहिए तो यह सारांश नहीं, दैनिक पेज देखें।
          </p>
        </section>
      ) : (
      <section className="mt-8 border-t border-white/[0.04] pt-8 space-y-4 max-w-3xl">
        <h2 className="font-display text-lg font-semibold text-zinc-300">
          What {monthName} {year} actually contains
        </h2>
        <p className="text-sm text-zinc-400 leading-relaxed">
          This month opens on {first.panchang.tithi.name} with the Moon in {first.panchang.nakshatra.name}, and it closes on {last.panchang.tithi.name} in {last.panchang.nakshatra.name}.
          Purnima falls on {listDays(purnima)}. Amavasya falls on {listDays(amavasya)}. Ekadashi falls on {listDays(ekadashi)}.
          Each row above is the Lahiri panchang for New Delhi at local morning, so a tithi that changes after sunrise is credited to the tithi in force at that calculation time.
        </p>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Open a date for sunrise, Rahu Kalam, Gulika, Yamaganda, and Abhijit. Those clock times depend on the length of that day and will not match a neighbouring month.
          Use the daily page, not this summary, when a ceremony needs an end time for the tithi.
        </p>
      </section>
      )}

      {/* Related */}
      <nav aria-label="Related tools" className="mt-6 pt-6 border-t border-white/[0.04]">
        <div className="flex flex-wrap gap-2">
          {(ne
            ? [
                { href: '/vedic/panchang', label: 'आजको पञ्चाङ्ग' },
                { href: '/vedic/muhurta', label: 'शुभ साइत' },
                { href: '/vedic/choghadiya', label: 'आजको चौघडिया' },
                { href: '/vedic/kundli', label: 'जन्म कुण्डली' },
              ]
            : hi
            ? [
                { href: '/vedic/panchang', label: 'आज का पंचांग' },
                { href: '/vedic/muhurta', label: 'शुभ मुहूर्त' },
                { href: '/vedic/choghadiya', label: 'आज का चौघड़िया' },
                { href: '/vedic/kundli', label: 'जन्म कुंडली' },
              ]
            : [
                { href: '/vedic/panchang', label: "Today's Panchang" },
                { href: '/vedic/muhurta', label: 'Muhurta Finder' },
                { href: '/vedic/choghadiya', label: "Today's Choghadiya" },
                { href: '/vedic/kundli', label: 'Birth Chart (Kundli)' },
              ]
          ).map(tool => (
            <LocaleLink
              key={tool.href}
              href={tool.href}
              className="px-4 py-2 rounded-full text-sm text-zinc-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.04] hover:border-violet-500/30 transition-colors"
            >
              {tool.label}
            </LocaleLink>
          ))}
        </div>
      </nav>
    </article>
  );
}
