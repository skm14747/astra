# Technical SEO — astradestiny.com

**URL:** https://astradestiny.com/  
**Audited:** 2026-12-02 (refresh)  
**Overall technical score:** **78 / 100**  
**Corpus:** Reused `raw/crawl-summary.json` (100/932 truncated) + live refresh of robots, sitemap, transport, homepage/tool HTML, `page_checks.py`.

## Live vs earlier corpus (important)

| Signal | Prior full-audit crawl/cache | Live refresh now |
|---|---|---|
| Homepage `AggregateRating` | Present (4.8/150) | **Absent** |
| Homepage NASA affirmatives | Present | **Absent** |
| `adsbygoogle` in initial HTML (home/tools sampled) | Present | **0** |
| `/settings` robots | Indexable + homepage canonical | **`noindex, follow`** + still homepage canonical |
| Sitemap `<loc>` count | Snapshot 932 | Live **535** |
| Kundli / compatibility `h1_count` | 0 | Still **0** |

Honesty/schema deploy appears partially live. Remaining technical debt: **www TLS**, **missing SSR H1**, **settings canonical**, truncated crawl validation.

## Category scores

| Category | Score | Notes |
|---|---:|---|
| Crawlability | 90 | robots OK; valid sitemap in robots; AI bots inherit Allow |
| Indexability | 72 | settings noindex OK; wrong canonical; crawl thin shells (lower bound) |
| Security / transport | 74 | Apex TLS+HSTS+CSP OK; **www cert mismatch**; CSP `unsafe-inline`/`unsafe-eval`; locale cookie missing Secure |
| URL structure | 84 | Clean `/vedic/*`; HTTP→HTTPS 308 |
| Mobile | 91 | Viewport present |
| Core Web Vitals | — | **Field unmeasured**; prior lab LCP 4.6s (mobile) — not re-run this pass |
| Structured data (tech) | 72 | Live home no AggregateRating; tool FAQPage/HowTo still present (Info) |
| JS rendering / SSR | 58 | Flagship tools still `h1_count=0` in raw HTML |
| IndexNow | 20 | Not detected |
| International (tech) | 86 | Kundli hreflang 9 locales + x-default reciprocal set |

**Weighted feel → 78** (up from prior 74 mainly due to live AggregateRating/ads/settings-noindex fixes).

## Findings by severity

### Critical

None that still block indexing of money pages after the settings `noindex` deploy.

*(page_checks flags settings `noindex` as Critical “confirm intended” — for a Settings UI this is **intended**. Treat as Info.)*

### High

1. **`www.astradestiny.com` TLS hostname mismatch**  
   - Cert SAN = `astradestiny.com` only; `covers_sibling: false` (`raw/transport.json`).  
   - Live verify: `SSLCertVerificationError` Hostname mismatch for www; DNS www resolves to same IP.  
   - **Fix:** Add www to cert SAN **and** 301 www→apex (or serve valid www cert).  
   - **Verify:** Browser/`openssl` to www shows valid cert + redirect to apex.

2. **Missing document `<h1>` on key tools (SSR)**  
   - Live `page_checks`: kundli + compatibility `h1_count=0`. Panchang has H1.  
   - Crawl corpus: **37/100** URLs `h1_count=0` (lower bound; truncated crawl).  
   - **Fix:** SSR one H1 in initial HTML for every tool page.  
   - **Verify:** `page_checks.py` → `h1_count==1`.

3. **`/settings` canonical still points at homepage**  
   - Live: `canonical=https://astradestiny.com/` while `robots: noindex, follow`.  
   - Conflicting signals; page_checks **High** `canonical-points-elsewhere`.  
   - **Fix:** Self-canonical `/settings/` (keep noindex) or omit canonical.  
   - **Verify:** Canonical equals settings URL; noindex remains.

### Medium

1. **Titles/descriptions over display heuristics** on home, kundli, compatibility, panchang (`title-too-long` / `meta-description-too-long`).
2. **CSP** allows `unsafe-inline` + `unsafe-eval` in `script-src`; no `object-src` / `base-uri` (`transport.json`).
3. **HSTS** present (`max-age=63072000`) but missing `includeSubDomains` / preload (blocks preload list; also interacts with www).
4. **`astra-locale` cookie** missing `Secure` on HTTPS response.
5. **Sitemap coverage unverified:** live **535** locs; crawl only validated **100** URLs (prior snapshot 932 — drift expected with en-focused sitemap policy).
6. **Settings hreflang** set without self-reference (`hreflang-missing-self`).

### Low / Info

- Wide DOM nodes on tool pages (Lighthouse layout guidance).
- FAQPage / HowTo on tools: no Google rich-result benefit (FAQ retired May 2026; HowTo Sept 2023) — Info only.
- IndexNow not implemented — optional.
- CWV field data unavailable this session.

## Passing signals

- `robots.txt`: `Allow: /`, disallow `/api/` `/private/`, absolute sitemap URL.
- Sitemap.xml: valid `urlset`, HTTP 200, under size limits (535 URLs).
- Apex HTTPS, TLS 1.3, Let’s Encrypt, verified for apex host.
- Security headers: HSTS, CSP, `nosniff`, `X-Frame-Options: DENY`, Referrer-Policy, Permissions-Policy.
- Homepage: self-canonical, viewport, single H1, indexable.
- Kundli: self-canonical; **9 hreflang** alternates including `x-default`.
- HTTP apex → HTTPS 308.

## Crawl scope caveat

`raw/crawl-summary.json`: `pages_crawled=100`, `truncated=true`, `sitemap_urls_count=932` (discovery-time). Live sitemap now **535**. Sitewide missing-H1 / thin-content counts from the crawl are **lower bounds** only.

## Recommended fix order

1. www cert + redirect  
2. SSR H1 on kundli, compatibility, and other `h1_count=0` tools  
3. Settings self-canonical (keep noindex)  
4. Tighten title lengths; optional CSP/HSTS cookie hardening  
5. Re-measure lab LCP / attach CrUX when Google API available  
