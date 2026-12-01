export type ToolSsrEducationSeo = {
  seoIntro: { heading: string; text: string };
  faqs?: { question: string; answer: string }[];
  relatedTools?: { href: string; label: string }[];
};

/**
 * Always-on SSR education for tool layouts (Vedic / Matrix).
 * Ensures AdSense/crawler HTML has definitional copy + FAQs without waiting on client trees.
 */
export default function VedicSsrEducation({
  seo,
  honestyNote = 'vedic',
}: {
  seo: ToolSsrEducationSeo;
  honestyNote?: 'vedic' | 'matrix';
}) {
  const paragraphs = seo.seoIntro.text
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section
      className="mx-auto max-w-5xl px-4 sm:px-6 pb-12"
      aria-label={seo.seoIntro.heading}
    >
      <div className="border-t border-white/[0.04] pt-8 space-y-8">
        <div>
          <h2 className="font-display text-lg font-semibold text-zinc-300 mb-3">
            {seo.seoIntro.heading}
          </h2>
          <div className="max-w-3xl space-y-4">
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 64)} className="text-sm text-zinc-500 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {seo.faqs && seo.faqs.length > 0 ? (
          <div>
            <h2 className="font-display text-lg font-semibold text-zinc-300 mb-4">
              Frequently asked questions
            </h2>
            <dl className="max-w-3xl space-y-5">
              {seo.faqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="text-sm font-medium text-zinc-300">{faq.question}</dt>
                  <dd className="mt-1.5 text-sm text-zinc-500 leading-relaxed">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}

        {seo.relatedTools && seo.relatedTools.length > 0 ? (
          <div>
            <h3 className="text-sm font-semibold text-zinc-400 mb-3">Related calculators</h3>
            <ul className="flex flex-wrap gap-2 text-sm">
              {seo.relatedTools.map((tool) => (
                <li key={tool.href}>
                  <a
                    href={`${tool.href.endsWith('/') ? tool.href : `${tool.href}/`}`}
                    className="text-violet-400 hover:text-violet-300 underline-offset-2 hover:underline"
                  >
                    {tool.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <p className="text-xs text-zinc-600 max-w-3xl leading-relaxed">
          {honestyNote === 'vedic' ? (
            <>
              Planetary positions use astronomy-engine (VSOP87 / modern lunar models) with Lahiri Ayanamsa by
              default — not Swiss Ephemeris and not NASA JPL DE binary files. Calculations run in your browser.
            </>
          ) : (
            <>
              Matrix of Destiny math runs entirely in your browser from your birth date — no account required and
              no birth data is uploaded.
            </>
          )}{' '}
          See{' '}
          <a href="/methodology/" className="text-violet-400 hover:underline">
            Methodology
          </a>{' '}
          and{' '}
          <a href="/disclaimer/" className="text-violet-400 hover:underline">
            Disclaimer
          </a>
          .
        </p>
      </div>
    </section>
  );
}
