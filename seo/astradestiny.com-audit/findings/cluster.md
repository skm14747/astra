# Semantic Cluster & Keyword Gap Analysis — astradestiny.com

**Audit mode** · Data: `raw/crawl-summary.json`, `raw/keyword-discovery.json` (autocomplete **disabled**), bounded SERP sampling (10 queries). Volumes and difficulty scores are **unmeasured** in this pass unless GSC/DataForSEO/Ahrefs is connected later.

**Crawl context:** 100/932 sitemap URLs sampled; crawl truncated. Most `/vedic/*` tool pages and `/astrology/*` house guides flagged **thin (<300w)**. Blog (8 posts) and `/rashifal`, `/vedic/hora` appear in sitemap but were **not** in the primary crawl sample (orphan candidates).

---

## Keyword Opportunity Table

| # | Keyword | Cluster | Intent | Est. difficulty | Opportunity | Volume | Difficulty score | Position | SERP features | Recommended action | Target URL |
|---|---------|---------|--------|-----------------|-------------|--------|------------------|----------|---------------|-------------------|------------|
| 1 | janam kundli / free online kundali | Kundli | Transactional | Very high | Medium (long-term) | null | null | null | Tool widgets, Hindi variants, PDF/app CTAs, FAQ | Retitle/H1 with “Free Online Kundali (जन्म कुंडली)”; thicken SSR intro; Hindi `/hi/vedic/kundli`; add PDF/share like AstroSage | `/vedic/kundli` |
| 2 | kundali matching / gun milan | Milan | Transactional | Very high | High | null | null | null | 36-guna tables, dosha callouts, verified-accuracy copy | Add `/vedic/gun-milan` alias; surface cancellation rules + Mangal cross-check; match ProKerala/AstroSage trust blocks | `/vedic/compatibility` |
| 3 | panchang today / today tithi | Panchang | Transactional + daily | Very high | High | null | null | null | Date in title, city picker, embedded choghadiya, FAQ | Server-render today’s tithi/nakshatra in title+H1; city URLs; FAQ schema for “what is today’s tithi” | `/vedic/panchang` |
| 4 | choghadiya today | Timing | Transactional + daily | Very high | High | null | null | null | Multi-city tables, Rahu Kaal, aaj ka choghadiya Hindi | Merge choghadiya prominence on panchang + dedicated daily index; Hindi Devanagari in meta; 60+ city programmatic | `/vedic/choghadiya`, `/vedic/muhurta` |
| 5 | rashifal / aaj ka rashifal | Rashifal | Informational + daily | High (publishers) | Very high | null | null | null | News/media SERP (AajTak, Zee), not tools | Build **12-sign daily** hub + `/hi/rashifal`; tie to transit/dasha engine; author byline; differentiate from media with calculator CTAs | `/rashifal`, `/hi/rashifal` |
| 6 | hora today / planetary hours | Timing | Transactional + daily | High | High | null | null | null | Live “current hora”, green/red planet table | Validate `/vedic/hora` depth; city + “current hora now”; interlink panchang/choghadiya | `/vedic/hora` |
| 7 | career prediction by date of birth | Career | Commercial | Medium–high | Very high | null | null | null | Long-form + calculator, E-E-A-T author, FAQ | Expand `/vedic/career` with D10, 10th lord, dasha windows, Hindi “job kab milegi” section | `/vedic/career` |
| 8 | mangal dosha calculator | Dosha | Transactional | Medium | High | null | null | null | Tri-chart check, cancellation list, FAQ | Already exists—add 12 cancellation rules visible above fold; blog interlink | `/vedic/mangal-dosha` |
| 9 | sade sati calculator | Transits | Transactional | Medium | High | null | null | null | Phase timeline, Dhaiya, “running now” badge | Consolidate `/vedic/sade-sati` vs `/vedic/transits` canonical strategy; phase dates + Swiss/Drik proof line | `/vedic/sade-sati` |
| 10 | vedic astrology calculator | Brand + category | Commercial | High | Medium | null | null | null | SoftwareApplication, multi-tool hubs | Homepage + `/tools` ItemList; reduce duplicate title on `/settings` | `/`, `/tools` |
| 11 | nakshatra / birth star | Nakshatra | Informational + tool | Medium | Medium | null | null | null | Hub pages, calculators | Strengthen `/vedic/nakshatra` + `/nakshatras` hub linking | `/vedic/nakshatra` |
| 12 | navamsa chart marriage | D9 | Informational + tool | Medium | Medium | null | null | null | Blog + tool pairing | Push blog + `/vedic/navamsa` cluster | `/vedic/navamsa`, `/blog/navamsa-d9-chart-marriage` |
| 13 | vimshottari dasha | Dasha | Informational | Medium | Medium | null | null | null | Guides, timelines | Blog pillar + `/vedic/dasha` tool bidirectional links | `/vedic/dasha`, `/blog/vimshottari-dasha-guide` |
| 14 | kaal sarp dosha | Dosha | Transactional | Medium | Medium | null | null | null | 12 types | Type-by-house programmatic already—thicken intros | `/vedic/kaal-sarp-dosha` |
| 15 | shubh muhurat / vivah muhurat | Muhurta | Commercial + seasonal | High | High | null | null | null | Seasonal spikes (Nov–Feb weddings) | Wedding muhurat landing + festival calendar content | `/vedic/muhurta` |
| 16 | rahu kaal today | Timing | Transactional + daily | High | Medium | null | null | null | Bundled in panchang SERPs | Prominent Rahu Kaal block on panchang/choghadiya | `/vedic/panchang` |
| 17 | free kundli in hindi | Kundli | Transactional | Very high | High | null | null | null | Dedicated Hindi URLs | Ensure `/hi/vedic/kundli` is fully translated SSR, not stub | `/hi/vedic/kundli` |
| 18 | jupiter in 7th house (etc.) | House placements | Informational | Low–medium | Medium (scale) | null | null | null | Long-tail, thin content risk | Expand thin `/astrology/*` pages to 1.2k+ w/ FAQ; hub `/astrology` by planet | `/astrology/{planet}-in-{n}th-house` |
| 19 | astrology report pdf free | Report | Commercial | Medium | Medium | null | null | null | PDF download | Highlight `/vedic/report` depth vs 50-page AstroSage PDF | `/vedic/report` |
| 20 | planetary transit today | Transits | Informational + daily | Medium | Medium | null | null | null | Daily refresh | `/vedic/transits` daily SSR summary | `/vedic/transits` |

