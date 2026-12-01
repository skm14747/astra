# Schema / Structured Data — astradestiny.com

**Audited:** 2026-12-02 (cached crawl: `raw/homepage.html`, `raw/homepage.json`, `raw/sample-*.html`)  
**URL:** https://astradestiny.com/  
**Score:** **38 / 100** (live production HTML) — **~72 / 100** after deploying current repo `JsonLd.tsx` + Organization/Software copy from `fixes/`

---

## Detection summary

| Page | JSON-LD blocks | Types |
|------|----------------|-------|
| Homepage (`homepage.html`) | 4 | WebSite, Organization, SoftwareApplication, ItemList |
| `/vedic/kundli/` (sample) | 7 | WebSite, Organization, SoftwareApplication, WebApplication, FAQPage (5 Q), HowTo (4 steps), BreadcrumbList |
| `/vedic/panchang/` | 6 | Same minus HowTo |
| `/vedic/compatibility/` | 7 | FAQPage (4 Q), HowTo |
| `/vedic/mangal-dosha/` | 7 | FAQPage (4 Q), HowTo |

No Microdata or RDFa observed in samples. All blocks use JSON-LD with `@context: https://schema.org`. Parser: **0 invalid JSON** on homepage (`structured_data.processed_count: 4`, all `valid: true`).

Site-wide crawl (`crawl-summary.json`) shows **FAQPage** and **WebApplication** on many `/vedic/*` URLs; **HowTo** on a subset.

---

## Validation by block (live production)

### 1. WebSite — Pass (minor)

- Required: `name`, `url` — present
- `SearchAction` + `EntryPoint` + `query-input` — syntactically valid
- **Minor:** `description` says “200+ Jyotish tools” while visible hero/meta say “294”; align counts for entity consistency

### 2. Organization — Fail (trust / accuracy)

- Syntax: valid JSON-LD
- **High:** `description` claims “NASA-precision ephemeris” — contradicts on-site footer (“Powered by astronomy-engine · Ayanamsa-corrected sidereal positions”) and repo `OrganizationJsonLd`
- **Medium:** `sameAs: []` — empty array; omit property until verified profile URLs exist

### 3. SoftwareApplication — Fail (Critical policy)

- Syntax: valid
- `offers` (free), `featureList`, `screenshot` — OK types
- **Critical:** `aggregateRating` **4.8 / 150** — no on-site review collection UI or third-party review source in crawl; violates Google structured-data quality guidelines (fabricated ratings). **Not present in local repo** `WebAppJsonLd` — **deploy drift**.
- **High:** Same “200+” vs 294 mismatch as WebSite
- **High:** Live description does not reflect astronomy-engine / VSOP87 (fix in `fixes/02-software-schema.jsonld`)

### 4. ItemList (homepage only) — Partial pass

- Valid `ListItem` URLs (absolute, trailing slash)
- **Medium:** 24/29 `name` values are **i18n keys** (`feat.kundli`, `more.divisional`) not human-readable labels — poor for humans and AI extractors

### 5. BreadcrumbList (tool samples) — Pass with caveat

- Valid structure, absolute URLs
- **Low/Medium:** Middle crumb is always “Vedic Astrology” with `item` → `/vedic/kundli/` on non-kundli pages (e.g. Panchang, Compatibility) — misleading hierarchy

### 6. WebApplication (tool pages) — Pass

- `isAccessibleForFree: true`, `offers`, `provider` Organization — valid
- Duplicates global SoftwareApplication on every tool page (noise, not invalid)

### 7. FAQPage (tool pages) — Info only

- Valid `Question` / `Answer` graphs (3–5 FAQs per sampled tool)
- **May 2026:** Google retired FAQ rich results for all sites — **no SERP feature**; keeping for possible AI context is optional; **do not add new FAQPage solely for SERP**

### 8. HowTo (tool pages) — Info

- Valid syntax; **HowTo rich results removed September 2023** — no Google rich-result benefit

---

## Critical issues (fix before trusting rich results / AdSense review)

1. **Fabricated `AggregateRating` (4.8, 150 reviews)** on live `SoftwareApplication` — remove immediately; deploy `src/components/seo/JsonLd.tsx` (already omits rating locally).

2. **False ephemeris claims in Organization JSON-LD** (“NASA-precision”) on production — replace with astronomy-engine / VSOP87 wording (`fixes/01-organization-schema.jsonld`).

---

## High / medium issues

| Severity | Issue | Recommendation |
|----------|-------|----------------|
| High | Live schema not matching repo (rating + NASA copy) | Redeploy production from current `main` / verify curl JSON-LD |
| Medium | Empty `sameAs: []` | Omit `sameAs` until URLs confirmed (see TO CONFIRM) |
| Medium | ItemList uses translation keys as `name` | Emit resolved English labels (or `@id` + `name` from server dictionary) |
| Medium | Tool count “200+” vs 294 in JSON-LD | Unify WebSite + SoftwareApplication descriptions with homepage meta |
| Low | Breadcrumb hub always points to Kundli | Use `/tools/` or section hub URL |
| Low | HowTo blocks on tools | Optional retention for AI; no Google HowTo carousel |

---

## Missing opportunities (verified-facts only)

- **WebPage** on homepage (optional; `@id` + `isPartOf` WebSite)
- **Organization `sameAs`** — only after official social URLs confirmed
- **SoftwareApplication `author` / `creator`** — link to Organization via `@id` graph (optional `@graph` bundle)
- **Do not add** `AggregateRating` until a verifiable review source exists

---

## Implementation

| File | Purpose |
|------|---------|
| `fixes/01-organization-schema.jsonld` | Replace live Organization block (no `sameAs`) |
| `fixes/02-software-schema.jsonld` | Replace live SoftwareApplication (no `AggregateRating`) |

Wire into `src/components/seo/JsonLd.tsx` (`OrganizationJsonLd`, `WebAppJsonLd`) and deploy.

**Verify after deploy:**

```bash
curl -sL https://astradestiny.com/ | grep -o 'aggregateRating' || echo "OK: no aggregateRating"
curl -sL https://astradestiny.com/ | grep -o 'NASA-precision' || echo "OK: no NASA in JSON-LD"
```

---

## TO CONFIRM (omit from JSON-LD until verified)

- Official social / knowledge-panel URLs for `Organization.sameAs` (X, Facebook, YouTube, etc.)
- Dedicated `logo` asset URL if not `og-image.png`
- `foundingDate`, `contactPoint`, legal entity name if different from “Astra Destiny”
- `AggregateRating` only when backed by on-page reviews or a documented third-party source meeting Google guidelines
- Exact public tool count string (“294 algorithms” / “46 calculators”) for all schema surfaces

---

## Score rubric (this audit)

| Factor | Impact |
|--------|--------|
| Broad JSON-LD coverage (site + tools) | +25 |
| All blocks parse valid JSON | +15 |
| BreadcrumbList + ItemList + SearchAction | +10 |
| Critical: fabricated AggregateRating (live) | −25 |
| High: false NASA ephemeris in Organization (live) | −15 |
| Medium: empty sameAs, ItemList i18n keys, count mismatch | −12 |
| Info-only FAQPage / deprecated HowTo rich types | −0 (documented only) |

**Live score: 38.** Post-deploy of repo + fix files (no rating, honest copy): **~72** (remaining gap: ItemList names, breadcrumb hub, optional sameAs).