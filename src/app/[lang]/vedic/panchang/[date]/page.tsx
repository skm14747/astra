import type { Metadata } from 'next';
import LocaleLink from '@/components/shared/LocaleLink';
import { calculatePanchang } from '@/lib/vedic/panchang';
import { getAllMuhurtas } from '@/lib/vedic/muhurta';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import DatePanchangView from '@/components/vedic/DatePanchangView';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import {
  NE_MONTHS, hiTime, inPanchangDateWindow, neNakshatraName, neTime, neTithiName, neWeekdayName, panchangPlace, panchangSeo,
  toDevanagariDigits,
} from '@/lib/seo/panchang-locale';
import { panchangNow } from '@/lib/seo/panchang-now';
import {
  getAyanaName, getKaranaName, getMasaName, getNakshatraName, getPakshaName, getPanchangYogaName, getRituName,
  getSamvatsaraName, getTithiName, getWeekdayName,
} from '@/lib/vedic/domain-i18n';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const MONTH_NAMES_HI = [
  'जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
  'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर',
];
const DAY_NAMES_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function parseDate(slug: string): Date | null {
  const m = slug.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 6, 0));
  if (isNaN(d.getTime())) return null;
  return d;
}

function adjacentDate(slug: string, offset: number): string {
  const d = parseDate(slug);
  if (!d) return slug;
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
}

export async function generateStaticParams() {
  const today = new Date();
  const params: { date: string }[] = [];
  for (let i = -7; i <= 30; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    params.push({ date: d.toISOString().slice(0, 10) });
  }
  return params;
}

const CAUTION_YOGAS = new Set(['Vishkambha', 'Atiganda', 'Shula', 'Ganda', 'Vyaghata', 'Vajra', 'Vyatipata', 'Parigha', 'Vaidhriti']);

