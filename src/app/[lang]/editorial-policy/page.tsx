import type { Metadata } from 'next';
import { englishOnlyPageMetadata } from '@/lib/seo/english-only-metadata';
import LocaleLink from '@/components/shared/LocaleLink';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';

export async function generateMetadata(): Promise<Metadata> {
  return englishOnlyPageMetadata({
    title: "Editorial Policy",
    description: "Astra Destiny editorial policy — who writes content, which Jyotish traditions we follow, how calculations are reviewed, corrections, and advertising.",
    path: "/editorial-policy/",
    openGraph: {
      title: "Editorial Policy — Astra Destiny",
      description: "How Astra Destiny creates, reviews, and corrects educational astrology content and calculator documentation.",
      type: "website",
    },
  });
}

export default function EditorialPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-8 space-y-8">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', href: '/' },
          { name: 'Editorial Policy', href: '/editorial-policy' },
        ]}
      />

      <header>
        <div className="zodiac-divider mb-4">
          <span className="text-xs text-violet-400/40">✦ ☉ ✦</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">Editorial Policy</h1>
        <p className="text-zinc-500 mt-2 text-sm">Last updated: December 2, 2026</p>
      </header>

      <div className="prose prose-invert prose-zinc max-w-none prose-headings:font-display prose-headings:text-zinc-200 prose-p:text-zinc-400 prose-p:leading-relaxed prose-li:text-zinc-400 prose-strong:text-zinc-200 prose-a:text-violet-400 prose-a:no-underline hover:prose-a:underline">
        <h2>Who creates content</h2>
        <p>
          The Astra Destiny editorial team writes educational intros, FAQs, methodology notes, and journal
          posts. Calculator engines are implemented from classical Jyotish rules — primarily Brihat Parashara
          Hora Shastra (BPHS), plus Jaimini, Tajaka, and KP where a page says so. Prose explains what the
          engine does; it does not invent planetary positions.
        </p>

        <h2>Who reviews</h2>
        <p>
          Before publish, content is checked against the named source texts and against the live calculator
          output on that page. Dated journal posts are checked against the ephemeris for the date in the
          title (eclipses, retrogrades, festival muhurtas). See{' '}
          <LocaleLink href="/editorial-team">Author &amp; Editorial Team</LocaleLink> for how we byline
          work.
        </p>

        <h2>Traditions we follow</h2>
        <ul>
          <li>
            <strong>Primary:</strong> Parashari Vedic astrology with Lahiri ayanamsa
          </li>
          <li>
            <strong>Also used where labeled:</strong> Jaimini, Tajaka Varshaphal, and Krishnamurti Paddhati
            (KP) on KP pages
          </li>
          <li>
            <strong>Separate, non-Vedic tools:</strong> Matrix of Destiny and numerology — clearly labeled
            as distinct systems, not as Jyotish
          </li>
        </ul>

        <h2>Calculation methods</h2>
        <p>
          Planetary positions come from the astronomy-engine library (VSOP87 planets, modern lunar models).
          Default ayanamsa is Lahiri. Parashari Rashi charts use whole-sign houses; the Full Report also
          computes Sripati Bhava Chalit. The KP module uses KP ayanamsa and sub-lord tables from sidereal
          longitude (Placidus cusps are not implemented). Full detail is on the{' '}
          <LocaleLink href="/methodology">Methodology</LocaleLink> page.
        </p>

        <h2>How accuracy is maintained</h2>
        <ul>
          <li>The same ephemeris stack is shared across tools so planet longitudes stay consistent.</li>
          <li>
            Where systems differ (houses, ayanamsa, dasha rules),{' '}
            <LocaleLink href="/methodology">Methodology</LocaleLink> documents the choice.
          </li>
          <li>
            Bug reports go to <LocaleLink href="/contact">Contact</LocaleLink>.
          </li>
          <li>
            Date-dependent notes live in the <LocaleLink href="/blog">journal</LocaleLink>; tool pages stay
            up as calculators.
          </li>
        </ul>

        <h2>Corrections</h2>
        <p>
          Factual errors are corrected when verified. Material corrections (wrong formula, wrong tradition
          attribution, or a change that would alter user results) are noted on the page when significant.
          Typos and wording fixes may ship without a changelog entry.
        </p>

        <h2>Advertising</h2>
        <p>
          Google AdSense may appear on pages after you Allow cookies/ads. Ads do not change calculations, FAQ
          answers, or editorial conclusions. We do not sell chart readings through ads. Cookie, AdSense, and
          opt-out details are in our <LocaleLink href="/privacy">Privacy Policy</LocaleLink>.
        </p>

        <h2>Not advice</h2>
        <p>
          Educational content and calculator output are not medical, financial, or legal advice. Read the{' '}
          <LocaleLink href="/disclaimer">Astrology Disclaimer</LocaleLink>.
        </p>
      </div>
    </article>
  );
}
