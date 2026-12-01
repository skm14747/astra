# Ready-to-Paste Fix Kit — astradestiny.com

Verified facts only. Do not paste AggregateRating. Ephemeris claim must stay astronomy-engine / VSOP87.

| File | Use |
|---|---|
| `01-organization-schema.jsonld` | Organization JSON-LD (no sameAs until real profiles) |
| `02-software-schema.jsonld` | SoftwareApplication without AggregateRating |
| `03-llms.txt` | Honest llms.txt — prefer `[Title](url)` Markdown links for Agentic LH |
| `04-titles-and-descriptions.csv` | Candidate title/description rows |
| `05-copy-and-offsite.md` | Copy replacements + off-site bio checklist |

## Deploy order

1. Deploy current repo `src/components/seo/JsonLd.tsx` (no `aggregateRating`).
2. Replace or delete stale `public/llms*.txt` so they cannot override route content; ship `03-llms.txt`.
3. Deploy consent-gated AdSense + rich-only PIH ads already in local tree.
4. Purge CDN; curl-verify Critical items in `../ACTION-PLAN.md`.

## TO CONFIRM

- Official social profile URLs for Organization `sameAs`
- Any real review/rating source before reintroducing AggregateRating (default: never without reviews)
- Whether live sitemap should stay ~535 (en-only) vs prior 932 snapshot
