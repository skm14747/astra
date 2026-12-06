import LocaleLink from '@/components/shared/LocaleLink';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { RASHIFAL_LOCALES, rashifalLocale } from '@/content/rashifal';
import { VIVAH_YEAR } from '@/lib/vedic/vivah-year';

/** Link to the yearly wedding-date calendar, shown only where that page is localized. */
export default async function VivahMuhuratCallout() {
  const locale = await getRequestLocale();
  if (!RASHIFAL_LOCALES.includes(locale)) return null;
  const hi = rashifalLocale(locale) === 'hi';
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pb-6">
      <LocaleLink
        href={`/vivah-muhurat/${VIVAH_YEAR}/`}
        className="block glass-card rounded-2xl p-5 text-amber-200 hover:text-amber-100 font-medium"
      >
        {hi
          ? `विवाह मुहूर्त ${VIVAH_YEAR}: शादी की सभी शुभ तारीखें, नक्षत्र और समय महीनेवार`
          : `Vivah Muhurat ${VIVAH_YEAR}: every Hindu wedding date with nakshatra and timings, month by month`}{' '}
        →
      </LocaleLink>
    </div>
  );
}
