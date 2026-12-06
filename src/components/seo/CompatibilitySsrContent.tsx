import LocaleLink from '@/components/shared/LocaleLink';

/**
 * Server-rendered educational content for Kundli Milan / compatibility.
 * Ensures crawlers see hybrid tool+education HTML (gun-milan SERP intent).
 */
export default function CompatibilitySsrContent() {
  return (
    <section
      className="mx-auto max-w-5xl px-4 sm:px-6 pb-12"
      aria-label="About Kundli Milan and Ashtakoota matching"
    >
      <div className="border-t border-white/[0.04] pt-8 space-y-8">
        <div>
          <h2 className="font-display text-lg font-semibold text-zinc-300 mb-3">
            What is Kundli Milan? (कुंडली मिलान / Gun Milan)
          </h2>
          <p className="text-sm text-zinc-500 leading-relaxed max-w-3xl">
            Kundli Milan (Ashtakoota Guna Matching) is the traditional North Indian method for
            assessing marriage compatibility from two birth charts. It scores eight Moon-based
            factors (Kootas) for a maximum of <strong className="text-zinc-400">36 Gunas</strong>.
            A total of 18 or above is commonly treated as acceptable for marriage discussions;
            scores above 25 are often read as strong natural harmony. The score is one classical
            input — not a verdict on relationship success.
          </p>
        </div>

        <div>
          <h3 className="text-base font-semibold text-zinc-300 mb-3">
            The eight Ashtakoota factors (36 points)
          </h3>
          <div className="overflow-x-auto rounded-xl border border-white/[0.04]">
            <table className="w-full text-sm text-left">
              <thead className="bg-white/[0.03] text-zinc-400">
                <tr>
                  <th className="px-4 py-2 font-medium">Koota</th>
                  <th className="px-4 py-2 font-medium">Max</th>
                  <th className="px-4 py-2 font-medium">What it compares</th>
                </tr>
              </thead>
              <tbody className="text-zinc-500 divide-y divide-white/[0.04]">
                <tr>
                  <td className="px-4 py-2 text-zinc-300">Varna</td>
                  <td className="px-4 py-2">1</td>
                  <td className="px-4 py-2">Spiritual / ego compatibility from Moon signs</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 text-zinc-300">Vashya</td>
                  <td className="px-4 py-2">2</td>
                  <td className="px-4 py-2">Mutual attraction and influence patterns</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 text-zinc-300">Tara</td>
                  <td className="px-4 py-2">3</td>
                  <td className="px-4 py-2">Birth-star (Nakshatra) harmony and support</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 text-zinc-300">Yoni</td>
                  <td className="px-4 py-2">4</td>
                  <td className="px-4 py-2">Sexual / instinctive compatibility symbols</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 text-zinc-300">Graha Maitri</td>
                  <td className="px-4 py-2">5</td>
                  <td className="px-4 py-2">Mental friendship of Moon-sign lords</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 text-zinc-300">Gana</td>
                  <td className="px-4 py-2">6</td>
                  <td className="px-4 py-2">Temperament (Deva / Manushya / Rakshasa)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 text-zinc-300">Bhakoot</td>
                  <td className="px-4 py-2">7</td>
                  <td className="px-4 py-2">Relative Moon-sign positions (health &amp; prosperity themes)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 text-zinc-300">Nadi</td>
                  <td className="px-4 py-2">8</td>
                  <td className="px-4 py-2">Highest weight — health / progeny themes; same Nadi scores 0</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="text-base font-semibold text-zinc-300 mb-3">How to use this free calculator</h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-zinc-500 max-w-3xl">
            <li>Create birth profiles for both partners with accurate date, time, and place.</li>
            <li>Open Kundli Milan and select both profiles (partner order can change some kootas).</li>
            <li>Review each koota score, the total out of 36, and Manglik (Mangal Dosha) flags.</li>
            <li>Read Nadi and Bhakoot carefully — classical practice weighs them more than Varna alone.</li>
          </ol>
        </div>

        <p className="text-xs text-zinc-600 max-w-3xl leading-relaxed">
          Planetary positions use astronomy-engine (VSOP87 / modern lunar models) with Lahiri Ayanamsa
          by default. Matching is educational; it is not medical, legal, or relationship advice.
          See <LocaleLink href="/methodology/" className="text-violet-400 hover:underline">Methodology</LocaleLink> and{' '}
          <LocaleLink href="/disclaimer/" className="text-violet-400 hover:underline">Disclaimer</LocaleLink>.
        </p>
      </div>
    </section>
  );
}
