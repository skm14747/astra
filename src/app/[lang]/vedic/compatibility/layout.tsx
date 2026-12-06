import type { Metadata } from 'next';
import { VEDIC_SEO } from '../seo';
import { buildVedicMetadata } from '../build-metadata';
import { HowToJsonLd, WebApplicationJsonLd } from '@/components/seo/JsonLd';
import PageAdWrapper from '@/components/ads/PageAdWrapper';
import ToolBreadcrumbs from '@/components/seo/ToolBreadcrumbs';
import ClusterLinks from '@/components/seo/ClusterLinks';
import LocalizedEducation from '@/components/seo/LocalizedEducation';
import CompatibilitySsrContent from '@/components/seo/CompatibilitySsrContent';
import ToolSsrHeading from '@/components/seo/ToolSsrHeading';

export async function generateMetadata(): Promise<Metadata> { return buildVedicMetadata('compatibility'); }

const seo = VEDIC_SEO.compatibility;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <WebApplicationJsonLd slug="compatibility" name={seo.title} description={seo.description} url={seo.canonical} />
      {seo.howTo && <HowToJsonLd name={seo.howTo.name} description={seo.howTo.description} steps={seo.howTo.steps} />}
      <ToolBreadcrumbs path="/vedic/compatibility/" label="Kundli Milan" />
      <ToolSsrHeading
        toolKey="compatibility"
        title="Kundli Milan (कुंडली मिलान) — Gun Milan"
        subtitle="Ashtakoota 36-guna matching · Manglik check · free, no login"
      />
      <PageAdWrapper>{children}</PageAdWrapper>
      <LocalizedEducation toolKey="compatibility" faqs={seo.faqs}>
        <CompatibilitySsrContent />
      </LocalizedEducation>
      <ClusterLinks path="/vedic/compatibility/" />
    </>
  );
}