---

## PAA / Question Queries

`data_source` for live PAA boxes: **question-mining fallback** (SERP page FAQs, onsite `questions[]`, India intent patterns). No live Google PAA scrape in this pass.

| Question | Source type | Intent | Funnel | Answered on site? | Target URL | SERP format |
|----------|-------------|--------|--------|-------------------|------------|-------------|
| What is Janam Kundli / how to read kundli? | inferred + blog | Informational | TOFU | Partial | `/blog/what-is-kundli-vedic-birth-chart-guide` | Paragraph / FAQ |
| What is today’s tithi in [city]? | autocomplete_or_forum | Transactional | MOFU | Yes (needs city SEO) | `/vedic/panchang` | Featured table / FAQ |
| How many gunas are good for marriage? | question-mining (matching SERPs) | Commercial | MOFU | Partial | `/vedic/compatibility` | FAQ |
| Am I Manglik? How to check mangal dosha? | question-mining | Transactional | MOFU | Yes | `/vedic/mangal-dosha` | Tool + FAQ |
| What is Sade Sati and is it running for me? | question-mining | Commercial | MOFU | Partial | `/vedic/sade-sati`, `/blog/sade-sati-saturn-transit-survival-guide` | Tool + guide |
| What is the difference between Vedic and Western astrology? | inferred_question | Informational | TOFU | Weak | `/how-it-works`, `/methodology` | List / FAQ |
| When will I get a job according to kundli? | question-mining | Commercial | BOFU | Partial | `/vedic/career` | Long-form + tool |
| What is Navamsa (D9) chart for marriage? | blog-aligned | Informational | MOFU | Yes | `/blog/navamsa-d9-chart-marriage` | Article |
| What is choghadiya and which is shubh today? | live_serp_paa (embedded FAQs on competitor pages) | Transactional | MOFU | Yes | `/vedic/choghadiya` | Table |
| What is Hora / which planet rules this hour? | question-mining | Transactional | MOFU | Unknown (not crawled) | `/vedic/hora` | Table |
| How does Vimshottari Dasha work? | blog-aligned | Informational | TOFU | Yes | `/blog/vimshottari-dasha-guide` | Guide |
| Can mangal dosha be cancelled? | question-mining | Commercial | MOFU | Partial | `/vedic/mangal-dosha`, blog | FAQ |

