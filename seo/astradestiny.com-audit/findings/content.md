# Content Quality & E-E-A-T — astradestiny.com

**Audit date:** 2026-12-02  
**Corpus:** `raw/` partial crawl (100/932 sitemap URLs), `homepage.json`, four tool HTML samples  
**Live snapshot note:** Raw HTML predates local repo fixes (CDN cache ~6.5 days per orchestrator). Claims below are verified from **live cached HTML**, not from unreleased `main`.

## Content category score: **48 / 100**

| Signal | Score | Weight in category |
|--------|------:|-------------------|
| E-E-A-T composite | 41 | 45% |
| Topical depth / thin-content | 38 | 25% |
| Deterministic copy quality (`content_quality.py`) | 72 | 15% |
| Metadata honesty & SERP utility | 55 | 10% |
| AI citation readiness | 52 | 5% |

**Verdict:** Strong calculator UX and usable Vedic explainers on flagship tools, but **trust-breaking inconsistencies** (ephemeris branding, tool-count math, fabricated ratings) and **site-wide thin HTML word counts** cap quality-rater-style usefulness. Deploying repo-aligned copy (“294 algorithms · 46 calculators · astronomy-engine VSOP87”) and removing `AggregateRating` is the highest-leverage content trust fix.

---

## Deterministic metrics

### `content_quality.py` (extracted / stripped HTML text)

| Page | overall_quality | filler | ai_patterns | density | flags |
|------|----------------:|-------:|------------:|--------:|-------|
| Homepage (`extracted_text`) | 90 | 0 | 0 | 1.0 | **thin-content** (55 tokens) |
| `sample-kundli.html` | 93 | 0 | 0 | 1.0 | — |
| `sample-panchang.html` | 94 | 0 | 0 | 0.91 | — |
| `sample-mangal-dosha.html` | 93 | 0 | 0 | 1.0 | — |
| `sample-compatibility.html` | 91 | 0 | 0 | 1.0 | **thin-content** (150 tokens) |

No elevated filler or AI-pattern hits in sampled tool copy. Low repetition on tools; homepage hero repeats product nouns only.

### `metadata_template.py` (99 URL title/description pairs from crawl)

| Metric | Value |
|--------|------:|
| `site_risk` | low |
| `templated_ratio` | 0.0 |
| `shared_cta_phrases` | none detected site-wide |
| Pages with `description_echoes_title` (medium) | 4 (e.g. `/vedic/ashtakavarga`) |
| Duplicate homepage title+description on `/settings` | 1 pair |

Metadata is **not** bulk-templated, but **factual messaging** in descriptions is inconsistent (see cross-page facts).

### Crawl word-count distribution (99 measured pages in partial crawl)

- **Median:** 183 words  
- **Under 300 words:** 80 / 99 (81%) — includes homepage (232w), most `/vedic/*` hubs, Matrix pages, Western tool stubs  
- **Planet-in-house programmatic (`/astrology/*`):** 43 URLs in sample; range 179–748w (many under service-page floor)  
- **`h1_count = 0`:** 37 / 100 crawled URLs (educational H1 may be client-only — hurts extractors and QRG “clear main content”)

---

## E-E-A-T breakdown (internal model, not Google weights)

| Factor | Score / 100 | Evidence |
|--------|------------:|----------|
| **Experience** | 42 | Credible product experience: client-side calculation, privacy copy, ConsentBanner in HTML. Little first-hand editorial (“we tested against X chart”), no named practitioners, no user stories. |
| **Expertise** | 58 | Kundli/Panchang SeoIntro blocks cite BPHS, Lahiri ayanamsa, divisional charts — appropriate domain vocabulary. **Undermined** by NASA JPL / Swiss Ephemeris claims that disagree with footer and stack. |
| **Authoritativeness** | 25 | `Organization` JSON-LD `sameAs: []`; no press, citations, or institutional backing. Programmatic `/astrology/` hub adds breadth but not reputation. |
| **Trustworthiness** | 35 | Privacy/Terms/Disclaimer present (disclaimer ~492w). **Critical negatives:** fabricated `AggregateRating` (4.8, 150) on live `SoftwareApplication`; contradictory tool counts; precision marketing vs `astronomy-engine` footer. |

**Weighted E-E-A-T composite:** ~41/100 (0.2×42 + 0.25×58 + 0.25×25 + 0.3×35).

---

## Cross-page fact consistency (`fact_contradictions`)

Verified from `raw/homepage.json`, `raw/homepage.html`, `raw/crawl-summary.json`, and tool samples.

