import type { Metadata } from 'next';
import { MATRIX_SEO } from '../seo';
import { buildMatrixMetadata } from '../build-metadata';
import {} from '@/components/seo/JsonLd';
import PageAdWrapper from '@/components/ads/PageAdWrapper';
import ToolBreadcrumbs from '@/components/seo/ToolBreadcrumbs';
import ClusterLinks from '@/components/seo/ClusterLinks';
import ToolSsrHeading from '@/components/seo/ToolSsrHeading';
import VedicSsrEducation from '@/components/seo/VedicSsrEducation';

export async function generateMetadata(): Promise<Metadata> {
  return buildMatrixMetadata('compatibility');
}

const seo = MATRIX_SEO['compatibility'];

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolBreadcrumbs path="/matrix/compatibility/" label="Compatibility" />
      <ToolSsrHeading
        title={seo.title}
        subtitle={seo.description}
      />
      <PageAdWrapper>{children}</PageAdWrapper>
      <VedicSsrEducation seo={seo} honestyNote="matrix" />
      <ClusterLinks path="/matrix/compatibility/" />
    </>
  );
}
