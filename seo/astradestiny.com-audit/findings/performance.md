# Performance & Core Web Vitals — astradestiny.com

**Audit date:** 2026-12-02  
**Target:** https://astradestiny.com/ (homepage)  
**Field data (CrUX / PSI):** **Not measured** — no Google API key; PSI keyless quota returned HTTP 429.

## Summary

| Signal | Result |
|--------|--------|
| **Lighthouse performance (mobile lab)** | **84 / 100** (Lighthouse **13.5.0**, simulated throttling) |
| **Core Web Vitals (field)** | **Unmeasured** — cannot assert pass/fail at the 75th percentile |
| **CWV (lab proxies)** | **LCP poor**, **CLS good**, **INP unmeasured** (TBT 3 ms, max-potential-FID 70 ms suggest low risk) |
| **Performance category score** | **58 / 100** (lab score discounted for poor LCP and absent field validation) |

**Headline:** Server response is fast and layout is stable, but **Largest Contentful Paint lands at 4.6 s in lab** on the hero H1 text — over the 4.0 s “poor” threshold. Heavy **display font payloads** and **Next.js client chunks** dominate transfer weight; **GTM** and **live AdSense preload** add third-party cost that this lab run only partially exercised.

---

## Data sources

| Source | Status |
|--------|--------|
| PageSpeed Insights API | **Failed** — rate limit, no API key (`raw/` attempt 2026-12-01) |
| CrUX API | **Not run** — no credentials |
| Local Lighthouse 13.5.0 (`npx`) | **Primary lab evidence** → `raw/lighthouse-performance-mobile.json` |
| `lighthouse_agentic.py --local` | Category score only (46–88 across three runs; no metric payload) |
| `raw/homepage.json` | Cached live HTML transport + markup signals (fetched 2026-12-01 UTC) |

Lab scores are **single-run, simulated 4G** diagnostics. They are directionally useful but **not a substitute** for CrUX field percentiles.

---

## Core Web Vitals status

Google evaluates the **75th percentile** of real-user visits. Without CrUX/PSI field slices, only lab values below are known.

| Metric | Lab value | Lab rating | Field (28-day) |
|--------|-----------|------------|----------------|
| **LCP** | **4.6 s** | Poor (>4.0 s) | **Unmeasured** |
| **INP** | — | — | **Unmeasured** |
| **CLS** | **0** | Good (≤0.1) | **Unmeasured** |

**Lab interactivity proxies (not official CWV):** Total Blocking Time **3 ms**, max-potential-FID **70 ms** — both “good” in Lighthouse.长任务: **4** tasks (53–133 ms) on the homepage document.

---

## Lighthouse 13.5.0 — mobile lab metrics

**Run:** 2026-12-01T20:02:06Z · **Final URL:** `https://astradestiny.com/` · **Total transfer:** ~**819 KiB**

| Metric | Value | Score (0–1) |
|--------|------:|------------:|
| Performance | **84** | 0.84 |
| First Contentful Paint | 1.2 s | 0.99 |
| **Largest Contentful Paint** | **4.6 s** | **0.35** |
| Speed Index | 1.5 s | 1.00 |
| Time to Interactive | 4.6 s | 0.81 |
| Total Blocking Time | 3 ms | 1.00 |
| Cumulative Layout Shift | 0 | 1.00 |
| Max potential FID | 70 ms | 0.99 |
| Server response (TTFB) | ~30 ms (audit) / **269 ms** (LCP subpart) | 1.00 |

### LCP element & breakdown

- **LCP node:** `section.hero-glow > h1.font-display > span.text-white` (hero headline text, not an image).
- **LCP subparts (insight):**
  - Time to first byte: **~269 ms**
  - Element render delay: **~322 ms**
- Remaining LCP time is consistent with **font discovery/parse** and **main-thread work** before the styled H1 paints.

### Failed / weak performance audits (score &lt; 0.9)

| Audit | Display | Score |
|-------|---------|------:|
| `largest-contentful-paint` | 4.6 s | 0.35 |
| `interactive` | 4.6 s | 0.81 |
| `render-blocking-insight` | 2 CSS files blocking | 0.50 |
| `unused-javascript` | ~99 KiB est. savings | 0 |
| `legacy-javascript-insight` | ~14 KiB est. savings | 0 |
| `network-dependency-tree-insight` | — | 0 |

### Render-blocking resources

| URL | ~Bytes |
|-----|-------:|
| `/_next/static/immutable/chunks/*...css` (main bundle) | 20,316 |
| `/_next/static/immutable/chunks/*...css` (secondary) | 1,744 |

### Largest resources (transfer)

| Resource | ~Bytes |
|----------|-------:|
| Main JS chunk (`0ramh102ld23c.js`) | 188,537 |
| Display font woff2 (`a582cd8757547b1f…`) | 120,563 |
| Secondary JS (`2gnn6y6inm9wx.js`) | 73,250 |
| Additional woff2 fonts (3 families preloaded) | 48,752 + 38,739 + … |

### Third-party (this lab run)

