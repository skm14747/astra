import { cacheLife } from 'next/cache';
import type { ProseLinker } from '@/lib/seo/prose-links';
import LocaleLink from '@/components/shared/LocaleLink';
import { RASHI_GLYPH } from '@/lib/vedic/glyphs';
import { RASHI_NAMES, TITHI_NAMES } from '@/lib/vedic/constants';
import { getNakshatraName, getWeekdayName } from '@/lib/vedic/domain-i18n';
import {
  IST, NAME_SYLLABLES, RASHI_LORDS, RASHI_SLUGS, istDateKey, rashiForecast, rashifalDay,
  type RashiForecast, type RashifalDay,
} from '@/lib/vedic/rashifal';
import { RASHIFAL_COPY, type RashifalCopy, type RashifalLocale } from '@/content/rashifal';

const SCORE_COLORS = ['', 'text-red-400', 'text-orange-400', 'text-yellow-400', 'text-emerald-400', 'text-green-400'];

const HI_TITHI_BASE = [
  'प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी', 'षष्ठी', 'सप्तमी',
  'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी',
];

export function tithiName(index: number, lang: RashifalLocale): string {
  if (lang === 'en') return TITHI_NAMES[index];
  if (index === 14) return 'पूर्णिमा';
  if (index === 29) return 'अमावस्या';
  return `${index < 15 ? 'शुक्ल' : 'कृष्ण'} ${HI_TITHI_BASE[index % 15]}`;
}

const intlTag = (lang: RashifalLocale) => (lang === 'hi' ? 'hi-IN' : 'en-IN');

function formatDate(d: Date, lang: RashifalLocale): string {
  return new Intl.DateTimeFormat(intlTag(lang), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: IST }).format(d);
}

function formatTime(d: Date, lang: RashifalLocale): string {
  return new Intl.DateTimeFormat(intlTag(lang), { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: IST }).format(d);
}

const stars = (n: number) => '★'.repeat(n) + '☆'.repeat(5 - n);

function today(): RashifalDay {
  return rashifalDay(istDateKey(new Date()));
}

function DayHeader({ day, copy, lang }: { day: RashifalDay; copy: RashifalCopy; lang: RashifalLocale }) {
  return (
    <p className="text-sm text-zinc-400">
      <time dateTime={day.dateKey}>{formatDate(day.sunrise, lang)}</time>
      {' · '}
      {copy.labels.moonIn(copy.names[day.moonRashi])}
      {day.moonIngress && <> → {copy.names[day.moonIngress.rashi]} ({formatTime(day.moonIngress.at, lang)})</>}
    </p>
  );
}

function Score({ f, copy }: { f: RashiForecast; copy: RashifalCopy }) {
  return (
    <span className={`text-sm ${SCORE_COLORS[f.score]}`} aria-label={`${copy.labels.score}: ${f.score}/5`}>
      {stars(f.score)}
    </span>
  );
}

