# GEO Analysis — Astra Destiny

**URL:** https://astradestiny.com/  
**Date:** 2026-12-02 (`tested_date`)  
**Remediation pass:** 2026-12-02 (repo)  
**Recheck:** 2027-01-01 (`recheck_date`)  
**Method:** Live HTML curl + Search & Entity Grounding Check (WebSearch Proxy). No paid assistant scraper (DataForSEO / SE Ranking / Profound) — platform scores are qualitative only.  
**Disclaimer:** AI-search answers are non-deterministic and vary by model, geography, and session. This 6-query snapshot is directional, not a citation-rate forecast.

## Remediation status (repo — deploy required)

| Top-5 change | Status |
|---|---|
| 1. Honesty stack (no AggregateRating; astronomy-engine/VSOP87; no affirmative NASA/Swiss-grade) | **Done in repo** — JsonLd, hero, SeoIntros, about/how-it-works/methodology/llms. **Deploy + CDN purge** still required for live snippets. |
| 2. Deepen kundli + compatibility for category SERPs | **Done in repo** — SSR H1 + `KundliSsrContent` (privacy table) + `CompatibilitySsrContent` (Ashtakoota table); `/vedic/gun-milan` → compatibility |
| 3. Fill `sameAs` + off-site bios | **Blocked on accounts** — `sameAs: []` kept empty on purpose. Templates: `seo/astradestiny.com-audit/fixes/05-copy-and-offsite.md` |
| 4. SSR document `<h1>` on flagship tools | **Done in repo** — `ToolSsrHeading` in kundli + compatibility layouts |
| 5. Explicit search-bot allows in robots | **Done in repo** — Googlebot, OAI-SearchBot, Claude-SearchBot, PerplexityBot, etc. |

Also: `/tools/` SSR privacy comparison; panchang SSR today’s limbs; compact consent; nav a11y.

**Live GEO score below still reflects the pre-deploy crawl.** After deploy, re-run the 6 WebSearch Proxy queries and expect brand snippets to drop NASA language; category SERP presence is a multi-week ranking outcome, not a same-day flip.

## GEO Readiness Score: **61 / 100** (pre-deploy snapshot)

Heuristic checklist only (citability 25 / structure 20 / multi-modal 15 / authority 20 / technical 20). Not a predicted citation rate.

| Criterion | Score | Notes |
|---|---:|---|
| Citability | 48 | Strong “What is a Kundli?” SSR blocks (~270 words), but live copy/schema/`llms.txt` still affirm NASA JPL / Swiss-grade claims → AI will ground on **false** facts *(repo now honest — deploy)* |
| Structural readability | 72 | Clear H2 tool sections, FAQs, hub pages; kundli raw HTML showed `h1_count=0` (client title) *(repo now SSR h1)* |
| Multi-modal | 68 | Interactive calculators + OG image; limited video / original research visuals |
| Authority & brand | 38 | Empty `sameAs`; no Wikipedia/Wikidata; fabricated AggregateRating *(rating removed in repo)*; weak off-site footprint |
| Technical accessibility | 78 | SSR educational prose; robots open; no AI-bot blocks; `llms.txt` present *(honest in repo)* |

**Framing:** Google’s AI optimization guide treats generative AI search as SEO fundamentals — not a separate “GEO discipline.” Community `llms.txt` / chunking tactics are not Google levers.

---

## Platform breakdown (qualitative — not measured)

| Platform | Readiness | Evidence |
|---|---|---|
| **Google AI Overviews / AI Mode** | Conditional | Ranking-correlated (AIO). Live SERP brand queries surface astradestiny.com; category queries do **not**. Fix false NASA claims before trusting AI Overview grounding. |
| **ChatGPT Search** | Not measured | `OAI-SearchBot` not blocked in robots. No live ChatGPT scrape this session. |
| **Perplexity** | Not measured | `PerplexityBot` not blocked. No live scrape. |
| **Bing Copilot** | Not measured | — |

Do not invent ChatGPT/Perplexity numeric scores without a measurement tool.

---

## Search & Entity Grounding Check (WebSearch Proxy)

| # | Query | Type | Appeared? | Domain cited? | Sources cited (top) | Factual errors |
|---|---|---|---|---|---|---|
| 1 | `Astra Destiny Vedic astrology calculator` | Brand | **true** | **true** | astradestiny.com (kundli, how-it-works, disclaimer, home, tools) | Live snippets repeat **NASA JPL** / NASA-precision (false vs astronomy-engine / VSOP87) |
| 2 | `Astra Destiny review` | Brand | **true** | **true** | astradestiny.com only (tools, how-it-works, about, terms) | No third-party reviews; NASA JPL claims in about/terms snippets |
| 3 | `free kundli calculator online` | Category | **false** | **false** | freepanchang.org, openkundali.com, almamesh.com, panchang.live, astrosage.com | N/A — Astra absent from top results |
| 4 | `kundli milan ashtakoota matching free` | Category | **false** | **false** | pyastro.com, vedicchart.net, joshiastro.com, astrosiddhant.com, kundlidost.in | N/A |
| 5 | `how to check mangal dosha online free` | Use-case | **false** | **false** | bhaktiras.net, veadicastro.in, kundlinaksha.com, astrolium.com, drrpsharma.com | N/A |
| 6 | `vimshottari dasha calculator free browser` | Use-case | **false** | **false** | almamesh.com, whenstar.com, navagraha.app, desiutils.in, tantricastro.com | N/A |

