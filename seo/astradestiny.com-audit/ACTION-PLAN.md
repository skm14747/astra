# Action Plan — astradestiny.com (2026-12-02)

**Health:** 57/100 · **Recheck:** 2027-01-01 (same GEO queries + live curl checklist)

## Quick wins (≤1 week)

| Action | Surface | Effort | Unblocks | Verify / Falsify | Leading indicator |
|---|---|---|---|---|---|
| Deploy AggregateRating-free `SoftwareApplication` + honest Organization description | Codebase/CMS | Low | Schema trust, AdSense, GEO | Curl `/` — no `aggregateRating`; org desc has astronomy-engine | Rich-result / schema tester clean |
| Purge NASA/Swiss affirmatives in hero, SeoIntros, about, how-it-works, disclaimer, terms | Codebase/CMS | Medium | Content + GEO | Grep live HTML — zero affirmative NASA JPL | Brand SERP snippets stop saying NASA |
| Ship `fixes/03-llms.txt` with `[Title](url)` Markdown links | Codebase/CMS | Low | Agentic LH llms-txt | LH agentic llms-txt pass | Agentic desktop stays ≥2/3; mobile can hit 3/3 with menu fix |
| `noindex` `/settings` or fix self-canonical + unique meta | Codebase/CMS | Low | Indexability | `/settings` noindex or unique canonical | GSC duplicate-title drop (when connected) |
| SSR one `<h1>` on kundli + compatibility | Codebase/CMS | Low | On-page / a11y / crawl | `h1_count==1` in HTML | Crawl missing-H1 count ↓ |
| Mobile hamburger `aria-label` (+ `aria-expanded`) | Codebase/CMS | Low | Agentic mobile | LH agentic mobile ≥2/3 | Agentic fraction |
| Compact mobile consent so primary CTA stays tappable; enlarge Privacy link hit area | Codebase/CMS | Low | SXO / a11y | Mobile screenshot CTA clear; link ≥24×24 | Consent CTR / bounce |

## Strategic investments (2–6 weeks)

| Action | Surface | Effort | Depends on | Verify / Falsify | Leading indicator |
|---|---|---|---|---|---|
| SSR hybrid on `/vedic/compatibility` (Ashtakoota table + dual DOB + FAQs) | Codebase/CMS | Medium | Honesty deploy | word_count≥400 + H1 + koota table in view-source | Rank/impression for kundli milan (GSC) |
| SSR today’s panchang limbs (default city) on `/vedic/panchang` | Codebase/CMS | Medium | — | HTML contains today’s date + tithi without JS | Panchang today impressions |
| Thin-tool SeoIntro pass (80/100 &lt;300w sample) | Codebase/CMS | High | H1 pass | Median crawl word_count ≥300 on `/vedic/*` | Index coverage quality |
| `/vedic/gun-milan` alias + Hindi flagship parity | Codebase/CMS | Medium | Compatibility SSR | Alias 200; `/hi/vedic/kundli` depth | HI locale traffic |
| Font subset / LCP &lt;2.5s lab; consent-gate third-party ads | Codebase/CMS | Medium | Consent already in repo — deploy | Lab LCP &lt;2.5s mobile | CrUX LCP when API live |
| Off-site profiles + real `sameAs` (GitHub/X/YouTube) | Off-Site Accounts | Medium | Honest on-site facts | Profiles link to astradestiny.com; schema sameAs reciprocal | Brand SERP diversity |
| www TLS SAN + apex redirect | Hosting/DNS | Low | — | www cert valid + 301 | SSL labs |
| Moz/GSC/PSI credentials for next audit | Off-Site Accounts | Low | — | `google_auth` / `backlinks_auth` tier ≥1 | Measured volumes + CWV field |

## 30-day recheck protocol

1. Re-curl `/`, `/llms.txt`, `/vedic/kundli/`, `/vedic/compatibility/`, thin PIH sample — AggregateRating gone; NASA affirmatives gone; H1 present; ads consent-gated if AdSense live.
2. Re-run **exact** GEO WebSearch Proxy queries from `findings/geo.md` / `seo/GEO-ANALYSIS.md`.
3. Re-run Lighthouse Agentic (mobile/desktop) and mobile LCP lab.
4. If GSC available: compare impressions for kundli, kundli milan, panchang today, mangal dosha.

## Fix kit

See `fixes/README.md` — verified Organization + SoftwareApplication JSON-LD (no ratings), honest llms.txt, titles CSV, copy/off-site notes.
