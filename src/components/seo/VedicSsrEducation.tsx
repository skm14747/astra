import { getRequestLocale } from '@/lib/i18n/request-locale';
import { serverT } from '@/lib/i18n/server';
import { LOCALIZED_TOOL_UI } from '@/content/localized-tools';
import { urlFor } from '@/lib/seo/page-graph';

export type ToolSsrEducationSeo = {
  seoIntro: { heading: string; text: string };
  faqs?: { question: string; answer: string }[];
};

/**
 * Always-on SSR education for tool layouts (Vedic / Matrix).
 * Ensures AdSense/crawler HTML has definitional copy + FAQs without waiting on client trees.
 */
export default async function VedicSsrEducation({
  seo,
  honestyNote = 'vedic',
}: {
  seo: ToolSsrEducationSeo;
  honestyNote?: 'vedic' | 'matrix';
}) {
  const locale = await getRequestLocale();
  const t = serverT(locale);
  const ui = LOCALIZED_TOOL_UI[locale];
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
              {ui.faqHeading}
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

        <p className="text-xs text-zinc-600 max-w-3xl leading-relaxed">
          {honestyNote === 'vedic' ? ui.vedicNote : ui.matrixNote}{' '}
          <a href={urlFor(locale, '/methodology/')} className="text-violet-400 hover:underline">
            {t('footer.methodology')}
          </a>
          {' · '}
          <a href={urlFor(locale, '/disclaimer/')} className="text-violet-400 hover:underline">
            {t('footer.disclaimer')}
          </a>
        </p>
      </div>
    </section>
  );
}
