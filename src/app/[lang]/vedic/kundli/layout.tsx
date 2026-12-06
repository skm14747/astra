import type { Metadata } from 'next';
import { VEDIC_SEO } from '../seo';
import { buildVedicMetadata } from '../build-metadata';
import { HowToJsonLd, WebApplicationJsonLd } from '@/components/seo/JsonLd';
import PageAdWrapper from '@/components/ads/PageAdWrapper';
import ToolBreadcrumbs from '@/components/seo/ToolBreadcrumbs';
import ClusterLinks from '@/components/seo/ClusterLinks';
import LocalizedEducation from '@/components/seo/LocalizedEducation';
import ToolSsrHeading from '@/components/seo/ToolSsrHeading';
import KundliSsrContent from '@/components/seo/KundliSsrContent';

export async function generateMetadata(): Promise<Metadata> { return buildVedicMetadata('kundli'); }

const seo = VEDIC_SEO['kundli'];

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <WebApplicationJsonLd slug="kundli" name={seo.title} description={seo.description} url={seo.canonical} />
      {seo.howTo && <HowToJsonLd name={seo.howTo.name} description={seo.howTo.description} steps={seo.howTo.steps} />}
      <ToolBreadcrumbs path="/vedic/kundli/" label="Kundli" />
      <ToolSsrHeading
        toolKey="kundli"
        title="Free Kundli (कुंडली) Calculator"
        subtitle="Janam Kundli with astronomy-engine (VSOP87) · Lahiri Ayanamsa · runs in your browser"
      />
      <PageAdWrapper>{children}</PageAdWrapper>
      <LocalizedEducation toolKey="kundli" faqs={seo.faqs}>
        <KundliSsrContent />
      </LocalizedEducation>
      <ClusterLinks path="/vedic/kundli/" />
    </>
  );
}
