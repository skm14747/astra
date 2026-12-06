import type { Metadata } from 'next';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { localeSeo } from '@/lib/seo/page-metadata';

export async function generateMetadata(): Promise<Metadata> {
  return localeSeo('/', await getRequestLocale());
}

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
