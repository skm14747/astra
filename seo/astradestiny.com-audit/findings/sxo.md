# SXO Audit — astradestiny.com

**Audit date:** 2026-12-02  
**Primary market:** India (Vedic / transactional tool intent)  
**Data source:** Reused `raw/homepage.html`, `raw/sample-kundli.html`, `raw/sample-compatibility.html`, `raw/sample-panchang.html` (raw fetch, no re-crawl). SERP signals via WebSearch (live PAA boxes not visible; question-mining fallback used).

---

## Executive summary

**Dominant SERP page type for all three head clusters:** **Tool / Interactive** with **Hybrid (tool + long educational support)** — competitors surface DOB forms, instant results, and 800–3,000+ words of marriage/tithi explainers in HTML.

**Top page-type / experience mismatches (ranked):**

| Rank | URL | Target intent | Severity | Mismatch |
|------|-----|---------------|----------|----------|
| 1 | `/vedic/compatibility/` | kundli matching / gun milan | **CRITICAL** | Hybrid tool+content SERP vs near-empty tool shell (~35 parseable words, no visible H1, no koota table or “18/36” guidance in body HTML) |
| 2 | `/vedic/panchang/` | panchang today / today tithi | **HIGH** | Daily-data tool SERP vs educational Hybrid only — **no date-stamped Tithi/Nakshatra in initial HTML** (no “Ashtami”, “Magha”, city table) |
| 3 | `/vedic/kundli/` | kundali / free kundli online | **HIGH** | Tool SERP vs **no `<input>` in HTML**, **missing document H1** (H2 “Kundli” only), chart UX behind profile/JS |
| 4 | `/` | vedic astrology calculator (broad) | **MEDIUM** | Landing/hub (294 tools) vs single-purpose kundli/panchang landers — weak direct match for head terms |

**Site SXO Gap Score (India Vedic head terms, blended):** **48 / 100** (separate from Technical SEO Health Score 60).

---

## SERP consensus by keyword cluster

### `kundli` / `kundali` / `free kundli online` (est. 450K+ IN)

| # | Domain | Page type | Format |
|---|--------|-----------|--------|
| 1 | astrosage.com/kundli | Tool / Interactive | Form + instant chart, Hindi/English, 50-page report upsell |
| 2 | astrosage.com/janamkundli | Tool / Hybrid | Long educational + form |
| 3 | swarnsiddhi.com/kundli | Tool / Hybrid | Form + FAQ blocks, Lagna/Nakshatra explainers |
| 4 | rashifinder.com/kundli-generator | Tool / Hybrid | Step guide + generator |
| 5 | astrosheelagoklani.com | Tool / Hybrid | Birth cert time emphasis + FAQs |
| 6 | vedicintell.com (support) | Blog / FAQ | Definitional (secondary) |
| 7 | t.astrosage.com/freechart | Tool / Hybrid | Software-style feature list |
| 8 | grahabguru.in/faq | Blog / FAQ | Informational support |

**Dominant type:** Tool / Interactive — **~75% confidence** (7/8 tool-first).

**Astra page:** `/vedic/kundli/` — classified **Tool / Hybrid** (schema + SeoIntro present) but **experience skews Landing-lite** (CTA “Create Birth Chart”, no native DOB form in HTML).

**Mismatch:** **HIGH** (type nominally aligned; **interactive + depth signals** misaligned).

---

### `kundli matching` / `gun milan` / `kundli milan` (est. 301K+ IN)

| # | Domain | Page type | Format |
|---|--------|-----------|--------|
| 1 | vedicchart.net/kundli-matching-calculator | Tool / Hybrid | Dual DOB form, 8-koota table, Manglik/Nadi |
| 2 | astrologics.in/kundli-matching | Tool / Interactive | Boy/girl fields, score grid |
| 3 | drrpsharma.com/tools/kundli-matching | Tool / Hybrid | 1,500+ words + E-E-A-T byline |
| 4 | kaalapanchang.com/kundli-milan | Tool / Hybrid | Koota table + Porutham tab |
| 5 | wishastro.com/tools/kundli-matching | Tool / Hybrid | Dosha checks + long guides |
| 6 | astrosage.com (matching) | Tool / Hybrid | Brand + form (typical pattern) |
| 7 | navastro / goswami (search tail) | Tool / Hybrid | Free, no login messaging |

