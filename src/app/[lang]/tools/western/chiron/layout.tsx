import type { Metadata } from 'next';
import { westernSeo } from '../seo';
import { buildWesternMetadata } from '../build-metadata';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { toolsT } from '@/lib/i18n/engine/tools';

import { BreadcrumbJsonLd, FAQJsonLd } from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import PageAdWrapper from '@/components/ads/PageAdWrapper';

export async function generateMetadata(): Promise<Metadata> {
  return buildWesternMetadata('chiron');
}

export default async function Layout({ children }: { children: React.ReactNode }) {
  const tt = toolsT(await getRequestLocale());
  const seo = westernSeo('chiron', tt);
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', href: '/' }, { name: tt('crumb.tools'), href: '/tools' }, { name: tt('chiron.crumbLd'), href: '/tools/western/chiron' }]} />
      {seo.faqs && <FAQJsonLd faqs={seo.faqs} />}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6">
        <Breadcrumbs items={[{ label: tt('crumb.tools'), href: '/tools' }, { label: tt('chiron.crumb'), href: '/tools/western/chiron' }]} />
      </div>
      <PageAdWrapper>{children}</PageAdWrapper>
    </>
  );
}
