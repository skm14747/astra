import type { Metadata } from 'next';
import LocaleLink from '@/components/shared/LocaleLink';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { englishOnlyPageMetadata } from '@/lib/seo/english-only-metadata';

export async function generateMetadata(): Promise<Metadata> {
  return englishOnlyPageMetadata({
    title: 'About Astra Destiny — Our Vedic Astrology Tools',
    description:
      'Learn about Astra Destiny — our mission, the team behind the tools, our approach to Vedic astrology calculation, and how we built free Jyotish calculators with 294 algorithms.',
    path: '/about/',
    openGraph: {
      title: 'About Astra Destiny — Our Vedic Astrology Tools',
      description:
        'Learn about Astra Destiny — our mission, approach, and the team behind free Vedic calculators with 294 Jyotish algorithms.',
      type: 'website',
    },
  });
}

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-8 space-y-8">
      <BreadcrumbJsonLd items={[{ name: 'Home', href: '/' }, { name: 'About', href: '/about' }]} />

      <header>
        <div className="zodiac-divider mb-4">
          <span className="text-xs text-violet-400/40">✦ ☉ ✦</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">About Astra Destiny</h1>
        <p className="text-zinc-400 mt-2">
          Free, privacy-first Vedic astrology tools powered by astronomical precision.
        </p>
      </header>

      <div className="prose prose-invert prose-zinc max-w-none prose-headings:font-display prose-headings:text-zinc-200 prose-p:text-zinc-400 prose-p:leading-relaxed prose-li:text-zinc-400 prose-strong:text-zinc-200 prose-a:text-violet-400 prose-a:no-underline hover:prose-a:underline">
        <h2>Our Mission</h2>
        <p>
          Astra Destiny exists to make authentic Vedic astrology (Jyotish) accessible to everyone — free of charge,
          free of paywalls, and free of unnecessary data collection. We combine verifiable astronomical computation
          (astronomy-engine with VSOP87 / modern lunar models, Lahiri ayanamsa by default, whole-sign houses) with
          classical Jyotish rule sources such as BPHS, so charts stay reproducible while remaining clearly educational
          rather than predictive guarantees.
        </p>

        <h2>What Makes Us Different</h2>
        <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
          {[
            { icon: '🔬', title: 'Documented Astronomy Stack', text: 'One library — astronomy-engine (VSOP87 planets, modern lunar models) — plus Lahiri/KP/Raman ayanamsa. Full pipeline on our methodology page. Not Swiss Ephemeris.' },
            { icon: '🔒', title: 'Privacy First', text: 'All calculations run in your browser. Birth data never leaves your device. No accounts, no tracking of personal astrological data.' },
            { icon: '📚', title: 'Classical Foundations', text: 'Our algorithms follow Brihat Parashara Hora Shastra (BPHS), Uttara Kalamrita, Saravali, and Jataka Parijata.' },
            { icon: '🆓', title: 'Free to Use', text: 'Every calculator is free with no premium tiers, no locked features, and no usage caps. Supported by non-intrusive advertising.' },
          ].map(item => (
            <div key={item.title} className="glass-card rounded-xl p-4">
              <div className="text-2xl mb-2">{item.icon}</div>
              <h3 className="text-sm font-semibold text-zinc-200 mb-1">{item.title}</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <h2>Our Tools</h2>
        <p>
          Astra Destiny offers 46 free calculators powered by 294 Jyotish algorithms spanning core Jyotish analysis:
        </p>
        <ul>
          <li><strong>Birth Chart Generation</strong> — <LocaleLink href="/vedic/kundli">Kundli</LocaleLink>, <LocaleLink href="/vedic/divisional">Divisional Charts</LocaleLink> (D1–D60), <LocaleLink href="/vedic/navamsa">Navamsa (D9)</LocaleLink></li>
          <li><strong>Predictive Timing</strong> — <LocaleLink href="/vedic/dashas">Vimshottari/Yogini/Ashtottari Dashas</LocaleLink>, <LocaleLink href="/vedic/transits">Transit Tracker</LocaleLink>, <LocaleLink href="/vedic/predictions">Varshaphal</LocaleLink></li>
          <li><strong>Compatibility</strong> — <LocaleLink href="/vedic/compatibility">Kundli Milan (36-point Ashtakoota)</LocaleLink></li>
          <li><strong>Doshas & Yogas</strong> — <LocaleLink href="/vedic/yogas">60+ Yoga patterns</LocaleLink>, <LocaleLink href="/vedic/mangal-dosha">Mangal Dosha</LocaleLink>, <LocaleLink href="/vedic/kaal-sarp-dosha">Kaal Sarp Dosha</LocaleLink></li>
          <li><strong>Daily Almanac</strong> — <LocaleLink href="/vedic/panchang">Panchang</LocaleLink>, <LocaleLink href="/vedic/muhurta">Muhurta Finder</LocaleLink></li>
          <li><strong>Advanced Systems</strong> — <LocaleLink href="/vedic/kp">KP System</LocaleLink>, <LocaleLink href="/vedic/jaimini">Jaimini Astrology</LocaleLink>, <LocaleLink href="/vedic/nadi">Nadi Astrology</LocaleLink></li>
          <li><strong>Strength Analysis</strong> — <LocaleLink href="/vedic/shadbala">Shadbala</LocaleLink>, <LocaleLink href="/vedic/ashtakavarga">Ashtakavarga</LocaleLink></li>
          <li><strong>Life Areas</strong> — <LocaleLink href="/vedic/career">Career</LocaleLink>, <LocaleLink href="/vedic/wealth">Wealth</LocaleLink>, <LocaleLink href="/vedic/health">Health</LocaleLink>, <LocaleLink href="/vedic/remedies">Remedies</LocaleLink></li>
        </ul>

        <h2>Intended Audience</h2>
        <p>
          Astra Destiny is designed for anyone interested in Vedic astrology — from beginners wanting to generate
          their first Kundli to practitioners who need reproducible chart math. We aim
          to serve students of Jyotish, practicing astrologers, and curious individuals alike.
        </p>

        <h2>Approach & Limitations</h2>
        <p>
          We strive for mathematical precision in our astronomical calculations and faithfulness to classical
          Jyotish texts in our astrological algorithms. However, we acknowledge that:
        </p>
        <ul>
          <li>Astrology is an interpretive tradition, not an exact predictive science in the modern empirical sense.</li>
          <li>Different schools of Jyotish may interpret the same chart differently.</li>
          <li>Our interpretations follow specific texts and may not match every practitioner&apos;s approach.</li>
          <li>Birth time accuracy critically affects chart results — we cannot verify the accuracy of user-provided birth times.</li>
        </ul>
        <p>
          Please read our <LocaleLink href="/disclaimer">Astrology Disclaimer</LocaleLink> and <LocaleLink href="/methodology">Methodology</LocaleLink> page
          for detailed information about our calculation methods and their limitations.
        </p>

        <h2>How the site is maintained</h2>
        <p>
          The reference pages — kundli, dasha, panchang, kundli milan — stay up as calculators.
          Notes that depend on a date (an eclipse, a retrograde, a festival muhurta) go in the journal,
          with the date in the title, so a reader can see what was written for which sky.
          Calculation questions can be sent to <strong>contact@astradestiny.com</strong> with the birth data
          you are willing to share and the page that looked wrong. We do not sell chart readings.
        </p>

        <h2>Languages</h2>
        <p>
          Settings exposes eight interface languages: English, Hindi, Nepali, Portuguese, Spanish, Japanese, French,
          and Korean. That is not the same as every page being a fully translated landing page.
        </p>
        <ul>
          <li>
            <strong>Calculators &amp; tool UI</strong> — Labels, FAQs, How It Works copy, and dictionary SEO intros
            are translated in all eight languages.
          </li>
          <li>
            <strong>Longer publisher guides</strong> — Extra educational paragraphs under selected tools are maintained
            in English and Hindi first.
          </li>
          <li>
            <strong>Trust &amp; legal pages</strong> — About, Methodology, Contact, Privacy, Terms, Disclaimer, and
            Editorial Policy / Team are written in English. Locale-prefixed URLs for those pages are convenience
            rewrites, not separate translated landings, and are not indexed as independent language versions.
          </li>
        </ul>

        <h2>Contact</h2>
        <p>
          For questions, feedback, or issues, reach us at: <strong>contact@astradestiny.com</strong> — see{' '}
          <LocaleLink href="/contact">Contact</LocaleLink> for what to include in bug reports. Editorial
          ownership and bylines: <LocaleLink href="/editorial-team">Author &amp; Editorial Team</LocaleLink>.
        </p>
      </div>
    </article>
  );
}