**Dominant type:** Tool / Hybrid — **~85% confidence**.

**Astra page:** `/vedic/compatibility/` — classified **Tool** shell; body is essentially title area + client empty state (parse: **35 words**, **0 H1**, FAQs only in JSON-LD).

**Mismatch:** **CRITICAL** (SERP rewards **Hybrid**; Astra delivers **thin Tool**).

---

### `panchang today` / `today tithi` / `आज का पंचांग` (est. 301K+ IN)

| # | Domain | Page type | Format |
|---|--------|-----------|--------|
| 1 | drikpanchang.com | Tool / Interactive | City picker + live limbs table |
| 2 | heykundli.com/panchang | Tool / Hybrid | **38-city table**, dated headline |
| 3 | astrolal.com/panchang/today | Tool / Hybrid | City selector + 5-limb bars + Rahu Kaal |
| 4 | hindustantimes.com | Blog Post | Dated editorial panchang article |
| 5 | timesofindia.indiatimes.com | Blog Post | News-style daily panchang |
| 6 | astrosage.com (panchang) | Tool / Hybrid | Dated widget on homepage hub |

**Dominant type:** Tool / Interactive (+ dated editorial in news slots) — **~70% tool confidence** for transactional query.

**Astra page:** `/vedic/panchang/` — **Hybrid** educational (642 parse words, H1 “Daily Panchang”) but **no live tithi strings in HTML** at crawl time.

**Mismatch:** **HIGH** (wrong **answer format** for “today” intent — reads like evergreen explainer, not today’s almanac).

---

### Homepage `https://astradestiny.com/`

| Signal | Value |
|--------|-------|
| Page type | **Landing Page / Hybrid hub** |
| H1 (SSR) | “Free Vedic Astrology Calculator & Kundli” |
| Word count (parse) | 232 |
| Schema | WebSite, Organization, SoftwareApplication, ItemList (29 tools) |
| Primary CTAs | Create Birth Chart; View Today's Panchang |

For **brand** and **multi-tool discovery**, type is appropriate. For **head-term kundli/panchang**, Google prefers **dedicated tool URLs** (Astra has them but homepage competes internally without unique daily/kundli proof in HTML).

**Mismatch vs kundli/panchang SERPs:** **MEDIUM** (internal cannibalization / hub-vs-tool).

---

## SERP Features & Question Signals

| Feature | Kundli | Gun Milan | Panchang today | Notes |
|---------|--------|-----------|----------------|-------|
| AI Overview | Likely (tool summaries) | Likely | Likely (dated facts) | Astra rarely cited without live data in HTML |
| Featured Snippet | Paragraph/list (“what is kundli”) | Table/list (8 kootas) | Table (tithi/rahu) | Competitors expose tables in static HTML |
| PAA | Hidden in WebSearch | Hidden in WebSearch | Hidden in WebSearch | See fallback below |
| Video pack | Low | Low | Low | — |
| Image pack | Low | Low | Low | — |
| Local pack | No | No | No | — |
| Discussions / Forums | Medium (Quora/Reddit tails) | High (marriage advice) | Low | — |
| Related searches | kundli by date of birth, hindi kundli, lagna | 36 gun, nadi dosha, manglik | rahu kaal today, choghadiya, city | — |

**Question-mining fallback (live Google PAA box hidden in WebSearch):**

- Kundli: “What is Janam Kundli?”, “What information do I need?”, “How accurate is online kundli?”, “Kundli vs horoscope?”
- Gun Milan: “How many gunas for good match?”, “What is Nadi Koota?”, “What is Manglik dosha?”, “Can milan predict marriage?”
- Panchang: “What are 5 elements of panchang?”, “What is Rahu Kalam?”, “How is tithi calculated?”, “Does panchang change by city?”

---

## User stories (SERP-derived)

1. **As an India-first kundli seeker**, I want to enter DOB, time, and city and see a chart in under a minute, **because** I’m comparing AstroSage-style instant tools, **but I’m blocked by** needing to create a profile first with no visible form in HTML.  
   *Signal:* Tool-dominated SERP; AstroSage/swarnsiddhi above-fold forms.

