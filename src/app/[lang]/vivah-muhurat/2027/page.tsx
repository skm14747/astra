import type { Metadata } from 'next';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { localeSeo } from '@/lib/seo/page-metadata';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import LocaleLink from '@/components/shared/LocaleLink';
import { RashifalFaq, tithiName } from '@/components/rashifal/Rashifal';
import { rashifalLocale, type RashifalLocale } from '@/content/rashifal';
import { VIVAH_COPY } from '@/content/vivah';
import { getNakshatraName, getWeekdayName } from '@/lib/vedic/domain-i18n';
import { VIVAH_YEAR, vivahYear, type VivahWindow } from '@/lib/vedic/vivah-muhurat';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';
const PATH = `/vivah-muhurat/${VIVAH_YEAR}/`;
const IST = 'Asia/Kolkata';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const copy = VIVAH_COPY[rashifalLocale(locale)];
  const title = copy.title(VIVAH_YEAR);
  const description = copy.description(VIVAH_YEAR);
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: locale === 'en' ? PATH : `/${locale}${PATH}`,
      type: 'article',
      images: [{ url: `${BASE_URL}/api/og?tool=muhurta&title=${encodeURIComponent(copy.h1(VIVAH_YEAR))}`, width: 1200, height: 630 }],
    },
    ...localeSeo(PATH, locale),
  };
}

