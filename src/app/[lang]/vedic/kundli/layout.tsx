import type { Metadata } from 'next';
import { VEDIC_SEO } from '../seo';
import { buildVedicMetadata } from '../build-metadata';
import { BreadcrumbJsonLd, FAQJsonLd, HowToJsonLd, WebApplicationJsonLd } from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import PageAdWrapper from '@/components/ads/PageAdWrapper';
import ToolSsrHeading from '@/components/seo/ToolSsrHeading';
import KundliSsrContent from '@/components/seo/KundliSsrContent';

export async function generateMetadata(): Promise<Metadata> { return buildVedicMetadata('kundli'); }

const seo = VEDIC_SEO['kundli'];

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', href: '/' }, { name: 'Vedic Astrology', href: '/vedic/kundli' }, { name: 'Kundli', href: '/vedic/kundli' }]} />
      <WebApplicationJsonLd slug="kundli" name={seo.title} description={seo.description} url={seo.canonical} />
      {seo.faqs && <FAQJsonLd faqs={seo.faqs} />}
      {seo.howTo && <HowToJsonLd name={seo.howTo.name} description={seo.howTo.description} steps={seo.howTo.steps} />}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6">
        <Breadcrumbs items={[{ label: 'Vedic Astrology', href: '/vedic/kundli' }]} />
      </div>
      <ToolSsrHeading
        title="Free Kundli (कुंडली) Calculator"
        subtitle="Janam Kundli with astronomy-engine (VSOP87) · Lahiri Ayanamsa · runs in your browser"
      />
      <PageAdWrapper>{children}</PageAdWrapper>
      <KundliSsrContent />
    </>
  );
}