- **GTM** `gtm.js?id=GTM-WPZL23HX` observed on the network waterfall.
- **AdSense** script is **preloaded in live HTML** (`homepage.json`); full ad creative/network cost may be **under-represented** in a single headless run (consent / no fill).

---

## Markup & transport signals (`raw/homepage.json`)

These are **observable on cached production HTML**, not a substitute for RUM.

| Signal | Value | Performance implication |
|--------|-------|-------------------------|
| HTML size | **58,568 chars** (~59 KiB document) | Moderate; SSR homepage is **not** an empty SPA shell (`is_spa: false`) |
| `<script>` tags | **26** | Hydration + RSC streaming (`__next_f.push` ×10) adds parse cost |
| Stylesheets | **2** + **3 font** `Link: rel=preload` | Matches Lighthouse font-weight story |
| AdSense | `preload` + `adsbygoogle` ×**4** refs, **2** `<ins>` slots | Third-party CPU/network; aligns with audit “always-on ads” finding |
| GTM | `GTM-WPZL23HX` inline bootstrap + `afterInteractive` | Extra main-thread work after hydration |
| Suspense / lazy | `data-dgst` ×2, `LazyCosmicBackground`, `LazyCommandPalette` | Below-fold deferral OK on home; tool routes may pay higher INP cost |
| CDN cache | `X-Vercel-Cache: HIT`, `Age: 562121` (~6.5 d) | Stale edge HTML vs latest repo; does not change lab LH fetch materially |
| `js_gap` | `null` | No render-vs-raw text gap flagged for homepage |

**Note:** Chunk hashes in live HTML (`03qrhp8reecnv.css`) differ from the Lighthouse capture (`3qq-guua6b24g.css`) — deploy/build drift between cache snapshot and lab run.

---

## Bottleneck diagnosis (prioritized)

### 1. LCP — hero text blocked by fonts + hydration (High)

The LCP candidate is **styled display text** dependent on **~120 KiB+ woff2** and render-blocking CSS. FCP is fast (1.2 s) but full LCP styling arrives late → **4.6 s**.

**Actions:** Subset/limit `font-display` families on the homepage; use `font-display: optional` or swap for critical hero; consider system font stack for above-the-fold H1; ensure preloads match the exact files used by the LCP element only (avoid loading 3 families before LCP).

### 2. JavaScript weight & unused bytes (Medium–High)

~**819 KiB** total with **~99 KiB unused JS** flagged. Largest chunk ~189 KiB. Impacts TTI (4.6 s) and risks **INP** on interactive tool pages even if homepage TBT is low.

**Actions:** Audit homepage client boundary — push static hero to Server Components only; defer ConsentBanner/CommandPalette chunks; tree-shake locale bundles on `/`.

### 3. Third-party tags — GTM + AdSense (Medium)

Live HTML preloads AdSense and runs GTM after interactive. Consent gating in repo may not be deployed on the measured CDN snapshot.

**Actions:** Deploy consent-gated `AdSenseLoader`; load GTM after `load` or behind consent; reserve fixed height for ad containers (already present) to protect CLS when ads fill.

### 4. Render-blocking CSS (Medium)

Two CSS bundles block first paint path.

**Actions:** Critical CSS inline for hero; consolidate CSS chunks; verify Tailwind purge on marketing shell.

### 5. Field validation gap (Process)

No CrUX means **Search Console CWV report** and **PSI field** are unknown — especially for **India mobile**, the primary market.

**Actions:** Add Google API key (`/seo google setup`), monitor CrUX Vis, re-run PSI after deploy of font/ads fixes.

---

## Recommendations (expected impact)

| Priority | Change | Expected impact |
|----------|--------|-----------------|
| P0 | Reduce hero font payload + `font-display` strategy | **LCP −0.8–1.5 s** lab |
| P0 | Consent-gate AdSense; defer GTM | **TBT/INP** stability; fewer third-party bytes |
| P1 | Shrink homepage JS entry (server-only hero) | **TTI −0.5–1 s**; unused JS ↓ |
| P1 | Critical CSS / fewer blocking stylesheets | **FCP/LCP** marginal gain |
| P2 | CrUX + PSI field monitoring post-deploy | Confirms 75th %ile pass/fail |

---

## Honest limitations

1. **No field CWV** — LCP/INP/CLS pass/fail for real users is **unknown**.
2. **PSI unavailable** — rate-limited without API key.
3. **Single lab run** — Lighthouse mobile scores varied **46–88** on lightweight wrapper runs; full report used here scored **84** with **LCP still 4.6 s**.
4. **Ad fill** — AdSense may behave differently under consent, geography, and headless automation.
5. **Homepage-only** — Tool URLs with `h1_count=0` and client shells (37/80 crawl) likely **worse INP/LCP** than homepage; not measured in this pass.

---

## Re-verification checklist

- [ ] PSI mobile + desktop field + lab with API key
- [ ] CrUX Vis URL group for `https://astradestiny.com/`
- [ ] Lighthouse regression: LCP ≤ **2.5 s** lab (good) on 3 consecutive runs
- [ ] WebPageTest filmstrip: hero H1 visible &lt; 2.5 s on 4G
- [ ] After deploy: confirm AdSense loads only after consent in network panel