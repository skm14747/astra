import type { Metadata } from 'next';
import { englishOnlyPageMetadata } from '@/lib/seo/english-only-metadata';
import LocaleLink from '@/components/shared/LocaleLink';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';

export async function generateMetadata(): Promise<Metadata> {
  return englishOnlyPageMetadata({
    title: "Editorial Team",
    description: "Astra Destiny author and editorial team — who publishes educational astrology content, editorial standards, and how to request corrections.",
    path: "/editorial-team/",
    openGraph: {
      title: "Editorial Team — Astra Destiny",
      description: "Publisher, editorial role, and standards for Astra Destiny educational content and calculator explanations.",
      type: "website",
    },
  });
}

export default function EditorialTeamPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-8 space-y-8">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', href: '/' },
          { name: 'Editorial Team', href: '/editorial-team' },
        ]}
      />

      <header>
        <div className="zodiac-divider mb-4">
          <span className="text-xs text-violet-400/40">✦ ☉ ✦</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Author &amp; Editorial Team
        </h1>
        <p className="text-zinc-500 mt-2 text-sm">Last updated: December 2, 2026</p>
      </header>

      <div className="prose prose-invert prose-zinc max-w-none prose-headings:font-display prose-headings:text-zinc-200 prose-p:text-zinc-400 prose-p:leading-relaxed prose-li:text-zinc-400 prose-strong:text-zinc-200 prose-a:text-violet-400 prose-a:no-underline hover:prose-a:underline">
        <h2>Publisher</h2>
        <p>
          <strong>Astra Destiny</strong> —{' '}
          <a href="https://astradestiny.com">astradestiny.com</a>
        </p>

        <h2>Byline</h2>
        <p>
          Journal posts and educational pages are published under <strong>Astra Destiny Editorial Team</strong>{' '}
          (or &quot;Astra Destiny&quot; on older posts) unless a post names a specific author. We do not list
          invented named astrologers or credentials. Calculators are algorithmic; educational prose is
          human-edited.
        </p>

        <h2>What the editorial team does</h2>
        <ul>
          <li>Writes and reviews educational copy, FAQs, methodology notes, and journal posts</li>
          <li>Keeps calculator explanations aligned with what the engines actually compute</li>
          <li>Updates dated sky notes in the journal when ephemeris or festival timing matters</li>
        </ul>

        <h2>Standards</h2>
        <ul>
          <li>
            <strong>Classical text fidelity</strong> — algorithms and explanations should match the
            tradition named on the page (Parashari, Jaimini, Tajaka, KP, or labeled non-Vedic tools)
          </li>
          <li>
            <strong>Transparent methods</strong> — ayanamsa, houses, and ephemeris choices are documented
            on <LocaleLink href="/methodology">Methodology</LocaleLink>
          </li>
          <li>
            <strong>No fabricated ratings or reviews</strong> — we do not invent testimonials or fake
            star ratings for editorial copy
          </li>
        </ul>

        <h2>Scale (honest framing)</h2>
        <p>
          Astra Destiny is a small independent site. We do not claim a large newsroom or a roster of
          celebrity astrologers. Accuracy comes from shared ephemeris code, classical rules coded into
          engines, and editorial review of the surrounding explanations — not from volume of bylines.
        </p>

        <h2>Corrections &amp; contact</h2>
        <p>
          For editorial or factual corrections, email <strong>contact@astradestiny.com</strong> or use the{' '}
          <LocaleLink href="/contact">Contact</LocaleLink> page. Policy detail:{' '}
          <LocaleLink href="/editorial-policy">Editorial Policy</LocaleLink>.
        </p>
      </div>
    </article>
  );
}
