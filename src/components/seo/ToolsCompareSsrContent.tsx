import LocaleLink from '@/components/shared/LocaleLink';

/**
 * SSR comparison block for /tools — privacy differentiator for GEO/citability.
 */
export default function ToolsCompareSsrContent() {
  return (
    <section
      className="mx-auto max-w-6xl px-4 sm:px-6 pb-12"
      aria-label="Privacy comparison for free astrology calculators"
    >
      <div className="border-t border-white/[0.04] pt-8 space-y-4">
        <h2 className="font-display text-lg font-semibold text-zinc-300">
          Private by design — browser-only vs account portals
        </h2>
        <p className="text-sm text-zinc-500 leading-relaxed max-w-3xl">
          Every Astra Destiny calculator (Kundli, Dasha, Kundli Milan, Panchang, and more) runs with{' '}
          <strong className="text-zinc-400">astronomy-engine (VSOP87)</strong> and Lahiri Ayanamsa in your browser.
          No login wall; birth details are not sent to our servers.
        </p>
        <div className="overflow-x-auto rounded-xl border border-white/[0.04]">
          <table className="w-full text-sm text-left">
            <thead className="bg-white/[0.03] text-zinc-400">
              <tr>
                <th className="px-4 py-2 font-medium">Need</th>
                <th className="px-4 py-2 font-medium">Astra Destiny</th>
                <th className="px-4 py-2 font-medium">Many free Kundli sites</th>
              </tr>
            </thead>
            <tbody className="text-zinc-500 divide-y divide-white/[0.04]">
              <tr>
                <td className="px-4 py-2 text-zinc-300">Sign up</td>
                <td className="px-4 py-2">Not required</td>
                <td className="px-4 py-2">Often required for PDF / save</td>
              </tr>
              <tr>
                <td className="px-4 py-2 text-zinc-300">Where data lives</td>
                <td className="px-4 py-2">Your browser only</td>
                <td className="px-4 py-2">Uploaded profiles common</td>
              </tr>
              <tr>
                <td className="px-4 py-2 text-zinc-300">Stack transparency</td>
                <td className="px-4 py-2">
                  <LocaleLink href="/methodology/" className="text-violet-400 hover:underline">Documented methodology</LocaleLink>
                </td>
                <td className="px-4 py-2">Often unspecified</td>
              </tr>
              <tr>
                <td className="px-4 py-2 text-zinc-300">Scope</td>
                <td className="px-4 py-2">294 algorithms · 46 calculators</td>
                <td className="px-4 py-2">Usually chart + a few extras</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
