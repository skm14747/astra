# AdSense remediation — 30-day schedule (existing URLs only)

**Policy:** Improve the current ~100–300 English-indexable URLs. Do not invent new programmatic clusters during this window.

**As of:** 2026-12-02 (repo inventory from `sitemap.ts` + article generators)

---

## Days 1–3 — Full URL inventory ✅

### English-indexable surface (primary AdSense / Google crawl set)

| Category | Count | Index policy | Quality risk |
|---|---:|---|---|
| Multilingual hubs (`/`, `/tools`, `/how-it-works`, `/horoscope/today`, `/rashifal`) | 5 | Multilingual | Medium — hub depth |
| Vedic calculators (`/vedic/*`) | 32 | Multilingual | **High — flagship priority** |
| Matrix tools | 4 | Multilingual | Medium |
| Trust / legal | 8 | EN-only | Was high; methodology + language honesty fixed |
| Numerology | 5 | EN-only | Medium — English bodies |
| Western tools | 5 | EN-only | Medium — English bodies |
| Panchang dates (rolling ~31) | ~31 | EN-only | Medium — dated but thin risk |
| Panchang months (~7) | ~7 | EN-only | Low–medium |
| Blog index + posts | 1 + 8 | EN-only | Low–medium |
| Astrology hub + planet-in-house | 1 + **108** | EN-only | **Critical — thin programmatic** |
| Nakshatras hub + articles | 1 + **27** | EN-only | **High — thin programmatic** |
| Love / relationship guides | 5 | EN-only | Medium |
| **≈ English URLs** | **~248** | | Fits 100–300 band |

Locale-prefixed calculator URLs multiply hubs + vedic + matrix (~41 × 8 ≈ 328) but trust/legal and programmatic English bodies stay EN-only / noindex on incomplete rewrites.

### Categorization for the rest of the month

| Bucket | URLs | Days |
|---|---|---|
| A. Trust & claims | methodology, about, contact, editorial-*, privacy, terms, disclaimer, how-it-works | 4–7 |
| B. Flagship calculators (pick 5) | kundli, compatibility, panchang, choghadiya, dashas | 8–14 |
| C. Planet-in-house rewrite batch | first 20–30 of 108 | 15–19 |
| D. Nakshatra enrichment | all 27 | 20–23 |
| E. Multilingual QA | en/hi/ne/pt/es/ja/fr/ko dictionary + guides | 24–26 |
| F. Technical / UX | nav, canonical, hreflang, sitemap parity | 27–28 |
| G. Final review | checklist below | 29–30 |

---

## Days 4–7 — Inconsistent claims & trust pages ✅ (landed this session)

- Single astronomy pipeline documented on `/methodology` (astronomy-engine / VSOP87; not Swiss / DE440 dual-claim).
- About languages aligned with Settings (8 locales) + honesty on what is translated.
- English-only trust pages: `englishOnlyPageMetadata`, EN-only sitemap, no fake hreflang.

**Still watch:** any leftover “NASA-precision” marketing in niche copy; keep Methodology as source of truth.

---

## Days 8–14 — Improve flagship calculators ✅

Target five tools enriched in place:

1. `/vedic/kundli` — SeoIntro + ToolFaqs + RelatedTools always on (empty and filled)
2. `/vedic/compatibility` — same; EN/HI publisher guides (milan rules)
3. `/vedic/panchang` — expanded `seo.panchang.text`; existing publisher guide kept
4. `/vedic/choghadiya` — EN/HI guides (hora vs choghadiya)
5. `/vedic/dashas` — SeoIntro always on; EN/HI guides (dasha interpretation)

Methodology link on every SeoIntro; visible FAQs on all five.

---

## Days 15–19 — Rewrite planet-in-house (first 20–30) ✅

`RICH_ARTICLES` expanded **15 → 38** (+23 priority career/marriage placements). FAQPage JSON-LD wired on rich slugs. Base combo notes / placement essays unchanged.

---

## Days 20–23 — Improve all 27 Nakshatra pages ✅

All 27: expanded EN personality/career; `nakshatra-deep.ts` adds deity/myth, pada guide, remedies, FAQs + FAQJsonLd; existing dasha/muhurta/yoni/practice essays kept. EN-only sitemap unchanged.

---

## Days 24–26 — Multilingual audit ✅