2. **As a parent arranging marriage**, I want boy/girl fields and a **36-point breakdown with Nadi/Manglik flags**, **because** family decisions need explainable kootas, **but I’m blocked by** almost no readable explainer content on `/vedic/compatibility/` (FAQs only in schema).  
   *Signal:* Wishastro/Vedichart long-form + score tables; PAA on Nadi/Manglik.

3. **As a daily panchang user**, I want **today’s tithi and Rahu Kaal for my city** without scrolling, **because** I check every morning on mobile, **but I’m blocked by** educational copy without dated limbs in the initial response.  
   *Signal:* HeyKundli/Astrolal dated tables; HT/TOI dated headlines.

4. **As a Hindi-query mobile user**, I want Devanagari in title/snippet and `/hi/` parity, **because** CTR is 2–3× higher in India, **but I’m blocked by** English-default `/vedic/*` in this crawl and weak Hindi routing in SERP snippets.  
   *Signal:* Related searches + market rules; hreflang present but experience not validated here.

5. **As a privacy-conscious user**, I want “data stays on device” proof before entering birth time, **because** marriage and birth data are sensitive, **but I’m blocked by** trust copy living in footer, not adjacent to forms.  
   *Signal:* Competitors lead with “no login / no storage”; Astra has strong footer claim but weak above-fold repetition on tool pages.

---

## SXO Gap Scoring (7 dimensions, /100 per URL)

### `/vedic/compatibility/` — **41/100**

| Dimension | Score | Evidence |
|-----------|-------|----------|
| Page type | 6/15 | Tool shell vs Hybrid SERP |
| Content depth | 4/15 | ~35–1,050 visible words; no koota table |
| UX signals | 7/15 | Mobile nav “Match”; no SSR form |
| Schema | 13/15 | WebApplication, FAQ, HowTo, Breadcrumb |
| Media | 5/15 | Dynamic OG only; no chart/match diagram |
| Authority | 3/15 | No astrologer byline vs drrpsharma pattern |
| Freshness | 3/10 | Evergreen; no wedding-season framing |

### `/vedic/kundli/` — **58/100**

| Dimension | Score | Evidence |
|-----------|-------|----------|
| Page type | 11/15 | Hybrid intent partially met |
| Content depth | 9/15 | ~312 parse words + SeoIntro; below AstroSage depth |
| UX signals | 7/15 | No H1; no input in HTML |
| Schema | 14/15 | FAQ, HowTo, WebApplication |
| Media | 6/15 | No chart image in HTML |
| Authority | 8/15 | NASA/BPHS claims (trust risk per technical audit) |
| Freshness | 3/10 | Static |

### `/vedic/panchang/` — **55/100**

| Dimension | Score | Evidence |
|-----------|-------|----------|
| Page type | 10/15 | Hybrid vs Interactive daily tool |
| Content depth | 12/15 | 642 words, strong explainer |
| UX signals | 6/15 | H1 present; **no today data in HTML** |
| Schema | 12/15 | FAQ + WebApplication; no `Event`/`dateModified` for daily |
| Media | 5/15 | No city table screenshot |
| Authority | 8/15 | Methodology section |
| Freshness | 2/10 | Title says “Today” but body not date-stamped in HTML |

### `/` (homepage) — **62/100**

| Dimension | Score | Evidence |
|-----------|-------|----------|
| Page type | 10/15 | Landing hub vs tool SERPs |
| Content depth | 8/15 | 232 words; tool cards only |
| UX signals | 14/15 | Clear H1, dual CTAs, mobile bottom nav |
| Schema | 13/15 | ItemList + SoftwareApplication |
| Media | 7/15 | OG image; no tool screenshots |
| Authority | 7/15 | AggregateRating on site (E-E-A-T risk) |
| Freshness | 3/10 | Static hero |

---

## Persona scoring (4 dimensions × 25 = 100)

Sorted **weakest first** (fix order).

### 1. Marriage Matcher — **34/100** (`/vedic/compatibility/`)

| Dimension | Score | Fix |
|-----------|-------|-----|
| Relevance | 10/25 | Add visible 8-koota explainer + 18/36 threshold |
| Clarity | 6/25 | SSR H1 + boy/girl field labels above fold |
| Trust | 8/25 | Surface Manglik/Nadi logic in HTML, not only JSON-LD |
| Action | 10/25 | “Match Kundli” CTA with inline instructions |

