import type { Metadata } from 'next';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { localeSeo } from '@/lib/seo/page-metadata';
import { hubMetadata } from '@/content/hub-meta';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return { ...hubMetadata('howItWorks', locale), ...localeSeo('/how-it-works/', locale) };
}

export default function HowItWorksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