const tag = (lang: RashifalLocale) => (lang === 'hi' ? 'hi-IN' : 'en-IN');
const fmtDate = (iso: string, lang: RashifalLocale) =>
  new Intl.DateTimeFormat(tag(lang), { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
const fmtTime = (d: Date, lang: RashifalLocale) =>
  new Intl.DateTimeFormat(tag(lang), { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: IST }).format(d);
const istDay = (d: Date) => new Date(d.getTime() + 5.5 * 3_600_000).toISOString().slice(0, 10);
function windowLabel(w: VivahWindow, date: string, lang: RashifalLocale, nextDay: string): string {
  const startNext = istDay(w.start) !== date;
  const endNext = istDay(w.end) !== date;
  if (startNext) return `${fmtTime(w.start, lang)} – ${fmtTime(w.end, lang)} (${nextDay})`;
  return `${fmtTime(w.start, lang)} – ${fmtTime(w.end, lang)}${endNext ? ` (${nextDay})` : ''}`;
}

export default async function VivahMuhuratPage() {
  const lang = rashifalLocale(await getRequestLocale());
  const copy = VIVAH_COPY[lang];
  const v = vivahYear();
  const y = v.year;
  const byMonth = copy.months.map((_, m) => v.days.filter((d) => Number(d.date.slice(5, 7)) - 1 === m));
  const maxCount = Math.max(...byMonth.map((d) => d.length));
  const list = (xs: string[]) => new Intl.ListFormat(lang === 'hi' ? 'hi' : 'en', { style: 'long', type: 'conjunction' }).format(xs);
  const best = list(copy.months.filter((_, m) => byMonth[m].length === maxCount));
  const range = (p: { first: string; last: string }) => (p.first === p.last ? fmtDate(p.first, lang) : `${fmtDate(p.first, lang)} – ${fmtDate(p.last, lang)}`);
  const faqs = copy.faqs({
    y,
    count: v.days.length,
    best,
    kharmas: list(v.periods.kharmas.map(range)),
    devshayani: v.devshayani ? fmtDate(v.devshayani, lang) : '—',
    devuthani: v.devuthani ? fmtDate(v.devuthani, lang) : '—',
  });
  const home = lang === 'hi' ? 'होम' : 'Home';

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: home, href: '/' },
          { name: lang === 'hi' ? 'मुहूर्त' : 'Muhurta', href: '/vedic/muhurta' },
          { name: copy.h1(y), href: `/vivah-muhurat/${y}` },
        ]}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-6">
        <Breadcrumbs
          items={[
            { label: lang === 'hi' ? 'मुहूर्त' : 'Muhurta', href: '/vedic/muhurta' },
            { label: copy.h1(y), href: `/vivah-muhurat/${y}` },
          ]}
        />
      </div>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-10">
        <header className="space-y-3">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            {copy.h1(y)}
            {lang === 'en' && <span className="block text-lg font-normal text-zinc-500 mt-1">विवाह मुहूर्त {y}</span>}
          </h1>
          {copy.intro(y, v.days.length).map((p) => (
            <p key={p.slice(0, 32)} className="text-zinc-400 leading-relaxed max-w-3xl">{p}</p>
          ))}
        </header>

        <section className="glass-card rounded-2xl p-5 space-y-4" aria-label={copy.labels.summary}>
          <h2 className="section-title">{copy.labels.summary}</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            {copy.summary({
              y,
              count: v.days.length,
              best,
              first: v.days.length ? fmtDate(v.days[0].date, lang) : '—',
              last: v.days.length ? fmtDate(v.days[v.days.length - 1].date, lang) : '—',
            })}
          </p>
          <div>
            <h3 className="text-xs text-zinc-500 mb-2">{copy.labels.countByMonth}</h3>
            <ul className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-sm">
              {copy.months.map((m, i) => (
                <li key={m}>
                  <a href={`#month-${i + 1}`} className="block rounded-lg bg-white/[0.03] border border-white/[0.05] px-2 py-1.5 hover:border-amber-300/40">
                    <span className="text-zinc-400">{m}</span> <strong className={byMonth[i].length ? 'text-amber-200' : 'text-zinc-600'}>{byMonth[i].length}</strong>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {copy.months.map((m, i) => {
          const days = byMonth[i];
          const reasons = v.monthBlocks[i].map((r) => copy.reasons[r]);
          return (
            <section key={m} id={`month-${i + 1}`} className="space-y-3 scroll-mt-24">
              <h2 className="font-display text-xl font-semibold text-zinc-100">{copy.monthHeading(m, y)}</h2>
              {days.length ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-zinc-500 text-xs">
                        <th className="py-2 pr-3 font-normal">{copy.labels.date}</th>
                        <th className="py-2 pr-3 font-normal">{copy.labels.weekday}</th>
                        <th className="py-2 pr-3 font-normal">{copy.labels.nakshatra}</th>
                        <th className="py-2 pr-3 font-normal">{copy.labels.tithi}</th>
                        <th className="py-2 font-normal">{copy.labels.time}</th>
                      </tr>
                    </thead>
                    <tbody className="text-zinc-300">
                      {days.map((d) => (
                        <tr key={d.date} className="border-t border-white/[0.04] align-top">
                          <td className="py-2 pr-3 whitespace-nowrap text-zinc-100">{fmtDate(d.date, lang)}</td>
                          <td className="py-2 pr-3">{getWeekdayName(d.weekday, lang)}</td>
                          <td className="py-2 pr-3">{[...new Set(d.windows.flatMap((w) => w.nakshatras))].map((n) => getNakshatraName(n, lang)).join(', ')}</td>
                          <td className="py-2 pr-3">{[...new Set(d.windows.flatMap((w) => w.tithis))].map((t) => tithiName(t, lang)).join(', ')}</td>
                          <td className="py-2">
                            {d.windows.map((w) => (
                              <div key={w.start.toISOString()}>{windowLabel(w, d.date, lang, copy.labels.nextDay)}</div>
                            ))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-sm text-zinc-400">{reasons.length ? copy.noDates(list(reasons)) : copy.noDatesPlain}</p>
              )}
            </section>
          );
        })}

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-zinc-100">{copy.labels.periods(y)}</h2>
          <ul className="space-y-2 text-sm text-zinc-300">
            {(Object.keys(v.periods) as (keyof typeof v.periods)[]).flatMap((r) =>
              v.periods[r].map((p) => (
                <li key={`${r}-${p.first}`} className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-3">
                  <strong className="text-zinc-100">{copy.reasons[r]}</strong>: {range(p)}
                </li>
              )),
            )}
          </ul>
        </section>

        <div className="border-t border-white/[0.04] pt-8 space-y-10">
          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-zinc-200">{copy.labels.rules}</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-zinc-400 leading-relaxed">
              {copy.rules.map((r) => <li key={r.slice(0, 32)}>{r}</li>)}
            </ul>
            <p className="text-sm text-zinc-500 leading-relaxed">{copy.disclaimer}</p>
          </div>
          <RashifalFaq faqs={faqs} title={copy.labels.faq} />
          <nav aria-label={copy.labels.tools}>
            <h2 className="font-display text-lg font-semibold text-zinc-200 mb-3">{copy.labels.tools}</h2>
            <ul className="flex flex-wrap gap-2 text-sm">
              {[
                ['/vedic/compatibility/', copy.labels.gunMilan],
                ['/vedic/mangal-dosha/', copy.labels.mangalDosha],
                ['/vedic/muhurta/', copy.labels.muhurtaTool],
                ['/vedic/panchang/', copy.labels.panchang],
              ].map(([href, label]) => (
                <li key={href}>
                  <LocaleLink href={href} className="inline-block rounded-full border border-white/[0.08] px-3 py-1 text-zinc-300 hover:border-amber-300/40 hover:text-amber-200">
                    {label}
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
