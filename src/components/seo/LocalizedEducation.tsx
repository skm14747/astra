import { FAQJsonLd } from '@/components/seo/JsonLd';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { LOCALIZED_TOOL_UI, localizedTool } from '@/content/localized-tools';

/**
 * Tool education block plus FAQPage JSON-LD. When the request locale has native
 * copy for `toolKey`, renders that copy instead of the English `children`; other
 * non-English requests render nothing, so a localized page never mixes English
 * education into its HTML or structured data.
 */
export default async function LocalizedEducation({
  toolKey,
  faqs,
  honestyNote = 'vedic',
  children,
}: {
  toolKey: string;
  faqs?: { question: string; answer: string }[];
  honestyNote?: 'vedic' | 'matrix';
  children: React.ReactNode;
}) {
  const locale = await getRequestLocale();
  const copy = locale === 'en' ? undefined : localizedTool(locale, toolKey);
  const localFaqs = copy?.faqs ?? [];

  if (!copy || (!copy.intro?.length && !localFaqs.length)) {
    if (locale !== 'en') return null;
    return (
      <>
        {faqs?.length ? <FAQJsonLd faqs={faqs} /> : null}
        {children}
      </>
    );
  }

  const ui = LOCALIZED_TOOL_UI[locale];
  return (
    <>
      {localFaqs.length ? <FAQJsonLd faqs={localFaqs} /> : null}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 pb-12" aria-label={copy.introHeading ?? ui.faqHeading}>
        <div className="border-t border-white/[0.04] pt-8 space-y-8">
          {copy.intro?.length ? (
            <div>
              {copy.introHeading && (
                <h2 className="font-display text-lg font-semibold text-zinc-300 mb-3">{copy.introHeading}</h2>
              )}
              <div className="max-w-3xl space-y-4">
                {copy.intro.map((p) => (
                  <p key={p.slice(0, 48)} className="text-sm text-zinc-500 leading-relaxed">{p}</p>
                ))}
              </div>
            </div>
          ) : null}
          {localFaqs.length ? (
            <div>
              <h2 className="font-display text-lg font-semibold text-zinc-300 mb-4">{ui.faqHeading}</h2>
              <dl className="max-w-3xl space-y-5">
                {localFaqs.map((f) => (
                  <div key={f.question}>
                    <dt className="text-sm font-medium text-zinc-300">{f.question}</dt>
                    <dd className="mt-1.5 text-sm text-zinc-500 leading-relaxed">{f.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
          <p className="text-xs text-zinc-600 max-w-3xl leading-relaxed">
            {honestyNote === 'vedic' ? ui.vedicNote : ui.matrixNote}
          </p>
        </div>
      </section>
    </>
  );
}
