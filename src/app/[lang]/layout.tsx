import type { Metadata } from "next";
import Script from "next/script";
import { Playfair_Display, Inter, Noto_Sans_Devanagari } from "next/font/google";
import "../globals.css";
import { WebAppJsonLd, WebSiteJsonLd, OrganizationJsonLd } from "@/components/seo/JsonLd";
import Navbar from "@/components/shared/Navbar";
import BottomTabs from "@/components/shared/BottomTabs";
import { LazyCosmicBackground, LazyCommandPalette } from "@/components/shared/LazyShell";
import { ProfileProvider } from "@/lib/profile/context";
import { SettingsProvider } from "@/lib/settings/context";
import SiteFooter from "@/components/shared/SiteFooter";
import { ConsentBanner } from "@/components/shared/ConsentBanner";
import ProfileReviewNotice from "@/components/shared/ProfileReviewNotice";
import AdSenseLoader from "@/components/ads/AdSenseLoader";
import { SITE_LOCALES } from "@/lib/i18n/locales";
import { getRequestLocale } from "@/lib/i18n/request-locale";
import { serverT } from "@/lib/i18n/server";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
  weight: ["400", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-hindi",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://astradestiny.com';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Astra Destiny — Free Vedic Astrology & Kundli',
    template: '%s | Astra Destiny',
  },
  description:
    'Free Vedic astrology with 294 Jyotish algorithms across 46 calculators — Kundli, Dasha, Yogas, Nakshatra & Milan. astronomy-engine (VSOP87), free.',
  keywords: [
    'vedic astrology', 'kundli', 'birth chart', 'jyotish', 'horoscope',
    'free kundli online', 'janam kundali', 'vedic birth chart calculator',
    'mahadasha calculator', 'vimshottari dasha calculator', 'dasha calculator',
    'nakshatra calculator', 'birth star calculator', 'nakshatra finder',
    'kundli matching', 'kundli milan', 'gun milan', 'ashtakoota matching',
    'panchang today', 'rahu kaal today', 'tithi today',
    'yoga dosha', 'mangal dosha calculator', 'kaal sarp dosha',
    'sade sati calculator', 'saturn transit',
    'muhurta', 'choghadiya', 'ashtakavarga', 'shadbala', 'jaimini',
    'horary astrology', 'prashna kundli',
    'navamsa chart calculator', 'career astrology',
    'nadi astrology', 'vedic remedies', 'free astrology calculator',
  ],
  authors: [{ name: 'Astra Destiny' }],
  creator: 'Astra Destiny',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Astra Destiny',
    title: 'Astra Destiny — Free Vedic Astrology & Kundli',
    description:
      'Free Vedic astrology with 294 Jyotish algorithms across 46 calculators — Kundli, Dasha, Yogas, Nakshatra & Milan. BPHS-based, astronomy-engine (VSOP87).',
    url: BASE_URL,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Astra Vedic Astrology' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Astra Destiny — Free Vedic Astrology Calculator',
    description: 'Free Vedic astrology with 294 Jyotish algorithms across 46 calculators — Kundli, Dasha, Yogas, Nakshatra & more.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
};

export function generateStaticParams() {
  return SITE_LOCALES.map((l) => ({ lang: l }));
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getRequestLocale();
  return (
    <html lang={locale} className="light" data-theme="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(JSON.parse(localStorage.getItem('astra-theme'))==='dark'){var e=document.documentElement;e.className='dark';e.setAttribute('data-theme','dark')}}catch(_){}`,
          }}
        />
        <meta name="google-adsense-account" content="ca-pub-4058029196087745" />
        {/* Google Tag Manager */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WPZL23HX');`}
        </Script>
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="1rnqP8D1C8xChKoxFP0yIQ"
          strategy="afterInteractive"
        />
      </head>
      <body suppressHydrationWarning className={`${playfair.variable} ${inter.variable} ${notoDevanagari.variable} bg-astra-bg text-zinc-200 min-h-screen`}>
        {/* GTM noscript fallback */}
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WPZL23HX" height="0" width="0" style={{display:'none',visibility:'hidden'}} />
        </noscript>
        <WebSiteJsonLd />
        <OrganizationJsonLd />
        <WebAppJsonLd />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[300] focus:px-4 focus:py-2 focus:bg-violet-600 focus:text-white focus:rounded focus:text-sm">
          {serverT(locale)('app.skip')}
        </a>
        <LazyCosmicBackground />
        <ProfileProvider>
          <SettingsProvider>
            <Navbar />
            <main id="main-content" className="relative z-10 min-h-[calc(100vh-4rem)] pb-24 md:pb-8" tabIndex={-1}>
              <ProfileReviewNotice />
              {children}
            </main>
            <SiteFooter />
            <BottomTabs />
            <LazyCommandPalette />
            <ConsentBanner />
            <AdSenseLoader />
          </SettingsProvider>
        </ProfileProvider>
      </body>
    </html>
  );
}