function formatIst(d: Date | null, timeZone = 'Asia/Kolkata'): string {
  if (!d) return 'unavailable';
  return new Intl.DateTimeFormat('en-IN', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(d);
}

export async function generateMetadata({ params }: { params: Promise<{ date: string }> }): Promise<Metadata> {
  const { date: slug } = await params;
  const d = parseDate(slug);
  if (!d) return { title: 'Panchang' };
  const month = MONTH_NAMES[d.getUTCMonth()];
  const day = d.getUTCDate();
  const year = d.getUTCFullYear();
  const dayName = DAY_NAMES_LONG[d.getUTCDay()];

  const locale = await getRequestLocale();
  const place = panchangPlace(locale);
  const panchang = calculatePanchang(d, place.observer, 'lahiri');
  const path = `/vedic/panchang/${slug}/`;

  let timings = 'Sunrise, sunset and Rahu Kaal for New Delhi (IST).';
  let neTimings = 'काठमाडौंको सूर्योदय, सूर्यास्त र राहुकाल (नेपाल समय)।';
  let hiTimings = 'नई दिल्ली का सूर्योदय, सूर्यास्त और राहुकाल (IST)।';
  if (panchang.sunrise && panchang.sunset) {
    const prevSunset = new Date(panchang.sunrise.getTime() - 12 * 3600000);
    const muhurtas = getAllMuhurtas(panchang.sunrise, panchang.sunset, prevSunset, panchang.vara.index);
    const rahu = muhurtas.find((m) => m.name === 'Rahu Kalam');
    const abhijit = muhurtas.find((m) => m.name === 'Abhijit Muhurta');
    const tz = place.timeZone;
    neTimings = `काठमाडौं: सूर्योदय ${neTime(panchang.sunrise, tz)}${rahu ? `, राहुकाल ${neTime(rahu.start, tz)}–${neTime(rahu.end, tz)}` : ''}${abhijit ? `, अभिजित ${neTime(abhijit.start, tz)}–${neTime(abhijit.end, tz)}` : ''} (नेपाल समय)।`;
    hiTimings = `नई दिल्ली: सूर्योदय ${hiTime(panchang.sunrise, tz)}${rahu ? `, राहुकाल ${hiTime(rahu.start, tz)}–${hiTime(rahu.end, tz)}` : ''}${abhijit ? `, अभिजित ${hiTime(abhijit.start, tz)}–${hiTime(abhijit.end, tz)}` : ''} (IST)।`;
    const parts = [
      rahu && `Rahu Kaal ${formatIst(rahu.start)}–${formatIst(rahu.end)}`,
      `sunrise ${formatIst(panchang.sunrise)}`,
    ].filter(Boolean);
    timings = `${parts.join(', ')} (Delhi).`;
  }

  const ne = locale === 'ne';
  const hi = locale === 'hi';
  const title = ne
    ? `${toDevanagariDigits(day)} ${NE_MONTHS[d.getUTCMonth()]} ${toDevanagariDigits(year)} को पञ्चाङ्ग — तिथि, नक्षत्र, राहुकाल (काठमाडौं)`
    : hi
      ? `${day} ${MONTH_NAMES_HI[d.getUTCMonth()]} ${year} का पंचांग — तिथि, नक्षत्र, राहुकाल, शुभ मुहूर्त`
      : `${day} ${month} ${year} Panchang (पंचांग) — Tithi, Rahu Kaal, Muhurat`;
  const description = ne
    ? `${neWeekdayName(d.getUTCDay())}, ${neTithiName(panchang.tithi.index)} तिथि, ${neNakshatraName(panchang.nakshatra.index)} नक्षत्र। ${neTimings}`
    : hi
      ? `${getWeekdayName(d.getUTCDay(), 'hi')}, ${getTithiName(panchang.tithi.index, 'hi')} तिथि, ${getNakshatraName(panchang.nakshatra.index, 'hi')} नक्षत्र। ${hiTimings}`
      : `Panchang for ${dayName}, ${day} ${month} ${year}: ${panchang.tithi.name} tithi, ${panchang.nakshatra.name} nakshatra. ${timings}`;
  const inWindow = inPanchangDateWindow(slug, await panchangNow());

  return {
    title: { absolute: title },
    description,
    ...panchangSeo(path, locale, inWindow),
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

export default async function DailyPanchangPage({ params }: { params: Promise<{ date: string }> }) {
  const { date: slug } = await params;
  const targetDate = parseDate(slug);

  if (!targetDate) {
    return (
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
        <h1 className="font-display text-3xl font-bold text-white">Invalid Date</h1>
        <p className="text-zinc-400 mt-2">Please use the format YYYY-MM-DD.</p>
        <LocaleLink href="/vedic/panchang" className="text-violet-400 hover:underline mt-4 inline-block">
          Go to today&apos;s Panchang
        </LocaleLink>
      </div>
    );
  }

  const locale = await getRequestLocale();
  const ne = locale === 'ne';
  const hi = locale === 'hi';
  const place = panchangPlace(locale);
  const tz = place.timeZone;
  const panchang = calculatePanchang(targetDate, place.observer, 'lahiri');
  let muhurtas: ReturnType<typeof getAllMuhurtas> = [];
  if (panchang.sunrise && panchang.sunset) {
    const prevSunset = new Date(panchang.sunrise.getTime() - 12 * 3600000);
    muhurtas = getAllMuhurtas(panchang.sunrise, panchang.sunset, prevSunset, panchang.vara.index);
  }

  const month = (ne ? NE_MONTHS : hi ? MONTH_NAMES_HI : MONTH_NAMES)[targetDate.getUTCMonth()];
  const day = targetDate.getUTCDate();
  const year = targetDate.getUTCFullYear();
  const dayName = ne
    ? neWeekdayName(targetDate.getUTCDay())
    : hi ? getWeekdayName(targetDate.getUTCDay(), 'hi') : DAY_NAMES_LONG[targetDate.getUTCDay()];
  const rahu = muhurtas.find((m) => m.name === 'Rahu Kalam');
  const prevSlug = adjacentDate(slug, -1);
  const nextSlug = adjacentDate(slug, 1);
  const now = await panchangNow();

  const MOON_PHASES = [
    '🌑','🌒','🌒','🌒','🌓','🌓','🌔','🌔',
    '🌕','🌕','🌖','🌖','🌗','🌗','🌘','🌘',
    '🌑','🌒','🌒','🌒','🌓','🌓','🌔','🌔',
    '🌕','🌕','🌖','🌖','🌗','🌗','🌘',
  ];
  const moonPhase = MOON_PHASES[panchang.tithi.index] || '🌙';

  return (
    <article className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-10">
      <BreadcrumbJsonLd items={[
        { name: ne ? 'गृहपृष्ठ' : hi ? 'होम' : 'Home', href: '/' },
        { name: ne ? 'पञ्चाङ्ग' : hi ? 'पंचांग' : 'Panchang', href: '/vedic/panchang' },
        { name: ne ? `${toDevanagariDigits(day)} ${month} ${toDevanagariDigits(year)}` : hi ? `${day} ${month} ${year}` : `${month} ${day}, ${year}`, href: `/vedic/panchang/${slug}` },
      ]} />

      <DatePanchangView
        panchang={panchang}
        muhurtas={muhurtas}
        slug={slug}
        month={month}
        day={day}
        year={year}
        dayName={dayName}
        prevSlug={prevSlug}
        nextSlug={nextSlug}
        prevFollow={inPanchangDateWindow(prevSlug, now)}
        nextFollow={inPanchangDateWindow(nextSlug, now)}
        moonPhase={moonPhase}
        timeZone={tz}
        placeLabel={ne ? 'काठमाडौं, नेपाल (नेपाल समय)' : hi ? 'नई दिल्ली, भारत (IST)' : undefined}
      />

      {ne ? (
        <section className="mt-12 border-t border-white/[0.04] pt-8 space-y-4 max-w-3xl">
          <h2 className="font-display text-lg font-semibold text-zinc-300">
            {dayName}, {toDevanagariDigits(day)} {month} {toDevanagariDigits(year)} को पञ्चाङ्ग
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            काठमाडौंमा यस दिन {panchang.paksha === 'Shukla' ? 'शुक्ल' : 'कृष्ण'} पक्ष, {neTithiName(panchang.tithi.index)} तिथि र चन्द्रमा {neNakshatraName(panchang.nakshatra.index)} नक्षत्रमा छ।
            योग {panchang.yoga.name} र करण {panchang.karana.name} हो। चान्द्र मास {panchang.masa.name}{panchang.masa.isAdhika ? ' (अधिक मास)' : ''}, विक्रम संवत् {toDevanagariDigits(panchang.samvat.vikram)} र शक संवत् {toDevanagariDigits(panchang.samvat.shaka)}।
          </p>
          <p className="text-sm text-zinc-400 leading-relaxed">
            सूर्योदय {neTime(panchang.sunrise, tz)} र सूर्यास्त {neTime(panchang.sunset, tz)} बजे (नेपाल समय)।
            {rahu ? ` राहुकाल ${neTime(rahu.start, tz)} देखि ${neTime(rahu.end, tz)} सम्म।` : ''}
            {' '}राहुकाल, गुलिक काल, यमगण्ड र अभिजित मुहूर्त दिनको लम्बाइका भाग हुन्, त्यसैले यिनको समय हरेक दिन र हरेक सहरमा फरक हुन्छ।
            तिथि प्रायः दिनको बीचमा फेरिन्छ; व्रत वा पूजाका लागि माथि देखाइएको तिथि समाप्ति समय हेर्नुहोस्।
          </p>
          <p className="text-sm text-zinc-400 leading-relaxed">
            {panchang.karana.name === 'Vishti' ? 'आज विष्टि करण (भद्रा) छ, जुन शुभ कार्य र यात्राका लागि राम्रो मानिँदैन। ' : ''}
            गणना लाहिरी अयनांश र astronomy-engine बाट काठमाडौंको अक्षांश-देशान्तरका लागि गरिएको हो। अर्को सहरका लागि मुख्य पञ्चाङ्ग पृष्ठमा स्थान बदल्नुहोस्।
          </p>
        </section>
      ) : hi ? (
        <section className="mt-12 border-t border-white/[0.04] pt-8 space-y-4 max-w-3xl">
          <h2 className="font-display text-lg font-semibold text-zinc-300">
            {dayName}, {day} {month} {year} का पंचांग
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            नई दिल्ली में इस दिन {getPakshaName(panchang.paksha, 'hi')} पक्ष, {getTithiName(panchang.tithi.index, 'hi')} तिथि और चंद्रमा {getNakshatraName(panchang.nakshatra.index, 'hi')} नक्षत्र में है।
            योग {getPanchangYogaName(panchang.yoga.index, 'hi')} और करण {getKaranaName(panchang.karana.name, 'hi')} है। चंद्र मास {getMasaName(panchang.masa.index, 'hi', panchang.masa.isAdhika)}, {getRituName(panchang.ritu, 'hi')} ऋतु, {getAyanaName(panchang.ayana, 'hi')}।
            विक्रम संवत् {panchang.samvat.vikram}, शक संवत् {panchang.samvat.shaka}, संवत्सर {getSamvatsaraName(panchang.samvat.samvatsara, 'hi')}।
          </p>
          <p className="text-sm text-zinc-400 leading-relaxed">
            सूर्योदय {hiTime(panchang.sunrise, tz)} और सूर्यास्त {hiTime(panchang.sunset, tz)} बजे (IST)।
            {rahu ? ` राहुकाल ${hiTime(rahu.start, tz)} से ${hiTime(rahu.end, tz)} तक।` : ''}
            {' '}राहुकाल, गुलिक काल, यमगंड और अभिजित मुहूर्त दिन की लंबाई के हिस्से हैं, इसलिए इनका समय हर दिन और हर शहर में बदलता है।
            तिथि अक्सर दिन के बीच में बदलती है; व्रत या पूजा के लिए ऊपर दिया गया तिथि समाप्ति समय देखें, केवल कैलेंडर की तारीख नहीं।
          </p>
          <p className="text-sm text-zinc-400 leading-relaxed">
            {CAUTION_YOGAS.has(panchang.yoga.name)
              ? `${getPanchangYogaName(panchang.yoga.index, 'hi')} योग उन योगों में है जिन्हें शास्त्रीय मुहूर्त ग्रंथ नए कार्य के आरंभ के लिए सावधानी से देखते हैं। इससे पूरा दिन अशुभ नहीं होता — तिथि के साथ मिलाकर देखें और केवल वही कार्य टालें जिसे मुहूर्त तालिका अशुभ बताती है।`
              : `${getPanchangYogaName(panchang.yoga.index, 'hi')} योग नए कार्य के लिए सामान्यतः वर्जित योगों में नहीं है। फिर भी कार्य को चौघड़िया और राहुकाल के अनुसार चुनें, केवल योग के नाम से नहीं।`}
            {' '}
            {panchang.karana.name === 'Vishti' ? 'आज विष्टि करण (भद्रा) है, जिसे मांगलिक कार्य और यात्रा के लिए अच्छा नहीं माना जाता। ' : ''}
            गणना लाहिरी अयनांश और astronomy-engine से नई दिल्ली के अक्षांश-देशांतर के लिए की गई है। किसी दूसरे शहर के लिए मुख्य पंचांग पेज पर स्थान बदलें।
          </p>
        </section>
      ) : (
      <section className="mt-12 border-t border-white/[0.04] pt-8 space-y-4 max-w-3xl">
        <h2 className="font-display text-lg font-semibold text-zinc-300">
          Panchang for {dayName}, {month} {day}, {year}
        </h2>
        <p className="text-sm text-zinc-400 leading-relaxed">
          For New Delhi on this date the almanac shows {panchang.paksha} paksha, tithi {panchang.tithi.name}, Moon in {panchang.nakshatra.name} nakshatra, yoga {panchang.yoga.name}, and karana {panchang.karana.name}.
          The weekday is {panchang.vara.name}. The lunar month is {panchang.masa.name}{panchang.masa.isAdhika ? ' (Adhik Maas)' : ''}, {panchang.ritu} ritu, {panchang.ayana} ayana.
          Vikram samvat {panchang.samvat.vikram}, Shaka {panchang.samvat.shaka}, samvatsara {panchang.samvat.samvatsara}.
        </p>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Sunrise is {formatIst(panchang.sunrise, tz)} IST and sunset is {formatIst(panchang.sunset, tz)} IST. Rahu Kalam, Gulika Kalam, Yamaganda, and Abhijit Muhurta on this page are fractions of that day length, so they are not the same clock times as the day before.
          A tithi often begins or ends in the middle of the civil date. If a vrata needs a specific tithi, use the end time shown above rather than the calendar date alone.
        </p>
        <p className="text-sm text-zinc-400 leading-relaxed">
          {CAUTION_YOGAS.has(panchang.yoga.name)
            ? `${panchang.yoga.name} is one of the yogas classical muhurta lists treat with caution for starting a new venture. It does not spoil the whole day — pair it with the tithi and avoid only the work that the muhurta table marks inauspicious.`
            : `${panchang.yoga.name} is not in the short list of yogas usually avoided for fresh beginnings. Still match the activity to the choghadiya and to Rahu Kalam rather than to the yoga name alone.`}
          {' '}
          {panchang.karana.name === 'Vishti'
            ? 'The karana is Vishti (Bhadra), which electional practice treats as poor for ceremonies and travel.'
            : `The karana is ${panchang.karana.name}.`}
          {' '}
          Positions use the Lahiri ayanamsa and astronomy-engine (VSOP87 / modern lunar models), calculated in the browser for this latitude. Change the city on the main panchang if the ceremony is not in Delhi — sunrise moves with the place.
        </p>
      </section>
      )}

      {/* Related links */}
      <nav aria-label="Related tools" className="mt-8 pt-6 border-t border-white/[0.04]">
        <h2 className="text-sm font-medium text-zinc-400 mb-4">{ne ? 'सम्बन्धित उपकरण' : hi ? 'संबंधित टूल' : 'Related Tools'}</h2>
        <div className="flex flex-wrap gap-2">
          {(ne
            ? [
                { href: '/vedic/muhurta', label: 'शुभ साइत' },
                { href: '/vedic/nakshatra', label: 'नक्षत्र र नामाक्षर' },
                { href: '/vedic/choghadiya', label: 'आजको चौघडिया' },
                { href: '/vedic/kundli', label: 'जन्म कुण्डली' },
              ]
            : hi
            ? [
                { href: '/vedic/muhurta', label: 'शुभ मुहूर्त' },
                { href: '/vedic/nakshatra', label: 'नक्षत्र' },
                { href: '/vedic/choghadiya', label: 'आज का चौघड़िया' },
                { href: '/vedic/kundli', label: 'जन्म कुंडली' },
              ]
            : [
                { href: '/vedic/muhurta', label: 'Muhurta Finder' },
                { href: '/vedic/nakshatra', label: 'Nakshatra Analysis' },
                { href: '/vedic/transits', label: 'Planetary Transits' },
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