/** All 12 signs for today. */
export async function RashifalHubToday({ lang }: { lang: RashifalLocale }) {
  'use cache';
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 });
  const copy = RASHIFAL_COPY[lang];
  const day = today();

  return (
    <section aria-label={copy.hub.h1} className="space-y-5">
      <DayHeader day={day} copy={copy} lang={lang} />
      <ul className="grid gap-4 sm:grid-cols-2">
        {RASHI_SLUGS.map((slug, i) => {
          const f = rashiForecast(day, i);
          const reading = copy.houses[f.moonHouse - 1];
          return (
            <li key={slug} className="glass-card rounded-2xl p-5 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl" aria-hidden>{RASHI_GLYPH[RASHI_NAMES[i]]}</span>
                <div className="flex-1 min-w-0">
                  <h2 className="font-display text-lg font-semibold text-white">
                    {copy.names[i]}
                    <span className="text-zinc-500 text-sm font-normal"> ({lang === 'hi' ? copy.latin[i] : `${RASHIFAL_COPY.hi.names[i]} · ${RASHI_NAMES[i]}`})</span>
                  </h2>
                  <Score f={f} copy={copy} />
                </div>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">{reading.overview}</p>
              {f.chandrashtama && <p className="text-xs text-orange-300">{copy.chandrashtama}</p>}
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>
                  {copy.labels.luckyNumber}: {f.luckyNumber} · {copy.labels.luckyColor}: {copy.colors[f.lord]}
                </span>
                <LocaleLink href={`/rashifal/${slug}/`} className="text-amber-300 hover:text-amber-200 font-medium">
                  {copy.labels.readFull} →
                </LocaleLink>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="text-xs text-zinc-600">{copy.labels.timeNote}</p>
    </section>
  );
}

const TONE_RANK = { good: 2, mixed: 1, bad: 0 } as const;

/** English "today's horoscope" ranking: signs ordered by day rating, each linking to its full rashifal. */
export async function HoroscopeRankingToday() {
  'use cache';
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 });
  const copy = RASHIFAL_COPY.en;
  const day = today();
  const ranked = RASHI_SLUGS.map((slug, i) => ({ slug, f: rashiForecast(day, i) })).sort(
    (a, b) =>
      b.f.score - a.f.score ||
      TONE_RANK[b.f.tone] - TONE_RANK[a.f.tone] ||
      Number(b.f.jupiterFavourable) - Number(a.f.jupiterFavourable) ||
      a.f.rashi - b.f.rashi,
  );

  return (
    <section aria-label="Today's horoscope ranking" className="space-y-5">
      <DayHeader day={day} copy={copy} lang="en" />
      <ol className="space-y-3">
        {ranked.map(({ slug, f }, rank) => {
          const reading = copy.houses[f.moonHouse - 1];
          return (
            <li key={slug} className="glass-card rounded-2xl p-5 flex gap-4">
              <span className="font-display text-2xl font-bold text-zinc-500 w-8 shrink-0 text-right">{rank + 1}</span>
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h2 className="font-display text-lg font-semibold text-white">
                    <span aria-hidden>{RASHI_GLYPH[RASHI_NAMES[f.rashi]]} </span>
                    {RASHI_NAMES[f.rashi]}
                    <span className="text-zinc-500 text-sm font-normal"> ({copy.latin[f.rashi]} · {RASHIFAL_COPY.hi.names[f.rashi]})</span>
                  </h2>
                  <Score f={f} copy={copy} />
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">{reading.overview} {reading.career}</p>
                {f.chandrashtama && <p className="text-xs text-orange-300">{copy.chandrashtama}</p>}
                <LocaleLink href={`/rashifal/${slug}/`} className="inline-block text-sm text-amber-300 hover:text-amber-200 font-medium">
                  Full {RASHI_NAMES[f.rashi]} reading: love, health, lucky number, Rahu Kaal →
                </LocaleLink>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="text-xs text-zinc-600">{copy.labels.timeNote}</p>
    </section>
  );
}

/** One sign's full reading for today. */
export async function RashiToday({ lang, rashi }: { lang: RashifalLocale; rashi: number }) {
  'use cache';
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 });
  const copy = RASHIFAL_COPY[lang];
  const day = today();
  const f = rashiForecast(day, rashi);
  const reading = copy.houses[f.moonHouse - 1];
  const sections = [
    { label: copy.labels.overview, text: reading.overview },
    { label: copy.labels.career, text: reading.career },
    { label: copy.labels.love, text: reading.love },
    { label: copy.labels.health, text: reading.health },
  ];

  return (
    <section aria-label={copy.sign.h1(copy.names[rashi])} className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <DayHeader day={day} copy={copy} lang={lang} />
        <Score f={f} copy={copy} />
      </div>

      {(f.chandrashtama || day.moonIngress) && (
        <div className="rounded-xl border border-orange-400/20 bg-orange-400/[0.04] p-4 text-sm text-orange-200 space-y-1">
          {f.chandrashtama && <p>{copy.chandrashtama}</p>}
          {day.moonIngress && f.moonHouseAfterIngress && (
            <p>{copy.ingress(formatTime(day.moonIngress.at, lang), copy.names[day.moonIngress.rashi], copy.ordinal(f.moonHouseAfterIngress))}</p>
          )}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {sections.map((s) => (
          <div key={s.label} className="glass-card rounded-2xl p-5">
            <h2 className="section-title mb-2">{s.label}</h2>
            <p className="text-sm text-zinc-300 leading-relaxed">{s.text}</p>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-2xl p-5 space-y-2">
        <h2 className="section-title mb-1">{copy.labels.transits}</h2>
        <p className="text-sm text-zinc-300 leading-relaxed">{copy.jupiter(copy.ordinal(f.jupiterHouse), f.jupiterFavourable)}</p>
        <p className="text-sm text-zinc-300 leading-relaxed">
          {copy.saturn(copy.ordinal(f.saturnHouse), f.saturnPhase)}
          {f.saturnPhase.startsWith('sade-sati') || f.saturnPhase.startsWith('dhaiya') ? (
            <>
              {' '}
              <LocaleLink href="/vedic/sade-sati/" className="text-amber-300 hover:text-amber-200">
                {lang === 'hi' ? 'साढ़े साती कैलकुलेटर' : 'Sade Sati calculator'}
              </LocaleLink>
            </>
          ) : null}
        </p>
      </div>

      <dl className="grid gap-3 grid-cols-2 lg:grid-cols-4 text-sm">
        {[
          [copy.labels.luckyNumber, String(f.luckyNumber)],
          [copy.labels.luckyColor, copy.colors[f.lord]],
          [copy.labels.tithi, tithiName(day.tithiIndex, lang)],
          [copy.labels.nakshatra, getNakshatraName(day.nakshatraIndex, lang)],
          [copy.labels.vara, getWeekdayName(day.varaIndex, lang)],
          [copy.labels.rahuKaal, day.rahuKaal ? `${formatTime(day.rahuKaal.start, lang)} – ${formatTime(day.rahuKaal.end, lang)}` : '—'],
          [copy.labels.abhijit, day.abhijit ? `${formatTime(day.abhijit.start, lang)} – ${formatTime(day.abhijit.end, lang)}` : '—'],
          [copy.labels.lord, copy.lords[RASHI_LORDS[rashi]]],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-3">
            <dt className="text-zinc-500 text-xs">{k}</dt>
            <dd className="text-zinc-200 mt-1">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="text-xs text-zinc-600">{copy.labels.timeNote}</p>
    </section>
  );
}

/** Evergreen facts about a sign (static). */
export function RashiAbout({ lang, rashi }: { lang: RashifalLocale; rashi: number }) {
  const copy = RASHIFAL_COPY[lang];
  const facts = [
    [copy.labels.lord, copy.lords[RASHI_LORDS[rashi]]],
    [copy.labels.element, copy.elements[rashi % 4]],
    [copy.labels.modality, copy.modalities[rashi % 3]],
    [copy.labels.syllables, NAME_SYLLABLES[rashi]],
  ];
  return (
    <div>
      <h2 className="font-display text-lg font-semibold text-zinc-200 mb-3">{copy.labels.about(copy.names[rashi])}</h2>
      <dl className="grid gap-3 sm:grid-cols-2 text-sm">
        {facts.map(([k, v]) => (
          <div key={k} className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-3">
            <dt className="text-zinc-500 text-xs">{k}</dt>
            <dd className="text-zinc-200 mt-1">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function RashifalMethod({ lang }: { lang: RashifalLocale }) {
  const copy = RASHIFAL_COPY[lang];
  return (
    <div className="space-y-3">
      <h2 className="font-display text-lg font-semibold text-zinc-200">{copy.labels.method}</h2>
      {copy.method.map((p) => (
        <p key={p.slice(0, 32)} className="text-sm text-zinc-400 leading-relaxed">{p}</p>
      ))}
      <LocaleLink href="/vedic/kundli/" className="inline-block text-sm text-amber-300 hover:text-amber-200 font-medium">
        {copy.labels.findSign} →
      </LocaleLink>
    </div>
  );
}

export function RashifalFaq({ faqs, title, link = (t) => t }: {
  faqs: { question: string; answer: string }[];
  title: string;
  link?: ProseLinker;
}) {
  return (
    <div>
      <h2 className="font-display text-lg font-semibold text-zinc-200 mb-3">{title}</h2>
      <div className="space-y-4">
        {faqs.map((f) => (
          <div key={f.question}>
            <h3 className="text-sm font-semibold text-zinc-200">{f.question}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed mt-1">{link(f.answer)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function OtherSigns({ lang, current }: { lang: RashifalLocale; current?: number }) {
  const copy = RASHIFAL_COPY[lang];
  return (
    <nav aria-label={copy.labels.otherSigns}>
      <h2 className="font-display text-lg font-semibold text-zinc-200 mb-3">{copy.labels.otherSigns}</h2>
      <ul className="flex flex-wrap gap-2">
        {RASHI_SLUGS.map((slug, i) =>
          i === current ? null : (
            <li key={slug}>
              <LocaleLink
                href={`/rashifal/${slug}/`}
                className="inline-block rounded-full border border-white/[0.08] px-3 py-1 text-sm text-zinc-300 hover:border-amber-300/40 hover:text-amber-200"
              >
                {RASHI_GLYPH[RASHI_NAMES[i]]} {copy.names[i]}
              </LocaleLink>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
