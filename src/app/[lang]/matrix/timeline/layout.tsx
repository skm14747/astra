import type { Metadata } from 'next';
import { MATRIX_SEO } from '../seo';
import { buildMatrixMetadata } from '../build-metadata';
import PageAdWrapper from '@/components/ads/PageAdWrapper';
import ToolBreadcrumbs from '@/components/seo/ToolBreadcrumbs';
import ClusterLinks from '@/components/seo/ClusterLinks';
import LocalizedEducation from '@/components/seo/LocalizedEducation';
import ToolSsrHeading from '@/components/seo/ToolSsrHeading';
import VedicSsrEducation from '@/components/seo/VedicSsrEducation';

export async function generateMetadata(): Promise<Metadata> {
  return buildMatrixMetadata('timeline');
}

const seo = MATRIX_SEO['timeline'];

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolBreadcrumbs path="/matrix/timeline/" label="Life Timeline" />
      <ToolSsrHeading
        toolKey="matrix/timeline"
        title={seo.title}
        subtitle={seo.description}
      />
      <PageAdWrapper>{children}</PageAdWrapper>
      <LocalizedEducation toolKey="matrix/timeline" honestyNote="matrix">
        <VedicSsrEducation seo={seo} honestyNote="matrix" />
      </LocalizedEducation>
      <ClusterLinks path="/matrix/timeline/" />
    </>
  );
}