- Scrubbed leftover affirmative NASA/JPL claims in `hi`/`ne` home + hiw/seo copy.
- Publisher guides: **all 8 SITE_LOCALES** for flagship five plus **yogas** and **horoscope/rashifal** (`seo.yogas.text`, `seo.horoscope.text`) — traffic is not EN/HI-only.
- Flagship + daily horoscope `seo.*.text` deepened for high-traffic locales; choghadiya (+ ne yogas) title/desc in `VEDIC_SEO_LOCALES`.
- Yogas page: SeoIntro/FAQs always on (empty and filled), matching kundli/dashas.
- Documented EN meta fallback only where a tool still lacks a locale entry (UI still translated; no noindex on calculators).

---

## Days 27–28 — Technical & UX audit ✅

- `middleware.ts` + `sitemap.ts` use `SITE_LOCALES` as single source.
- Flagship five linked from home, footer, navbar, `/tools`; mobile bottom tab → `/tools` hub.
- Sitemap EN-only vs multilingual policy unchanged.

---

## Days 29–30 — Ready-for-review checklist

- [x] No Swiss Ephemeris / DE440 dual-engine claims on indexable HTML (negation-only + Methodology)
- [x] Methodology matches code (`astronomy-engine`, ayanamsa, whole-sign)
- [x] About language section matches Settings
- [x] Five flagship tools: SeoIntro always in DOM + guides/FAQ/methodology
- [x] ≥20 new rich planet-in-house articles (23 new; 38 total)
- [x] 27 nakshatra pages enriched
- [x] Incomplete locale trust pages noindex (`englishOnlyPageMetadata`)
- [x] Sitemap EN-only vs multilingual policy intact
- [x] Ad review: educational content always below tools (not empty-state-only)
- [x] SEO regression suite green (run after this pass)

---

## AdSense submission hygiene (post day-30)

Privacy, consent, and thin-URL monetization landed 2026-12-02:

- **`/privacy`** — AdSense cookie disclosures, [Google Ads Settings](https://www.google.com/settings/ads), [How Google uses data](https://business.safety.google/privacy/); birth-chart data stays in-browser; ads/analytics only after Allow.
- **Consent gate** — `astra.cookie-consent` (migrates legacy `astra.analytics-consent`). Decline or unset → no `adsbygoogle.js`, no ad units. `google-adsense-account` meta stays for verification. GTM unchanged this pass (Consent Mode v2 follow-up if EU traffic grows).
- **Thin PIH** — `/astrology/[slug]` wraps `PageAdWrapper` only when `RICH_ARTICLES[slug]` exists; ~70 template PIH pages stay ad-free. Flagships, hubs, blog, nakshatras, and rich PIH keep slots (still consent-gated).

### Manual smoke checklist

1. Fresh profile: no `adsbygoogle` network request until Allow.
2. Allow → script loads; flagship (e.g. `/vedic/kundli`) shows slot.
3. Decline → no script; slots absent.
4. Thin PIH (no rich) → no bottom ad; rich PIH (e.g. `sun-in-10th-house`) → ad when Allow.
5. `/privacy` contains Ads Settings + How Google uses data links.

---

## Valuable content bar (post-flagship, 2026-12-02)

Closes the “tools-only under ads” gap reviewers see when a profile is loaded:

- **12 Vedic tools** (`ashtakavarga`, `career`, `divisional`, `health`, `jaimini`, `kp`, `nadi`, `nakshatra`, `remedies`, `shadbala`, `wealth`, `transits`): SeoIntro (+ ToolFaqs/RelatedTools) on **filled** as well as empty branches.
- **High-traffic Vedic FAQs**: visible `ToolFaqs` on sade-sati, muhurta, mangal/kaal-sarp, hora, navamsa, varshphal; missing `VEDIC_SEO` faqs + `FAQJsonLd` added for formerly FAQ-less tools.
- **Western + numerology** (ad-backed): `SeoIntro` + multi-para EN publisher guides + visible FAQs / layout `FAQJsonLd`.
- **Publisher guides**: multi-para `seo.kp` / `seo.nakshatra` / `seo.sadeSati` (EN). Thin PIH remains ad-free by design until `RICH_ARTICLES` expands.

Smoke: `/vedic/health` and `/vedic/career` with a profile → prose below results; `/tools/western/saturn-return` → multi-para + FAQ.

### GSC comparison notes (optional, post–Dec rollout)

- Annotate **Nov 24 complete** and **Dec core-update start** when Search Console Dashboard posts them.
- After Dec rollout ends + 7 days, compare **Nov 25–Dec 1** vs **Nov 3–9**, split by `/vedic/` vs `/astrology/` vs `/nakshatras/`.
- Avoid mid-rollout verdicts; path filters beat sitewide averages for this remediation.

---

## Out of scope this month

- New URL factories (more planet/house variants, new locale stub sites)
- Paid reading funnels
- Rewriting all 108 planet-in-house pages (finish remaining after day 30 if needed)