---

## Competitor Snapshot (organic SERP)

**Selection method:** Domains appearing repeatedly across 10 bounded queries (kundli, matching, panchang, choghadiya, rashifal, mangal dosha, hora, sade sati, career).

### 1. AstroSage.com
| Dimension | Competitor | Astra Destiny |
|-----------|------------|----------------|
| Landing pages | Dedicated EN/HI kundli, matching, apps | Strong tool breadth (294) but **generic homepage title** on settings duplicate |
| Content depth | 50+ page PDF kundli, long on-page copy | Many tools **thin <300w** in crawl |
| Proof / E-E-A-T | Legacy brand, astrologer network | Methodology + how-it-works; **light author signals** on tools |
| Schema / tech | Mature but cluttered UX | Strong Next.js foundation (per technical audit) |
| Tools | Kundli, matching, Hindi-first | Broader Jyotish depth (Jaimini, divisional) |
| Monetization clarity | Free + paid reports obvious | Free positioning clear |

### 2. DrikPanchang.com
| Dimension | Competitor | Astra Destiny |
|-----------|------------|----------------|
| Landing pages | Panchang, choghadiya, festivals per city | Panchang/choghadiya exist; **city programmatic gap** |
| Content depth | Massive almanac + festival corpus | Blog seasonal (8 posts) — **low vs almanac** |
| Proof | Drik ganita standard reference | Ephemeris methodology page — good but under-linked |
| Schema | Established daily pages | FAQ/software opportunities on daily tools |
| Tools | Location-aware sunrise tables | Engine capability likely present; **SEO packaging weaker** |
| Recurring traffic | Daily crawl magnets | Needs **daily title/H1 date pattern** sitewide |

### 3. ProKerala.com
| Dimension | Competitor | Astra Destiny |
|-----------|------------|----------------|
| Landing pages | Choghadiya, hora, manglik, regional | Overlapping tools |
| Content depth | Practical tables + short explainers | Deeper calculators but **less SSR educational text** |
| Proof | Regional trust, long SERP presence | Newer domain — **backlink gap** (see technical audit) |
| Schema | Basic | Can exceed with SoftwareApplication + FAQ |
| Tools | Hora/choghadiya UX polished | Hora/rashifal URLs in sitemap but **not validated in crawl** |
| Hindi/Gujarati | Multilingual choghadiya | i18n locales exist (hi, ne, etc.) — **parity opportunity** |

**Top competitor gaps for Astra:** (1) transactional head terms owned by AstroSage/DrikPanchang; (2) rashifal owned by **media**, not astrology sites—open wedge for “rashifal + free kundli”; (3) matching SERPs reward **verified accuracy** copy (Drik cross-check claims); (4) daily tools need **city + date** in titles.

---

## Content Gap Matrix

| Topic | Gap type | Funnel | Why it matters | Format | Priority | Effort |
|-------|----------|--------|----------------|--------|----------|--------|
| Daily rashifal (12 rashi + HI) | Keyword / freshness | TOFU | Largest India informational volume; absent from sampled crawl | Daily hub + sign spokes | P0 | M |
| Hora today standalone depth | Thin page | MOFU | ProKerala/Drik dominate; URL exists unverified | Daily tool + FAQ | P0 | S |
| Gun Milan branded URL | Architecture | MOFU | “gun milan” intent; only `/compatibility` | Redirect/alias page | P0 | S |
| Panchang city pages | Programmatic | MOFU | Drik wins on “panchang [city]” | `/vedic/panchang/[city]` | P0 | L |
| Choghadiya 60-city index | Programmatic | MOFU | Competitors show multi-city tables in SERP | City × date pages | P0 | L |
| Career + Hindi “job kab milegi” | Content depth | BOFU | Highest converting India intent (internal research) | Tool + 2k guide | P0 | M |
| Tool page SSR intros (60+ lines) | Thin content | MOFU | 70+ URLs <300w hurts E-E-A-T | SeoIntro expansion sitewide | P0 | L |
| Kundli Hindi canonical cluster | i18n | MOFU | AstroSage splits EN/HI URLs | Full `/hi/vedic/kundli` | P1 | M |
| Sade sati vs transits cannibalization | Cannibalization | MOFU | Two URLs target same intent | Canonical + merge messaging | P1 | S |
| Vivah muhurat seasonal hub | Seasonal | BOFU | Wedding season query spikes | Hub + blog | P1 | M |
| House placement corpus quality | Quality at scale | TOFU | Many `/astrology/*` thin in crawl | Template upgrade + hub | P1 | M |
| Backlink / brand SERPs | Off-site | All | AstroSage/Drik dominate navigational trust | PR, directories, comparisons | P1 | L |
| Weekly/monthly rashifal | Content cadence | TOFU | Extends daily hub | Programmatic | P2 | M |
| Lucky number / color by rashi | Missing tool | MOFU | Supporting rashifal cluster | Small calculator | P2 | S |

