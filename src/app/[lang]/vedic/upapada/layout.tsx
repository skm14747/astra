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

export async function generateMetadata(): Promise<Metadata> { return buildVedicMetadata('upapada'); }

const seo = VEDIC_SEO.upapada;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <WebApplicationJsonLd slug="upapada" name={seo.title} description={seo.description} url={seo.canonical} />
      <ToolBreadcrumbs path="/vedic/upapada/" label="Upapada Lagna" />
      <ToolSsrHeading
        toolKey="upapada"
        title={seo.title}
        subtitle={seo.description}
      />
      <PageAdWrapper>{children}</PageAdWrapper>
      <LocalizedEducation toolKey="upapada" faqs={seo.faqs}>
        <VedicSsrEducation seo={seo} />
      </LocalizedEducation>
      <ClusterLinks path="/vedic/upapada/" />
    </>
  );
}
