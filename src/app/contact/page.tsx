import type { Metadata } from 'next';
import { englishOnlyPageMetadata } from '@/lib/seo/english-only-metadata';
import LocaleLink from '@/components/shared/LocaleLink';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';

export async function generateMetadata(): Promise<Metadata> {
  return englishOnlyPageMetadata({
    title: "Contact Astra Destiny",
    description: "Contact Astra Destiny — report calculation errors, ask about methodology, or send editorial corrections. We read mail; we do not sell paid readings.",
    path: "/contact/",
    openGraph: {
      title: "Contact Astra Destiny",
      description: "Email contact@astradestiny.com for calculation bugs, methodology questions, or editorial corrections.",
      type: "website",
    },
  });
}

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-8 space-y-8">
      <BreadcrumbJsonLd items={[{ name: 'Home', href: '/' }, { name: 'Contact', href: '/contact' }]} />

      <header>
        <div className="zodiac-divider mb-4">
          <span className="text-xs text-violet-400/40">✦ ☉ ✦</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">Contact</h1>
        <p className="text-zinc-500 mt-2 text-sm">Last updated: December 2, 2026</p>
      </header>

      <div className="prose prose-invert prose-zinc max-w-none prose-headings:font-display prose-headings:text-zinc-200 prose-p:text-zinc-400 prose-p:leading-relaxed prose-li:text-zinc-400 prose-strong:text-zinc-200 prose-a:text-violet-400 prose-a:no-underline hover:prose-a:underline">
        <h2>Email</h2>
        <p>
          Primary contact: <strong>contact@astradestiny.com</strong>
        </p>
        <p>
          Use this address for calculation bugs, methodology questions, editorial corrections, and privacy
          inquiries. We do not offer paid chart readings or personal consultations.
        </p>

        <h2>Reporting a calculation error</h2>
        <p>When something looks wrong, include as much of the following as you can:</p>
        <ul>
          <li>
            <strong>URL</strong> of the page (for example,{' '}
            <code className="text-zinc-300">https://astradestiny.com/vedic/kundli</code>)
          </li>
          <li>
            <strong>Birth date, time, and city</strong> — only if you are willing to share them so we can
            reproduce the result
          </li>
          <li>
            <strong>What you expected</strong> vs <strong>what you saw</strong> (planet, house, score, or
            timing that differs)
          </li>
          <li>
            <strong>Screenshot</strong> (optional) of the output panel
          </li>
        </ul>

        <h2>How we use birth data you email</h2>
        <p>
          Birth details sent for debugging are used only to reproduce the issue. We do not create user
          accounts or store emailed birth data as profiles. After the issue is resolved or closed, that
          correspondence is handled under normal email retention — not as a Kundli database.
        </p>

        <h2>Response expectations</h2>
        <p>
          We read every message. Replies depend on queue and whether the report needs engine or content
          work. Simple clarifications are usually faster than deep calculation bugs. We will not sell you a
          reading or ask for payment.
        </p>

        <h2>Related pages</h2>
        <ul>
          <li>
            <LocaleLink href="/about">About</LocaleLink> — mission and how the site is maintained
          </li>
          <li>
            <LocaleLink href="/editorial-policy">Editorial Policy</LocaleLink> — who writes and reviews
            content
          </li>
          <li>
            <LocaleLink href="/methodology">Methodology</LocaleLink> — ephemeris, ayanamsa, house systems
          </li>
          <li>
            <LocaleLink href="/disclaimer">Disclaimer</LocaleLink> — educational use only; not advice
          </li>
        </ul>
      </div>
    </article>
  );
}
