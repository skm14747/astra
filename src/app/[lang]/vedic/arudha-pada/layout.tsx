import type { Metadata } from 'next';
import { VEDIC_SEO } from '../seo';
import { buildVedicMetadata } from '../build-metadata';
import { BreadcrumbJsonLd, FAQJsonLd, WebApplicationJsonLd } from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import PageAdWrapper from '@/components/ads/PageAdWrapper';
import ToolSsrHeading from '@/components/seo/ToolSsrHeading';
import VedicSsrEducation from '@/components/seo/VedicSsrEducation';

export async function generateMetadata(): Promise<Metadata> { return buildVedicMetadata('arudha-pada'); }

const seo = VEDIC_SEO['arudha-pada'];

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', href: '/' }, { name: 'Vedic Astrology', href: '/vedic/kundli' }, { name: 'Jaimini', href: '/vedic/jaimini' }, { name: 'Arudha Pada', href: '/vedic/arudha-pada' }]} />
      <WebApplicationJsonLd slug="arudha-pada" name={seo.title} description={seo.description} url={seo.canonical} />
      {seo.faqs && <FAQJsonLd faqs={seo.faqs} />}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6">
        <Breadcrumbs items={[{ label: 'Vedic Astrology', href: '/vedic/kundli' }, { label: 'Jaimini', href: '/vedic/jaimini' }, { label: 'Arudha Pada', href: '/vedic/arudha-pada' }]} />
      </div>
      <ToolSsrHeading
        title={seo.title}
        subtitle={seo.description}
      />
      <PageAdWrapper>{children}</PageAdWrapper>
      <VedicSsrEducation seo={seo} />
    </>
  );
}
