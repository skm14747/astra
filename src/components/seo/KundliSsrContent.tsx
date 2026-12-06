import LocaleLink from '@/components/shared/LocaleLink';

/**
 * Server-rendered education + privacy/methodology proof for free kundli SERPs.
 * Crawlers that skip JS still get a definitional answer and honest stack facts.
 */
export default function KundliSsrContent() {
  return (
    <section
      className="mx-auto max-w-5xl px-4 sm:px-6 pb-12"
      aria-label="About free Kundli calculators"
    >
      <div className="border-t border-white/[0.04] pt-8 space-y-8">
        <div>
          <h2 className="font-display text-lg font-semibold text-zinc-300 mb-3">
            Free Kundli calculator — what you get
          </h2>
          <p className="text-sm text-zinc-500 leading-relaxed max-w-3xl">
            A Kundli (Janam Kundli) is the sidereal Vedic birth chart for your exact birth time and place.
            Astra builds the Rashi chart (D1) with Navagraha positions, houses, nakshatras, and dignities
            using <strong className="text-zinc-400">astronomy-engine (VSOP87 / modern lunar models)</strong> and{' '}
            <strong className="text-zinc-400">Lahiri Ayanamsa</strong> by default. Chart math runs in your browser —
            birth data is not uploaded. Full pipeline:{' '}
            <LocaleLink href="/methodology/" className="text-violet-400 hover:underline">Methodology</LocaleLink>.
          </p>
        </div>

        <div>
          <h3 className="text-base font-semibold text-zinc-300 mb-3">
            Why browser-local Kundli vs login-required sites
          </h3>
          <div className="overflow-x-auto rounded-xl border border-white/[0.04]">
            <table className="w-full text-sm text-left">
              <thead className="bg-white/[0.03] text-zinc-400">
                <tr>
                  <th className="px-4 py-2 font-medium">Factor</th>
                  <th className="px-4 py-2 font-medium">Astra Destiny</th>
                  <th className="px-4 py-2 font-medium">Typical login portals</th>
                </tr>
              </thead>
              <tbody className="text-zinc-500 divide-y divide-white/[0.04]">
                <tr>
                  <td className="px-4 py-2 text-zinc-300">Account</td>
                  <td className="px-4 py-2">None required</td>
                  <td className="px-4 py-2">Often email / phone signup</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 text-zinc-300">Birth data</td>
                  <td className="px-4 py-2">Stays on your device (localStorage)</td>
                  <td className="px-4 py-2">Usually stored on their servers</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 text-zinc-300">Ephemeris claim</td>
                  <td className="px-4 py-2">astronomy-engine (VSOP87) — documented</td>
                  <td className="px-4 py-2">Varies; often Swiss Ephemeris or opaque</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 text-zinc-300">Depth</td>
                  <td className="px-4 py-2">294 algorithms · 46 calculators</td>
                  <td className="px-4 py-2">Often chart + PDF upsell</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 text-zinc-300">Price</td>
                  <td className="px-4 py-2">Free for all listed tools</td>
                  <td className="px-4 py-2">Freemium / paid reports common</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="text-base font-semibold text-zinc-300 mb-3">How to generate a free Kundli here</h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-zinc-500 max-w-3xl">
            <li>Create a birth profile with date, exact time, and place of birth.</li>
            <li>Open this page to see Lagna, planetary table, and North/South Indian chart styles.</li>
            <li>Continue to Dashas, Yogas, Navamsa, or Kundli Milan from the same profile.</li>
          </ol>
        </div>

        <p className="text-xs text-zinc-600 max-w-3xl leading-relaxed">
          Astra does not use Swiss Ephemeris and does not load NASA JPL DE440 binary files. Educational use only —
          see <LocaleLink href="/disclaimer/" className="text-violet-400 hover:underline">Disclaimer</LocaleLink>.
        </p>
      </div>
    </section>
  );
}
