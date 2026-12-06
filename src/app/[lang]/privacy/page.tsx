import type { Metadata } from 'next';
import { englishOnlyPageMetadata } from '@/lib/seo/english-only-metadata';
import LocaleLink from '@/components/shared/LocaleLink';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';

export async function generateMetadata(): Promise<Metadata> {
  return englishOnlyPageMetadata({
    title: "Privacy Policy",
    description: "Astra Destiny privacy policy — how we handle your data, what information is collected, and your rights. All astrology calculations run locally in your browser.",
    path: "/privacy/",
  });
}

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-8 space-y-8">
      <BreadcrumbJsonLd items={[{ name: 'Home', href: '/' }, { name: 'Privacy Policy', href: '/privacy' }]} />

      <header>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">Privacy Policy</h1>
        <p className="text-zinc-500 mt-2 text-sm">Last updated: December 2, 2026</p>
      </header>

      <div className="prose prose-invert prose-zinc max-w-none prose-headings:font-display prose-headings:text-zinc-200 prose-p:text-zinc-400 prose-p:leading-relaxed prose-li:text-zinc-400 prose-strong:text-zinc-200 prose-a:text-violet-400 hover:prose-a:text-violet-300">
        <h2>Overview</h2>
        <p>
          Astra Destiny (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is a free Vedic astrology calculator platform
          hosted at astradestiny.com. We are committed to protecting your privacy. This policy explains what
          information we collect and how we use it.
        </p>

        <h2>Local-First Architecture</h2>
        <p>
          <strong>All astrology calculations run entirely in your browser.</strong> Your birth date, birth time,
          birth location, and chart data are processed by JavaScript running on your device. This data is stored
          only in your browser&apos;s localStorage and is never transmitted to our servers or any third party.
          Birth-chart data is <strong>not</strong> used to build advertising profiles.
        </p>
        <p>
          You can delete all stored data at any time by clearing your browser&apos;s localStorage for this site,
          or by using the Settings page within the application.
        </p>

        <h2>Information We Collect</h2>
        <h3>Information you provide</h3>
        <p>
          We do not require account creation, registration, or login. We do not collect names, email addresses,
          or any personally identifiable information through our astrology tools.
        </p>
        <p>
          If you email birth data when reporting a bug via our <LocaleLink href="/contact">contact</LocaleLink> page
          or contact@astradestiny.com, that information is used only to reproduce and investigate the issue. It is
          not turned into a stored user account, and it is not used to build profiles for advertising.
        </p>

        <h3>Automatically collected information</h3>
        <p>Like most websites, our hosting provider (Vercel) and analytics services may collect:</p>
        <ul>
          <li>IP address (anonymized where possible)</li>
          <li>Browser type and version</li>
          <li>Device type and screen size</li>
          <li>Pages visited and time spent</li>
          <li>Referring URL</li>
        </ul>
        <p>This information is used for website analytics, performance monitoring, and (if you allow ads) advertising measurement by Google.</p>

        <h2>Third-Party Services</h2>
        <ul>
          <li><strong>Vercel</strong> — Hosting and CDN delivery</li>
          <li><strong>Google Analytics / Tag Manager</strong> — Usage statistics (subject to your consent choice)</li>
          <li><strong>Google AdSense</strong> — Advertising (subject to your consent choice and Google&apos;s policies)</li>
          <li><strong>Google Fonts</strong> — Font delivery</li>
        </ul>
        <p>
          We do not send your birth details, chart data, or calculation results to any of these services.
        </p>
        <p>
          For how Google uses information on partner sites, see{' '}
          <a href="https://business.safety.google/privacy/" rel="noopener noreferrer" target="_blank">
            How Google uses data when you use our partners&apos; sites or apps
          </a>.
        </p>

        <h2>Advertising (Google AdSense)</h2>
        <p>
          Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to
          your website or other websites. Google&apos;s use of advertising cookies enables it and its partners to
          serve ads to users based on their visit to this site and/or other sites on the Internet.
        </p>
        <p>
          Users may opt out of personalized advertising by visiting{' '}
          <a href="https://www.google.com/settings/ads" rel="noopener noreferrer" target="_blank">
            Google Ads Settings
          </a>
          . Alternatively, you can opt out of some third-party vendors&apos; use of cookies for personalized
          advertising by visiting{' '}
          <a href="https://www.aboutads.info/" rel="noopener noreferrer" target="_blank">
            www.aboutads.info
          </a>.
        </p>

        <h2>Cookies and consent</h2>
        <p>
          We use essential cookies and localStorage for site functionality (for example locale preference and
          your consent choice). Third-party services (Google Analytics / Tag Manager, Google AdSense) may set
          their own cookies when allowed.
        </p>
        <p>
          On first visit we show a consent banner. <strong>Allow</strong> loads analytics and AdSense tags on
          this site. <strong>Decline</strong> blocks AdSense scripts and ad units on this site (and records that
          choice in localStorage). You can clear site data in your browser to see the banner again. You can also
          manage cookies through your browser settings.
        </p>

        <h2>Children&apos;s Privacy</h2>
        <p>
          Our service is not directed at children under 13. We do not knowingly collect information from children.
        </p>

        <h2>Changes to This Policy</h2>
        <p>
          We may update this policy from time to time. Changes will be posted on this page with an updated
          &quot;Last updated&quot; date.
        </p>

        <h2>Contact</h2>
        <p>
          If you have questions about this privacy policy, please use our{' '}
          <LocaleLink href="/contact">contact</LocaleLink> page or email contact@astradestiny.com.
        </p>
      </div>
    </article>
  );
}
