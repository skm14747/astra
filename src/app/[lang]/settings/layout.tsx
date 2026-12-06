import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';

export const metadata: Metadata = {
  title: 'Settings — Chart Preferences',
  description:
    'Set language, ayanamsa, chart style, and display preferences for Astra Destiny calculators. Changes stay in your browser.',
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
  // Absolute self-canonical so root layout `/` cannot win after merge/deploy drift.
  alternates: {
    canonical: `${BASE_URL}/settings/`,
    languages: {},
  },
  openGraph: {
    title: 'Settings — Chart Preferences | Astra Destiny',
    description:
      'Set language, ayanamsa, chart style, and display preferences. Changes stay in your browser.',
    url: `${BASE_URL}/settings/`,
  },
};

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
