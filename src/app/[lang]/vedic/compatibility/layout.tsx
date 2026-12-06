import type { Metadata } from 'next';
import { VEDIC_SEO } from '../seo';
import { buildVedicMetadata } from '../build-metadata';
import { BreadcrumbJsonLd, FAQJsonLd, HowToJsonLd, WebApplicationJsonLd } from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import PageAdWrapper from '@/components/ads/PageAdWrapper';
import CompatibilitySsrContent from '@/components/seo/CompatibilitySsrContent';
import ToolSsrHeading from '@/components/seo/ToolSsrHeading';

export async function generateMetadata(): Promise<Metadata> { return buildVedicMetadata('compatibility'); }

const seo = VEDIC_SEO.compatibility;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', href: '/' }, { name: 'Vedic Astrology', href: '/vedic/kundli' }, { name: 'Kundli Milan', href: '/vedic/compatibility' }]} />
      <WebApplicationJsonLd slug="compatibility" name={seo.title} description={seo.description} url={seo.canonical} />
      {seo.faqs && <FAQJsonLd faqs={seo.faqs} />}
      {seo.howTo && <HowToJsonLd name={seo.howTo.name} description={seo.howTo.description} steps={seo.howTo.steps} />}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6">
        <Breadcrumbs items={[{ label: 'Vedic Astrology', href: '/vedic/kundli' }, { label: 'Kundli Milan', href: '/vedic/compatibility' }]} />
      </div>
      <ToolSsrHeading
        title="Kundli Milan (कुंडली मिलान) — Gun Milan"
        subtitle="Ashtakoota 36-guna matching · Manglik check · free, no login"
      />
      <PageAdWrapper>{children}</PageAdWrapper>
      <CompatibilitySsrContent />
    </>
  );
}
