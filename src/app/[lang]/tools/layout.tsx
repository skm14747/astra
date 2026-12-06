import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { localeSeo } from '@/lib/seo/page-metadata';
import ToolsCompareSsrContent from '@/components/seo/ToolsCompareSsrContent';
import { hubMetadata } from '@/content/hub-meta';
import { serverT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return { ...hubMetadata('tools', locale), ...localeSeo('/tools/', locale) };
}

export default async function ToolsLayout({ children }: { children: React.ReactNode }) {
  const locale = await getRequestLocale();
  const t = serverT(locale);
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: t('breadcrumb.home'), href: '/' }, { name: t('tab.tools'), href: '/tools/' }]} />
      {children}
      {locale === 'en' && <ToolsCompareSsrContent />}
    </>
  );
}
