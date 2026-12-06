'use client';

import LocaleLink from '../shared/LocaleLink';
import { useT } from '@/lib/i18n';

/** Visible FAQ block for tool pages (FAQPage JSON-LD gated off — seo/faqpage-policy.md). */
export default function ToolFaqs({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  const t = useT();
  if (!faqs.length) return null;
  return (
    <section className="mt-12 pt-8 border-t border-white/[0.04]" aria-label={t('common.faq')}>
      <h2 className="font-display text-lg font-semibold text-zinc-300 mb-4">{t('common.faq')}</h2>
      <dl className="max-w-3xl space-y-5">
        {faqs.map((faq) => (
          <div key={faq.question}>
            <dt className="text-sm font-medium text-zinc-200">{faq.question}</dt>
            <dd className="mt-1.5 text-sm text-zinc-400 leading-relaxed">{faq.answer}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-xs text-zinc-500">
        {t('common.howWeCalculate')}{' '}
        <LocaleLink href="/methodology" className="text-violet-400/80 hover:text-violet-300 underline-offset-2 hover:underline">
          {t('footer.methodology')}
        </LocaleLink>
      </p>
    </section>
  );
}
