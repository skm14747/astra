import type { Metadata } from 'next';
import { VEDIC_SEO } from '../seo';
import { buildVedicMetadata } from '../build-metadata';
import { HowToJsonLd, WebApplicationJsonLd } from '@/components/seo/JsonLd';
import PageAdWrapper from '@/components/ads/PageAdWrapper';
import ToolBreadcrumbs from '@/components/seo/ToolBreadcrumbs';
import ClusterLinks from '@/components/seo/ClusterLinks';
import LocalizedEducation from '@/components/seo/LocalizedEducation';
import ToolSsrHeading from '@/components/seo/ToolSsrHeading';
import VedicSsrEducation from '@/components/seo/VedicSsrEducation';

export async function generateMetadata(): Promise<Metadata> { return buildVedicMetadata('choghadiya'); }

const seo = VEDIC_SEO.choghadiya;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <WebApplicationJsonLd slug="choghadiya" name={seo.title} description={seo.description} url={seo.canonical} />
      {seo.howTo && <HowToJsonLd name={seo.howTo.name} description={seo.howTo.description} steps={seo.howTo.steps} />}
      <ToolBreadcrumbs path="/vedic/choghadiya/" label="Choghadiya Today" />
      <ToolSsrHeading
        toolKey="choghadiya"
        title={seo.title}
        subtitle={seo.description}
      />
      <PageAdWrapper>{children}</PageAdWrapper>
      <LocalizedEducation toolKey="choghadiya" faqs={seo.faqs}>
        <VedicSsrEducation seo={seo} />
      </LocalizedEducation>
      <ClusterLinks path="/vedic/choghadiya/" />
    </>
  );
}
