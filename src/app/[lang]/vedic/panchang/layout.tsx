import type { Metadata } from 'next';
import { VEDIC_SEO } from '../seo';
import { buildVedicMetadata } from '../build-metadata';
import { FAQJsonLd, WebApplicationJsonLd } from '@/components/seo/JsonLd';
import PageAdWrapper from '@/components/ads/PageAdWrapper';
import ToolBreadcrumbs from '@/components/seo/ToolBreadcrumbs';
import ClusterLinks from '@/components/seo/ClusterLinks';
import ToolSsrHeading from '@/components/seo/ToolSsrHeading';
import PanchangSsrContent from '@/components/seo/PanchangSsrContent';

export async function generateMetadata(): Promise<Metadata> { return buildVedicMetadata('panchang'); }

const seo = VEDIC_SEO.panchang;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <WebApplicationJsonLd slug="panchang" name={seo.title} description={seo.description} url={seo.canonical} />
      {seo.faqs && <FAQJsonLd faqs={seo.faqs} />}
      <ToolBreadcrumbs path="/vedic/panchang/" label="Panchang" />
      <ToolSsrHeading
        title={seo.title}
        subtitle={seo.description}
      />
      <PageAdWrapper>{children}</PageAdWrapper>
      <PanchangSsrContent />
      <ClusterLinks path="/vedic/panchang/" />
    </>
  );
}
