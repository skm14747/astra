import LocaleLink from '@/components/shared/LocaleLink';
import { createProseLinker } from '@/lib/seo/prose-links';
import { RASHI_GLYPH } from '@/lib/vedic/glyphs';
import { RASHI_NAMES } from '@/lib/vedic/constants';
import { RASHI_SLUGS } from '@/lib/vedic/rashi-slugs';
import {
  houseFrom, inDhaiya, inSadeSati, jupiterFavourable, ketuRashi, signYear, yearTransits,
  type SignSpan, type SlowPlanet, type YearTransits,
} from '@/lib/vedic/yearly-rashifal';
import { RASHIFAL_COPY, type RashifalLocale } from '@/content/rashifal';
import { YEARLY_COPY } from '@/content/rashifal/yearly';
import { RashifalFaq } from './Rashifal';
import { VIVAH_YEAR } from '@/lib/vedic/vivah-year';

const IST = 'Asia/Kolkata';
const SCORE_COLORS = ['', 'text-red-400', 'text-orange-400', 'text-yellow-400', 'text-emerald-400', 'text-green-400'];
const stars = (n: number) => '★'.repeat(n) + '☆'.repeat(5 - n);

function fmtDay(d: Date, lang: RashifalLocale): string {
  return new Intl.DateTimeFormat(lang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', timeZone: IST }).format(d);
}

/** Span bounds for display; a span ending at the year boundary shows 31 December. */
function spanDates(s: SignSpan, lang: RashifalLocale): [string, string] {
  const endsYear = s.end.getUTCMonth() === 11 && s.end.getUTCDate() === 31 && s.end.getUTCHours() === 18;
  return [fmtDay(s.start, lang), fmtDay(endsYear ? new Date(s.end.getTime() - 1) : s.end, lang)];
}

const listJoin = (items: string[], lang: RashifalLocale) =>
  new Intl.ListFormat(lang === 'hi' ? 'hi' : 'en', { style: 'long', type: 'conjunction' }).format(items);

function monthList(months: number[], lang: RashifalLocale): string {
  return months.length ? listJoin(months.map((m) => YEARLY_COPY[lang].months[m]), lang) : '';
}

const SADE_SATI_PHASE: Record<RashifalLocale, Record<number, string>> = {
  hi: { 12: 'पहला चरण', 1: 'दूसरा (शिखर) चरण', 2: 'अंतिम चरण' },
  en: { 12: 'first phase', 1: 'second (peak) phase', 2: 'final phase' },
};

function signFacts(t: YearTransits, rashi: number, lang: RashifalLocale) {
  const copy = RASHIFAL_COPY[lang];
  const y = YEARLY_COPY[lang];
  const sy = signYear(t, rashi);
  const name = copy.names[rashi];
  const range = (s: SignSpan) => spanDates(s, lang).join(' – ');
  const sadeSatiSpans = t.spans.Saturn.filter((s) => inSadeSati(houseFrom(rashi, s.rashi)));
  const dhaiyaSpans = t.spans.Saturn.filter((s) => inDhaiya(houseFrom(rashi, s.rashi)));
  const goodJupiter = t.spans.Jupiter.filter((s) => jupiterFavourable(houseFrom(rashi, s.rashi)));
  const best = monthList(sy.bestMonths, lang);
  const hard = monthList(sy.hardMonths, lang);
  const dhaiya = listJoin(dhaiyaSpans.map(range), lang);
  const sadeSatiAnswer = sadeSatiSpans.length
    ? y.sadeSatiAnswer({
        name,
        y: t.year,
        phases: listJoin(sadeSatiSpans.map((s) => `${range(s)} (${SADE_SATI_PHASE[lang][houseFrom(rashi, s.rashi)]})`), lang),
      })
    : y.noSadeSatiAnswer({ name, y: t.year, dhaiya });
  const jupiterAnswer = goodJupiter.length
    ? y.jupiterAnswer({
        name,
        y: t.year,
        good: listJoin(goodJupiter.map((s) => `${range(s)} (${copy.names[s.rashi]}, ${copy.ordinal(houseFrom(rashi, s.rashi))} ${y.labels.house})`), lang),
      })
    : y.noJupiterAnswer({ name, y: t.year });
  return { sy, name, best, hard, sadeSatiAnswer, jupiterAnswer };
}

function PlanetSection({ t, rashi, lang, planet }: { t: YearTransits; rashi: number; lang: RashifalLocale; planet: SlowPlanet }) {
  const copy = RASHIFAL_COPY[lang];
  const y = YEARLY_COPY[lang];
  const readings = planet === 'Jupiter' ? y.jupiter : planet === 'Saturn' ? y.saturn : y.rahu;
  const heading = planet === 'Jupiter' ? y.labels.jupiterIn(t.year) : planet === 'Saturn' ? y.labels.saturnIn(t.year) : y.labels.rahuIn(t.year);
  return (
    <div className="space-y-3">
      <h2 className="font-display text-xl font-semibold text-zinc-100">{heading}</h2>
      {t.spans[planet].map((s) => {
        const house = houseFrom(rashi, s.rashi);
        const [from, to] = spanDates(s, lang);
        const label =
          planet === 'Rahu'
            ? `${y.labels.span(from, to, y.planet.Rahu, copy.names[s.rashi], copy.ordinal(house))}; ${y.planet.Ketu} ${copy.names[ketuRashi(s.rashi)]}`
            : y.labels.span(from, to, y.planet[planet], copy.names[s.rashi], copy.ordinal(house));
        return (
          <div key={s.start.toISOString()} className="glass-card rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-amber-200">{label}</h3>
            <p className="text-sm text-zinc-300 leading-relaxed mt-2">{readings[house - 1]}</p>
          </div>
        );
      })}
    </div>
  );
}

function EclipseList({ t, lang, rashi }: { t: YearTransits; lang: RashifalLocale; rashi?: number }) {
  const copy = RASHIFAL_COPY[lang];
  const y = YEARLY_COPY[lang];
  const hasPenumbral = t.eclipses.some((e) => e.kind === 'penumbral');
  return (
    <div className="space-y-3">
      <h2 className="font-display text-xl font-semibold text-zinc-100">{y.labels.eclipses(t.year)}</h2>
      <ul className="space-y-2 text-sm text-zinc-300">
        {t.eclipses.map((e) => (
          <li key={e.date.toISOString()} className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-3">
            <strong className="text-zinc-100">{fmtDay(e.date, lang)}</strong> — {y.eclipseKind[e.kind] ?? e.kind} {y.eclipseType[e.type]},{' '}
            {copy.names[e.rashi]} {lang === 'hi' ? 'राशि में' : ''}
            {rashi !== undefined && <> ({y.labels.yourHouse(copy.ordinal(houseFrom(rashi, e.rashi)))})</>}
          </li>
        ))}
      </ul>
      {hasPenumbral && <p className="text-xs text-zinc-500">{y.penumbralNote}</p>}
    </div>
  );
}

function Method({ lang, year }: { lang: RashifalLocale; year: number }) {
  const y = YEARLY_COPY[lang];
  return (
    <div className="space-y-3">
      <h2 className="font-display text-lg font-semibold text-zinc-200">{y.labels.method}</h2>
      {y.method(year).map((p) => (
        <p key={p.slice(0, 32)} className="text-sm text-zinc-400 leading-relaxed">{p}</p>
      ))}
      <LocaleLink href="/vedic/kundli/" className="inline-block text-sm text-amber-300 hover:text-amber-200 font-medium">
        {RASHIFAL_COPY[lang].labels.findSign} →
      </LocaleLink>
    </div>
  );
}

export function YearlySignBody({ lang, rashi }: { lang: RashifalLocale; rashi: number }) {
  const t = yearTransits();
  const copy = RASHIFAL_COPY[lang];
  const y = YEARLY_COPY[lang];
  const { sy, name, best, hard, sadeSatiAnswer, jupiterAnswer } = signFacts(t, rashi, lang);
  const faqs = y.signFaqs({ name, y: t.year, sadeSatiAnswer, jupiterAnswer, best, hard });
  const link = createProseLinker(lang, `/rashifal/${t.year}/${RASHI_SLUGS[rashi]}/`, { skip: ['/vedic/sade-sati/'] });

  return (
    <div className="space-y-10">
      <section className="glass-card rounded-2xl p-5 space-y-2" aria-label={y.labels.summary}>
        <div className="flex items-center gap-3">
          <h2 className="section-title">{y.labels.summary}</h2>
          <span className={`text-sm ${SCORE_COLORS[sy.overall]}`}>{stars(sy.overall)}</span>
        </div>
        <p className="text-sm text-zinc-300 leading-relaxed">
          {link(y.summary({ name, y: t.year, overall: sy.overall, best, hard, sadeSati: sy.sadeSati, dhaiya: sy.dhaiya }))}
        </p>
        <LocaleLink href={`/rashifal/${RASHI_SLUGS[rashi]}/`} className="inline-block text-sm text-amber-300 hover:text-amber-200 font-medium">
          {y.labels.daily(name)} →
        </LocaleLink>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-zinc-100">{y.labels.monthByMonth}</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-zinc-500 text-xs">
                <th className="py-2 pr-3 font-normal">{y.labels.month}</th>
                <th className="py-2 pr-3 font-normal">{y.labels.rating}</th>
                <th className="py-2 pr-3 font-normal">{y.planet.Jupiter}</th>
                <th className="py-2 pr-3 font-normal">{y.planet.Saturn}</th>
                <th className="py-2 font-normal">{y.planet.Rahu}</th>
              </tr>
            </thead>
            <tbody className="text-zinc-300">
              {sy.months.map((m) => (
                <tr key={m.month} className="border-t border-white/[0.04]">
                  <td className="py-2 pr-3">{y.months[m.month]}</td>
                  <td className={`py-2 pr-3 ${SCORE_COLORS[m.score]}`}>{stars(m.score)}</td>
                  <td className="py-2 pr-3">{copy.ordinal(m.jupiterHouse)}</td>
                  <td className="py-2 pr-3">{copy.ordinal(m.saturnHouse)}</td>
                  <td className="py-2">{copy.ordinal(m.rahuHouse)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-zinc-600">{lang === 'hi' ? 'भाव आपकी चंद्र राशि से गिने गए हैं।' : 'Houses are counted from your Moon sign.'}</p>
      </section>

      <PlanetSection t={t} rashi={rashi} lang={lang} planet="Jupiter" />
      <PlanetSection t={t} rashi={rashi} lang={lang} planet="Saturn" />
      <LocaleLink href="/vedic/sade-sati/" className="inline-block text-sm text-amber-300 hover:text-amber-200">
        {lang === 'hi' ? 'अपनी कुंडली से साढ़े साती की सटीक तारीखें देखें' : 'Check exact Sade Sati dates from your chart'} →
      </LocaleLink>
      <PlanetSection t={t} rashi={rashi} lang={lang} planet="Rahu" />
      <EclipseList t={t} lang={lang} rashi={rashi} />

      <div className="border-t border-white/[0.04] pt-8 space-y-10">
        <RashifalFaq faqs={faqs} title={y.labels.faq} link={link} />
        <Method lang={lang} year={t.year} />
        <YearlySignLinks lang={lang} current={rashi} />
      </div>
    </div>
  );
}

function YearlySignLinks({ lang, current }: { lang: RashifalLocale; current?: number }) {
  const copy = RASHIFAL_COPY[lang];
  const y = YEARLY_COPY[lang];
  const year = yearTransits().year;
  return (
    <nav aria-label={y.labels.otherSigns(year)}>
      <h2 className="font-display text-lg font-semibold text-zinc-200 mb-3">{y.labels.otherSigns(year)}</h2>
      <ul className="flex flex-wrap gap-2">
        {RASHI_SLUGS.map((slug, i) =>
          i === current ? null : (
            <li key={slug}>
              <LocaleLink
                href={`/rashifal/${year}/${slug}/`}
                className="inline-block rounded-full border border-white/[0.08] px-3 py-1 text-sm text-zinc-300 hover:border-amber-300/40 hover:text-amber-200"
              >
                {RASHI_GLYPH[RASHI_NAMES[i]]} {copy.names[i]} {year}
              </LocaleLink>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

export function YearlyHubBody({ lang }: { lang: RashifalLocale }) {
  const t = yearTransits();
  const copy = RASHIFAL_COPY[lang];
  const y = YEARLY_COPY[lang];
  const years = RASHI_SLUGS.map((_, i) => signYear(t, i));
  const names = (pred: (i: number) => boolean) => listJoin(copy.names.filter((_, i) => pred(i)), lang) || y.labels.none;
  const datesFor = (planet: SlowPlanet) =>
    t.spans[planet].map((s) => y.labels.hubSpan(...spanDates(s, lang), copy.names[s.rashi])).join('; ');
  const faqs = y.hubFaqs({
    y: t.year,
    sadeSati: names((i) => years[i].sadeSati),
    dhaiya: names((i) => years[i].dhaiya),
    saturnDates: datesFor('Saturn'),
    jupiterDates: datesFor('Jupiter'),
  });

  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-zinc-100">{y.labels.keyTransits(t.year)}</h2>
        <dl className="grid gap-3 sm:grid-cols-3 text-sm">
          {(['Jupiter', 'Saturn', 'Rahu'] as const).map((p) => (
            <div key={p} className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
              <dt className="text-zinc-400 font-semibold">{y.planet[p]}</dt>
              {t.spans[p].map((s) => (
                <dd key={s.start.toISOString()} className="text-zinc-300 mt-1">
                  {y.labels.hubSpan(...spanDates(s, lang), copy.names[s.rashi])}
                  {p === 'Rahu' && ` (${y.planet.Ketu}: ${copy.names[ketuRashi(s.rashi)]})`}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-zinc-100">{y.labels.allSigns(t.year)}</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {years.map((sy, i) => {
            const best = monthList(sy.bestMonths.slice(0, 4), lang);
            const status = [sy.sadeSati && y.labels.sadeSati, sy.dhaiya && y.labels.dhaiya].filter(Boolean).join(', ');
            return (
              <li key={RASHI_SLUGS[i]} className="glass-card rounded-2xl p-5 space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-2xl" aria-hidden>{RASHI_GLYPH[RASHI_NAMES[i]]}</span>
                  <h3 className="font-display text-lg font-semibold text-white flex-1">
                    {copy.names[i]} {t.year}
                    <span className="text-zinc-500 text-sm font-normal"> ({lang === 'hi' ? copy.latin[i] : RASHI_NAMES[i]})</span>
                  </h3>
                  <span className={`text-sm ${SCORE_COLORS[sy.overall]}`}>{stars(sy.overall)}</span>
                </div>
                {best && (
                  <p className="text-sm text-zinc-400">
                    {y.labels.bestMonths}: <span className="text-zinc-200">{best}{sy.bestMonths.length > 4 ? '…' : ''}</span>
                  </p>
                )}
                {status && (
                  <p className="text-sm text-zinc-400">
                    {y.labels.saturnStatus}: <span className="text-orange-300">{status}</span>
                  </p>
                )}
                <LocaleLink href={`/rashifal/${t.year}/${RASHI_SLUGS[i]}/`} className="inline-block text-sm text-amber-300 hover:text-amber-200 font-medium">
                  {y.labels.readYear} →
                </LocaleLink>
              </li>
            );
          })}
        </ul>
      </section>

      <EclipseList t={t} lang={lang} />

      <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <LocaleLink href="/rashifal/" className="text-amber-300 hover:text-amber-200 font-medium">
          {copy.hub.h1} →
        </LocaleLink>
        <LocaleLink href="/vedic/sade-sati/" className="text-amber-300 hover:text-amber-200 font-medium">
          {lang === 'hi' ? 'साढ़े साती कैलकुलेटर' : 'Sade Sati calculator'} →
        </LocaleLink>
        <LocaleLink href={`/vivah-muhurat/${VIVAH_YEAR}/`} className="text-amber-300 hover:text-amber-200 font-medium">
          {lang === 'hi' ? `विवाह मुहूर्त ${VIVAH_YEAR}` : `Vivah Muhurat ${VIVAH_YEAR}`} →
        </LocaleLink>
      </p>

      <div className="border-t border-white/[0.04] pt-8 space-y-10">
        <RashifalFaq faqs={faqs} title={y.labels.faq} />
        <Method lang={lang} year={t.year} />
      </div>
    </div>
  );
}