### 2. Daily Timing User — **52/100** (`/vedic/panchang/`)

| Dimension | Score | Fix |
|-----------|-------|-----|
| Relevance | 14/25 | SSR today’s tithi/nakshatra for default city (Delhi) |
| Clarity | 10/25 | City table like HeyKundli; Rahu Kaal in first screen |
| Trust | 14/25 | Show Lahiri + sunrise times per city |
| Action | 14/25 | Link choghadiya/muhurta with today’s slots pre-filled |

### 3. India Vedic Seeker (first kundli) — **56/100** (`/vedic/kundli/`)

| Dimension | Score | Fix |
|-----------|-------|-----|
| Relevance | 16/25 | Keyword-aligned title; weak H1 |
| Clarity | 11/25 | Add SSR H1; expose DOB form or profile gate explanation |
| Trust | 15/25 | Privacy + ephemeris note near CTA |
| Action | 14/25 | Single-step “Generate Kundli” vs abstract profile |

### 4. Hindi-first Mobile User — **58/100** (site-wide)

| Dimension | Score | Fix |
|-----------|-------|-----|
| Relevance | 13/25 | hreflang exists; SERP still English |
| Clarity | 14/25 | Prominent `/hi/vedic/*` switch on tool pages |
| Trust | 15/25 | Devanagari in H1/title on hi routes |
| Action | 16/25 | Mobile bottom nav good; localize labels |

### 5. Privacy-Skeptic — **61/100**

| Dimension | Score | Fix |
|-----------|-------|-----|
| Relevance | 15/25 | Footer claim strong |
| Clarity | 14/25 | Repeat “local calculation” above forms |
| Trust | 18/25 | Remove questionable aggregateRating for E-E-A-T |
| Action | 14/25 | CTAs clear |

---

## Recommendations (SXO-priority)

1. **`/vedic/compatibility/` — ship Hybrid content parity:** Server-render SeoIntro + 8-koota table + “18 minimum” callout + Manglik/Nadi sections (match Wishastro/Kaalapanchang depth). **Severity driver: CRITICAL mismatch.**
2. **`/vedic/panchang/` — SSR daily limbs:** Pre-render today’s Tithi/Nakshatra/Rahu Kaal for Delhi + top 20 IN cities in HTML; `dateModified` in metadata. **HIGH mismatch.**
3. **`/vedic/kundli/` — document H1 + optional inline mini-form:** Fix H1 gap (37/80 crawl pattern); expose birth fields or explicit “step 1/2” in SSR. **HIGH mismatch.**
4. **Route head terms to tool URLs:** Strengthen internal links from `/` with keyword anchors; avoid relying on homepage for kundli/panchang rankings.
5. **India Hindi:** Ensure `/hi/vedic/compatibility/` and `/hi/vedic/panchang/` have equal SSR depth (not stub translations).

**Cross-skill follow-ups:** `/seo content` for compatibility long-form; `/seo schema` for `Table`/`Dataset` on panchang city grid; `/seo page` for H1/JS shell on tool routes.

---

## Limitations

- No live Google SERP fetch (WebSearch proxies only); PAA marked as question-mining fallback.
- Tool pages analyzed via **raw HTML** (`mode: raw` on homepage); interactive UI may differ post-hydration — gap findings conservatively attribute missing inputs/daily data to **crawler-visible HTML**.
- No GSC/GA4 — cannot validate actual queries landing on `/` vs tool URLs.
- Hindi locale pages not re-crawled in this pass.
- Authority/backlinks not scored (see backlinks-cc.json in technical track).

---

## Top page-type mismatches (return payload)

1. **CRITICAL — `/vedic/compatibility/`:** SERP **Tool/Hybrid** → Astra **thin Tool** (no educational body, no H1, ~35 words).
2. **HIGH — `/vedic/panchang/`:** SERP **daily Interactive tool** → Astra **evergreen Hybrid** without date-stamped tithi in HTML.
3. **HIGH — `/vedic/kundli/`:** SERP **instant calculator** → Astra **profile-gated JS tool** without SSR form/H1.
4. **MEDIUM — `/`:** SERP **single-intent tools** → Astra **multi-tool Landing hub**.