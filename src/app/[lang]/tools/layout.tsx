import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { localeSeo } from '@/lib/seo/page-metadata';
import ToolsCompareSsrContent from '@/components/seo/ToolsCompareSsrContent';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return {
    title: 'Free Vedic Astrology Calculators & Tools',
    description:
      'Browse all 46 Astra Destiny astrology calculators powered by 294 Jyotish algorithms — Kundli, Dasha, Kundli Milan, Panchang, Nakshatra, Dosha checks, and more.',
    ...localeSeo('/tools/', locale),
    openGraph: {
      title: 'Free Vedic Astrology Calculators & Tools | Astra Destiny',
      description:
        'Browse 46 free Vedic astrology calculators with 294 Jyotish algorithms — Kundli, Dasha, Kundli Milan, Panchang, Nakshatra, and more.',
      url: locale === 'en' ? '/tools/' : `/${locale}/tools/`,
      type: 'website',
    },
  };
}

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', href: '/' }, { name: 'Tools', href: '/tools' }]} />
      {children}
      <ToolsCompareSsrContent />
    </>
  );
}
