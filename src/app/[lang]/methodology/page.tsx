import type { Metadata } from 'next';
import { englishOnlyPageMetadata } from '@/lib/seo/english-only-metadata';
import LocaleLink from '@/components/shared/LocaleLink';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';

export async function generateMetadata(): Promise<Metadata> {
  return englishOnlyPageMetadata({
    title: "Astrology Calculation Methods & Accuracy",
    description: "How Astra Destiny calculates Vedic charts: astronomy-engine (VSOP87), ayanamsa options, whole-sign houses, sidereal conversion, and why results may differ between calculators.",
    path: "/methodology/",
    openGraph: {
      title: "Astrology Calculation Methods & Accuracy | Astra Destiny",
      description: "Technical details on how Astra Destiny computes Vedic birth charts, planetary positions, and astrological analyses.",
      type: "article",
    },
  });
}

export default function MethodologyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-8 space-y-8">
      <BreadcrumbJsonLd items={[{ name: 'Home', href: '/' }, { name: 'Methodology', href: '/methodology' }]} />

      <header>
        <div className="zodiac-divider mb-4">
          <span className="text-xs text-violet-400/40">⚙ ☉ ⚙</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          How Astra Destiny&apos;s Calculations Work
        </h1>
        <p className="text-zinc-400 mt-2">
          One calculation pipeline, documented end to end — library, ephemeris model, coordinates, ayanamsa, houses,
          and how to verify outputs.
        </p>
      </header>

      <div className="prose prose-invert prose-zinc max-w-none prose-headings:font-display prose-headings:text-zinc-200 prose-p:text-zinc-400 prose-p:leading-relaxed prose-li:text-zinc-400 prose-strong:text-zinc-200 prose-a:text-violet-400 prose-a:no-underline hover:prose-a:underline prose-table:text-sm prose-th:text-zinc-300 prose-td:text-zinc-400">
        <h2>Calculation Pipeline (Summary)</h2>
        <p>
          Astra Destiny uses a <strong>single astronomy stack</strong>. We do not run Swiss Ephemeris, and we do not
          load NASA DE440/DE431 binary ephemeris files. Every Kundli, Panchang, dasha, and transit page below draws
          from the same path:
        </p>
        <ol>
          <li>
            <strong>Library</strong> — <code>astronomy-engine</code> (v2.x, CosineKitty) for Sun, Moon, and planet
            positions.
          </li>
          <li>
            <strong>Planetary model</strong> — VSOP87 analytical series for the planets; dedicated modern lunar
            models for the Moon. The library is designed for high astronomical precision and is commonly compared
            to JPL Horizons-class results by its authors. Nutation uses standard IAU models.
          </li>
          <li>
            <strong>Coordinates</strong> — Geocentric vectors with aberration, converted to true ecliptic of date
            (tropical longitude). Planetary speed is estimated from a ±30-minute finite difference.
          </li>
          <li>
            <strong>Sidereal correction</strong> — Tropical longitude minus the selected ayanamsa, wrapped to
            0°–360°.
          </li>
          <li>
            <strong>Ayanamsa options</strong> — Lahiri (default), KP, and Raman.
          </li>
          <li>
            <strong>Houses</strong> — Whole-sign for the default Rashi chart; Sripati Bhava Chalit in the Full
            Report. The KP module computes sub-lords from sidereal longitude with KP ayanamsa (Placidus cusps are
            not implemented).
          </li>
          <li>
            <strong>Verification</strong> — Intermediate steps are shown in the Full Report; this page is the
            public record of assumptions so users can compare against other software.
          </li>
        </ol>

        <h2>Who Creates and Reviews Content</h2>
        <p>Astra Destiny separates algorithmic calculation from educational writing:</p>
        <ul>
          <li>
            <strong>Calculators</strong> — Chart engines, dashas, yogas, and related tools are coded from classical
            Jyotish rules (see Classical Text References below). Outputs come from the computation stack on this
            page, not from free-form AI invention at request time.
          </li>
          <li>
            <strong>Educational prose and journal</strong> — Guides, tool intros, FAQs, and journal articles are
            written and maintained by the Astra Destiny editorial team. See our{' '}
            <LocaleLink href="/editorial-team">editorial team</LocaleLink> page for roles and review
            responsibilities.
          </li>
          <li>
            <strong>Review</strong> — Copy and labeled interpretations are checked against the classical sources we
            cite and against live calculator outputs so explanations stay aligned with what the tools actually
            return. Standards for sourcing, labeling, and corrections are in our{' '}
            <LocaleLink href="/editorial-policy">editorial policy</LocaleLink>.
          </li>
        </ul>

        <h2>1. Which Library Is Used?</h2>
        <p>
          Planetary and lunar positions are computed with the open-source{' '}
          <strong>astronomy-engine</strong> JavaScript/TypeScript library. Ascendant, GMST, obliquity, mean lunar
          nodes (Rahu/Ketu), ayanamsa, and Vedic rule engines are implemented in Astra Destiny&apos;s own TypeScript
          modules on top of that library. There is one astronomy library in this stack — not Swiss Ephemeris and
          not a second parallel ephemeris engine.
        </p>

        <h2>2. Which Ephemeris / Planetary Model?</h2>
        <p>
          astronomy-engine evaluates <strong>VSOP87</strong> series for planetary heliocentric/geocentric positions
          and modern lunar theories for the Moon. That is an analytical ephemeris model, not a dump of NASA JPL
          DE440 or DE431 binary files. Phrases like “Swiss Ephemeris–grade” or “NASA JPL DE440” elsewhere on the
          web (or in older Astra copy) are inaccurate for this product; this page is authoritative.
        </p>
        <p>
          The library applies light-time and aberration where configured (Astra requests aberration-corrected
          geocentric vectors). Times are handled via Terrestrial Time (TT) with the library’s ΔT model.
        </p>

        <h2>3. How Are Planetary Coordinates Computed?</h2>
        <ol>
          <li>Convert the user’s local civil datetime (with place-based timezone) to an astronomy-engine time.</li>
          <li>
            Compute a geocentric position vector for the body (<code>GeoVector</code>, aberration on).
          </li>
          <li>
            Convert that vector to ecliptic of date (<code>Ecliptic</code>) and read tropical ecliptic longitude
            (and latitude when needed).
          </li>
          <li>
            Estimate daily speed from longitudes 30 minutes before and after the event time.
          </li>
          <li>
            For Rahu/Ketu on standard charts, use the <strong>mean lunar node</strong> (Meeus-style Ω formula);
            Ketu = Rahu + 180°. True-node helpers exist in the engine module for specialized tools.
          </li>
          <li>
            Compute the tropical Ascendant from Greenwich mean sidereal time, observer longitude/latitude, and
            mean obliquity, then convert to sidereal with the same ayanamsa as the planets.
          </li>
        </ol>

        <h2>4. How Is the Sidereal Correction Applied?</h2>
        <p>
          Vedic charts use the sidereal zodiac. After tropical longitude λ<sub>t</sub> is obtained:
        </p>
        <p>
          <strong>λ<sub>s</sub> = (λ<sub>t</sub> − A) mod 360°</strong>, where A is the ayanamsa for the birth
          (or event) time.
        </p>
        <p>
          Rashi, Nakshatra, Pada, dasha start, and house assignment all use λ<sub>s</sub>. Western-style tropical
          positions are an intermediate step only.
        </p>

        <h2>5. Which Ayanamsa Values Are Supported?</h2>
        <table>
          <thead>
            <tr>
              <th>System</th>
              <th>Default?</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Lahiri (Chitrapaksha)</td>
              <td>Yes</td>
              <td>
                Official Indian Astronomical Ephemeris convention; Spica (Chitra) at 0° Libra. Linear TT-based
                formula used in-app.
              </td>
            </tr>
            <tr>
              <td>KP (Krishnamurti)</td>
              <td>KP tools</td>
              <td>Slight offset from Lahiri; used on <LocaleLink href="/vedic/kp">KP System</LocaleLink> flows.</td>
            </tr>
            <tr>
              <td>Raman (B.V. Raman)</td>
              <td>Optional</td>
              <td>Selectable where the UI exposes ayanamsa choice.</td>
            </tr>
          </tbody>
        </table>
        <p>
          These are closed-form approximations suitable for chart work. Near Rashi or Nakshatra boundaries, a
          different ayanamsa (or a higher-order Lahiri implementation in other software) can change the sign or
          star by a few arc-minutes to a degree.
        </p>

        <h2>6. Which House System Is Used?</h2>
        <table>
          <thead>
            <tr>
              <th>System</th>
              <th>Where</th>
              <th>Method</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Whole-sign</td>
              <td>Default Kundli / Parashari / Jaimini Rashi charts</td>
              <td>Lagna sign = 1st house; each following sign is the next house. Planets are housed by sign.</td>
            </tr>
            <tr>
              <td>Sripati (Bhava Chalit)</td>
              <td>
                <LocaleLink href="/vedic/report">Full Report</LocaleLink>
              </td>
              <td>House midpoints and sandhis from Ascendant and MC; planets may shift bhava vs Rashi chart.</td>
            </tr>
            <tr>
              <td>KP sub-lords</td>
              <td>
                <LocaleLink href="/vedic/kp">KP System</LocaleLink>
              </td>
              <td>
                Sign / star / sub / sub-sub lords from sidereal longitude with KP ayanamsa. Placidus house cusps
                are <strong>not</strong> computed in the current KP calculator.
              </td>
            </tr>
          </tbody>
        </table>

        <h2>7. How Can Results Be Checked?</h2>
        <ul>
          <li>
            Use the <LocaleLink href="/vedic/report">Full Report</LocaleLink> to inspect intermediate longitudes,
            ayanamsa, and house placements.
          </li>
          <li>
            Compare against another program only after matching ayanamsa (Lahiri vs KP vs Raman), house system
            (whole-sign vs equal vs Placidus), and node type (mean vs true).
          </li>
          <li>
            Email <strong>contact@astradestiny.com</strong> or use <LocaleLink href="/contact">Contact</LocaleLink>{' '}
            with birth data you are willing to share if you find a discrepancy. We investigate against the methods
            on this page.
          </li>
        </ul>
        <p>
          We do not claim dual engines (e.g. Swiss Ephemeris <em>and</em> JPL DE440). One library, one documented
          sidereal layer, classical Jyotish rules on top.
        </p>

        <h2>Astrological Traditions Followed</h2>
        <ul>
          <li>
            <strong>Parashari</strong> — Primary Vedic framework; BPHS as the main rule source for yogas, doshas,
            dashas, Vargas, and related analysis.
          </li>
          <li>
            <strong>Jaimini</strong> — Chara Karakas, Rashi Drishti, and Chara Dasha where those tools appear.
          </li>
          <li>
            <strong>Tajaka</strong> — Varshaphal (annual chart) and Tajaka yoga rules.
          </li>
          <li>
            <strong>Krishnamurti Paddhati (KP)</strong> — KP ayanamsa and sub-lord tables on KP-specific pages.
          </li>
          <li>
            <strong>Matrix of Destiny and numerology</strong> — Separate non-Jyotish systems, labeled as such.
          </li>
        </ul>

        <h2>Classical Text References</h2>
        <ul>
          <li>
            <strong>Brihat Parashara Hora Shastra (BPHS)</strong> — Yogas, Doshas, Shadbala, Dashas, Vargas.
          </li>
          <li>
            <strong>Uttara Kalamrita</strong> — Indu Lagna and additional Yoga definitions.
          </li>
          <li>
            <strong>Saravali</strong> — Planetary combinations and house significations.
          </li>
          <li>
            <strong>Jataka Parijata</strong> — Dosha cancellation and refined Yoga rules.
          </li>
          <li>
            <strong>Jaimini Sutras</strong> — Chara Karakas, Rashi Drishti, Chara Dasha.
          </li>
          <li>
            <strong>Tajaka Neelakanthi</strong> — Varshaphal and Tajaka Yogas.
          </li>
        </ul>

        <h2>Specific Calculation Methods</h2>

        <h3>Nakshatra &amp; Pada</h3>
        <p>
          Each of the 27 Nakshatras spans 13°20′ of the sidereal ecliptic, with four Padas of 3°20′. The Moon’s
          Nakshatra sets the Vimshottari starting dasha and feeds Ashtakoota matching.
        </p>

        <h3>Vimshottari Dasha</h3>
        <p>
          The 120-year cycle starts from the Moon’s progress through its birth Nakshatra. Balance of the first
          Mahadasha is proportional to the remaining Nakshatra arc; Antardasha and finer levels follow proportional
          subdivision.
        </p>

        <h3>Yoga &amp; Dosha Detection</h3>
        <p>
          Auspicious Yogas and Doshas follow BPHS formation rules, with strength labels based on dignity and house
          placement where implemented.
        </p>

        <h3>Ashtakavarga &amp; Shadbala</h3>
        <p>
          Bhinna / Sarva Ashtakavarga follow BPHS bindu rules. Shadbala follows the six-fold strength framework
          (Sthana, Dig, Kala, Cheshta, Naisargika, Drig) expressed in Shashtiamsas.
        </p>

        <h2>Why Results May Differ Between Calculators</h2>
        <ul>
          <li>
            <strong>Ayanamsa choice</strong> — Lahiri, KP, Raman (and systems we do not offer, such as Yukteswar)
            can differ enough to move cusp-bound planets.
          </li>
          <li>
            <strong>Ephemeris / theory</strong> — Swiss Ephemeris (DE-series files), JPL Horizons, and VSOP87-based
            libraries can disagree by arc-seconds to arc-minutes, especially for historical dates.
          </li>
          <li>
            <strong>House system</strong> — Whole-sign vs equal (from Asc degree) vs Placidus vs Sripati changes
            house lords and bhava placement.
          </li>
          <li>
            <strong>Mean vs true nodes</strong> — Astra’s standard charts use mean Rahu/Ketu.
          </li>
          <li>
            <strong>ΔT, geocoding, and historical timezones</strong> — Especially for Indian cities before modern
            timezone standards.
          </li>
          <li>
            <strong>Rounding</strong> — Astra keeps finer precision than degree-rounded displays.
          </li>
        </ul>

        <h2>How Users Report Errors</h2>
        <p>
          Email <strong>contact@astradestiny.com</strong> or use our <LocaleLink href="/contact">contact</LocaleLink>{' '}
          page. Include the page URL, birth data you are willing to share, and what you expected versus what Astra
          showed. We investigate against the methods above and correct confirmed bugs.
        </p>

        <h2>Open Approach</h2>
        <p>
          Transparency is the product requirement here: one stack, named models, named defaults. For who writes
          educational copy, see the <LocaleLink href="/editorial-team">editorial team</LocaleLink> and{' '}
          <LocaleLink href="/editorial-policy">editorial policy</LocaleLink>.
        </p>
      </div>
    </article>
  );
}
