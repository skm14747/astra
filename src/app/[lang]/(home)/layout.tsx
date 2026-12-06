import type { Metadata } from 'next';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { localeSeo } from '@/lib/seo/page-metadata';
import { hubMetadata } from '@/content/hub-meta';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return { ...hubMetadata('home', locale), ...localeSeo('/', locale) };
}

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
