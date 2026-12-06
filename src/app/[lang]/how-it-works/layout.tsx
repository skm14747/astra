import type { Metadata } from 'next';
import { getRequestLocale } from '@/lib/i18n/request-locale';
import { multilingualAlternates } from '@/lib/seo/locale-alternates';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return {
    title: 'How It Works — Calculation Methodology',
    description:
      'Learn how Astra Destiny calculates Vedic astrology charts using astronomy-engine (VSOP87), Lahiri Ayanamsa, BPHS rules, and client-side astronomy. 294 algorithms explained.',
    alternates: multilingualAlternates('/how-it-works/', locale),
  };
}

export default function HowItWorksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