---

## Hub-and-Spoke Architecture

**Signals:** Blog pillar posts, `/vedic/*` tool hub, programmatic `/astrology/*`, `/tools` directory, 932-url sitemap.

### Hub A — Free Kundli & Chart (`/vedic/kundli` pillar)
- **Spokes:** `/vedic/report`, `/vedic/divisional`, `/vedic/navamsa`, `/vedic/dasha`, `/vedic/nakshatra`, `/blog/what-is-kundli-vedic-birth-chart-guide`, `/blog/vimshottari-dasha-guide`
- **Mandatory links:** Each spoke ↔ hub; report ↔ compatibility

### Hub B — Daily Vedic Almanac (`/vedic/panchang` pillar)
- **Spokes:** `/vedic/choghadiya`, `/vedic/muhurta`, `/vedic/hora`, `/rashifal`, `/hi/rashifal`
- **Mandatory links:** Date-stamped cross-links “Today’s choghadiya → hora → rashifal”

### Hub C — Marriage & Compatibility (`/vedic/compatibility` pillar)
- **Spokes:** `/vedic/mangal-dosha`, `/vedic/gun-milan` (new), `/blog/mangal-dosha-complete-guide`, `/blog/navamsa-d9-chart-marriage`
- **Mandatory links:** Matching result → mangal check → navamsa

### Hub D — Career & Life Purpose (`/vedic/career` pillar)
- **Spokes:** `/vedic/wealth`, `/vedic/predictions`, `/astrology/*-in-10th-house`, career-oriented blog
- **Mandatory links:** Career → dasha → transits

### Hub E — Dosha & Remedies (`/vedic/remedies` or dosha hub)
- **Spokes:** `/vedic/kaal-sarp-dosha`, `/vedic/sade-sati`, `/blog/sade-sati-*`, mangal/kaal blogs

**Cannibalization watch:**
- `/vedic/choghadiya`, `/vedic/muhurta`, `/vedic/hora` — assign **one primary keyword each** (choghadiya today / shubh muhurat / hora today); cross-link, don’t duplicate titles.
- `/vedic/sade-sati` vs `/vedic/transits` — single primary for “sade sati calculator”.

---

## Top Gaps vs Competitors (executive)

1. **Daily traffic magnets:** DrikPanchang/ProKerala win panchang, choghadiya, hora with dated, city-specific SSR. Astra has tools but crawl shows **thin copy** and weak daily SEO packaging.
2. **Head kundli/milan:** AstroSage owns `janam kundli` and Hindi kundli URLs; matching SERPs favor **36-guna transparency + Drik verification** claims—Astra needs `/gun-milan` and proof blocks.
3. **Rashifal:** SERP is **news publishers**, not calculators—Astra can rank a **tool-backed rashifal** (`/rashifal` + `/hi`) if refreshed daily with unique data (transits/dasha), not syndicated prose.
4. **Career intent:** Niche calculators (Astromitra, DashaClub) rank with long E-E-A-T guides—Astra has `/vedic/career` but must **out-depth** on D10 + dasha timing + Hindi questions.
5. **Scale risk:** 100-page sample shows **most money pages under 300 words**—competitors with fewer tools rank on **content + daily freshness**, not feature count.

---

*Generated: Audit Mode cluster pass · Web searches: 10 · Volumes: unmeasured*