**Verdict:** Brand entity resolves to the canonical domain on exact-match queries, but **category and use-case SERPs are owned by honest local-first competitors**. Those competitors emphasize Swiss Ephemeris / VSOP87 / Skyfield accurately — Astra’s NASA JPL marketing is both wrong and competitively weak.

---

## AI Crawler Access Status

Live `robots.txt` (2026-12-02):

```
User-Agent: *
Allow: /
Disallow: /api/
Disallow: /private/
Sitemap: https://astradestiny.com/sitemap.xml
```

Repo now also emits explicit `Allow: /` rules for Googlebot, Google-Extended, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, PerplexityBot, Applebot (same disallow paths).

| Capability | Bot | Status |
|---|---|---|
| ChatGPT Search citability | `OAI-SearchBot` | Allowed (explicit + inherits `*`) |
| OpenAI training | `GPTBot` | Allowed (inherits `*`) |
| Claude search citability | `Claude-SearchBot` | Allowed (explicit) |
| Anthropic training | `ClaudeBot` | Allowed (inherits `*`) |
| Perplexity search | `PerplexityBot` | Allowed (explicit) |
| Google Search / AIO / AI Mode | `Googlebot` | Allowed (explicit) |
| Gemini/Vertex training & grounding | `Google-Extended` | Allowed (does **not** control Search inclusion) |
| Apple Intelligence training opt-out | `Applebot-Extended` | Allowed (inherits `*`) |
| Apple search (Siri/Spotlight/Safari) | `Applebot` | Allowed (explicit) |

**Recommendation:** Keep search bots allowed. Training bots are a licensing preference, not a visibility lever.

---

## llms.txt Status

| File | Live status | Weight |
|---|---|---|
| `/llms.txt` | **Present**, Markdown `[Title](url)` links in repo | **No Google ranking/citation weight** |
| `/llms-full.txt` | Linked from llms.txt | Same |

**Integrity:** Repo `/llms.txt` and `/llms-full.txt` state astronomy-engine (VSOP87) and disclaim Swiss / DE440. Align live HTML after deploy so agents and SERP snippets match.

---

## Off-Site Entity Consistency & Brand Mentions

| Platform | URL / signal | Links to site | Name match | Facts status | Notes |
|---|---|---|---|---|---|
| Organization JSON-LD `sameAs` | `[]` (intentional) | — | — | Empty until profiles live | Do not invent |
| Wikipedia / Wikidata | None found | — | — | Missing | Expected for small brand |
| GitHub / LinkedIn / YouTube / X | Not in brand SERP | — | — | Weak | Create using `fixes/05-copy-and-offsite.md` |
| Review directories | None | — | — | Missing | Only first-party pages |

**Fact contradictions (on-site at audit time — fixed in repo):** NASA-precision / Swiss-grade vs astronomy-engine; tool-count drift; fabricated AggregateRating.

---

## Passage-Level Citability

**Strong (SSR, definitional):** Kundli SeoIntro + new `KundliSsrContent` / `CompatibilitySsrContent` / tools privacy table.

**Homepage:** Single H1 + short hero with honest VSOP87 wording in repo.

---

## Schema Recommendations (AI discoverability)

1. ~~Deploy AggregateRating-free SoftwareApplication~~ — in repo.
2. Keep Organization / WebSite / ItemList / BreadcrumbList.
3. Empty `sameAs` until real reciprocal profiles exist.
4. Visible FAQ blocks remain; FAQPage JSON-LD gated per policy.
5. Organization description uses astronomy-engine / VSOP87 — in repo.

---

## Top 5 Highest-Impact Changes

1. **Deploy honesty stack** — JsonLd without AggregateRating; purge NASA/Swiss claims sitewide; CDN purge.
2. **Win one category SERP** — deepen `/vedic/kundli` + `/vedic/compatibility` *(SSR blocks landed; ranking is post-deploy)*.
3. **Fill `sameAs` + off-site bios** — GitHub / X / YouTube About → astradestiny.com.
4. **SSR H1 on tool pages** — *(landed for kundli + compatibility)*.
5. **Explicit search bots in robots** — *(landed)*.

---

## Integrity / anti-gaming notes

- No hidden LLM prompt spam found in sampled HTML/llms.
- Fabricated AggregateRating and false NASA claims **are** integrity findings — fixed in repo; refuse as “GEO wins.”
- `llms.txt` retained for agent optionality only — **not** a Google citation lever.

---

## Alignment with `seo/audit-2026-12-02.md`

GEO score (61) tracks audit Category E (62). Closing honesty via **deploy** is the same critical path. Category SERP absence (queries 3–6) is the next growth lever after honesty deploy.
