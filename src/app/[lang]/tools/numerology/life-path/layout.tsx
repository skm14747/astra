import type { Metadata } from 'next';
import { numerologySeo } from '../seo';
import { buildNumerologyMetadata } from '../build-metadata';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { toolsT } from '@/lib/i18n/engine/tools';
import { BreadcrumbJsonLd, FAQJsonLd } from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import PageAdWrapper from '@/components/ads/PageAdWrapper';

export async function generateMetadata(): Promise<Metadata> {
  return buildNumerologyMetadata('life-path');
}

export default async function Layout({ children }: { children: React.ReactNode }) {
  const tt = toolsT(await getRequestLocale());
  const seo = numerologySeo('life-path', tt);
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', href: '/' }, { name: tt('crumb.tools'), href: '/tools' }, { name: tt('crumb.numerology'), href: '/tools/numerology' }, { name: tt('num.lifePath.crumb'), href: '/tools/numerology/life-path' }]} />
      {seo.faqs && <FAQJsonLd faqs={seo.faqs} />}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6">
        <Breadcrumbs items={[{ label: tt('crumb.tools'), href: '/tools' }, { label: tt('crumb.numerology'), href: '/tools/numerology' }, { label: tt('num.lifePath.crumb'), href: '/tools/numerology/life-path' }]} />
      </div>
      <PageAdWrapper>{children}</PageAdWrapper>
    </>
  );
}
