import type { Metadata } from 'next';
import { VEDIC_SEO } from '../seo';
import { buildVedicMetadata } from '../build-metadata';
import { WebApplicationJsonLd } from '@/components/seo/JsonLd';
import PageAdWrapper from '@/components/ads/PageAdWrapper';
import ToolBreadcrumbs from '@/components/seo/ToolBreadcrumbs';
import ClusterLinks from '@/components/seo/ClusterLinks';
import LocalizedEducation from '@/components/seo/LocalizedEducation';
import ToolSsrHeading from '@/components/seo/ToolSsrHeading';
import VedicSsrEducation from '@/components/seo/VedicSsrEducation';
import VivahMuhuratCallout from '@/components/seo/VivahMuhuratCallout';

export async function generateMetadata(): Promise<Metadata> { return buildVedicMetadata('muhurta'); }

const seo = VEDIC_SEO.muhurta;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <WebApplicationJsonLd slug="muhurta" name={seo.title} description={seo.description} url={seo.canonical} />
      <ToolBreadcrumbs path="/vedic/muhurta/" label="Muhurta" />
      <ToolSsrHeading
        toolKey="muhurta"
        title={seo.title}
        subtitle={seo.description}
      />
      <PageAdWrapper>{children}</PageAdWrapper>
      <VivahMuhuratCallout />
      <LocalizedEducation toolKey="muhurta" faqs={seo.faqs}>
        <VedicSsrEducation seo={seo} />
      </LocalizedEducation>
      <ClusterLinks path="/vedic/muhurta/" />
    </>
  );
}
