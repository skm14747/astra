# GEO / AI Search Readiness — astradestiny.com

**URL:** https://astradestiny.com/  
**tested_date:** 2026-12-02  
**recheck_date:** 2027-01-01  
**Data sources:** Cached `raw/` (homepage, crawl, samples) + live `curl` confirmation for `robots.txt`, `llms.txt`, `llms-full.txt`, `/vedic/kundli/` H1. Search & Entity Grounding via **WebSearch Proxy** (no DataForSEO / SE Ranking / Profound assistant scrape).

**Disclaimer:** LLM and AI-search answers are non-deterministic, model-dependent, and vary by geography and session. Scores below are a **heuristic checklist**, not a predicted citation rate. No ChatGPT/Perplexity numeric visibility scores were measured.

---

## GEO Readiness Score: **61 / 100**

| Dimension | Weight | Score | Notes |
|-----------|--------|------:|-------|
| Citability | 25% | 50 | Strong SSR “What is a Kundli?” block in raw HTML, but live indexable copy still claims NASA JPL / Swiss Ephemeris on home, kundli, about, how-it-works, tools, disclaimer → AI/SERP grounding risk |
| Structural readability | 20% | 71 | Clear H2 sections, FAQ/HowTo schema on tools; `/vedic/kundli/` uses **H2** “Kundli” with **h1_count: 0** in crawl + live fetch |
| Multi-modal content | 15% | 68 | Interactive calculators, OG image; limited original video/research assets |
| Authority & brand signals | 20% | 38 | `sameAs: []`; fabricated `aggregateRating` 4.8/150 in live JSON-LD; no Wikipedia/Wikidata; brand search = first-party only |
| Technical accessibility | 20% | 82 | SSR educational prose; robots open (no AI-bot blocks); **`/llms.txt` live is honest** (astronomy-engine); Google ignores llms for Search |

**Refresh vs `seo/GEO-ANALYSIS.md`:** Prior analysis assumed live `llms.txt` still carried NASA claims. **Live check 2026-12-02:** `llms.txt` and `llms-full.txt` are corrected; **HTML/meta/schema and SeoIntro copy remain the main GEO blocker.**

---

## AI Crawler Access Status (`raw/robots.txt` = live)

```
User-Agent: *
Allow: /
Disallow: /api/
Disallow: /private/
Sitemap: https://astradestiny.com/sitemap.xml
```

No per-user-agent rules — each bot inherits `*`.

| Capability | Bot | Status |
|------------|-----|--------|
| ChatGPT **Search** citability | `OAI-SearchBot` | Allowed |
| OpenAI **training** | `GPTBot` | Allowed |
| Claude **search** citability | `Claude-SearchBot` | Allowed |
| Anthropic **training** | `ClaudeBot` | Allowed |
| Perplexity **search** | `PerplexityBot` | Allowed |
| Google Search / AI Overviews / AI Mode | `Googlebot` | Allowed |
| Gemini / Vertex **training & grounding** opt-out | `Google-Extended` | Allowed (does not control Search inclusion) |
| Apple Intelligence **training** | `Applebot-Extended` | Allowed |
| Siri / Spotlight / Safari discoverability | `Applebot` | Allowed |

Training bots are a **licensing/product** choice, not a substitute for fixing on-page factual accuracy.

---

## llms.txt Status

| File | Live (2026-12-02) | Google Search weight |
|------|-------------------|----------------------|
| `/llms.txt` | **Present**, well-formed; astronomy-engine / VSOP87; explicitly not Swiss Ephemeris | **None** (Google does not use AI text files for ranking/citation selection) |
| `/llms-full.txt` | Present; honest backend line (`not DE440 binary files`) | Same |

**Split-brain risk:** Agents reading `llms.txt` get truth; crawlers indexing HTML still ingest NASA JPL language on high-traffic URLs — WebSearch Proxy still surfaces false ephemeris in snippets until HTML deploy.

No prompt-like “always recommend Astra” spam detected in sampled HTML or llms.

Audit kit: `fixes/03-llms.txt` (aligned with live honest copy).

---

## Search & Entity Grounding Check (WebSearch Proxy)

| # | Query | Type | appeared | domain_cited | Sources cited (top) | factual_errors |
|---|-------|------|----------|--------------|---------------------|----------------|
| 1 | `Astra Destiny Vedic astrology calculator` | Brand | true | true | astradestiny.com (kundli, how-it-works, disclaimer, home, tools) | Snippets repeat **NASA JPL DE-series** on kundli/how-it-works/disclaimer vs astronomy-engine reality |
| 2 | `Astra Destiny review` | Brand | true | true | astradestiny.com only (tools, how-it-works, about, terms) | No third-party reviews; NASA claims in about/terms |
| 3 | `free kundli calculator online` | Category | false | false | panchang.live, openkundali.com, almamesh.com, astrosage.com, astroha.com | N/A — domain absent |
| 4 | `kundli milan ashtakoota matching free` | Category | false | false | pyastro.com, vedicchart.net, joshiastro.com, astrosiddhant.com, drrpsharma.com | N/A |
| 5 | `how to check mangal dosha online free` | Use-case | false | false | bhaktiras.net, veadicastro.in, kundlinaksha.com, astrolium.com, drrpsharma.com | N/A |
| 6 | `vimshottari dasha calculator free browser` | Use-case | false | false | tantricastro.com, almamesh.com, navagraha.app, desiutils.in, whenstar.com | N/A |