| ID | Topic | Sources | Contradiction |
|----|-------|---------|---------------|
| FC-1 | **Ephemeris / precision** | Homepage hero + body; Organization schema; Kundli SeoIntro (`sample-kundli.html`) | **NASA-precision**, **Swiss Ephemeris–grade**, **NASA JPL DE-series** vs footer **“Powered by astronomy-engine · Ayanamsa-corrected sidereal positions”** (same homepage HTML). |
| FC-2 | **Tool / algorithm count** | Meta title/description (294 **tools**); hero; `/vedic/report` title (“294-Algorithm”) | JSON-LD `WebSite` + `SoftwareApplication` descriptions say **200+ Jyotish tools**; `ItemList` `numberOfItems`: **29** (named hub links only). About/how-it-works metas say **200+** calculators/tools. |
| FC-3 | **AggregateRating** | Homepage `SoftwareApplication` block in `homepage.json` | `ratingValue` 4.8, `ratingCount` 150 with **no on-page reviews, app store listing, or third-party source** cited — structured-data policy violation risk. |
| FC-4 | **How it works** | `/how-it-works` meta_description (crawl) vs footer | Meta: **NASA JPL ephemeris** + 200+ tools; footer/stack: **astronomy-engine**. Repo `src/app/how-it-works/layout.tsx` already says VSOP87 — **not yet on live crawl**. |
| FC-5 | **Settings SEO** | `crawl-summary` duplicate_titles | `/settings` reuses **homepage title + meta description** (thin 101w) — wrong canonical intent for crawlers. |
| FC-6 | **Title template bug** | `/astrology` hub (crawl) | Title ends with **“\| Astra Destiny \| Astra Destiny”** (double brand suffix). |

**Recommended canonical messaging (matches repo direction):** *294 Jyotish **algorithms** across **46 calculators**; planetary longitudes via **astronomy-engine (VSOP87)** + Lahiri ayanamsa; not NASA JPL / Swiss Ephemeris unless independently validated.*

---

## Thin content & topical coverage

| Page type | Floor (skill) | Crawl / sample |
|-----------|---------------|----------------|
| Homepage | 500w | **232w** crawl; **~76w** trafilatura `extracted_text` — mostly navigation cards |
| Service / tool | 800w | Flagship **Kundli ~457w**, **Panchang ~754w** (strip-html estimate) — borderline; **Compatibility ~169w** intro extract — thin |
| Programmatic interpretation | 500–600w | Many **180–190w** planet-in-house URLs in crawl sample |

**Positive depth signals:** Panchang and Kundli include expandable educational copy, FAQs (schema on live tools), related-tool hubs. `/disclaimer` (492w) and `/about` (416w) meet minimum trust pages but About still promises “team behind the tools” without named bios in crawl metadata.

**Gap vs workspace rule:** Cross-project baseline expects **60+ lines server-rendered educational content** per tool — several crawled hubs fall short when word count is used as a proxy.

---

## Readability & QRG-style AI content assessment

- **Readability:** Short paragraphs, good heading hierarchy on sampled tools; Devanagari in titles for India CTAs — appropriate for Tier-1 market.
- **AI / low-quality markers (Sept 2025 QRG lens):** Not heavy generic filler on sampled tools. **Risk** is **misleading specificity** (sub-arc-second NASA claims) and **scale inflation** (294 vs 200+ vs 29) across templates — reads as SEO copy drift rather than expert oversight.
- **Repetitive structure:** Planet-in-house URLs likely share scaffold (43 in partial crawl) — acceptable for pSEO if each page is factually distinct and >500w; many are not.

---

## AI citation readiness: **52 / 100**

**What agents can quote safely today**

- Privacy stance: calculations local to browser (footer, repeated).
- Panchang/Kundli definitional content (tithi, nakshatra, ayanamsa names).
- Disclaimer limitations on predictive use.

**What agents should not cite (live)**

- NASA / JPL / Swiss Ephemeris precision tier.
- Star ratings or “150 reviews” from schema.
- Exact “294 tools” without clarifying algorithms vs calculators vs listed ItemList (29).

**Improvements:** Single **Methodology** paragraph on homepage + `/how-it-works` aligned with footer; cite astronomy-engine docs; add `dateModified` visibility for Panchang daily pages in body (not only JS).

---

## Freshness signals

- Homepage `publication_date` in render: **2026-01-01** (stale vs audit date).
- Daily tools (Panchang, Choghadiya) need **visible “updated for {date}”** in static HTML for freshness trust — not fully assessed in partial crawl.

---

## Priority recommendations

1. **Deploy trust fixes already in repo:** Remove `AggregateRating`; unify **294 algorithms / 46 calculators**; replace NASA/Swiss strings with **astronomy-engine (VSOP87)** everywhere (schema, llms.txt, hero, SeoIntro).
2. **Resolve FC-2 in JSON-LD:** Either update `200+` strings to algorithm/calculator framing or remove numeric boasts from schema; align `ItemList` description with what the list actually enumerates.
3. **Unique `/settings` metadata** — noindex or distinct title/description.
4. **Raise thin tool floors:** Expand Compatibility and sub-300w `/vedic/*` hubs to 800w+ editorial (FAQs, worked example chart, methodology link).
5. **About page E-E-A-T:** Named maintainer or jyotish advisor, methodology changelog, “validated against” table (with honest caveats).
6. **Fix `/astrology` double brand** in title template.
7. **Server-render H1** on the 37 URLs with `h1_count=0` in crawl so extractors and raters see primary topic.

---

## Metadata fix kit

See `fixes/04-titles-and-descriptions.csv` for proposed live-aligned rows (reflects **deployed** state from raw files; repo may already supersede).

---

## Audit limitations

- **100 / 932** URLs — remaining 832 URLs (incl. `/hi/*`, blog if any, horoscope dailies) not word-counted; thin-content rate may change.
- Tool `content_quality.py` on strip-html samples includes some chrome; flagship tool scores are directional, not exact trafilatura parity.
- Partial crawl did not re-fetch `/how-it-works` body text; ephemeris contradiction uses meta + homepage/footer + Kundli sample.