'use client';

import { useT } from '@/lib/i18n';
import type { TranslationKey } from '@/lib/i18n';
import { publisherGuide } from '@/content/publisher-guides';
import { useSettings } from '@/lib/settings/context';
import LocaleLink from '../shared/LocaleLink';

/**
 * Educational copy under each tool. The full text is in the HTML — nothing
 * is hidden behind a "read more" clamp. Ad review and readers both see the
 * explanation without an extra click.
 */
export default function SeoIntro({
  headingKey,
  textKey,
  fallbackHeading,
  fallbackText,
  heading: headingOverride,
  text: textOverride,
}: {
  headingKey?: TranslationKey;
  textKey?: TranslationKey;
  fallbackHeading?: string;
  fallbackText?: string;
  /** Already-localized heading; takes precedence over `headingKey`. */
  heading?: string;
  /** Already-localized text (paragraphs split on blank lines); takes precedence over `textKey` and publisher guides. */
  text?: string;
}) {
  const t = useT();
  const { language } = useSettings();
  const rawText = textKey ? t(textKey) : '';
  const rawHeading = headingKey ? t(headingKey) : '';
  const dictionaryText = (!textKey || rawText === textKey) && fallbackText ? fallbackText : rawText;
  const dictionaryHeading = (!headingKey || rawHeading === headingKey) && fallbackHeading ? fallbackHeading : rawHeading;
  const guide = textOverride === undefined && textKey ? publisherGuide(textKey, language) : null;
  const heading = headingOverride ?? dictionaryHeading;
  const paragraphs = guide?.paragraphs ?? (textOverride ?? dictionaryText).split(/\n\n+/).map(p => p.trim()).filter(Boolean);

  return (
    <section
      className="mt-12 border-t border-white/[0.04] pt-8"
      aria-label={heading}
    >
      <h2 className="font-display text-lg font-semibold text-zinc-300 mb-3">
        {heading}
      </h2>
      <div className="max-w-3xl space-y-4">
        {paragraphs.map(paragraph => (
          <p key={paragraph.slice(0, 48)} className="text-sm text-zinc-400 leading-relaxed">
            {paragraph}
          </p>
        ))}
        <p className="text-xs text-zinc-500">
          {t('common.howWeCalculate')}{' '}
          <LocaleLink href="/methodology" className="text-violet-400/80 hover:text-violet-300 underline-offset-2 hover:underline">
            {t('footer.methodology')}
          </LocaleLink>
        </p>
      </div>
    </section>
  );
}