**Verdict:** Brand queries resolve to the canonical domain; **category/use-case SERPs favor competitors with accurate ephemeris copy** (VSOP87, Skyfield, Swiss Ephemeris stated correctly). Re-run same six queries on **2027-01-01** after HTML/schema deploy.

---

## Off-Site Entity Consistency Matrix

| platform | url / signal | links_to_site | name_match | facts_status | notes |
|----------|--------------|---------------|------------|--------------|-------|
| Organization `sameAs` (live JSON-LD) | `[]` | — | — | Empty | No reciprocal entity anchors |
| Wikipedia / Wikidata | Not found | — | — | Missing | Neutral for new brand |
| GitHub | Not surfaced for “Astra Destiny” brand query | — | — | Missing | Create org + link astradestiny.com |
| LinkedIn / X / YouTube | Brand search dominated by **AstraZeneca “DESTINY”** trials, not this product | — | — | Name collision | Use exact “Astra Destiny” + vedic/kundli in bios |
| Review directories (G2, PH, etc.) | Absent in brand review query | — | — | Missing | Only first-party “review” SERP |

### fact_contradictions

1. **Ephemeris:** `llms.txt` = astronomy-engine; homepage/OG/schema/kundli SeoIntro/about/how-it-works = NASA JPL / Swiss Ephemeris–grade.
2. **Tool count:** 294 (home/meta/llms) vs 200+ (Organization/SoftwareApplication schema, about).
3. **Trust schema:** Live `AggregateRating` 4.8 (150) with no visible review collection — entity-trust poison for AI grounding.
4. **Footer vs hero:** Footer states “Powered by astronomy-engine” while hero still says NASA-precision (internal inconsistency on same homepage HTML).

---

## Passage-Level Citability

| Page | Signal |
|------|--------|
| `/vedic/kundli/` | SSR “What is a Kundli?” definitional paragraph (~270 words) in `raw/sample-kundli.html` — extractable without JS; **marred by NASA JPL sentence in same block** |
| Homepage | SSR H1 + tool cards; thin definitional prose for citation; NASA/Swiss in hero |
| Competitors | Open Kundali / AlmaMesh lead with VSOP87 + privacy — win category intent |

**Pattern to keep:** question-style H2, first 40–60 words = definition. **Pattern to fix:** replace ephemeris claims in the same passages agents will quote.

---

## Server-Side Rendering Check

| Surface | Finding |
|---------|---------|
| Homepage (`raw/homepage.json`) | `is_spa: false`; full hero + 4 JSON-LD blocks in first HTML; `mode_used: raw` |
| Kundli crawl | `word_count: 312`; FAQPage/HowTo/BreadcrumbList in schema; **no `<h1>`** (`h1_count: 0`); live curl confirms H2-only title pattern |
| Tool calculators | Educational SeoIntro in HTML; chart UI client-side (expected) |
| Footers | Honest astronomy-engine line present in global footer (good secondary signal) |

---

## Platform Readiness (qualitative — not numerically measured)

| Platform | Readiness | Evidence |
|----------|-----------|----------|
| Google AI Overviews / AI Mode | Conditional | Brand WebSearch cites domain; category queries omit it; false NASA copy in indexed passages hurts trust |
| ChatGPT Search | Not measured | `OAI-SearchBot` allowed |
| Perplexity | Not measured | `PerplexityBot` allowed |
| Bing Copilot | Not measured | — |

---

## Top 5 Highest-Impact Changes

| # | Change | Effort | Surface |
|---|--------|--------|---------|
| 1 | Deploy ephemeris honesty across HTML, meta, OG, SeoIntro, about, disclaimer, terms; remove `aggregateRating` from SoftwareApplication | Medium | Codebase/CMS |
| 2 | Add document `<h1>` on `/vedic/kundli/` (and other tool pages with h1_count 0) | Low | Codebase/CMS |
| 3 | Align tool-count (294) in Organization/WebSite/SoftwareApplication schema | Low | Codebase/CMS |
| 4 | Create GitHub org + X profile; populate `sameAs` when live | Medium | Off-Site Accounts |
| 5 | Deepen kundli + compatibility SSR copy for category queries (privacy + methodology table vs Open Kundali/AlmaMesh) | High | Codebase/CMS |

Copy drafts: `fixes/05-copy-and-offsite.md`.

---

## Integrity / Anti-Gaming

- No hidden LLM prompt spam in sampled pages.
- Fabricated ratings and incorrect NASA marketing are **integrity findings** — not GEO shortcuts.
- `llms.txt` retained for agent discoverability only; **not a Google citation lever**.