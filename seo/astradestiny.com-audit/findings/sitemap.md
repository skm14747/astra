# XML Sitemap — astradestiny.com

**Audit date:** 2026-12-02  
**Target:** https://astradestiny.com/  
**Sources:** `raw/sitemap-discovery.json`, `raw/crawl-summary.json`, `raw/robots.txt`, live sitemap re-check (HEAD samples)

## Score

| Metric | Value |
|--------|------:|
| **Sitemap category score** | **71 / 100** |

---

## Discovery & structure

| Check | Result |
|-------|--------|
| Declared in robots.txt | ✅ `Sitemap: https://astradestiny.com/sitemap.xml` |
| robots allows `/` | ✅ |
| Sitemap HTTP status | ✅ 200 |
| XML valid (`urlset`) | ✅ |
| Sitemap index | ❌ Not used (single file — fine at this scale) |
| Common alternate paths | 404 (`sitemap_index.xml`, `wp-sitemap.xml`) |

**Audit snapshot (`sitemap-discovery.json` + crawl):** **932** `<loc>` URLs parsed at crawl time.  
**Live re-check (same day):** **535** unique URLs — file ~346 KB, well under 50k URL / 50 MiB limits, zero duplicate or invalid locs, zero cross-host locs.

**Why 932 vs 535:** The audit crawl still reflects an older/larger sitemap that included **~397 locale panchang daily/month URLs** (e.g. `/es/vedic/panchang/2026-12-01`). Live XML no longer lists those URLs, matching current `src/app/sitemap.ts` policy (English-only panchang programmatic pages). Treat this as **positive hygiene** once production is stable, but note **corpus drift** when comparing crawl coverage.

---

## Validation matrix

| Check | Severity | Pass/Fail |
|-------|----------|-----------|
| Valid XML, reachable | — | ✅ Pass |
| ≤ 50,000 URLs / file | — | ✅ Pass |
| Duplicate / malformed locs | — | ✅ Pass |
| Non-200 URLs (crawl sample n=100) | — | ✅ Pass (100×200) |
| Non-200 URLs (live HEAD sample n=50) | — | ✅ Pass |
| `lastmod` reflects real changes | Low | ❌ Fail (see below) |
| Full sitemap URL verification | High | ❌ Fail (crawl cap) |
| Orphan graph vs sitemap | Medium | ⚠️ Unverified |
| Programmatic thin content | Medium | ⚠️ Warning |

### `lastmod`, `changefreq`, `priority`

- **Live:** `lastmod` on all 535 URLs; **98.5%** share one timestamp (`2026-12-01T20:00:23.392Z`). Blog posts use older distinct dates (oldest in file `2026-02-16`).
- **Live:** `changefreq` and `priority` on **every** entry (Next.js `MetadataRoute.Sitemap` defaults). Google **ignores** these — informational only; safe to remove for smaller XML.

### Deprecated / ignored tags

No action required for rankings; optional cleanup to reduce noise and generation cost.

---

## Coverage vs crawl (`crawl-summary.json`)

| Metric | Value |
|--------|------:|
| `sitemap_urls_count` | 932 |
| `max_pages` / `pages_crawled` | 100 |
| `truncated` | true |
| Uncrawled sitemap URLs | 833 |
| Crawl HTTP errors | 0 |
| **Sitemap locs actually crawled** | **~10.7%** |

**Crawled but not in live sitemap (2):**

- `https://astradestiny.com/llms-full.txt` — text discovery file; correct to omit from HTML sitemap.
- `https://astradestiny.com/settings` — was in the audit sitemap union; **missing from live 535-loc file** (verify deploy / intentional drop).

**Extra in crawl (not sitemap orphans):** Internal discovery pulled `llms-full.txt`; not a coverage gap.

---

## URL composition (live 535)

| Bucket | Approx. count | Notes |
|--------|--------------:|-------|
| Locale mirrors (`/hi/`, `/es/`, …) | 287 | Tools/hubs multiplied × 8 locales |
| Planet-in-house `/astrology/*` | 108 | Programmatic 9×12 |
| English `/vedic/*` tools | 32 | |
| Panchang daily (en) | 31 | Rolling 31-day window |
| Panchang month (en) | 7 | |
| Nakshatras | 28 | |
| Blog | 9 | Distinct `lastmod` from posts |
| Numerology / western tools | 11 | English-only in sitemap |
| Hubs + legal/trust | ~22 | |

**Hreflang in XML:** 328 entries include `xhtml:link` alternates — good for locale clustering when bodies truly translate.

---

## Quality gates

### Location pages (geo doorways)

**0** city/location-style URLs — **N/A**. No hard-stop threshold triggered.

### Programmatic scale (doorway-adjacent risk)

Not geo doorways, but **high URL multiplication** (PIH + i18n + dated panchang):

- ⚠️ **Warning:** In the **100-URL crawl sample**, **80 URLs** are under **300 words** (`thin_pages_under_300w`) — mostly tool shells, PIH stubs, matrix/numerology.
- Audit uncrawled tail is dominated by **`{locale}/vedic/*`** and remaining **`/astrology/*` PIH** URLs — prioritize depth checks there.

**Recommendation:** Keep sitemap entries only for URLs with **60+ lines server-rendered educational copy** (site standard); batch-audit uncrawled PIH and locale `/vedic/*` for unique body text vs.noindex.

---

## Missing pages / orphan risks

| Signal | Count | Interpretation |
|--------|------:|----------------|
| `orphan_urls` | 0 | None confirmed |
| `orphans_verified` | false | Link graph check incomplete |
| `unverified_orphan_candidates` | 736 | Sitemap URLs not reached in 100-page crawl — **expected**, not proven orphans |

**Missing from sitemap (crawl discovery):** Utility/noindex candidates like `/settings` should not stay in sitemap if canonical points to `/` (see `findings/technical.md`).

**In sitemap, not crawl-verified:** **833** URLs at audit snapshot — largest risk is **untested** noindex/soft-404 on locale or programmatic URLs, not omission from sitemap.

---

## Top issues (priority order)

1. **High — Limited verification:** Only **100 / 932** audit sitemap URLs were crawled; **833** never got status/content checks in this pass.
2. **Medium — Sitemap size drift (932 → 535 live):** ~**397** removed URLs were mostly **locale panchang**; confirm CDN matches repo and resync audit baselines.
3. **Medium — Thin programmatic sample:** **80%** of crawled pages &lt; 300 words — PIH/i18n scale needs unique SSR depth to avoid doorway signals.
4. **Medium — `/settings` in audit sitemap union:** Duplicate homepage title/meta + canonical to `/` — drop from sitemap or fix before indexing.
5. **Low — Boilerplate `lastmod`:** ~**99%** identical timestamps reduce usefulness for crawlers.

---

## Quick wins

1. Align production sitemap with **535 URL en-only panchang** policy; document change in release notes.
2. Remove **`/settings`** (all locales) from sitemap **or** fix canonical/title/meta.
3. Set **`lastmod`** from real content dates (blog `post.date`, daily panchang date) — avoid single `new Date()` on every static tool row.
4. Run **batch HEAD/GET** on uncrawled PIH + `/{locale}/vedic/*` from audit list (or raise `max_pages` on `crawl_site`).

---

## Structured summary for orchestrator

```json
{
  "score": 71,
  "sitemap_urls_audit": 932,
  "sitemap_urls_live_recheck": 535,
  "crawl_pages": 100,
  "crawl_all_200": true,
  "uncrawled_sitemap_urls": 833,
  "orphans_verified": false
}
```