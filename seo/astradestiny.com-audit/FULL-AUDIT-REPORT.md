# Full SEO Audit — astradestiny.com

**URL:** https://astradestiny.com/  
**Date:** 2026-12-02  
**Business type:** Publisher / free web calculators (Vedic astrology tools)  
**SEO Health Score:** **57 / 100**  
**Crawl:** 100 pages (truncated; sitemap snapshot 932 URLs; live sitemap recheck ~535). Counts are lower bounds.

## Answer first

Do **not** submit AdSense or lean on AI citations against today’s live HTML. Production still ships a fabricated **AggregateRating (4.8 / 150)**, **NASA JPL / Swiss-grade** marketing that contradicts **astronomy-engine / VSOP87**, and an indexable **`/settings`** page that canonicalizes to the homepage. Flagship educational copy on Kundli/Panchang is strong, but **compatibility is a thin SSR shell** and **category SERPs** (free kundli, gun milan, mangal dosha, vimshottari) are owned by competitors. Local remediation in the repo is ahead of live — **deploy honesty + schema fixes first**, then deepen SSR on money tools.

## Scorecard

| Category | Weight | Score | Weighted |
|---|---:|---:|---:|
| Technical SEO | 22% | 74 | 16.3 |
| Content Quality | 23% | 48 | 11.0 |
| On-Page SEO | 20% | 58 | 11.6 |
| Schema / Structured Data | 10% | 38 | 3.8 |
| Performance (CWV) | 10% | 58 | 5.8 |
| AI Search Readiness | 10% | 58 | 5.8 |
| Images | 5% | 62 | 3.1 |
| **Overall** | 100% | | **57** |

## Critical

1. **Fabricated AggregateRating** on live `SoftwareApplication` (`4.8` / `150`) — no review system. Repo already removed; **deploy**.
2. **False ephemeris claims** (NASA JPL / Swiss-grade) across hero, Organization schema, SeoIntros, how-it-works — product is astronomy-engine / VSOP87.
3. **`/settings` wrong canonical** → homepage while remaining indexable (duplicate title/description).
4. **`/vedic/compatibility` SXO failure** — ~35 words SSR, no H1; gun-milan SERPs expect hybrid tool + education.

## High

- **37/100** crawled URLs **missing H1** (mostly `/vedic/*`).
- **80/100** pages **&lt;300 words** in crawl HTML.
- **www** TLS hostname mismatch.
- Lab **LCP 4.6s** (mobile Lighthouse); field CWV **unmeasured**.
- Brand WebSearch cites domain but with **NASA factual errors**; **0/4** category/use-case queries cite the domain.
- Mobile consent sheet **covers primary CTA**; Agentic Lighthouse **mobile 1/3**.

## What works

- Robots allow `/`, disallow `/api/` `/private/`, absolute sitemap.
- Core JSON-LD types present (WebSite, Organization, SoftwareApplication, ItemList, Breadcrumb).
- Flagship Kundli/Panchang SeoIntro quality (content_quality ~91–94).
- Multi-locale hreflang surface; large programmatic sitemap.
- AI search/training bots not blocked; SSR definitional passages on key tools.
- Desktop ATF clear; lab CLS good.

## Data gaps

Unavailable this run: GSC, GA4, CrUX, PSI API (429), DataForSEO, Moz, Bing, Matomo, PostHog. Keyword volumes left **null**. Backlink health **not assessed** (Common Crawl Tier 0 only).

## Artifacts

| Path | Purpose |
|---|---|
| `ACTION-PLAN.md` | Quick wins vs strategic + 30-day recheck |
| `audit-data.json` | Validated envelope for PDF/HTML |
| `findings/*` | Specialist reports |
| `fixes/*` | Ready-to-paste schema, llms, copy |
| `screenshots/*` | Desktop/mobile ATF |
| `raw/` | Stage 0 corpus |

## Specialist scores (detail)

| Specialist | Score / note |
|---|---|
| Technical | 74 |
| Content | 48 |
| Schema | 38 (est. ~72 post-deploy) |
| Sitemap | 71 |
| Performance | 58 (lab LH 84; LCP poor; no field) |
| GEO | 61 heuristic |
| Agentic | mobile 1/3, desktop 2/3 |
| SXO gap | 48 blended |
| Backlinks | Tier 0 — score N/A |
| Visual | Consent/CTA mobile issues |

Agents: [Technical](25ff3aa6-5c83-481e-89d2-41ac26b23f75) · [Content](7b55067c-e0d4-4988-a9af-ef4e8b92a924) · [Schema](c002f5dd-19e3-4215-a89c-34d759c8f7d9) · [Sitemap](a07cf61b-fc16-4747-8f29-e15ef4cbfd21) · [GEO](288759bf-3f19-4d66-871c-c88d07760a18) · [Agentic](2d59af3f-08af-454e-82cf-4d331a37513d) · [Cluster](f5603732-41ff-40d2-be50-bc7493ff4752) · [SXO](d2f61c7a-ba72-4d36-a7c7-6278318b37a1) · [Performance](7c5d6950-3928-4f03-bb20-11c8d7a1f38a) · [Visual](9e034163-fcf4-4735-a9f5-45011a7fd488) · [Backlinks](cb471346-13db-4db9-9dd2-8d804f4f2c5c)
